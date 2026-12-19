import csv
import io
import time
import uuid
from collections import defaultdict
from datetime import datetime, timedelta, timezone
from typing import Any, Dict, List, Optional
from fastapi import APIRouter, Depends, File, Header, HTTPException, Query, Request, UploadFile, status
from pydantic import BaseModel, EmailStr
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from firebase_admin import auth as fb_auth

from app.api.deps import get_current_user, require_role
from app.core.autofill import (
    compute_initials,
    generate_unique_username,
    normalize_email,
    suggest_name_from_email,
)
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
from app.core.config import settings
from app.core.password_policy import validate_password_policy
from app.db.session import get_db
from app.models.subject import FacultySubjectAssignment, Subject, SubjectEnrolment
from app.models.user import AuditLog, PasswordResetRequest, User
from app.services.roster_redis_service import roster_redis_service

router = APIRouter(prefix="/admin/roster", tags=["Admin Roster"])

_ADMIN_MUTATION_RATE: Dict[str, List[float]] = defaultdict(list)


def _enforce_admin_rate_limit(admin_key: str, limit: int = 60, window_s: float = 60.0) -> None:
    now_ts = time.time()
    hits = [t for t in _ADMIN_MUTATION_RATE[admin_key] if now_ts - t < window_s]
    if len(hits) >= limit:
        raise HTTPException(status_code=429, detail="Admin operation rate limit exceeded. Please wait briefly.")
    hits.append(now_ts)
    _ADMIN_MUTATION_RATE[admin_key] = hits


class SuggestProfileRequest(BaseModel):
    email: str


class InviteUserRequest(BaseModel):
    email: EmailStr
    full_name: str
    username: Optional[str] = None
    role: str = "student"
    temporary_password: Optional[str] = None
    send_setup_link: bool = False
    enrollment_number: Optional[str] = None
    faculty_id: Optional[str] = None
    department: Optional[str] = None
    academic_year: Optional[str] = None
    semester: Optional[str] = None
    batch: Optional[str] = None
    designation: Optional[str] = None
    assigned_subject_ids: List[str] = []
    permissions: List[str] = []
    actor_email: Optional[str] = None


class EditUserProfileRequest(BaseModel):
    full_name: Optional[str] = None
    username: Optional[str] = None
    role: Optional[str] = None
    status: Optional[str] = None
    enrollment_number: Optional[str] = None
    faculty_id: Optional[str] = None
    department: Optional[str] = None
    academic_year: Optional[str] = None
    semester: Optional[str] = None
    batch: Optional[str] = None
    designation: Optional[str] = None
    assigned_subject_ids: Optional[List[str]] = None
    permissions: Optional[List[str]] = None


class UpdateStatusRequest(BaseModel):
    status: str
    actor_email: Optional[str] = None


class UpdateRoleRequest(BaseModel):
    role: str
    actor_email: Optional[str] = None


class ResetPasswordRequest(BaseModel):
    new_password: Optional[str] = None
    generate_setup_link: bool = False
    actor_email: Optional[str] = None


class ChangePasswordRequest(BaseModel):
    email: Optional[EmailStr] = None
    current_password: Optional[str] = None
    new_password: str
    confirm_password: Optional[str] = None


class UpdateUsernameRequest(BaseModel):
    email: str
    username: str


class BulkUserItem(BaseModel):
    email: EmailStr
    full_name: str
    username: Optional[str] = None
    role: str = "student"
    temporary_password: Optional[str] = None
    enrollment_number: Optional[str] = None
    faculty_id: Optional[str] = None
    department: Optional[str] = None
    academic_year: Optional[str] = None
    semester: Optional[str] = None
    batch: Optional[str] = None
    designation: Optional[str] = None
    assigned_subject_ids: List[str] = []


class BulkInviteRequest(BaseModel):
    users: List[BulkUserItem]
    actor_email: Optional[str] = None


class BulkActionRequest(BaseModel):
    user_ids: List[str]
    action: str  # "activate" | "disable" | "assign_courses"
    subject_ids: List[str] = []


class SyncDatabaseRequest(BaseModel):
    users: Optional[List[Dict[str, Any]]] = None
    actor_email: Optional[str] = None


def _iso(dt: Optional[datetime]) -> Optional[str]:
    return dt.isoformat() if dt else None


def _clean_opt(val: Optional[str]) -> Optional[str]:
    if val is None:
        return None
    s = val.strip()
    return s if s else None


def _serialize_db_user(u: User, assigned_subjects: Optional[List[str]] = None) -> Dict[str, Any]:
    must_change = bool(getattr(u, "force_password_change", False))
    full_name = getattr(u, "full_name", "") or ""
    return {
        "id": str(u.id),
        "firebase_uid": u.firebase_uid,
        "email": u.email,
        "full_name": full_name,
        "username": getattr(u, "username", None),
        "initials": compute_initials(full_name),
        "role": u.role,
        "status": u.status,
        "enrollment_number": getattr(u, "enrollment_number", None),
        "faculty_id": getattr(u, "faculty_id", None),
        "department": getattr(u, "department", None),
        "academic_year": getattr(u, "academic_year", None),
        "semester": getattr(u, "semester", None),
        "batch": getattr(u, "batch", None),
        "designation": getattr(u, "designation", None),
        "permissions": list(getattr(u, "permissions_json", None) or []),
        "assigned_subject_ids": list(assigned_subjects or []),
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


async def _sync_user_subjects(db: AsyncSession, user_obj: User, subject_ids: List[str]) -> None:
    clean_ids = [s.strip() for s in subject_ids if s and s.strip()]
    if user_obj.role == "student":
        existing_res = await db.execute(select(SubjectEnrolment).where(SubjectEnrolment.user_id == user_obj.id))
        existing = {e.subject_id: e for e in existing_res.scalars().all()}
        for sid, row in existing.items():
            if sid not in clean_ids:
                await db.delete(row)
        for sid in clean_ids:
            if sid not in existing:
                db.add(SubjectEnrolment(user_id=user_obj.id, subject_id=sid, status="active"))
    elif user_obj.role == "faculty":
        existing_res = await db.execute(
            select(FacultySubjectAssignment).where(FacultySubjectAssignment.user_id == user_obj.id)
        )
        existing = {a.subject_id: a for a in existing_res.scalars().all()}
        for sid, row in existing.items():
            if sid not in clean_ids:
                await db.delete(row)
        for sid in clean_ids:
            if sid not in existing:
                db.add(FacultySubjectAssignment(user_id=user_obj.id, subject_id=sid))


async def _get_user_subject_map(db: AsyncSession) -> Dict[str, List[str]]:
    mapping: Dict[str, List[str]] = defaultdict(list)
    try:
        enrol_res = await db.execute(select(SubjectEnrolment))
        for e in enrol_res.scalars().all():
            mapping[str(e.user_id)].append(e.subject_id)
        fac_res = await db.execute(select(FacultySubjectAssignment))
        for a in fac_res.scalars().all():
            if a.subject_id not in mapping[str(a.user_id)]:
                mapping[str(a.user_id)].append(a.subject_id)
    except Exception:
        pass
    return mapping


async def _list_authoritative_users(db: AsyncSession) -> tuple[List[Dict[str, Any]], str]:
    try:
        res = await db.execute(select(User).order_by(User.created_at.desc()))
        db_users = res.scalars().all()
        subj_map = await _get_user_subject_map(db)
        return [_serialize_db_user(u, subj_map.get(str(u.id), [])) for u in db_users], "postgresql"
    except Exception as e:
        print(f"[ROSTER] PostgreSQL read fallback notice: {e}")
    fallback = await roster_redis_service.get_roster()
    return [roster_redis_service._sanitize_user(u) for u in fallback], "redis_fallback"


async def _list_subjects_safe(db: AsyncSession) -> List[Dict[str, Any]]:
    try:
        res = await db.execute(select(Subject).where(Subject.is_active == True))  # noqa: E712
        return [
            {"id": s.id, "short_name": s.short_name, "name": s.name, "course_code": s.course_code}
            for s in res.scalars().all()
        ]
    except Exception:
        return []


@router.post("/suggest-profile", summary="Intelligent autofill for full name, username, and initials")
async def suggest_profile(
    payload: SuggestProfileRequest,
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    norm_email = normalize_email(payload.email)
    if not norm_email or "@" not in norm_email:
        raise HTTPException(status_code=400, detail="Valid email address required for suggestion.")

    existing_usernames: List[str] = []
    source = "email_heuristic"
    suggested_name = suggest_name_from_email(norm_email)
    exists_in_db = False

    try:
        all_users = (await db.execute(select(User))).scalars().all()
        for u in all_users:
            if getattr(u, "username", None):
                existing_usernames.append(u.username)
            if (u.email or "").strip().lower() == norm_email:
                exists_in_db = True
                if u.full_name:
                    suggested_name = u.full_name
                    source = "postgresql_roster"
    except Exception:
        pass

    if source == "email_heuristic":
        roster_name = await roster_redis_service.get_username_by_email(norm_email)
        if roster_name:
            suggested_name = roster_name
            source = "verified_roster"

    suggested_username = generate_unique_username(suggested_name, norm_email, existing_usernames)
    return {
        "normalized_email": norm_email,
        "suggested_full_name": suggested_name,
        "suggested_username": suggested_username,
        "initials": compute_initials(suggested_name),
        "source": source,
        "exists_in_db": exists_in_db,
    }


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
    return await roster_redis_service.sync_to_database(users=users, actor_email=current_admin.email)


@router.get("/students-progress", summary="Get all real registered students with live course progress")
async def get_roster_students_progress(
    current_user: User = Depends(require_role(["faculty", "admin"])),
):
    from app.api.v1.faculty import get_students_progress
    return await get_students_progress(current_user=current_user)


@router.get("/reset-requests", summary="List forgot-password reset requests for admin review")
async def list_password_reset_requests(
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    res = await db.execute(select(PasswordResetRequest).order_by(PasswordResetRequest.requested_at.desc()))
    reqs = res.scalars().all()
    return {
        "requests": [
            {
                "id": str(r.id),
                "email": r.email,
                "user_id": str(r.user_id) if r.user_id else None,
                "status": r.status,
                "requested_ip": r.requested_ip,
                "requested_at": _iso(r.requested_at),
                "resolved_at": _iso(r.resolved_at),
                "resolved_by": r.resolved_by,
                "notes": r.notes,
            }
            for r in reqs
        ]
    }


@router.post("/reset-requests/{request_id}/reject", summary="Reject a pending password reset request")
async def reject_password_reset_request(
    request_id: str,
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    try:
        req_uuid = uuid.UUID(request_id)
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid request ID.")
    res = await db.execute(select(PasswordResetRequest).where(PasswordResetRequest.id == req_uuid))
    req_row = res.scalar_one_or_none()
    if not req_row:
        raise HTTPException(status_code=404, detail="Password reset request not found.")
    now = datetime.now(timezone.utc)
    req_row.status = "rejected"
    req_row.resolved_at = now
    req_row.resolved_by = current_admin.firebase_uid
    db.add(
        AuditLog(
            actor_id=current_admin.id,
            action="REJECT_PASSWORD_RESET",
            target_type="PASSWORD_RESET_REQUEST",
            target_id=str(req_row.id),
            metadata={"email": req_row.email, "rejected_by_uid": current_admin.firebase_uid},
        )
    )
    await db.commit()
    return {"status": "success", "message": f"Rejected password reset request for {req_row.email}."}


@router.get("", summary="Get users with search, filtering, sorting, and pagination")
async def get_roster(
    search: Optional[str] = Query(None),
    role: Optional[str] = Query(None),
    department: Optional[str] = Query(None),
    batch: Optional[str] = Query(None),
    course: Optional[str] = Query(None),
    status_filter: Optional[str] = Query(None, alias="status"),
    sort_by: str = Query("created_at"),
    sort_dir: str = Query("desc"),
    page: int = Query(1, ge=1),
    limit: int = Query(100, ge=1, le=500),
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    users, source = await _list_authoritative_users(db)

    if search:
        q = search.strip().lower()
        users = [
            u for u in users
            if q in (u.get("full_name") or "").lower()
            or q in (u.get("email") or "").lower()
            or q in (u.get("username") or "").lower()
            or q in (u.get("enrollment_number") or "").lower()
            or q in (u.get("faculty_id") or "").lower()
        ]
    if role and role != "all":
        users = [u for u in users if u.get("role") == role]
    if department and department != "all":
        users = [u for u in users if (u.get("department") or "").lower() == department.strip().lower()]
    if batch and batch != "all":
        users = [u for u in users if (u.get("batch") or "").lower() == batch.strip().lower()]
    if course and course != "all":
        users = [u for u in users if course in (u.get("assigned_subject_ids") or [])]
    if status_filter and status_filter != "all":
        users = [u for u in users if u.get("status") == status_filter]

    reverse = sort_dir.lower() != "asc"
    valid_sort_keys = {"full_name", "email", "role", "status", "created_at", "last_login_at"}
    s_key = sort_by if sort_by in valid_sort_keys else "created_at"
    users.sort(key=lambda u: str(u.get(s_key) or "").lower(), reverse=reverse)

    total = len(users)
    start = (page - 1) * limit
    paged = users[start : start + limit]

    audit_logs = await roster_redis_service.get_audit_logs()
    subjects = await _list_subjects_safe(db)
    return {
        "users": paged,
        "total": total,
        "page": page,
        "limit": limit,
        "subjects": subjects,
        "audit_logs": audit_logs,
        "source": source,
    }


async def _provision_single_user(
    db: AsyncSession,
    admin_user: User,
    *,
    email_clean: str,
    full_name_clean: str,
    username_clean: Optional[str],
    role: str,
    temp_password: Optional[str],
    send_setup_link: bool = False,
    enrollment_number: Optional[str] = None,
    faculty_id: Optional[str] = None,
    department: Optional[str] = None,
    academic_year: Optional[str] = None,
    semester: Optional[str] = None,
    batch: Optional[str] = None,
    designation: Optional[str] = None,
    assigned_subject_ids: Optional[List[str]] = None,
    permissions: Optional[List[str]] = None,
) -> tuple[User, str, Optional[str]]:
    if not full_name_clean:
        raise ValueError("Full name is required.")
    if role not in ("student", "faculty", "admin"):
        raise ValueError("Role must be student, faculty, or admin.")

    chosen_pwd = (temp_password or "").strip() or settings.INITIAL_TEMPORARY_PASSWORD
    ok_pwd, pwd_err = validate_password_policy(chosen_pwd, require_not_default=False)
    if not ok_pwd:
        raise ValueError(pwd_err)

    existing_res = await db.execute(select(User).where(User.email == email_clean))
    if existing_res.scalar_one_or_none():
        raise FileExistsError(f"User with email {email_clean} already exists.")

    if enrollment_number:
        enr_res = await db.execute(select(User).where(User.enrollment_number == enrollment_number))
        if enr_res.scalar_one_or_none():
            raise FileExistsError(f"Enrollment number {enrollment_number} is already assigned.")
    if faculty_id:
        fid_res = await db.execute(select(User).where(User.faculty_id == faculty_id))
        if fid_res.scalar_one_or_none():
            raise FileExistsError(f"Faculty ID {faculty_id} is already assigned.")

    if not has_firebase_admin_credentials():
        raise RuntimeError("Firebase Admin credentials are not configured; cannot provision user.")

    existing_fb = get_firebase_user_by_email(email_clean)
    if existing_fb is not None:
        raise FileExistsError(f"Account {email_clean} already exists in Firebase Authentication (UID: {existing_fb.uid}).")

    all_usernames = [u.username for u in (await db.execute(select(User))).scalars().all() if getattr(u, "username", None)]
    final_username = username_clean or generate_unique_username(full_name_clean, email_clean, all_usernames)

    fb_user = create_firebase_user(
        email=email_clean,
        password=chosen_pwd,
        display_name=full_name_clean,
        role=role,
    )

    now = datetime.now(timezone.utc)
    new_user = User(
        id=uuid.uuid4(),
        firebase_uid=fb_user.uid,
        email=email_clean,
        full_name=full_name_clean,
        username=final_username,
        role=role,
        status="pending_first_login",
        enrollment_number=_clean_opt(enrollment_number),
        faculty_id=_clean_opt(faculty_id),
        department=_clean_opt(department),
        academic_year=_clean_opt(academic_year),
        semester=_clean_opt(semester),
        batch=_clean_opt(batch),
        designation=_clean_opt(designation),
        permissions_json=list(permissions or []),
        force_password_change=True,
        auth_sync_status="synced",
        created_at=now,
        updated_at=now,
    )
    db.add(new_user)
    await db.flush()

    if assigned_subject_ids:
        await _sync_user_subjects(db, new_user, assigned_subject_ids)

    db.add(
        AuditLog(
            actor_id=admin_user.id,
            action="INVITE_USER",
            target_type="USER",
            target_id=str(new_user.id),
            metadata={"email": email_clean, "role": role, "firebase_uid": fb_user.uid},
        )
    )

    try:
        await db.commit()
        await db.refresh(new_user)
    except Exception as db_err:
        await db.rollback()
        try:
            delete_firebase_user(fb_user.uid)
        except Exception:
            pass
        raise RuntimeError(f"Database persistence failed; Firebase user rolled back: {str(db_err)}")

    setup_link = None
    if send_setup_link:
        try:
            setup_link = fb_auth.generate_password_reset_link(email_clean)
        except Exception:
            setup_link = None

    return new_user, chosen_pwd, setup_link


@router.post("", status_code=status.HTTP_201_CREATED, summary="Create role-based user in Firebase Auth and database")
async def add_roster_user(
    payload: InviteUserRequest,
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    _enforce_admin_rate_limit(f"invite:{current_admin.firebase_uid}", limit=30)
    email_clean = normalize_email(payload.email)

    try:
        new_user, issued_pwd, setup_link = await _provision_single_user(
            db,
            current_admin,
            email_clean=email_clean,
            full_name_clean=payload.full_name.strip(),
            username_clean=_clean_opt(payload.username),
            role=payload.role,
            temp_password=payload.temporary_password,
            send_setup_link=payload.send_setup_link,
            enrollment_number=payload.enrollment_number,
            faculty_id=payload.faculty_id,
            department=payload.department,
            academic_year=payload.academic_year,
            semester=payload.semester,
            batch=payload.batch,
            designation=payload.designation,
            assigned_subject_ids=payload.assigned_subject_ids,
            permissions=payload.permissions,
        )
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except FileExistsError as fe:
        raise HTTPException(status_code=409, detail=str(fe))
    except RuntimeError as re_err:
        code = 503 if "credentials are not configured" in str(re_err) else 500
        raise HTTPException(status_code=code, detail=str(re_err))
    except fb_auth.EmailAlreadyExistsError:
        raise HTTPException(status_code=409, detail=f"User {email_clean} already exists in Firebase Authentication.")
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Firebase user creation failed: {str(e)}")

    users, _ = await _list_authoritative_users(db)
    await roster_redis_service._redis_set(roster_redis_service.roster_key, users)
    await roster_redis_service._sync_to_mongodb(users)
    await roster_redis_service.add_audit_log({
        "id": f"aud-{uuid.uuid4().hex[:8]}",
        "actor_email": current_admin.email,
        "action": "INVITE_USER",
        "target": email_clean,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "ip": "server",
        "details": f"Provisioned {payload.role} {new_user.full_name} (Firebase UID: {new_user.firebase_uid})",
    })

    serialized = _serialize_db_user(new_user, payload.assigned_subject_ids)
    audit_logs = await roster_redis_service.get_audit_logs()
    return {
        "status": "success",
        "message": f"Successfully created {payload.role} {email_clean}. Must change password on first login.",
        "setup_link": setup_link,
        "user": serialized,
        "users": users,
        "audit_logs": audit_logs,
    }


@router.patch("/{user_id}", summary="Edit user profile, role metadata, and course/subject assignments")
async def edit_user_profile(
    user_id: str,
    payload: EditUserProfileRequest,
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    _enforce_admin_rate_limit(f"edit:{current_admin.firebase_uid}", limit=60)
    target = await _find_db_user(db, user_id)
    if not target:
        raise HTTPException(status_code=404, detail="User not found.")

    if payload.full_name is not None and payload.full_name.strip():
        target.full_name = payload.full_name.strip()
    if payload.username is not None:
        target.username = _clean_opt(payload.username)
    if payload.role is not None and payload.role in ("student", "faculty", "admin"):
        if target.email.lower() in ("jthakre62@gmail.com", "aryagawate5@gmail.com") and payload.role != "admin":
            raise HTTPException(status_code=403, detail="Primary Super-Administrator role cannot be demoted.")
        target.role = payload.role
        if has_firebase_admin_credentials():
            set_user_role_claim(target.firebase_uid, payload.role)
    if payload.status is not None and payload.status.lower() in (
        "active",
        "disabled",
        "pending_first_login",
        "pending_password_change",
        "pending_activation",
        "rejected",
    ):
        norm_status = payload.status.lower()
        if norm_status == "active" and target.force_password_change and target.password_changed_at is None:
            norm_status = "pending_first_login"
        target.status = norm_status
        if has_firebase_admin_credentials():
            try:
                fb_record = fb_auth.get_user(target.firebase_uid) if target.firebase_uid else None
            except Exception:
                fb_record = None
            if fb_record is None:
                try:
                    fb_record = fb_auth.get_user_by_email(target.email)
                    target.firebase_uid = fb_record.uid
                except Exception:
                    fb_record = create_firebase_user(
                        target.email,
                        settings.INITIAL_TEMPORARY_PASSWORD,
                        display_name=target.full_name,
                        role=target.role,
                    )
                    target.firebase_uid = fb_record.uid
            is_fb_disabled = norm_status in ("disabled", "rejected", "pending_activation")
            fb_auth.update_user(target.firebase_uid, disabled=is_fb_disabled)
            set_user_role_claim(target.firebase_uid, target.role)
            if is_fb_disabled:
                revoke_firebase_refresh_tokens(target.firebase_uid)
            target.auth_sync_status = "synced"
    for field in ("enrollment_number", "faculty_id", "department", "academic_year", "semester", "batch", "designation"):
        val = getattr(payload, field)
        if val is not None:
            setattr(target, field, _clean_opt(val))
    if payload.permissions is not None:
        target.permissions_json = list(payload.permissions)

    if payload.assigned_subject_ids is not None:
        await _sync_user_subjects(db, target, payload.assigned_subject_ids)

    db.add(
        AuditLog(
            actor_id=current_admin.id,
            action="UPDATE_PROFILE",
            target_type="USER",
            target_id=str(target.id),
            metadata={"email": target.email, "role": target.role},
        )
    )
    await db.commit()

    users, _ = await _list_authoritative_users(db)
    await roster_redis_service._redis_set(roster_redis_service.roster_key, users)
    audit_logs = await roster_redis_service.get_audit_logs()
    return {"status": "success", "users": users, "audit_logs": audit_logs}


def _map_spreadsheet_headers(headers: List[str]) -> Dict[str, int]:
    aliases = {
        "email": {"email", "e-mail", "mail", "institutional email"},
        "full_name": {"full_name", "fullname", "name", "student name", "faculty name"},
        "role": {"role", "user role", "type"},
        "enrollment_number": {"enrollment_number", "enrollment", "enroll", "roll", "roll_no", "roll number"},
        "faculty_id": {"faculty_id", "emp_id", "employee_id", "staff_id"},
        "department": {"department", "dept", "branch"},
        "academic_year": {"academic_year", "year"},
        "semester": {"semester", "sem"},
        "batch": {"batch", "section", "division"},
        "designation": {"designation", "title"},
        "courses": {"courses", "subjects", "assigned_courses", "assigned_subject_ids"},
    }
    col_map: Dict[str, int] = {}
    for idx, raw in enumerate(headers):
        norm = str(raw or "").strip().lower().replace("-", "_")
        for canonical, keys in aliases.items():
            if norm in keys and canonical not in col_map:
                col_map[canonical] = idx
    return col_map


@router.post("/bulk-preview", summary="Parse CSV or XLSX and return editable preview with autofill & duplicate checks")
async def bulk_preview(
    file: UploadFile = File(...),
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    content = await file.read()
    filename = (file.filename or "").lower()
    raw_rows: List[List[str]] = []

    if filename.endswith(".xlsx"):
        import openpyxl
        wb = openpyxl.load_workbook(io.BytesIO(content), read_only=True, data_only=True)
        ws = wb.active
        for row in ws.iter_rows(values_only=True):
            raw_rows.append([str(c).strip() if c is not None else "" for c in row])
    else:
        decoded = content.decode("utf-8-sig", errors="replace")
        reader = csv.reader(io.StringIO(decoded))
        for row in reader:
            raw_rows.append([str(c).strip() for c in row])

    raw_rows = [r for r in raw_rows if any(c for c in r)]
    if not raw_rows:
        raise HTTPException(status_code=400, detail="Uploaded file contains no rows.")

    col_map = _map_spreadsheet_headers(raw_rows[0])
    start_idx = 1 if col_map else 0
    if not col_map:
        col_map = {"email": 0, "full_name": 1, "role": 2}

    existing_emails: set[str] = set()
    try:
        existing_emails = {(u.email or "").strip().lower() for u in (await db.execute(select(User))).scalars().all()}
    except Exception:
        pass

    seen_in_file: set[str] = set()
    preview_rows: List[Dict[str, Any]] = []

    def _cell(row: List[str], key: str) -> str:
        idx = col_map.get(key)
        return row[idx].strip() if idx is not None and idx < len(row) else ""

    for idx, row in enumerate(raw_rows[start_idx:], start=1):
        em = normalize_email(_cell(row, "email"))
        name_raw = _cell(row, "full_name")
        role_raw = _cell(row, "role").lower() or "student"
        role_val = role_raw if role_raw in ("student", "faculty", "admin") else "student"
        suggested_name = name_raw or (suggest_name_from_email(em) if "@" in em else "")
        courses_raw = _cell(row, "courses")
        courses = [c.strip() for c in courses_raw.replace(";", ",").split(",") if c.strip()] if courses_raw else []

        errors: List[str] = []
        if not em or "@" not in em or "." not in em.split("@")[-1]:
            errors.append("Invalid email")
        elif em in existing_emails:
            errors.append("Already exists in database")
        elif em in seen_in_file:
            errors.append("Duplicate in file")
        seen_in_file.add(em)

        preview_rows.append({
            "row_index": idx,
            "email": em,
            "full_name": suggested_name,
            "name_suggested": not bool(name_raw),
            "role": role_val,
            "enrollment_number": _cell(row, "enrollment_number"),
            "faculty_id": _cell(row, "faculty_id"),
            "department": _cell(row, "department"),
            "academic_year": _cell(row, "academic_year"),
            "semester": _cell(row, "semester"),
            "batch": _cell(row, "batch"),
            "designation": _cell(row, "designation"),
            "assigned_subject_ids": courses,
            "valid": len(errors) == 0,
            "errors": errors,
        })

    return {
        "rows": preview_rows,
        "detected_columns": col_map,
        "total": len(preview_rows),
        "valid_count": sum(1 for r in preview_rows if r["valid"]),
        "invalid_count": sum(1 for r in preview_rows if not r["valid"]),
    }


@router.post("/bulk", summary="Bulk add users with individual success/failure results for safe retry")
async def bulk_add_roster_users(
    payload: BulkInviteRequest,
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    _enforce_admin_rate_limit(f"bulk:{current_admin.firebase_uid}", limit=20)
    if not has_firebase_admin_credentials():
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Firebase Admin credentials are not configured; cannot bulk provision users.",
        )

    succeeded: List[Dict[str, Any]] = []
    failed: List[Dict[str, Any]] = []
    skipped_emails: List[str] = []

    for idx, item in enumerate(payload.users, start=1):
        email_clean = normalize_email(item.email)
        try:
            new_user, issued_pwd, _ = await _provision_single_user(
                db,
                current_admin,
                email_clean=email_clean,
                full_name_clean=item.full_name.strip(),
                username_clean=_clean_opt(item.username),
                role=item.role,
                temp_password=item.temporary_password,
                enrollment_number=item.enrollment_number,
                faculty_id=item.faculty_id,
                department=item.department,
                academic_year=item.academic_year,
                semester=item.semester,
                batch=item.batch,
                designation=item.designation,
                assigned_subject_ids=item.assigned_subject_ids,
            )
            succeeded.append({
                "row_index": idx,
                "email": email_clean,
                "firebase_uid": new_user.firebase_uid,
            })
        except FileExistsError:
            skipped_emails.append(email_clean)
        except Exception as exc:
            failed.append({
                "row_index": idx,
                "email": email_clean,
                "error": str(exc),
                "row_data": item.model_dump(),
            })

    users, _ = await _list_authoritative_users(db)
    await roster_redis_service._redis_set(roster_redis_service.roster_key, users)
    await roster_redis_service._sync_to_mongodb(users)
    audit_logs = await roster_redis_service.get_audit_logs()
    return {
        "message": f"Bulk import completed: added {len(succeeded)}, skipped {len(skipped_emails)} duplicates, failed {len(failed)}.",
        "users": users,
        "added_count": len(succeeded),
        "skipped_count": len(skipped_emails),
        "skipped_emails": skipped_emails,
        "succeeded": succeeded,
        "failed": failed,
        "audit_logs": audit_logs,
    }


@router.post("/bulk-action", summary="Bulk activate, disable, or assign courses to selected users")
async def bulk_user_action(
    payload: BulkActionRequest,
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    _enforce_admin_rate_limit(f"bulk-action:{current_admin.firebase_uid}", limit=30)
    if payload.action not in ("activate", "disable", "assign_courses"):
        raise HTTPException(status_code=400, detail="Unsupported bulk action.")

    affected = 0
    for uid in payload.user_ids:
        target = await _find_db_user(db, uid)
        if not target:
            continue
        if payload.action == "activate":
            target.status = "pending_first_login" if target.force_password_change else "active"
            if has_firebase_admin_credentials():
                fb_auth.update_user(target.firebase_uid, disabled=False)
            affected += 1
        elif payload.action == "disable":
            if target.email.lower() in ("jthakre62@gmail.com", "aryagawate5@gmail.com"):
                continue
            target.status = "disabled"
            if has_firebase_admin_credentials():
                fb_auth.update_user(target.firebase_uid, disabled=True)
                revoke_firebase_refresh_tokens(target.firebase_uid)
            affected += 1
        elif payload.action == "assign_courses":
            await _sync_user_subjects(db, target, payload.subject_ids)
            affected += 1

    db.add(
        AuditLog(
            actor_id=current_admin.id,
            action=f"BULK_{payload.action.upper()}",
            target_type="BATCH",
            target_id=f"{affected}_users",
            metadata={"action": payload.action, "subject_ids": payload.subject_ids},
        )
    )
    await db.commit()

    users, _ = await _list_authoritative_users(db)
    await roster_redis_service._redis_set(roster_redis_service.roster_key, users)
    audit_logs = await roster_redis_service.get_audit_logs()
    return {"status": "success", "affected_count": affected, "users": users, "audit_logs": audit_logs}


@router.post("/{user_id}/reset-password", summary="Issue unique temporary password in Firebase Auth and require change on next login")
async def reset_password(
    user_id: str,
    payload: Optional[ResetPasswordRequest] = None,
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    _enforce_admin_rate_limit(f"reset:{current_admin.firebase_uid}", limit=30)
    raw_temp = (payload.new_password or "").strip() if payload else ""
    temp_password = raw_temp or settings.INITIAL_TEMPORARY_PASSWORD
    ok_pwd, pwd_err = validate_password_policy(temp_password, require_not_default=False)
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
        update_firebase_user_password(target.firebase_uid, temp_password)
    except Exception as e:
        target.auth_sync_status = "sync_failed"
        try:
            await db.commit()
        except Exception:
            await db.rollback()
        raise HTTPException(status_code=502, detail=f"Firebase password reset failed: {str(e)}")

    setup_link = None
    if payload and payload.generate_setup_link:
        try:
            setup_link = fb_auth.generate_password_reset_link(target.email)
        except Exception:
            setup_link = None

    now = datetime.now(timezone.utc)
    target.force_password_change = True
    target.status = "pending_password_change"
    target.password_reset_at = now
    target.password_reset_by = current_admin.firebase_uid
    target.auth_sync_status = "synced"

    pending_reqs = await db.execute(
        select(PasswordResetRequest).where(
            PasswordResetRequest.email == target.email.lower(),
            PasswordResetRequest.status == "pending",
        )
    )
    for req_row in pending_reqs.scalars().all():
        req_row.status = "resolved"
        req_row.resolved_at = now
        req_row.resolved_by = current_admin.firebase_uid

    db.add(
        AuditLog(
            actor_id=current_admin.id,
            action="RESET_PASSWORD",
            target_type="USER",
            target_id=str(target.id),
            metadata={"email": target.email, "reset_by_uid": current_admin.firebase_uid, "reset_at": now.isoformat()},
        )
    )
    try:
        await db.commit()
        await db.refresh(target)
    except Exception as db_err:
        await db.rollback()
        raise HTTPException(status_code=500, detail=f"Database update failed after Firebase reset: {str(db_err)}")

    await roster_redis_service.mark_password_reset(
        email=target.email,
        firebase_uid=target.firebase_uid,
        reset_at=now.isoformat(),
        reset_by=current_admin.firebase_uid,
    )
    await roster_redis_service.add_audit_log({
        "id": f"aud-reset-{uuid.uuid4().hex[:8]}",
        "actor_email": current_admin.email,
        "action": "RESET_PASSWORD",
        "target": target.email,
        "timestamp": now.isoformat(),
        "ip": "server",
        "details": "Admin issued unique one-time temporary password in Firebase Auth, revoked sessions, and enforced password change.",
    })

    users, _ = await _list_authoritative_users(db)
    audit_logs = await roster_redis_service.get_audit_logs()
    return {
        "status": "success",
        "message": f"Password reset for {target.email} to configured initial temporary password. Existing sessions revoked; user must change password on next login.",
        "setup_link": setup_link,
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

    if payload.current_password and payload.current_password == payload.new_password:
        raise HTTPException(status_code=400, detail="New password must be different from your temporary password.")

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
    if payload.status not in ("active", "disabled", "pending_first_login", "pending_password_change"):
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
