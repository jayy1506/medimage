"""
Dry-run and execution script to synchronize Firebase Auth passwords to the configured
initial temporary password (settings.INITIAL_TEMPORARY_PASSWORD) ONLY for existing
non-admin, non-disabled users who have never completed their mandatory initial password change.

Usage:
  python scripts/sync_pending_initial_passwords.py --dry-run
  python scripts/sync_pending_initial_passwords.py --execute
"""

import argparse
import asyncio
import os
import sys
from datetime import datetime, timedelta, timezone

BACKEND_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(BACKEND_DIR)
sys.path.insert(0, BACKEND_DIR)

from firebase_admin import auth as fb_auth
from sqlalchemy import select

from app.core.config import settings
from app.core.firebase_admin import (
    get_firebase_app,
    has_firebase_admin_credentials,
    update_firebase_user_password,
)
from app.models.user import AuditLog, User
from app.db.session import AsyncSessionLocal
from app.services.roster_redis_service import roster_redis_service


def classify_user(user: User, fb_record, fb_error: str | None) -> tuple[str, str]:
    """Return (category, reason) where category is one of: eligible, excluded, skipped, inconsistent."""
    if user.role == "admin":
        return "excluded", "Administrator account"
    if user.status == "disabled":
        return "excluded", "Disabled account"
    if not user.firebase_uid:
        return "inconsistent", "Missing firebase_uid in PostgreSQL"
    if fb_error or fb_record is None:
        return "inconsistent", f"Firebase lookup failed: {fb_error or 'not found'}"
    if getattr(fb_record, "disabled", False):
        return "excluded", "Disabled in Firebase Auth"

    if user.status == "active" and not user.force_password_change:
        return "skipped", "Already active and completed password change"

    if (
        user.status in ("pending_first_login", "pending_password_change")
        and user.force_password_change is True
        and user.password_changed_at is None
    ):
        return "eligible", f"Pending initial password change (status={user.status})"

    return (
        "inconsistent",
        f"Ambiguous state: status={user.status}, force_password_change={user.force_password_change}, "
        f"password_changed_at={'set' if user.password_changed_at else 'null'}",
    )


async def run_sync(execute: bool) -> int:
    if not has_firebase_admin_credentials():
        print("[ERROR] Firebase Admin credentials are not configured. Aborting.")
        return 1

    get_firebase_app()

    eligible: list[User] = []
    skipped: list[tuple[User, str]] = []
    excluded: list[tuple[User, str]] = []
    inconsistent: list[tuple[User, str]] = []

    async with AsyncSessionLocal() as db:
        result = await db.execute(select(User).order_by(User.created_at.asc()))
        users = result.scalars().all()

        for u in users:
            fb_record = None
            fb_error = None
            if u.firebase_uid:
                try:
                    fb_record = fb_auth.get_user(u.firebase_uid)
                except Exception as exc:
                    fb_error = str(exc)

            cat, reason = classify_user(u, fb_record, fb_error)
            if cat == "eligible":
                eligible.append(u)
            elif cat == "skipped":
                skipped.append((u, reason))
            elif cat == "excluded":
                excluded.append((u, reason))
            else:
                inconsistent.append((u, reason))

        print(f"\n=== DRY-RUN AUDIT ({'EXECUTE' if execute else 'DRY-RUN'}) ===")
        print(f"Total users in PostgreSQL: {len(users)}")
        print(f"  Eligible (pending initial password change): {len(eligible)}")
        print(f"  Skipped (already active/changed):          {len(skipped)}")
        print(f"  Excluded (admin / disabled):               {len(excluded)}")
        print(f"  Inconsistent / ambiguous:                  {len(inconsistent)}")

        if eligible:
            print("\n-- Eligible accounts --")
            for u in eligible:
                print(f"  * {u.email} | role={u.role} | status={u.status} | uid={u.firebase_uid}")

        if inconsistent:
            print("\n-- Inconsistent / ambiguous accounts (will NOT be modified) --")
            for u, reason in inconsistent:
                print(f"  ! {u.email} | role={u.role} | {reason}")

        if excluded:
            print("\n-- Excluded accounts (admin / disabled) --")
            for u, reason in excluded:
                print(f"  - {u.email} | role={u.role} | {reason}")

        if not execute:
            print("\n[DRY-RUN] No changes were made to Firebase Auth, PostgreSQL, or Redis.")
            return 0

        if not eligible:
            print("\n[EXECUTE] No eligible accounts to update.")
            return 0

        updated_count = 0
        failed_count = 0
        now = datetime.now(timezone.utc)
        expires_at = now + timedelta(hours=24)

        for u in eligible:
            try:
                update_firebase_user_password(u.firebase_uid, settings.INITIAL_TEMPORARY_PASSWORD)
                u.force_password_change = True
                u.temporary_password_expires_at = expires_at
                u.auth_sync_status = "synced"
                db.add(
                    AuditLog(
                        actor_id=u.id,
                        action="SYNC_INITIAL_PASSWORD_PENDING_USER",
                        target_type="USER",
                        target_id=str(u.id),
                        metadata={
                            "email": u.email,
                            "status": u.status,
                            "synced_at": now.isoformat(),
                        },
                    )
                )
                updated_count += 1
            except Exception as exc:
                u.auth_sync_status = "sync_failed"
                failed_count += 1
                print(f"[FAILED] {u.email}: {exc}")

        await db.commit()

        # Invalidate/refresh Redis cache & sync MongoDB metadata from PostgreSQL
        roster_payload = [
            {
                "id": str(item.id),
                "firebase_uid": item.firebase_uid,
                "email": item.email,
                "full_name": item.full_name,
                "role": item.role,
                "status": item.status,
                "force_password_change": bool(item.force_password_change),
                "auth_sync_status": item.auth_sync_status,
            }
            for item in users
        ]
        await roster_redis_service._redis_set(roster_redis_service.roster_key, roster_payload)
        await roster_redis_service._sync_to_mongodb(roster_payload)

        print(f"\n=== EXECUTION SUMMARY ===")
        print(f"  Updated: {updated_count}")
        print(f"  Skipped: {len(skipped) + len(excluded) + len(inconsistent)}")
        print(f"  Failed:  {failed_count}")

    return 0 if failed_count == 0 else 1


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--dry-run", action="store_true", help="Inspect accounts without making changes (default)")
    parser.add_argument("--execute", action="store_true", help="Apply synchronization to eligible pending accounts")
    args = parser.parse_args()
    exit_code = asyncio.run(run_sync(execute=bool(args.execute)))
    sys.exit(exit_code)
