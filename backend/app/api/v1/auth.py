from datetime import datetime, timezone
import time
from collections import defaultdict
from typing import Dict, List, Optional
from fastapi import APIRouter, Depends, HTTPException, Header, Request, status
from fastapi.responses import JSONResponse
from pydantic import BaseModel, EmailStr
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.api.deps import get_current_user_allow_pending_password
from app.core.firebase_admin import (
    has_firebase_admin_credentials,
    update_firebase_user_password,
    verify_firebase_token,
)
from app.core.password_policy import validate_password_policy
from app.db.session import get_db
from app.models.user import AuditLog, PasswordResetRequest, User
from app.services.login_rate_limiter import login_rate_limiter
from app.services.roster_redis_service import roster_redis_service

router = APIRouter(prefix="/auth", tags=["Authentication"])

_LOOKUP_RATE_LIMIT: Dict[str, List[float]] = defaultdict(list)
_FORGOT_PW_IP_LIMIT: Dict[str, List[float]] = defaultdict(list)
_FORGOT_PW_EMAIL_LIMIT: Dict[str, List[float]] = defaultdict(list)


@router.get("/firebase-config")
async def get_public_firebase_config():
    """
    Returns ONLY public Firebase Web SDK configuration from runtime environment variables.
    Never exposes service account credentials, private keys, or dummy fallback keys.
    """
    import os
    from app.core.config import settings

    api_key = (settings.FIREBASE_API_KEY or os.getenv("NEXT_PUBLIC_FIREBASE_API_KEY") or "").strip()
    project_id = (settings.FIREBASE_PROJECT_ID or os.getenv("NEXT_PUBLIC_FIREBASE_PROJECT_ID") or "").strip()
    if not api_key or not project_id or "Dummy" in api_key:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Firebase Web configuration is not configured on the server.",
        )

    auth_domain = (
        settings.FIREBASE_AUTH_DOMAIN
        or os.getenv("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN")
        or f"{project_id}.firebaseapp.com"
    ).strip()
    storage_bucket = (
        settings.FIREBASE_STORAGE_BUCKET
        or os.getenv("NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET")
        or f"{project_id}.firebasestorage.app"
    ).strip()
    messaging_sender_id = (
        settings.FIREBASE_MESSAGING_SENDER_ID
        or os.getenv("NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID")
        or ""
    ).strip()
    app_id = (settings.FIREBASE_APP_ID or os.getenv("NEXT_PUBLIC_FIREBASE_APP_ID") or "").strip()
    measurement_id = (
        settings.FIREBASE_MEASUREMENT_ID or os.getenv("NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID") or ""
    ).strip()

    return {
        "apiKey": api_key,
        "authDomain": auth_domain,
        "projectId": project_id,
        "storageBucket": storage_bucket,
        "messagingSenderId": messaging_sender_id,
        "appId": app_id,
        "measurementId": measurement_id,
    }


@router.get("/lookup-name")
async def lookup_display_name(
    email: str,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    """
    Rate-limited pre-login display-name autofill lookup.
    Returns only full_name (no role, UID, status, or credentials).
    """
    client_ip = request.client.host if request.client else "unknown"
    now_ts = time.time()
    recent = [t for t in _LOOKUP_RATE_LIMIT[client_ip] if now_ts - t < 60.0]
    if len(recent) >= 30:
        raise HTTPException(status_code=429, detail="Too many lookup requests. Please wait a moment.")
    recent.append(now_ts)
    _LOOKUP_RATE_LIMIT[client_ip] = recent

    clean_email = email.strip().lower()
    if not clean_email or "@" not in clean_email:
        return {"full_name": ""}

    from app.api import deps as _deps
    if time.time() >= _deps._PG_UNAVAILABLE_UNTIL:
        try:
            res = await db.execute(select(User).where(User.email == clean_email))
            user = res.scalar_one_or_none()
            if user and user.full_name:
                return {"full_name": user.full_name}
        except Exception:
            _deps._PG_UNAVAILABLE_UNTIL = time.time() + 60.0

    fallback_name = await roster_redis_service.get_username_by_email(clean_email)
    return {"full_name": fallback_name or ""}


class UserProfileResponse(BaseModel):
    id: str
    firebase_uid: str
    email: EmailStr
    full_name: str
    role: str
    status: str
    force_password_change: bool
    must_change_password: bool
    password_changed_at: Optional[str] = None
    password_reset_at: Optional[str] = None
    last_login_at: Optional[str] = None
    auth_sync_status: str = "synced"


class SessionResponse(BaseModel):
    user: UserProfileResponse


class ChangePasswordPayload(BaseModel):
    current_password: Optional[str] = None
    new_password: str
    confirm_password: Optional[str] = None


class ForgotPasswordPayload(BaseModel):
    email: EmailStr


@router.post("/forgot-password")
async def request_password_reset(
    payload: ForgotPasswordPayload,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    """
    Rate-limited Forgot Password request endpoint.
    Records a pending PasswordResetRequest for admin visibility without leaking account existence.
    """
    client_ip = request.client.host if request.client else "unknown"
    clean_email = payload.email.strip().lower()
    now_ts = time.time()

    ip_hits = [t for t in _FORGOT_PW_IP_LIMIT[client_ip] if now_ts - t < 900.0]
    if len(ip_hits) >= 10:
        raise HTTPException(status_code=429, detail="Too many password reset requests. Please try again later.")
    ip_hits.append(now_ts)
    _FORGOT_PW_IP_LIMIT[client_ip] = ip_hits

    em_hits = [t for t in _FORGOT_PW_EMAIL_LIMIT[clean_email] if now_ts - t < 900.0]
    if len(em_hits) >= 5:
        raise HTTPException(status_code=429, detail="Too many password reset requests for this email. Please wait.")
    em_hits.append(now_ts)
    _FORGOT_PW_EMAIL_LIMIT[clean_email] = em_hits

    try:
        res = await db.execute(select(User).where(User.email == clean_email))
        target_user = res.scalar_one_or_none()
        if target_user and target_user.status != "disabled":
            existing_req_res = await db.execute(
                select(PasswordResetRequest).where(
                    PasswordResetRequest.email == clean_email,
                    PasswordResetRequest.status == "pending",
                )
            )
            existing_req = existing_req_res.scalar_one_or_none()
            now_dt = datetime.now(timezone.utc)
            if existing_req:
                existing_req.requested_at = now_dt
                existing_req.requested_ip = client_ip
            else:
                db.add(
                    PasswordResetRequest(
                        email=clean_email,
                        user_id=target_user.id,
                        status="pending",
                        requested_ip=client_ip,
                        requested_at=now_dt,
                    )
                )
            db.add(
                AuditLog(
                    actor_id=target_user.id,
                    action="FORGOT_PASSWORD_REQUEST",
                    target_type="USER",
                    target_id=str(target_user.id),
                    ip_address=client_ip,
                    metadata={"email": clean_email},
                )
            )
            await db.commit()
    except Exception:
        await db.rollback()

    return {
        "status": "accepted",
        "message": "If an active account exists for this email, a password reset request has been submitted to your administrator.",
    }


def _iso(dt: Optional[datetime]) -> Optional[str]:
    return dt.isoformat() if dt else None


def _client_ip(request: Request) -> str:
    xff = request.headers.get("x-forwarded-for")
    if xff:
        return xff.split(",")[0].strip() or "unknown"
    return request.client.host if request.client else "unknown"


class LoginAttemptRequest(BaseModel):
    email: Optional[str] = None
    outcome: str = "failed"


@router.get("/login-status")
async def get_login_status(request: Request, email: Optional[str] = None):
    status_obj = await login_rate_limiter.check_status(email, _client_ip(request))
    return {
        "locked": status_obj.locked,
        "retry_after_seconds": status_obj.retry_after_seconds,
        "error_code": status_obj.error_code,
        "attempts_remaining": status_obj.attempts_remaining,
    }


@router.post("/login-attempt")
async def record_login_attempt(payload: LoginAttemptRequest, request: Request):
    ip = _client_ip(request)
    if payload.outcome == "failed":
        status_obj = await login_rate_limiter.record_failure(payload.email, ip)
    else:
        status_obj = await login_rate_limiter.check_status(payload.email, ip)

    if status_obj.locked:
        return JSONResponse(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            headers={"Retry-After": str(status_obj.retry_after_seconds)},
            content={
                "detail": "Too many unsuccessful login attempts. For your security, login is temporarily unavailable.",
                "error_code": "LOGIN_TEMPORARILY_LOCKED",
                "retry_after_seconds": status_obj.retry_after_seconds,
            },
        )
    return {
        "locked": False,
        "retry_after_seconds": 0,
        "error_code": None,
        "attempts_remaining": status_obj.attempts_remaining,
    }


@router.post("/session", response_model=SessionResponse)
async def validate_session(
    request: Request,
    current_user: User = Depends(get_current_user_allow_pending_password),
    db: AsyncSession = Depends(get_db),
):
    """
    Validates Firebase Bearer token, enforces active login rate-limit lockouts,
    clears failure counters on success, records last_login_at, and returns
    the authoritative user profile synced from PostgreSQL.
    """
    ip = _client_ip(request)
    lock_status = await login_rate_limiter.check_status(current_user.email, ip)
    if lock_status.locked:
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many unsuccessful login attempts. For your security, login is temporarily unavailable.",
            headers={"Retry-After": str(lock_status.retry_after_seconds)},
        )

    await login_rate_limiter.clear_failures(current_user.email, ip)
    from app.api import deps as _deps
    now = datetime.now(timezone.utc)
    current_user.last_login_at = now
    if time.time() >= _deps._PG_UNAVAILABLE_UNTIL:
        try:
            await db.commit()
            await db.refresh(current_user)
        except Exception:
            _deps._PG_UNAVAILABLE_UNTIL = time.time() + 60.0
            await db.rollback()

    must_change = bool(getattr(current_user, "force_password_change", False))
    return {
        "user": {
            "id": str(current_user.id),
            "firebase_uid": current_user.firebase_uid,
            "email": current_user.email,
            "full_name": current_user.full_name,
            "role": current_user.role,
            "status": current_user.status,
            "force_password_change": must_change,
            "must_change_password": must_change,
            "password_changed_at": _iso(getattr(current_user, "password_changed_at", None)),
            "password_reset_at": _iso(getattr(current_user, "password_reset_at", None)),
            "last_login_at": _iso(getattr(current_user, "last_login_at", None)),
            "auth_sync_status": getattr(current_user, "auth_sync_status", "synced"),
        }
    }


@router.post("/change-password")
async def change_password_self(
    payload: ChangePasswordPayload,
    authorization: Optional[str] = Header(None, description="Firebase Bearer ID Token"),
    current_user: User = Depends(get_current_user_allow_pending_password),
    db: AsyncSession = Depends(get_db),
):
    """
    Authoritative mandatory first-login / self-service password change:
    1. Verifies password policy & confirmation match.
    2. Verifies recent authentication (auth_time <= 15 minutes).
    3. Updates password in Firebase Auth via Admin SDK and revokes old refresh tokens.
    4. Updates DB (force_password_change=False, status='active', password_changed_at=now).
    5. Logs AuditLog and invalidates Redis cache (without storing plaintext passwords).
    """
    if payload.confirm_password is not None and payload.new_password != payload.confirm_password:
        raise HTTPException(status_code=400, detail="New password and confirm password do not match.")

    if payload.current_password and payload.current_password == payload.new_password:
        raise HTTPException(status_code=400, detail="New password must be different from your temporary password.")

    ok, policy_err = validate_password_policy(payload.new_password, require_not_default=True)
    if not ok:
        raise HTTPException(status_code=400, detail=policy_err)

    token = authorization.split("Bearer ")[1].strip() if authorization and authorization.startswith("Bearer ") else ""
    if token:
        decoded = verify_firebase_token(token)
        auth_time = decoded.get("auth_time")
        if isinstance(auth_time, (int, float)):
            age_seconds = datetime.now(timezone.utc).timestamp() - float(auth_time)
            if age_seconds > 900:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Recent authentication required before changing password. Please sign in again.",
                )

    if not has_firebase_admin_credentials():
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Firebase Admin credentials are not configured on the server; password update aborted.",
        )

    try:
        update_firebase_user_password(current_user.firebase_uid, payload.new_password)
    except Exception as e:
        current_user.auth_sync_status = "sync_failed"
        try:
            await db.commit()
        except Exception:
            await db.rollback()
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"Failed to update password in Firebase Authentication: {str(e)}",
        )

    now = datetime.now(timezone.utc)
    current_user.force_password_change = False
    current_user.status = "active"
    current_user.password_changed_at = now
    current_user.auth_sync_status = "synced"

    db.add(
        AuditLog(
            actor_id=current_user.id,
            action="CHANGE_PASSWORD_FIRST_LOGIN",
            target_type="USER",
            target_id=str(current_user.id),
            metadata={"email": current_user.email, "password_changed_at": now.isoformat()},
        )
    )
    try:
        await db.commit()
        await db.refresh(current_user)
    except Exception as e:
        await db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Firebase password was updated, but database persistence failed: {str(e)}",
        )

    await roster_redis_service.mark_password_changed(
        email=current_user.email,
        firebase_uid=current_user.firebase_uid,
        changed_at=now.isoformat(),
    )

    return {
        "status": "success",
        "message": "Password updated in Firebase Authentication and database. Please sign in with your new password.",
        "force_password_change": False,
        "password_changed_at": now.isoformat(),
        "requires_relogin": True,
    }
