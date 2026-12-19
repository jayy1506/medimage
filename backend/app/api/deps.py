import time
from typing import List, Callable, Optional
from fastapi import Depends, HTTPException, status, Header
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.db.session import get_db
from app.core.firebase_admin import verify_firebase_token
from app.models.user import User

_PG_UNAVAILABLE_UNTIL: float = 0.0


async def get_current_user_allow_pending_password(
    authorization: Optional[str] = Header(None, description="Firebase Bearer ID Token"),
    db: AsyncSession = Depends(get_db)
) -> User:
    """
    Validates Firebase Bearer token and asserts user exists and is not disabled
    in the hosted PostgreSQL `users` table. Allows users with force_password_change=True
    so they can reach /auth/session and /auth/change-password.
    """
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authorization header must start with 'Bearer '",
            headers={"WWW-Authenticate": "Bearer"},
        )

    token = authorization.split("Bearer ")[1].strip()
    decoded_token = verify_firebase_token(token)
    firebase_uid = decoded_token.get("uid")
    token_email = (decoded_token.get("email") or "").strip().lower()

    if not firebase_uid:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token missing UID payload.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    global _PG_UNAVAILABLE_UNTIL
    user = None
    pg_ok = time.time() >= _PG_UNAVAILABLE_UNTIL
    if pg_ok:
        try:
            # Require exact Firebase UID match in hosted PostgreSQL (never overwrite UID via email fallback)
            query = select(User).where(User.firebase_uid == firebase_uid)
            result = await db.execute(query)
            user = result.scalar_one_or_none()
        except Exception as db_err:
            _PG_UNAVAILABLE_UNTIL = time.time() + 60.0
            print(f"[AUTH] PostgreSQL unavailable ({db_err}); checking hosted roster cache.")
            pg_ok = False

    if not pg_ok:
        # Fallback to hosted Redis/MongoDB roster only if PostgreSQL is unreachable
        from app.services.roster_redis_service import roster_redis_service
        import uuid as _uuid
        roster = await roster_redis_service.get_roster()
        match = next(
            (
                u for u in roster
                if u.get("firebase_uid") == firebase_uid
            ),
            None,
        )
        if match:
            try:
                parsed_id = _uuid.UUID(str(match.get("id")))
            except Exception:
                parsed_id = _uuid.uuid5(_uuid.NAMESPACE_DNS, token_email or firebase_uid)
            user = User(
                id=parsed_id,
                firebase_uid=firebase_uid,
                email=(match.get("email") or token_email).strip().lower(),
                full_name=match.get("full_name") or token_email.split("@")[0],
                role=match.get("role") or "student",
                status=match.get("status") or "active",
                force_password_change=bool(match.get("force_password_change", False)),
                auth_sync_status=match.get("auth_sync_status") or "synced",
            )

    if not user:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account not authorized in platform database. This course is strictly invite-only."
        )

    user_status = (user.status or "").strip().lower()
    if user_status == "pending_activation":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account is pending administrator approval. You will be able to sign in once your account is activated."
        )
    if user_status == "rejected":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account registration was not approved. Please contact your administrator."
        )
    if user_status == "disabled":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account has been disabled. Please contact your administrator."
        )
    if user_status not in ("active", "pending_first_login", "pending_password_change"):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account status is not authorized to access this platform."
        )

    return user


async def get_current_user(
    user: User = Depends(get_current_user_allow_pending_password),
) -> User:
    """
    Enforces Invite-Only access control AND mandatory first-login password change
    on all protected platform endpoints.
    """
    if getattr(user, "force_password_change", False):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Password change required before accessing platform resources."
        )
    return user


def require_role(allowed_roles: List[str]) -> Callable:
    """Dependency factory checking if current user has an authorized role."""
    async def role_checker(current_user: User = Depends(get_current_user)) -> User:
        if current_user.role not in allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"Access forbidden: requires one of {allowed_roles} roles. Your role is '{current_user.role}'."
            )
        return current_user
    return role_checker
