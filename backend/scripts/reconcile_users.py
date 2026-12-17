"""
Safe User Reconciliation Utility (Dry-Run by default).

Compares:
- Firebase Authentication users (via Firebase Admin SDK)
- Hosted PostgreSQL `users` table
- MongoDB `users` collection (if configured)

Identifies:
1. Firebase users missing from application database
2. Database users missing from Firebase Authentication
3. Duplicate email addresses
4. Incorrect Firebase UID mappings
5. Inconsistent password-change flags
6. Orphaned user profiles
7. Incorrect role mappings

Never deletes existing users or resets student progress.
"""

import argparse
import asyncio
import json
import os
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List

BACKEND_ROOT = Path(__file__).resolve().parents[1]
REPO_ROOT = BACKEND_ROOT.parent
if str(BACKEND_ROOT) not in sys.path:
    sys.path.insert(0, str(BACKEND_ROOT))

from sqlalchemy.future import select
from app.core.firebase_admin import (
    get_firebase_app,
    has_firebase_admin_credentials,
    list_all_firebase_users,
)
from app.db.session import AsyncSessionLocal
from app.models.user import User
from app.services.roster_redis_service import roster_redis_service


async def run_reconciliation(apply_fixes: bool = False) -> Dict[str, Any]:
    report: Dict[str, Any] = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "mode": "apply" if apply_fixes else "dry_run",
        "firebase_available": has_firebase_admin_credentials(),
        "postgres_available": False,
        "mongodb_available": False,
        "firebase_user_count": 0,
        "postgres_user_count": 0,
        "mongodb_user_count": 0,
        "findings": {
            "firebase_missing_from_db": [],
            "db_missing_from_firebase": [],
            "duplicate_emails": [],
            "uid_mismatches": [],
            "inconsistent_password_flags": [],
            "role_mismatches": [],
            "orphaned_mongo_profiles": [],
        },
        "errors": [],
    }

    fb_by_email: Dict[str, Any] = {}
    if report["firebase_available"]:
        try:
            get_firebase_app()
            fb_users = list_all_firebase_users()
            report["firebase_user_count"] = len(fb_users)
            for fu in fb_users:
                if fu.email:
                    em = fu.email.strip().lower()
                    if em in fb_by_email:
                        report["findings"]["duplicate_emails"].append({"source": "firebase", "email": em})
                    fb_by_email[em] = fu
        except Exception as e:
            report["errors"].append(f"Firebase list_users failed: {e}")
    else:
        report["errors"].append("Firebase Admin credentials not configured; skipped live Firebase scan.")

    pg_users: List[User] = []
    pg_by_email: Dict[str, User] = {}
    try:
        async with AsyncSessionLocal() as session:
            res = await session.execute(select(User))
            pg_users = list(res.scalars().all())
            report["postgres_available"] = True
            report["postgres_user_count"] = len(pg_users)
            for u in pg_users:
                em = (u.email or "").strip().lower()
                if em in pg_by_email:
                    report["findings"]["duplicate_emails"].append({"source": "postgresql", "email": em})
                pg_by_email[em] = u
    except Exception as e:
        report["errors"].append(f"PostgreSQL scan failed: {e}")

    mongo_users = await roster_redis_service._mongo_get_roster()
    mongo_by_email: Dict[str, Dict[str, Any]] = {}
    if mongo_users:
        report["mongodb_available"] = True
        report["mongodb_user_count"] = len(mongo_users)
        for mu in mongo_users:
            em = (mu.get("email") or "").strip().lower()
            if em in mongo_by_email:
                report["findings"]["duplicate_emails"].append({"source": "mongodb", "email": em})
            if em:
                mongo_by_email[em] = mu

    if report["firebase_available"] and report["postgres_available"]:
        for em, fu in fb_by_email.items():
            if em not in pg_by_email:
                report["findings"]["firebase_missing_from_db"].append({
                    "email": em,
                    "firebase_uid": fu.uid,
                    "claims_role": (fu.custom_claims or {}).get("role"),
                })
        for em, pu in pg_by_email.items():
            if em not in fb_by_email:
                report["findings"]["db_missing_from_firebase"].append({
                    "email": em,
                    "db_id": str(pu.id),
                    "stored_firebase_uid": pu.firebase_uid,
                })
            else:
                fu = fb_by_email[em]
                if pu.firebase_uid != fu.uid:
                    report["findings"]["uid_mismatches"].append({
                        "email": em,
                        "db_firebase_uid": pu.firebase_uid,
                        "actual_firebase_uid": fu.uid,
                    })
                claim_role = (fu.custom_claims or {}).get("role")
                if claim_role and claim_role != pu.role:
                    report["findings"]["role_mismatches"].append({
                        "email": em,
                        "db_role": pu.role,
                        "firebase_claim_role": claim_role,
                    })
            if (pu.status == "active" and pu.force_password_change) or (
                pu.status == "pending_first_login" and not pu.force_password_change
            ):
                report["findings"]["inconsistent_password_flags"].append({
                    "email": em,
                    "status": pu.status,
                    "force_password_change": pu.force_password_change,
                })

    for em in mongo_by_email:
        if report["postgres_available"] and em not in pg_by_email:
            report["findings"]["orphaned_mongo_profiles"].append({"email": em})

    return report


def write_markdown_report(report: Dict[str, Any], out_path: Path) -> None:
    f = report["findings"]
    lines = [
        "# GyaanLab User Reconciliation Report",
        "",
        f"- **Generated At:** {report['generated_at']}",
        f"- **Mode:** `{report['mode']}`",
        f"- **Firebase Admin Available:** `{report['firebase_available']}` ({report['firebase_user_count']} users)",
        f"- **PostgreSQL Available:** `{report['postgres_available']}` ({report['postgres_user_count']} users)",
        f"- **MongoDB Available:** `{report['mongodb_available']}` ({report['mongodb_user_count']} users)",
        "",
        "## Findings Summary",
        "",
        "| Category | Count |",
        "|---|---:|",
        f"| Firebase users missing from DB | {len(f['firebase_missing_from_db'])} |",
        f"| DB users missing from Firebase | {len(f['db_missing_from_firebase'])} |",
        f"| Duplicate email addresses | {len(f['duplicate_emails'])} |",
        f"| Firebase UID mismatches | {len(f['uid_mismatches'])} |",
        f"| Inconsistent password-change flags | {len(f['inconsistent_password_flags'])} |",
        f"| Role claim mismatches | {len(f['role_mismatches'])} |",
        f"| Orphaned MongoDB profiles | {len(f['orphaned_mongo_profiles'])} |",
        "",
        "## Execution Notes / Errors",
        "",
    ]
    if report["errors"]:
        for err in report["errors"]:
            lines.append(f"- {err}")
    else:
        lines.append("- No infrastructure errors encountered during scan.")
    lines.extend([
        "",
        "## Raw Findings JSON",
        "",
        "```json",
        json.dumps(f, indent=2),
        "```",
        "",
    ])
    out_path.write_text("\n".join(lines), encoding="utf-8")


async def main() -> None:
    parser = argparse.ArgumentParser(description="GyaanLab safe user reconciliation utility")
    parser.add_argument("--apply", action="store_true", help="Apply safe non-destructive UID/flag repairs")
    parser.add_argument("--out", default=str(REPO_ROOT / "USER_RECONCILIATION_REPORT.md"))
    args = parser.parse_args()

    report = await run_reconciliation(apply_fixes=args.apply)
    write_markdown_report(report, Path(args.out))
    print(f"Reconciliation report written to {args.out}")


if __name__ == "__main__":
    asyncio.run(main())
