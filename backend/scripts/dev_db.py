"""
GyaanLab Local Development Database Initializer, Seeder & Reset Utility.

Usage (from backend/ directory):
  python scripts/dev_db.py init     # Create tables, collections & indexes
  python scripts/dev_db.py seed     # Seed synthetic dev users & sample curriculum
  python scripts/dev_db.py reset    # Drop & recreate dev tables/collections and re-seed
  python scripts/dev_db.py verify   # Verify local database connectivity & counts

Safety:
  Refuses to run if ENVIRONMENT=production or if any DB URL points to a
  non-local / hosted production service (Supabase, Neon, Atlas, Upstash, Render).
"""

import argparse
import asyncio
import os
import sys
import uuid
from typing import Optional
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlparse

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from sqlalchemy import text
from app.core.config import settings
from app.db.session import Base, engine, AsyncSessionLocal
from app.models.user import User, AuditLog
from app.models.course import Module, Topic, TopicSection, Diagram
from app.models.assessment import QuestionBank, Assessment, CodingExercise


FORBIDDEN_CLOUD_MARKERS = (
    "supabase.co",
    "supabase.com",
    "neon.tech",
    "mongodb.net",
    "upstash.io",
    "onrender.com",
)

LOCAL_HOSTS = {"localhost", "127.0.0.1", "postgres", "mongodb", "redis", "upstash-proxy", ""}


def assert_local_only() -> None:
    """Abort immediately if any configured database points to a remote/production host."""
    if settings.ENVIRONMENT.strip().lower() == "production":
        raise RuntimeError("SECURITY BLOCK: dev_db.py cannot run when ENVIRONMENT=production.")

    urls_to_check = [
        ("DATABASE_URL", settings.DATABASE_URL),
        ("DIRECT_DATABASE_URL", settings.DIRECT_DATABASE_URL),
        ("MONGODB_URI", settings.MONGODB_URI or settings.MONGO_URI),
        ("UPSTASH_REDIS_REST_URL", settings.UPSTASH_REDIS_REST_URL),
        ("FIREBASE_AUTH_EMULATOR_HOST", os.getenv("FIREBASE_AUTH_EMULATOR_HOST", "")),
    ]
    for name, value in urls_to_check:
        if not value:
            continue
        lower = value.lower()
        if any(marker in lower for marker in FORBIDDEN_CLOUD_MARKERS):
            raise RuntimeError(
                f"SECURITY BLOCK: {name} points to a hosted/production domain. "
                "Local dev scripts only operate on localhost / Docker dev containers."
            )
        parsed = urlparse(value if "://" in value else f"http://{value}")
        host = (parsed.hostname or "").lower()
        if host and host not in LOCAL_HOSTS:
            raise RuntimeError(
                f"SECURITY BLOCK: {name} host '{host}' is not a local development host."
            )


DEV_ROSTER_USERS = [
    {
        "id": "dev-u-student",
        "firebase_uid": "dev-student-uid",
        "email": "dev.student@gyaanlab.dev",
        "full_name": "Dev Student",
        "username": "Dev Student",
        "role": "student",
        "status": "active",
        "temporary_password": "DevStudent@123",
        "force_password_change": False,
        "created_at": "2026-01-01T00:00:00Z",
    },
    {
        "id": "dev-u-faculty",
        "firebase_uid": "dev-faculty-uid",
        "email": "dev.faculty@gyaanlab.dev",
        "full_name": "Dev Faculty",
        "username": "Dev Faculty",
        "role": "faculty",
        "status": "active",
        "temporary_password": "DevFaculty@123",
        "force_password_change": False,
        "created_at": "2026-01-01T00:00:00Z",
    },
    {
        "id": "dev-u-admin",
        "firebase_uid": "dev-admin-uid",
        "email": "dev.admin@gyaanlab.dev",
        "full_name": "Dev Admin",
        "username": "Dev Admin",
        "role": "admin",
        "status": "active",
        "temporary_password": "DevAdmin@123",
        "force_password_change": False,
        "created_at": "2026-01-01T00:00:00Z",
    },
    {
        "id": "dev-u-superadmin",
        "firebase_uid": "dev-superadmin-uid",
        "email": "dev.superadmin@gyaanlab.dev",
        "full_name": "Dev Super Admin",
        "username": "Dev Super Admin",
        "role": "admin",
        "status": "active",
        "temporary_password": "DevSuper@123",
        "force_password_change": False,
        "created_at": "2026-01-01T00:00:00Z",
    },
]


async def init_postgres() -> bool:
    try:
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
        print("[POSTGRES] Schema & indexes verified/created.")
        return True
    except Exception as exc:
        print(f"[POSTGRES] Unavailable ({type(exc).__name__}: {exc}). Start Docker Postgres or set DATABASE_URL.")
        return False


async def reset_postgres() -> bool:
    try:
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.drop_all)
            await conn.run_sync(Base.metadata.create_all)
        print("[POSTGRES] Dropped and recreated all dev tables.")
        return True
    except Exception as exc:
        print(f"[POSTGRES] Reset skipped ({type(exc).__name__}: {exc}).")
        return False


async def seed_postgres() -> bool:
    try:
        async with AsyncSessionLocal() as session:
            from sqlalchemy.future import select

            # 1. Seed dev test users
            for u in DEV_ROSTER_USERS:
                res = await session.execute(select(User).where(User.email == u["email"]))
                if res.scalar_one_or_none() is None:
                    session.add(
                        User(
                            id=uuid.uuid4(),
                            firebase_uid=u["firebase_uid"],
                            email=u["email"],
                            full_name=u["full_name"],
                            role=u["role"],
                            status=u["status"],
                            force_password_change=u["force_password_change"],
                        )
                    )

            # 2. Seed synthetic Module 99 sample (never collides with real modules 1..6)
            mod_res = await session.execute(select(Module).where(Module.module_number == 1))
            mod = mod_res.scalar_one_or_none()
            if mod is None:
                mod = Module(
                    id=uuid.uuid4(),
                    module_number=1,
                    title="Medical Image Sources (Local Dev Seed)",
                    description="Synthetic local development module covering X-ray physics, attenuation, CT, and MRI.",
                    theory_hours=8,
                    co_tags=["CO1"],
                    order_index=1,
                )
                session.add(mod)
                await session.flush()

                topic = Topic(
                    id=uuid.uuid4(),
                    module_id=mod.id,
                    slug="m1-t1-radiology",
                    title="1. Radiology Modalities & Physics",
                    order_index=1,
                    co_tags=["CO1"],
                    read_time_minutes=15,
                )
                session.add(topic)
                await session.flush()

                diagram = Diagram(
                    id=uuid.uuid4(),
                    topic_id=topic.id,
                    title="Imaging Modality Signal Flow",
                    diagram_type="mermaid",
                    code_or_markup="flowchart LR\n  Source[Energy Source] --> Tissue[Patient Tissue]\n  Tissue --> Detector[Detector Array]\n  Detector --> Image[Reconstructed Image]",
                )
                session.add(diagram)
                await session.flush()

                session.add(
                    TopicSection(
                        id=uuid.uuid4(),
                        topic_id=topic.id,
                        section_number=1,
                        section_type="overview",
                        title="Synthetic Overview for Local Development",
                        content_markdown="Medical imaging converts physical energy interactions (X-rays, RF waves, ultrasound) into diagnostic images.",
                        formula_latex=r"I = I_0 e^{-\mu x}",
                        linked_diagram_id=diagram.id,
                        order_index=1,
                    )
                )

                session.add(
                    QuestionBank(
                        id=uuid.uuid4(),
                        module_id=mod.id,
                        topic_id=topic.id,
                        co_tag="CO1",
                        question_type="mcq",
                        question_text="Which law models monoenergetic X-ray attenuation through uniform tissue?",
                        options_json=[
                            {"id": "A", "text": "Beer-Lambert Law"},
                            {"id": "B", "text": "Ohm's Law"},
                            {"id": "C", "text": "Snell's Law"},
                            {"id": "D", "text": "Hooke's Law"},
                        ],
                        correct_answer_json={"correct_option_id": "A"},
                        explanation="Beer-Lambert Law: I = I0 * exp(-mu * x).",
                        difficulty="easy",
                        is_approved=True,
                    )
                )

                session.add(
                    Assessment(
                        id=uuid.uuid4(),
                        module_id=mod.id,
                        title="Module 1 Dev Diagnostic Quiz",
                        pass_threshold_pct=75.00,
                        time_limit_minutes=30,
                        num_random_questions=15,
                        is_active=True,
                    )
                )

                session.add(
                    CodingExercise(
                        id=uuid.uuid4(),
                        topic_id=topic.id,
                        title="Compute Transmitted X-Ray Intensity",
                        co_tag="CO1",
                        problem_statement="Given I0, mu, and thickness x, return I = I0 * exp(-mu * x).",
                        starter_code="import math\ndef transmitted(i0, mu, x):\n    return i0 * math.exp(-mu * x)\n",
                        test_cases_json=[{"input": "100, 0.2, 5", "expected": "36.7879", "is_hidden": False}],
                        solution_code="import math\ndef transmitted(i0, mu, x):\n    return round(i0 * math.exp(-mu * x), 4)\n",
                    )
                )

            session.add(
                AuditLog(
                    id=uuid.uuid4(),
                    actor_id=None,
                    action="DEV_DB_SEED",
                    target_type="system",
                    target_id="local_dev",
                    metadata={"timestamp": datetime.now(timezone.utc).isoformat()},
                    ip_address="127.0.0.1",
                )
            )
            await session.commit()
        print("[POSTGRES] Seeded synthetic dev users, module, topic, question, assessment, and coding exercise.")
        return True
    except Exception as exc:
        print(f"[POSTGRES] Seed skipped ({type(exc).__name__}: {exc}).")
        return False


def init_and_seed_mongodb(reset: bool = False) -> bool:
    mongo_uri = (settings.MONGODB_URI or settings.MONGO_URI or "").strip()
    if not mongo_uri:
        print("[MONGODB] MONGODB_URI not set; skipping local MongoDB.")
        return False
    try:
        import pymongo

        client = pymongo.MongoClient(mongo_uri, serverSelectionTimeoutMS=3000)
        client.admin.command("ping")
        db = client["gyaanlab_dev"]
        if reset:
            db["users"].delete_many({})
            db["audit_logs"].delete_many({})
        db["users"].create_index("email", unique=True)
        for u in DEV_ROSTER_USERS:
            db["users"].update_one({"email": u["email"]}, {"$set": u}, upsert=True)
        client.close()
        print("[MONGODB] Connected and seeded local gyaanlab_dev.users.")
        return True
    except Exception as exc:
        print(f"[MONGODB] Unavailable ({type(exc).__name__}: {exc}).")
        return False


async def seed_local_redis(reset: bool = False) -> bool:
    url = settings.UPSTASH_REDIS_REST_URL.strip()
    token = settings.UPSTASH_REDIS_REST_TOKEN.strip()
    if not url or not token:
        print("[REDIS] UPSTASH_REDIS_REST_URL not set; skipping local Redis REST seed.")
        return False
    try:
        import httpx
        import json

        headers = {"Authorization": f"Bearer {token}", "Content-Type": "text/plain"}
        async with httpx.AsyncClient(timeout=3.0) as client:
            if reset:
                await client.post(f"{url}/del/medimage:roster:users", headers=headers)
                await client.post(f"{url}/del/medimage:roster:deleted_emails", headers=headers)
            await client.post(
                f"{url}/set/medimage:roster:users",
                headers=headers,
                content=json.dumps(DEV_ROSTER_USERS),
            )
        print("[REDIS] Seeded local dev roster to Redis REST proxy.")
        return True
    except Exception as exc:
        print(f"[REDIS] Unavailable ({type(exc).__name__}: {exc}).")
        return False


def sync_user_to_emulator(email: str, password: str, full_name: str, role: str, uid: Optional[str] = None) -> Optional[str]:
    """Create or update a user inside the local Firebase Auth Emulator ONLY."""
    emulator_host = os.getenv("FIREBASE_AUTH_EMULATOR_HOST", "").strip()
    if not emulator_host:
        print("[DEV-AUTH] FIREBASE_AUTH_EMULATOR_HOST not set; skipping emulator user sync.")
        return uid

    parsed = urlparse(emulator_host if "://" in emulator_host else f"http://{emulator_host}")
    if (parsed.hostname or "").lower() not in {"localhost", "127.0.0.1"}:
        raise RuntimeError("SECURITY BLOCK: FIREBASE_AUTH_EMULATOR_HOST must target localhost or 127.0.0.1.")

    from firebase_admin import auth as fb_auth
    from app.core.firebase_admin import get_firebase_app

    get_firebase_app()
    try:
        existing = fb_auth.get_user_by_email(email)
        fb_auth.update_user(existing.uid, password=password, display_name=full_name)
        fb_auth.set_custom_user_claims(existing.uid, {"role": role})
        return existing.uid
    except fb_auth.UserNotFoundError:
        kwargs = {"email": email, "password": password, "display_name": full_name, "email_verified": True}
        if uid:
            kwargs["uid"] = uid
        created = fb_auth.create_user(**kwargs)
        fb_auth.set_custom_user_claims(created.uid, {"role": role})
        return created.uid
    except Exception as exc:
        print(f"[DEV-AUTH] Firebase Auth Emulator not reachable for {email}: {type(exc).__name__}")
        return uid


async def create_local_user(email: str, password: str, full_name: str, role: str) -> None:
    """Create a developer-owned local account in the Firebase Auth Emulator and local Postgres."""
    normalized_email = email.strip().lower()
    normalized_role = role.strip().lower()
    if normalized_role not in ("student", "faculty", "admin"):
        raise ValueError("Role must be one of: student, faculty, admin")

    await init_postgres()
    uid = sync_user_to_emulator(normalized_email, password, full_name.strip(), normalized_role)
    resolved_uid = uid or f"local-{uuid.uuid5(uuid.NAMESPACE_DNS, normalized_email)}"

    async with AsyncSessionLocal() as session:
        existing = (
            await session.execute(text("SELECT id FROM users WHERE email = :email"), {"email": normalized_email})
        ).scalar_one_or_none()
        if existing:
            await session.execute(
                text(
                    "UPDATE users SET firebase_uid = :uid, full_name = :name, role = :role, "
                    "status = 'active', force_password_change = false WHERE email = :email"
                ),
                {"uid": resolved_uid, "name": full_name.strip(), "role": normalized_role, "email": normalized_email},
            )
        else:
            session.add(
                User(
                    id=uuid.uuid5(uuid.NAMESPACE_DNS, normalized_email),
                    firebase_uid=resolved_uid,
                    email=normalized_email,
                    full_name=full_name.strip(),
                    role=normalized_role,
                    status="active",
                    force_password_change=False,
                )
            )
        await session.commit()

    print(f"[DEV-AUTH] Local user ready: {normalized_email} (role={normalized_role}, uid={resolved_uid})")


async def verify_all() -> None:
    try:
        async with AsyncSessionLocal() as session:
            users_cnt = (await session.execute(text("SELECT COUNT(*) FROM users"))).scalar()
            mods_cnt = (await session.execute(text("SELECT COUNT(*) FROM modules"))).scalar()
            print(f"[VERIFY][POSTGRES] OK — users={users_cnt}, modules={mods_cnt}")
    except Exception as exc:
        print(f"[VERIFY][POSTGRES] Not reachable ({type(exc).__name__})")

    mongo_uri = (settings.MONGODB_URI or settings.MONGO_URI or "").strip()
    if mongo_uri:
        try:
            import pymongo

            client = pymongo.MongoClient(mongo_uri, serverSelectionTimeoutMS=2500)
            cnt = client["gyaanlab_dev"]["users"].count_documents({})
            client.close()
            print(f"[VERIFY][MONGODB] OK — users={cnt}")
        except Exception as exc:
            print(f"[VERIFY][MONGODB] Not reachable ({type(exc).__name__})")


async def main() -> None:
    parser = argparse.ArgumentParser(description="GyaanLab Local Dev DB & Auth Manager")
    parser.add_argument("action", choices=["init", "seed", "reset", "verify", "create-user"])
    parser.add_argument("--email", help="Email for create-user")
    parser.add_argument("--password", help="Password (min 6 chars) for create-user")
    parser.add_argument("--name", help="Full name for create-user")
    parser.add_argument("--role", choices=["student", "faculty", "admin"], default="student", help="Role for create-user")
    args = parser.parse_args()

    assert_local_only()

    if args.action == "init":
        await init_postgres()
        init_and_seed_mongodb(reset=False)
    elif args.action == "seed":
        await init_postgres()
        await seed_postgres()
        for u in DEV_ROSTER_USERS:
            sync_user_to_emulator(u["email"], u["temporary_password"], u["full_name"], u["role"], u["firebase_uid"])
        init_and_seed_mongodb(reset=False)
        await seed_local_redis(reset=False)
    elif args.action == "reset":
        await reset_postgres()
        await seed_postgres()
        for u in DEV_ROSTER_USERS:
            sync_user_to_emulator(u["email"], u["temporary_password"], u["full_name"], u["role"], u["firebase_uid"])
        init_and_seed_mongodb(reset=True)
        await seed_local_redis(reset=True)
    elif args.action == "create-user":
        email = args.email or input("Local dev email: ").strip()
        password = args.password or input("Local dev password (min 6 chars): ").strip()
        name = args.name or input("Full name: ").strip()
        role = args.role
        await create_local_user(email, password, name, role)
    elif args.action == "verify":
        await verify_all()


if __name__ == "__main__":
    asyncio.run(main())
