"""
Read-only dry-run integrity audit across Firebase Authentication, PostgreSQL,
Redis rate-limit keys, and LearningResource video records.
"""

import asyncio
import os
import sys
from collections import Counter
import httpx

BACKEND_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(BACKEND_DIR)
sys.path.insert(0, BACKEND_DIR)

from firebase_admin import auth as fb_auth
from sqlalchemy import select

from app.core.config import settings
from app.core.firebase_admin import get_firebase_app, has_firebase_admin_credentials
from app.db.session import AsyncSessionLocal
from app.models.subject import LearningResource
from app.models.user import User


async def run_audit():
    has_fb = has_firebase_admin_credentials()
    if has_fb:
        get_firebase_app()

    async with AsyncSessionLocal() as db:
        users = (await db.execute(select(User))).scalars().all()
        videos = (await db.execute(select(LearningResource))).scalars().all()

    email_counts = Counter((u.email or "").strip().lower() for u in users)
    uid_counts = Counter(u.firebase_uid for u in users if u.firebase_uid)
    dup_emails = [e for e, c in email_counts.items() if c > 1]
    dup_uids = [u for u, c in uid_counts.items() if c > 1]

    missing_fb_uid = [u.email for u in users if not u.firebase_uid]
    missing_fb_record = []
    uid_mismatch = []
    if has_fb:
        for u in users:
            if not u.firebase_uid:
                continue
            try:
                fb_u = fb_auth.get_user(u.firebase_uid)
                if (fb_u.email or "").strip().lower() != (u.email or "").strip().lower():
                    uid_mismatch.append((u.email, fb_u.email))
            except Exception:
                missing_fb_record.append(u.email)

    stale_force_change = [
        u.email for u in users if u.force_password_change and u.password_changed_at is not None and (u.password_reset_at is None or u.password_changed_at > u.password_reset_at)
    ]
    pending_activation = [u.email for u in users if (u.status or "").lower() == "pending_activation"]

    # Video integrity
    vid_key_counts = Counter((v.subject_id, v.import_id) for v in videos)
    dup_videos = [k for k, c in vid_key_counts.items() if c > 1]
    approved_missing_yt = [
        f"{v.subject_id}:{v.import_id}"
        for v in videos
        if v.review_status == "approved" and not v.youtube_video_id
    ]

    # Redis lock key scan (read-only)
    legacy_locks = []
    v2_locks = []
    if settings.UPSTASH_REDIS_REST_URL and settings.UPSTASH_REDIS_REST_TOKEN:
        url = settings.UPSTASH_REDIS_REST_URL.rstrip("/")
        hdr = {"Authorization": f"Bearer {settings.UPSTASH_REDIS_REST_TOKEN}"}
        cursor = "0"
        while True:
            resp = httpx.get(f"{url}/scan/{cursor}?match=auth:login:*&count=100", headers=hdr, timeout=10).json()
            res = resp.get("result") or ["0", []]
            cursor = str(res[0])
            for k in res[1]:
                if k.startswith("auth:login:v2:"):
                    v2_locks.append(k)
                else:
                    legacy_locks.append(k)
            if cursor == "0":
                break

    print("=== GYAANLAB DATABASE & AUTH INTEGRITY AUDIT (DRY-RUN) ===")
    print(f"Total PostgreSQL users: {len(users)}")
    print(f"  Duplicate emails: {len(dup_emails)}")
    print(f"  Duplicate Firebase UIDs: {len(dup_uids)}")
    print(f"  Missing firebase_uid in PG: {len(missing_fb_uid)}")
    print(f"  Missing Firebase Auth records: {len(missing_fb_record)}")
    print(f"  UID/Email mismatches: {len(uid_mismatch)}")
    print(f"  Stale force_password_change flags: {len(stale_force_change)}")
    print(f"  Pending activation accounts: {len(pending_activation)}")
    print(f"Total LearningResource videos: {len(videos)}")
    print(f"  Duplicate (subject_id, import_id): {len(dup_videos)}")
    print(f"  Approved videos missing youtube_video_id: {len(approved_missing_yt)}")
    print(f"Redis auth:login:* keys -> legacy={len(legacy_locks)}, v2={len(v2_locks)}")


if __name__ == "__main__":
    asyncio.run(run_audit())
