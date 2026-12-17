import os
import json
import base64
from typing import Optional, Dict, Any
import firebase_admin
from firebase_admin import auth as fb_auth, credentials
from fastapi import HTTPException, status
from app.core.config import settings

_firebase_app: Optional[firebase_admin.App] = None


def get_firebase_app() -> firebase_admin.App:
    """Initializes and returns the singleton Firebase Admin App."""
    global _firebase_app
    if _firebase_app is not None:
        return _firebase_app

    if firebase_admin._apps:
        _firebase_app = firebase_admin.get_app()
        return _firebase_app

    b64_creds = settings.FIREBASE_SERVICE_ACCOUNT_B64
    creds_path = os.environ.get("FIREBASE_SERVICE_ACCOUNT_PATH", "serviceAccountKey.json")

    expected_project = (settings.FIREBASE_PROJECT_ID or "medimage-ca668").strip()

    if b64_creds:
        try:
            cred_dict = json.loads(base64.b64decode(b64_creds).decode("utf-8"))
        except Exception as e:
            raise RuntimeError(f"[FIREBASE_ADMIN] Failed to parse FIREBASE_SERVICE_ACCOUNT_B64: {e}") from e
        sa_project = (cred_dict.get("project_id") or "").strip()
        if expected_project and sa_project != expected_project:
            raise RuntimeError(
                f"[FIREBASE_ADMIN] Service account project_id '{sa_project}' does not match expected '{expected_project}'."
            )
        cred = credentials.Certificate(cred_dict)
        _firebase_app = firebase_admin.initialize_app(cred)
        return _firebase_app

    if os.path.exists(creds_path):
        cred = credentials.Certificate(creds_path)
        _firebase_app = firebase_admin.initialize_app(cred)
        return _firebase_app

    if settings.ENVIRONMENT.strip().lower() == "production" and not os.environ.get("FIREBASE_AUTH_EMULATOR_HOST"):
        raise RuntimeError(
            "[FIREBASE_ADMIN] FIREBASE_SERVICE_ACCOUNT_B64 or serviceAccountKey.json is required in production."
        )

    # Fallback to projectId-only initialization in local non-privileged dev/test mode
    try:
        _firebase_app = firebase_admin.initialize_app(options={"projectId": expected_project})
    except Exception as e:
        print(f"[FIREBASE_ADMIN] Notice: Initialized in mock/dev mode ({e})")

    return _firebase_app


def verify_firebase_token(token: str) -> Dict[str, Any]:
    """
    Verifies a Firebase ID token.
    Uses check_revoked=True when Admin credentials/emulator are available,
    and falls back to public-cert JWT verification when running without a service account.
    """
    get_firebase_app()
    try:
        decoded = fb_auth.verify_id_token(token, check_revoked=has_firebase_admin_credentials())
        return decoded
    except fb_auth.RevokedIdTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Session revoked. Please log in again.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    except fb_auth.ExpiredIdTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication token expired. Please refresh session.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Invalid authentication token: {str(e)}",
            headers={"WWW-Authenticate": "Bearer"},
        )


def set_user_role_claim(uid: str, role: str) -> None:
    """Sets custom claim `role` on Firebase user."""
    get_firebase_app()
    fb_auth.set_custom_user_claims(uid, {"role": role})


def has_firebase_admin_credentials() -> bool:
    """Returns True if Firebase Admin SDK has service account credentials or Emulator configured."""
    if os.environ.get("FIREBASE_AUTH_EMULATOR_HOST"):
        return True
    if settings.FIREBASE_SERVICE_ACCOUNT_B64:
        return True
    creds_path = os.environ.get("FIREBASE_SERVICE_ACCOUNT_PATH", "serviceAccountKey.json")
    return os.path.exists(creds_path)


def create_firebase_user(email: str, password: str, display_name: str, role: str) -> fb_auth.UserRecord:
    """Creates a Firebase Auth user with email/password and sets the role custom claim."""
    get_firebase_app()
    fb_user = fb_auth.create_user(
        email=email,
        password=password,
        display_name=display_name,
        email_verified=False,
        disabled=False,
    )
    fb_auth.set_custom_user_claims(fb_user.uid, {"role": role})
    return fb_user


def update_firebase_user_password(uid: str, new_password: str) -> None:
    """Updates a user's password in Firebase Auth and revokes existing refresh tokens."""
    get_firebase_app()
    fb_auth.update_user(uid, password=new_password)
    fb_auth.revoke_refresh_tokens(uid)


def revoke_firebase_refresh_tokens(uid: str) -> None:
    """Revokes all refresh tokens for a Firebase user."""
    get_firebase_app()
    fb_auth.revoke_refresh_tokens(uid)


def delete_firebase_user(uid: str) -> None:
    """Deletes a Firebase Auth user (used for compensating rollback on DB failure)."""
    get_firebase_app()
    fb_auth.delete_user(uid)


def get_firebase_user_by_email(email: str) -> Optional[fb_auth.UserRecord]:
    """Looks up a Firebase user by email, returning None if not found."""
    get_firebase_app()
    try:
        return fb_auth.get_user_by_email(email)
    except fb_auth.UserNotFoundError:
        return None


def list_all_firebase_users() -> list:
    """Iterates all Firebase Auth users via Admin SDK."""
    get_firebase_app()
    users = []
    page = fb_auth.list_users()
    while page:
        users.extend(page.users)
        page = page.get_next_page() if page.has_next_page else None
    return users
