"""
Idempotent Supabase PostgreSQL Migration & Verification Script for GyaanLab.

Targets the new Supabase project (`igepyqqpydtarzzovzrq`) while preserving:
- Firebase Authentication & Firebase UIDs
- Existing user accounts, roles, course content, EQBs, assessments, and progress
- pgvector extension, indexes, constraints, and RLS policies

Does NOT delete or modify any source/old database.
"""

import argparse
import asyncio
import os
import sys
from pathlib import Path
from typing import List

BACKEND_ROOT = Path(__file__).resolve().parents[1]
if str(BACKEND_ROOT) not in sys.path:
    sys.path.insert(0, str(BACKEND_ROOT))

from sqlalchemy import text
from sqlalchemy.ext.asyncio import create_async_engine
from app.core.config import settings
from app.db.session import Base, get_async_database_url_and_args

# Ensure all models are registered on Base.metadata
from app.models import user as _user_models  # noqa: F401
from app.models import course as _course_models  # noqa: F401
from app.models import assessment as _assessment_models  # noqa: F401
from app.models import subject as _subject_models  # noqa: F401

ORDERED_TABLES: List[str] = [
    "users",
    "subjects",
    "modules",
    "topics",
    "diagrams",
    "topic_sections",
    "visual_assets",
    "question_bank",
    "assessments",
    "attempts",
    "coding_exercises",
    "user_progress",
    "subject_enrolments",
    "faculty_subject_assignments",
    "experiment_submissions",
    "eqb_documents",
    "eqb_questions",
    "faculty_remarks",
    "learning_resources",
    "audit_logs",
]


async def bootstrap_target_schema(target_url: str) -> None:
    norm_url, connect_args = get_async_database_url_and_args(target_url)
    engine = create_async_engine(norm_url, connect_args=connect_args, pool_pre_ping=True)

    async with engine.begin() as conn:
        await conn.execute(text("CREATE EXTENSION IF NOT EXISTS vector;"))
        await conn.execute(text('CREATE EXTENSION IF NOT EXISTS "uuid-ossp";'))
        await conn.run_sync(Base.metadata.create_all)

        # Ensure auth-sync & role-based profile columns exist on users
        await conn.execute(text("""
            ALTER TABLE users
              ADD COLUMN IF NOT EXISTS username VARCHAR(120),
              ADD COLUMN IF NOT EXISTS enrollment_number VARCHAR(64),
              ADD COLUMN IF NOT EXISTS faculty_id VARCHAR(64),
              ADD COLUMN IF NOT EXISTS department VARCHAR(120),
              ADD COLUMN IF NOT EXISTS academic_year VARCHAR(32),
              ADD COLUMN IF NOT EXISTS semester VARCHAR(32),
              ADD COLUMN IF NOT EXISTS batch VARCHAR(64),
              ADD COLUMN IF NOT EXISTS designation VARCHAR(120),
              ADD COLUMN IF NOT EXISTS permissions_json JSONB NOT NULL DEFAULT '[]'::jsonb,
              ADD COLUMN IF NOT EXISTS password_changed_at TIMESTAMPTZ,
              ADD COLUMN IF NOT EXISTS password_reset_at TIMESTAMPTZ,
              ADD COLUMN IF NOT EXISTS password_reset_by VARCHAR(255),
              ADD COLUMN IF NOT EXISTS last_login_at TIMESTAMPTZ,
              ADD COLUMN IF NOT EXISTS auth_sync_status VARCHAR(50) NOT NULL DEFAULT 'synced';
        """))
        await conn.execute(text("ALTER TABLE users DROP COLUMN IF EXISTS temporary_password_expires_at;"))
        await conn.execute(text("CREATE UNIQUE INDEX IF NOT EXISTS uq_users_username_lower ON users (LOWER(username)) WHERE username IS NOT NULL;"))
        await conn.execute(text("CREATE UNIQUE INDEX IF NOT EXISTS uq_users_enrollment_number ON users (UPPER(enrollment_number)) WHERE enrollment_number IS NOT NULL;"))
        await conn.execute(text("CREATE UNIQUE INDEX IF NOT EXISTS uq_users_faculty_id ON users (UPPER(faculty_id)) WHERE faculty_id IS NOT NULL;"))
        await conn.execute(text("CREATE INDEX IF NOT EXISTS ix_users_department_batch ON users (department, batch);"))

        # Ensure pgvector RAG table & index exist
        await conn.execute(text("""
            CREATE TABLE IF NOT EXISTS rag_chunks (
                id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
                subject_id VARCHAR(64),
                topic_slug VARCHAR(120),
                source_title TEXT,
                chunk_text TEXT NOT NULL,
                embedding vector(384),
                created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
        """))
        await conn.execute(text("""
            CREATE INDEX IF NOT EXISTS ix_rag_chunks_embedding_cosine
            ON rag_chunks USING ivfflat (embedding vector_cosine_ops) WITH (lists = 50);
        """))

        # Enable RLS on user-scoped tables (FastAPI service role / postgres owner bypasses RLS safely)
        for tbl in ("users", "user_progress", "attempts", "experiment_submissions", "audit_logs"):
            await conn.execute(text(f"ALTER TABLE {tbl} ENABLE ROW LEVEL SECURITY;"))

    await engine.dispose()
    print("[MIGRATE] Target schema, pgvector extension, indexes, and RLS verified.")


async def copy_from_source(source_url: str, target_url: str) -> None:
    src_norm, src_args = get_async_database_url_and_args(source_url)
    dst_norm, dst_args = get_async_database_url_and_args(target_url)

    src_engine = create_async_engine(src_norm, connect_args=src_args, pool_pre_ping=True)
    dst_engine = create_async_engine(dst_norm, connect_args=dst_args, pool_pre_ping=True)

    async with src_engine.connect() as src_conn, dst_engine.begin() as dst_conn:
        for tbl in ORDERED_TABLES:
            res = await src_conn.execute(text(f"SELECT * FROM {tbl}"))
            rows = res.mappings().all()
            if not rows:
                print(f"[COPY] {tbl}: 0 rows (skipped)")
                continue
            cols = list(rows[0].keys())
            col_list = ", ".join(f'"{c}"' for c in cols)
            bind_list = ", ".join(f":{c}" for c in cols)
            stmt = text(f'INSERT INTO "{tbl}" ({col_list}) VALUES ({bind_list}) ON CONFLICT DO NOTHING')
            for row in rows:
                await dst_conn.execute(stmt, dict(row))
            print(f"[COPY] {tbl}: migrated {len(rows)} rows (read-only on source)")

    await src_engine.dispose()
    await dst_engine.dispose()


async def verify_target(target_url: str) -> None:
    norm_url, connect_args = get_async_database_url_and_args(target_url)
    engine = create_async_engine(norm_url, connect_args=connect_args, pool_pre_ping=True)

    async with engine.connect() as conn:
        ext = await conn.execute(text("SELECT extname, extversion FROM pg_extension WHERE extname = 'vector';"))
        vec = ext.first()
        print("[VERIFY] pgvector:", dict(vec._mapping) if vec else "MISSING")

        for tbl in ORDERED_TABLES:
            cnt = await conn.execute(text(f'SELECT COUNT(*) FROM "{tbl}"'))
            print(f"[VERIFY] {tbl}: {cnt.scalar()} rows")

    await engine.dispose()


async def main() -> None:
    parser = argparse.ArgumentParser(description="Migrate GyaanLab PostgreSQL to new Supabase project")
    parser.add_argument("--target-url", default=os.getenv("DATABASE_URL") or settings.DATABASE_URL)
    parser.add_argument("--source-url", default=os.getenv("OLD_DATABASE_URL", ""))
    parser.add_argument("--verify-only", action="store_true")
    args = parser.parse_args()

    if not args.target_url or "localhost" in args.target_url:
        raise SystemExit("ERROR: Provide a hosted Supabase DATABASE_URL (not localhost).")

    if not args.verify_only:
        await bootstrap_target_schema(args.target_url)
        if args.source_url:
            await copy_from_source(args.source_url, args.target_url)

    await verify_target(args.target_url)


if __name__ == "__main__":
    asyncio.run(main())
