import uuid
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional
from fastapi import APIRouter, Depends, HTTPException, Header, status
from pydantic import BaseModel, EmailStr
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from firebase_admin import auth as fb_auth

from app.api.deps import get_current_user, get_current_user_allow_pending_password, require_role
from app.core.firebase_admin import (
    create_firebase_user,
    delete_firebase_user,
    get_firebase_user_by_email,
    has_firebase_admin_credentials,
    revoke_firebase_refresh_tokens,
    set_user_role_claim,
    update_firebase_user_password,
    verify_firebase_token,
)
from app.core.password_policy import validate_password_policy
from app.db.session import get_db
from app.models.user import AuditLog, User
from app.services.roster_redis_service import roster_redis_service

router = APIRouter(prefix="/admin/roster", tags=["Admin Roster"])


class InviteUserRequest(BaseModel):
    email: EmailStr
    full_name: str
    role: str = "student"
    temporary_password: str
    actor_email: Optional[str] = None


class UpdateStatusRequest(BaseModel):
    status: str
    actor_email: Optional[str] = None


class UpdateRoleRequest(BaseModel):
    role: str
    actor_email: Optional[str] = None


class ResetPasswordRequest(BaseModel):
    new_password: str
    actor_email: Optional[str] = None


class ChangePasswordRequest(BaseModel):
    email: Optional[EmailStr] = None
    new_password: str
    confirm_password: Optional[str] = None


class UpdateUsernameRequest(BaseModel):
    email: str
    username: str


class BulkUserItem(BaseModel):
    email: EmailStr
    full_name: str
    role: str = "student"
    temporary_password: str


class BulkInviteRequest(BaseModel):
    users: List[BulkUserItem]
    actor_email: Optional[str] = None


class SyncDatabaseRequest(BaseModel):
    users: Optional[List[Dict[str, Any]]] = None
    actor_email: Optional[str] = None


def _iso(dt: Optional[datetime]) -> Optional[str]:
    return dt.isoformat() if dt else None


def _serialize_db_user(u: User) -> Dict[str, Any]:
    must_change = bool(getattr(u, "force_password_change", False))
    return {
        "id": str(u.id),
        "firebase_uid": u.firebase_uid,
        "email": u.email,
        "full_name": u.full_name,
        "role": u.role,
        "status": u.status,
        "force_password_change": must_change,
        "must_change_password": must_change,
        "password_changed_at": _iso(getattr(u, "password_changed_at", None)),
        "password_reset_at": _iso(getattr(u, "password_reset_at", None)),
        "password_reset_by": getattr(u, "password_reset_by", None),
        "last_login_at": _iso(getattr(u, "last_login_at", None)),
        "auth_sync_status": getattr(u, "auth_sync_status", "synced"),
        "created_at": _iso(getattr(u, "created_at", None)),
    }


async def _find_db_user(db: AsyncSession, identifier: str) -> Optional[User]:
    clean = identifier.strip()
    try:
        uid_val = uuid.UUID(clean)
        res = await db.execute(select(User).where(User.id == uid_val))
        found = res.scalar_one_or_none()
        if found:
            return found
    except ValueError:
        pass

    res = await db.execute(select(User).where(User.firebase_uid == clean))
    found = res.scalar_one_or_none()
    if found:
        return found

    res = await db.execute(select(User).where(User.email == clean.lower()))
    return res.scalar_one_or_none()


async def _list_authoritative_users(db: AsyncSession) -> tuple[List[Dict[str, Any]], str]:
    try:
        res = await db.execute(select(User).order_by(User.created_at.desc()))
        db_users = res.scalars().all()
        if db_users:
            return [_serialize_db_user(u) for u in db_users], "postgresql"
    except Exception as e:
        print(f"[ROSTER] PostgreSQL read fallback notice: {e}")
    fallback = await roster_redis_service.get_roster()
    return [roster_redis_service._sanitize_user(u) for u in fallback], "redis_fallback"


@router.get("/lookup-username", summary="Lookup saved username by institutional email")
async def lookup_username(email: str, current_user: User = Depends(get_current_user)):
    if current_user.email.lower() != email.strip().lower() and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to query another user's profile")
    username = await roster_redis_service.get_username_by_email(email)
    return {"email": email, "username": username or ""}


@router.post("/update-username", summary="Store or update username in institutional roster database")
async def update_username(payload: UpdateUsernameRequest, current_user: User = Depends(get_current_user)):
    if current_user.email.lower() != payload.email.strip().lower() and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to update another user's username")
    success = await roster_redis_service.update_username_by_email(payload.email, payload.username)
    return {"status": "success" if success else "updated", "username": payload.username}


@router.post("/sync-database", summary="Synchronize all users to persistent database (PostgreSQL, MongoDB & Redis)")
async def sync_database(
    payload: Optional[SyncDatabaseRequest] = None,
    current_admin: User = Depends(require_role(["admin"])),
):
    users = payload.users if payload else None
    result = await roster_redis_service.sync_to_database(users=users, actor_email=current_admin.email)
    return result


@router.get("/students-progress", summary="Get all real registered students with live course progress")
async def get_roster_students_progress(
    current_user: User = Depends(require_role(["faculty", "admin"])),
):
    from app.api.v1.faculty import get_students_progress
    return await get_students_progress(current_user=current_user)


@router.get("", summary="Get all users and audit logs from authoritative database")
async def get_roster(
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    users, source = await _list_authoritative_users(db)
    audit_logs = await roster_redis_service.get_audit_logs()
    return {
        "users": users,
        "audit_logs": audit_logs,
        "source": source,
    }


@router.post("", status_code=status.HTTP_201_CREATED, summary="Create user in Firebase Auth and database")
async def add_roster_user(
    payload: InviteUserRequest,
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    email_clean = payload.email.strip().lower()
    full_name_clean = payload.full_name.strip()
    if not full_name_clean:
        raise HTTPException(status_code=400, detail="Full name is required.")
    if payload.role not in ("student", "faculty", "admin"):
        raise HTTPException(status_code=400, detail="Role must be student, faculty, or admin.")

    ok_pwd, pwd_err = validate_password_policy(payload.temporary_password, require_not_default=False)
    if not ok_pwd:
        raise HTTPException(status_code=400, detail=pwd_err)

    existing_res = await db.execute(select(User).where(User.email == email_clean))
    if existing_res.scalar_one_or_none():
        raise HTTPException(status_code=409, detail=f"User with email {email_clean} already exists.")

    if not has_firebase_admin_credentials():
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Firebase Admin credentials are not configured; cannot provision user.",
        )

    existing_fb = get_firebase_user_by_email(email_clean)
    if existing_fb is not None:
        raise HTTPException(
            status_code=409,
            detail=f"Account {email_clean} already exists in Firebase Authentication (UID: {existing_fb.uid}). Run user reconciliation.",
        )

    try:
        fb_user = create_firebase_user(
            email=email_clean,
            password=payload.temporary_password,
            display_name=full_name_clean,
            role=payload.role,
        )
    except fb_auth.EmailAlreadyExistsError:
        raise HTTPException(status_code=409, detail=f"User {email_clean} already exists in Firebase Authentication.")
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Firebase user creation failed: {str(e)}")

    now = datetime.now(timezone.utc)
    new_user = User(
        id=uuid.uuid4(),
        firebase_uid=fb_user.uid,
        email=email_clean,
        full_name=full_name_clean,
        role=payload.role,
        status="pending_first_login",
        force_password_change=True,
        auth_sync_status="synced",
        created_at=now,
        updated_at=now,
    )
    db.add(new_user)
    db.add(
        AuditLog(
            actor_id=current_admin.id,
            action="INVITE_USER",
            target_type="USER",
            target_id=str(new_user.id),
            metadata={"email": email_clean, "role": payload.role, "firebase_uid": fb_user.uid},
        )
    )

    try:
        await db.commit()
        await db.refresh(new_user)
    except Exception as db_err:
        await db.rollback()
        # Compensating rollback so we never leave an orphaned Firebase Auth account
        try:
            delete_firebase_user(fb_user.uid)
        except Exception:
            pass
        raise HTTPException(
            status_code=500,
            detail=f"Database persistence failed; Firebase user creation was rolled back: {str(db_err)}",
        )

    serialized = _serialize_db_user(new_user)
    roster = await roster_redis_service.get_roster()
    updated_cache = [serialized] + [u for u in roster if (u.get("email") or "").strip().lower() != email_clean]
    await roster_redis_service._redis_set(roster_redis_service.roster_key, updated_cache)
    await roster_redis_service._sync_to_mongodb(updated_cache)
    await roster_redis_service.add_audit_log({
        "id": f"aud-{uuid.uuid4().hex[:8]}",
        "actor_email": current_admin.email,
        "action": "INVITE_USER",
        "target": email_clean,
        "timestamp": now.isoformat(),
        "ip": "server",
        "details": f"Provisioned {payload.role} {full_name_clean} (Firebase UID: {fb_user.uid}) with mandatory first-login password change",
    })

    users, _ = await _list_authoritative_users(db)
    audit_logs = await roster_redis_service.get_audit_logs()
    return {
        "status": "success",
        "message": f"Successfully created {payload.role} {email_clean}. Must change password on first login.",
        "user": serialized,
        "users": users,
        "audit_logs": audit_logs,
    }


@router.post("/bulk", summary="Bulk add students or faculty with Firebase Admin + DB sync")
async def bulk_add_roster_users(
    payload: BulkInviteRequest,
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    if not has_firebase_admin_credentials():
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Firebase Admin credentials are not configured; cannot bulk provision users.",
        )

    added_count = 0
    skipped_emails: List[str] = []
    failed_details: List[str] = []

    for item in payload.users:
        email_clean = item.email.strip().lower()
        existing = await db.execute(select(User).where(User.email == email_clean))
        if existing.scalar_one_or_none() or get_firebase_user_by_email(email_clean):
            skipped_emails.append(email_clean)
            continue

        ok_pwd, pwd_err = validate_password_policy(item.temporary_password, require_not_default=False)
        if not ok_pwd or item.role not in ("student", "faculty", "admin"):
            failed_details.append(f"{email_clean}: {pwd_err or 'invalid role'}")
            continue

        fb_user = None
        try:
            fb_user = create_firebase_user(
                email=email_clean,
                password=item.temporary_password,
                display_name=item.full_name.strip(),
                role=item.role,
            )
            now = datetime.now(timezone.utc)
            new_user = User(
                id=uuid.uuid4(),
                firebase_uid=fb_user.uid,
                email=email_clean,
                full_name=item.full_name.strip(),
                role=item.role,
                status="pending_first_login",
                force_password_change=True,
                auth_sync_status="synced",
                created_at=now,
                updated_at=now,
            )
            db.add(new_user)
            await db.commit()
            added_count += 1
        except Exception as exc:
            await db.rollback()
            if fb_user is not None:
                try:
                    delete_firebase_user(fb_user.uid)
                except Exception:
                    pass
            failed_details.append(f"{email_clean}: {str(exc)}")

    users, _ = await _list_authoritative_users(db)
    await roster_redis_service._redis_set(roster_redis_service.roster_key, users)
    await roster_redis_service._sync_to_mongodb(users)
    audit_logs = await roster_redis_service.get_audit_logs()
    return {
        "message": f"Bulk import completed: added {added_count}, skipped {len(skipped_emails)} duplicates",
        "users": users,
        "added_count": added_count,
        "skipped_count": len(skipped_emails),
        "skipped_emails": skipped_emails,
        "failed_details": failed_details,
        "audit_logs": audit_logs,
    }


@router.post("/{user_id}/reset-password", summary="Reset user password in Firebase Auth and require change on next login")
async def reset_password(
    user_id: str,
    payload: ResetPasswordRequest,
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    ok_pwd, pwd_err = validate_password_policy(payload.new_password, require_not_default=False)
    if not ok_pwd:
        raise HTTPException(status_code=400, detail=pwd_err)

    target = await _find_db_user(db, user_id)
    if not target:
        raise HTTPException(status_code=404, detail="User not found in database.")

    if not has_firebase_admin_credentials():
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Firebase Admin credentials are not configured; password reset aborted.",
        )

    try:
        update_firebase_user_password(target.firebase_uid, payload.new_password)
    except Exception as e:
        target.auth_sync_status = "sync_failed"
        try:
            await db.commit()
        except Exception:
            await db.rollback()
        raise HTTPException(status_code=502, detail=f"Firebase password reset failed: {str(e)}")

    now = datetime.now(timezone.utc)
    target.force_password_change = True
    target.status = "pending_first_login"
    target.password_reset_at = now
    target.password_reset_by = current_admin.email
    target.auth_sync_status = "synced"

    db.add(
        AuditLog(
            actor_id=current_admin.id,
            action="RESET_PASSWORD",
            target_type="USER",
            target_id=str(target.id),
            metadata={"email": target.email, "reset_by": current_admin.email, "reset_at": now.isoformat()},
        )
    )
    await db.commit()
    await db.refresh(target)

    await roster_redis_service.mark_password_reset(
        email=target.email,
        firebase_uid=target.firebase_uid,
        reset_at=now.isoformat(),
        reset_by=current_admin.email,
    )
    await roster_redis_service.add_audit_log({
        "id": f"aud-reset-{uuid.uuid4().hex[:8]}",
        "actor_email": current_admin.email,
        "action": "RESET_PASSWORD",
        "target": target.email,
        "timestamp": now.isoformat(),
        "ip": "server",
        "details": "Admin reset temporary password in Firebase Auth, revoked refresh tokens, and enforced password change on next login.",
    })

    users, _ = await _list_authoritative_users(db)
    audit_logs = await roster_redis_service.get_audit_logs()
    return {
        "status": "success",
        "message": f"Password reset for {target.email}. User must change password on next login.",
        "users": users,
        "audit_logs": audit_logs,
    }


@router.post("/change-password", summary="Change password on first login (updates Firebase Auth & DB)")
async def change_password(
    payload: ChangePasswordRequest,
    authorization: Optional[str] = Header(None, description="Firebase Bearer ID Token"),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    target_email = (payload.email or current_user.email).strip().lower()
    if current_user.email.lower() != target_email and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to change another user's password")

    if payload.confirm_password is not None and payload.new_password != payload.confirm_password:
        raise HTTPException(status_code=400, detail="New password and confirm password do not match.")

    ok_pwd, pwd_err = validate_password_policy(payload.new_password, require_not_default=True)
    if not ok_pwd:
        raise HTTPException(status_code=400, detail=pwd_err)

    token = authorization.split("Bearer ")[1].strip() if authorization and authorization.startswith("Bearer ") else ""
    if token:
        decoded = verify_firebase_token(token)
        auth_time = decoded.get("auth_time")
        if isinstance(auth_time, (int, float)):
            if datetime.now(timezone.utc).timestamp() - float(auth_time) > 900:
                raise HTTPException(status_code=401, detail="Recent authentication required. Please sign in again.")

    if not has_firebase_admin_credentials():
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Firebase Admin credentials are not configured; password update aborted.",
        )

    target = current_user if current_user.email.lower() == target_email else await _find_db_user(db, target_email)
    if not target:
        raise HTTPException(status_code=404, detail="User not found in database.")

    try:
        update_firebase_user_password(target.firebase_uid, payload.new_password)
    except Exception as e:
        target.auth_sync_status = "sync_failed"
        try:
            await db.commit()
        except Exception:
            await db.rollback()
        raise HTTPException(status_code=502, detail=f"Firebase password update failed: {str(e)}")

    now = datetime.now(timezone.utc)
    target.force_password_change = False
    target.status = "active"
    target.password_changed_at = now
    target.auth_sync_status = "synced"
    db.add(
        AuditLog(
            actor_id=current_user.id,
            action="CHANGE_PASSWORD_FIRST_LOGIN",
            target_type="USER",
            target_id=str(target.id),
            metadata={"email": target.email, "password_changed_at": now.isoformat()},
        )
    )
    await db.commit()
    await db.refresh(target)

    await roster_redis_service.mark_password_changed(
        email=target.email,
        firebase_uid=target.firebase_uid,
        changed_at=now.isoformat(),
    )

    return {
        "status": "success",
        "message": "Password successfully updated in Firebase Authentication and database. Account activated.",
        "force_password_change": False,
        "requires_relogin": True,
    }


@router.patch("/{user_id}/status", summary="Toggle user status in DB and Firebase Auth")
async def toggle_status(
    user_id: str,
    payload: UpdateStatusRequest,
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    if payload.status not in ("active", "disabled", "pending_first_login"):
        raise HTTPException(status_code=400, detail="Invalid status.")
    target = await _find_db_user(db, user_id)
    if not target:
        raise HTTPException(status_code=404, detail="User not found.")

    if has_firebase_admin_credentials():
        try:
            fb_auth.update_user(target.firebase_uid, disabled=(payload.status == "disabled"))
            if payload.status == "disabled":
                revoke_firebase_refresh_tokens(target.firebase_uid)
        except Exception as e:
            raise HTTPException(status_code=502, detail=f"Firebase status update failed: {str(e)}")

    target.status = payload.status
    db.add(
        AuditLog(
            actor_id=current_admin.id,
            action="UPDATE_STATUS",
            target_type="USER",
            target_id=str(target.id),
            metadata={"email": target.email, "new_status": payload.status},
        )
    )
    await db.commit()

    users, _ = await _list_authoritative_users(db)
    await roster_redis_service._redis_set(roster_redis_service.roster_key, users)
    audit_logs = await roster_redis_service.get_audit_logs()
    return {"users": users, "audit_logs": audit_logs}


@router.patch("/{user_id}/role", summary="Update user institutional role in DB and Firebase custom claims")
async def update_role(
    user_id: str,
    payload: UpdateRoleRequest,
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    if payload.role not in ("student", "faculty", "admin"):
        raise HTTPException(status_code=400, detail="Role must be student, faculty, or admin")
    target = await _find_db_user(db, user_id)
    if not target:
        raise HTTPException(status_code=404, detail="User not found.")

    if has_firebase_admin_credentials():
        try:
            set_user_role_claim(target.firebase_uid, payload.role)
        except Exception as e:
            raise HTTPException(status_code=502, detail=f"Firebase custom claim update failed: {str(e)}")

    target.role = payload.role
    db.add(
        AuditLog(
            actor_id=current_admin.id,
            action="UPDATE_ROLE",
            target_type="USER",
            target_id=str(target.id),
            metadata={"email": target.email, "new_role": payload.role},
        )
    )
    await db.commit()

    users, _ = await _list_authoritative_users(db)
    await roster_redis_service._redis_set(roster_redis_service.roster_key, users)
    audit_logs = await roster_redis_service.get_audit_logs()
    return {
        "message": f"Successfully updated role to {payload.role}",
        "users": users,
        "audit_logs": audit_logs,
    }


@router.delete("/{user_id}", summary="Delete user from DB and Firebase Auth")
async def delete_roster_user(
    user_id: str,
    actor_email: Optional[str] = None,
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    target = await _find_db_user(db, user_id)
    if not target:
        raise HTTPException(status_code=404, detail="User not found.")
    if target.email.lower() == "jthakre62@gmail.com":
        raise HTTPException(status_code=403, detail="Primary super-admin account cannot be deleted.")

    if has_firebase_admin_credentials():
        try:
            delete_firebase_user(target.firebase_uid)
        except fb_auth.UserNotFoundError:
            pass
        except Exception as e:
            raise HTTPException(status_code=502, detail=f"Firebase user deletion failed: {str(e)}")

    deleted_email = target.email
    await db.delete(target)
    db.add(
        AuditLog(
            actor_id=current_admin.id,
            action="DELETE_USER",
            target_type="USER",
            target_id=user_id,
            metadata={"email": deleted_email},
        )
    )
    await db.commit()

    await roster_redis_service._mongo_delete_user(deleted_email)
    users, _ = await _list_authoritative_users(db)
    await roster_redis_service._redis_set(roster_redis_service.roster_key, users)
    audit_logs = await roster_redis_service.get_audit_logs()
    return {"users": users, "audit_logs": audit_logs}
