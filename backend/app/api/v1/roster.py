from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, EmailStr
from typing import Optional, List, Dict, Any
from app.services.roster_redis_service import roster_redis_service
from app.api.deps import get_current_user, require_role
from app.models.user import User

router = APIRouter(prefix="/admin/roster", tags=["Admin Roster (Redis Persisted)"])


class InviteUserRequest(BaseModel):
    email: EmailStr
    full_name: str
    role: str = "student"
    temporary_password: Optional[str] = "Feat@123"
    actor_email: Optional[str] = "jthakre62@gmail.com"


class UpdateStatusRequest(BaseModel):
    status: str
    actor_email: Optional[str] = "jthakre62@gmail.com"


class UpdateRoleRequest(BaseModel):
    role: str
    actor_email: Optional[str] = "jthakre62@gmail.com"


class ResetPasswordRequest(BaseModel):
    new_password: str = "Feat@123"
    actor_email: Optional[str] = "jthakre62@gmail.com"


class ChangePasswordRequest(BaseModel):
    email: EmailStr
    new_password: str


class UpdateUsernameRequest(BaseModel):
    email: str
    username: str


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


class SyncDatabaseRequest(BaseModel):
    users: Optional[List[Dict[str, Any]]] = None
    actor_email: Optional[str] = "jthakre62@gmail.com"


@router.post("/sync-database", summary="Synchronize all users to persistent database (PostgreSQL, MongoDB & Redis)")
async def sync_database(
    payload: Optional[SyncDatabaseRequest] = None,
    current_admin: User = Depends(require_role(["admin"])),
):
    users = payload.users if payload else None
    actor_email = current_admin.email
    result = await roster_redis_service.sync_to_database(users=users, actor_email=actor_email)
    return result


@router.get("/students-progress", summary="Get all real registered students with live course progress")
async def get_roster_students_progress(
    current_user: User = Depends(require_role(["faculty", "admin"])),
):
    from app.api.v1.faculty import get_students_progress
    return await get_students_progress(current_user=current_user)


@router.get("", summary="Get all students, faculty, and admins from Redis cache")
async def get_roster(current_admin: User = Depends(require_role(["admin"]))):
    users = await roster_redis_service.get_roster()
    audit_logs = await roster_redis_service.get_audit_logs()
    return {
        "users": users,
        "audit_logs": audit_logs,
        "source": "upstash_redis"
    }


class BulkUserItem(BaseModel):
    email: EmailStr
    full_name: str
    role: str = "student"
    temporary_password: Optional[str] = "Feat@123"


class BulkInviteRequest(BaseModel):
    users: List[BulkUserItem]
    actor_email: Optional[str] = "jthakre62@gmail.com"


@router.post("", summary="Add new student or faculty with direct active access")
async def add_roster_user(
    payload: InviteUserRequest,
    current_admin: User = Depends(require_role(["admin"])),
):
    new_user = {
        "id": f"u-{int(id(payload))}",
        "email": payload.email,
        "full_name": payload.full_name,
        "role": payload.role,
        "status": "active",
        "temporary_password": payload.temporary_password or "Feat@123",
        "force_password_change": False,
        "created_at": "2026-10-30T00:00:00Z"
    }
    updated_roster = await roster_redis_service.add_user(new_user, actor_email=payload.actor_email)
    audit_logs = await roster_redis_service.get_audit_logs()
    return {
        "message": f"Successfully added {payload.role} {payload.email} with direct active access",
        "users": updated_roster,
        "audit_logs": audit_logs
    }


@router.post("/bulk", summary="Bulk add students or faculty with duplicate removal")
async def bulk_add_roster_users(
    payload: BulkInviteRequest,
    current_admin: User = Depends(require_role(["admin"])),
):
    new_user_dicts = [
        {
            "id": f"u-{i}-{int(id(u))}",
            "email": u.email,
            "full_name": u.full_name,
            "role": u.role,
            "status": "active",
            "temporary_password": u.temporary_password or "Feat@123",
            "force_password_change": False,
            "created_at": "2026-10-30T00:00:00Z"
        }
        for i, u in enumerate(payload.users)
    ]
    res = await roster_redis_service.bulk_add_users(new_user_dicts, actor_email=payload.actor_email)
    audit_logs = await roster_redis_service.get_audit_logs()
    return {
        "message": f"Bulk import completed: added {res['added_count']} new active users, skipped {res['skipped_count']} duplicates",
        "users": res["roster"],
        "added_count": res["added_count"],
        "skipped_count": res["skipped_count"],
        "skipped_emails": res["skipped_emails"],
        "audit_logs": audit_logs
    }


@router.post("/{user_id}/reset-password", summary="Reset user password back to Feat@123")
async def reset_password(
    user_id: str,
    payload: ResetPasswordRequest,
    current_admin: User = Depends(require_role(["admin"])),
):
    updated = await roster_redis_service.reset_user_password(
        user_id,
        new_password=payload.new_password,
        actor_email=payload.actor_email
    )
    audit_logs = await roster_redis_service.get_audit_logs()
    return {
        "message": f"Password reset to {payload.new_password} for user",
        "users": updated,
        "audit_logs": audit_logs
    }


@router.post("/change-password", summary="Change password on first login")
async def change_password(
    payload: ChangePasswordRequest,
    current_user: User = Depends(get_current_user),
):
    if current_user.email.lower() != payload.email.strip().lower() and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to change another user's password")
    success = await roster_redis_service.change_user_password(
        email=payload.email,
        new_password=payload.new_password
    )
    if not success:
        raise HTTPException(status_code=404, detail="User not found in roster")
    return {
        "message": "Password successfully updated. Account activated.",
        "status": "active"
    }


@router.patch("/{user_id}/status", summary="Toggle user status in Redis")
async def toggle_status(
    user_id: str,
    payload: UpdateStatusRequest,
    current_admin: User = Depends(require_role(["admin"])),
):
    updated = await roster_redis_service.update_user_status(user_id, payload.status, actor_email=payload.actor_email)
    audit_logs = await roster_redis_service.get_audit_logs()
    return {
        "users": updated,
        "audit_logs": audit_logs
    }


@router.patch("/{user_id}/role", summary="Update user institutional role (student, faculty, admin) in Redis")
async def update_role(
    user_id: str,
    payload: UpdateRoleRequest,
    current_admin: User = Depends(require_role(["admin"])),
):
    if payload.role not in ["student", "faculty", "admin"]:
        raise HTTPException(status_code=400, detail="Role must be student, faculty, or admin")
    updated = await roster_redis_service.update_user_role(user_id, payload.role, actor_email=payload.actor_email)
    audit_logs = await roster_redis_service.get_audit_logs()
    return {
        "message": f"Successfully updated role to {payload.role}",
        "users": updated,
        "audit_logs": audit_logs
    }


@router.delete("/{user_id}", summary="Delete student or faculty from Redis")
async def delete_roster_user(
    user_id: str,
    actor_email: Optional[str] = None,
    current_admin: User = Depends(require_role(["admin"])),
):
    updated = await roster_redis_service.delete_user(user_id, actor_email=actor_email or current_admin.email)
    audit_logs = await roster_redis_service.get_audit_logs()
    return {
        "users": updated,
        "audit_logs": audit_logs
    }
