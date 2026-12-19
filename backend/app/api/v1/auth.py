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


class TrustedLoginRequest(BaseModel):
    email: EmailStr
    password: str


class LoginAttemptRequest(BaseModel):
    email: Optional[str] = None
    outcome: str = "check"


@router.get("/login-status")
async def get_login_status(request: Request, email: Optional[str] = None):
    status_obj = await login_rate_limiter.check_status(email, _client_ip(request))
    return {
        "locked": status_obj.locked,
        "retry_after_seconds": status_obj.retry_after_seconds,
        "error_code": status_obj.error_code,
        "attempts_remaining": status_obj.attempts_remaining,
    }


@router.post("/login")
async def trusted_login(
    payload: TrustedLoginRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    """
    Trusted server-side login: checks rate limit, validates PostgreSQL account status
    (without penalizing pending_activation/disabled/server errors), verifies credentials
    against Firebase Identity Toolkit, and increments failure counters only on genuine
    credential rejection.
    """
    import httpx
    from firebase_admin import auth as fb_auth
    from app.core.config import settings
    from app.core.firebase_admin import get_firebase_app

    norm_email = str(payload.email).strip().lower()
    ip = _client_ip(request)

    pre = await login_rate_limiter.check_status(norm_email, ip)
    if pre.locked:
        return JSONResponse(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            headers={"Retry-After": str(pre.retry_after_seconds)},
            content={
                "detail": "Too many unsuccessful login attempts. For your security, login is temporarily unavailable.",
                "error_code": "LOGIN_TEMPORARILY_LOCKED",
                "retry_after_seconds": pre.retry_after_seconds,
            },
        )

    try:
        pg_user = (await db.execute(select(User).where(User.email == norm_email))).scalar_one_or_none()
    except Exception:
        raise HTTPException(status_code=503, detail="Unable to sign in. Please try again.")

    if pg_user:
        st = (pg_user.status or "").strip().lower()
        if st == "pending_activation":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Your account is pending administrator approval. You will be able to sign in once your account is activated.",
            )
        if st == "rejected":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Your account registration was not approved. Please contact your administrator.",
            )
        if st == "disabled":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Your account has been disabled. Please contact your administrator.",
            )
        if st not in ("active", "pending_first_login", "pending_password_change"):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Your account status is not authorized to sign in. Please contact your administrator.",
            )

    if not settings.FIREBASE_API_KEY:
        raise HTTPException(status_code=503, detail="Authentication service not configured.")

    verify_url = f"https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key={settings.FIREBASE_API_KEY}"
    try:
        async with httpx.AsyncClient(timeout=8.0) as client:
            fb_res = await client.post(
                verify_url,
                json={"email": norm_email, "password": payload.password, "returnSecureToken": True},
            )
    except Exception:
        raise HTTPException(status_code=503, detail="Unable to sign in. Please try again.")

    if fb_res.status_code != 200:
        err_msg = ""
        try:
            err_msg = fb_res.json().get("error", {}).get("message", "")
        except Exception:
            pass
        if err_msg.startswith("USER_DISABLED"):
            raise HTTPException(status_code=403, detail="Your account has been disabled. Please contact your administrator.")
        if err_msg.startswith("TOO_MANY_ATTEMPTS_TRY_LATER"):
            return JSONResponse(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                content={
                    "detail": "Too many requests detected by authentication provider. Please wait a moment before trying again.",
                    "error_code": "FIREBASE_TOO_MANY_ATTEMPTS",
                },
            )
        if any(
            err_msg.startswith(code)
            for code in ("INVALID_PASSWORD", "EMAIL_NOT_FOUND", "INVALID_LOGIN_CREDENTIALS", "INVALID_EMAIL")
        ):
            fail_status = await login_rate_limiter.record_failure(norm_email, ip)
            if fail_status.locked:
                return JSONResponse(
                    status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                    headers={"Retry-After": str(fail_status.retry_after_seconds)},
                    content={
                        "detail": "Too many unsuccessful login attempts. For your security, login is temporarily unavailable.",
                        "error_code": "LOGIN_TEMPORARILY_LOCKED",
                        "retry_after_seconds": fail_status.retry_after_seconds,
                    },
                )
            raise HTTPException(status_code=401, detail="Invalid email or password.")
        raise HTTPException(status_code=503, detail="Unable to sign in. Please try again.")

    fb_data = fb_res.json()
    fb_uid = fb_data.get("localId")
    if not fb_uid:
        raise HTTPException(status_code=503, detail="Unable to sign in. Please try again.")

    if not pg_user:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account not authorized in platform database. This course is strictly invite-only.",
        )

    if (pg_user.firebase_uid or "").strip() != fb_uid:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account identity mismatch. Please contact your administrator.",
        )

    await login_rate_limiter.clear_failures(norm_email, ip)
    custom_tok = fb_auth.create_custom_token(fb_uid, app=get_firebase_app())
    if isinstance(custom_tok, bytes):
        custom_tok = custom_tok.decode("utf-8")
    return {"custom_token": custom_tok}


@router.post("/login-attempt")
async def record_login_attempt(payload: LoginAttemptRequest, request: Request):
    """
    Read-only lock check endpoint. Untrusted client-reported failures no longer
    increment rate-limit counters; failures are recorded exclusively by /auth/login.
    """
    ip = _client_ip(request)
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
