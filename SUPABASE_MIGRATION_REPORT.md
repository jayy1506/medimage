# GyaanLab — Supabase Account Migration & Verification Report

**New Supabase Project Ref:** `igepyqqpydtarzzovzrq`  
**New Supabase URL:** `https://igepyqqpydtarzzovzrq.supabase.co`  
**Pooler Host:** `aws-1-eu-west-1.pooler.supabase.com:5432`  
**Preserved Architecture:** Firebase Authentication (`medimage-ca668`), FastAPI backend, MongoDB, Upstash Redis (no Supabase Auth or `@supabase/ssr` introduced).

---

## 1. Replaced Project References
All occurrences of the previous Supabase project (`kvczdcztgohgrdeswpvn`) were replaced with `igepyqqpydtarzzovzrq`:
- [frontend/wrangler.jsonc](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/E-Learning/frontend/wrangler.jsonc): Updated `NEXT_PUBLIC_SUPABASE_STORAGE_URL` and added `NEXT_PUBLIC_SUPABASE_URL`.
- `.env.local` and `frontend/.env.local` (gitignored): Updated `NEXT_PUBLIC_SUPABASE_STORAGE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- [backend/app/db/session.py](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/E-Learning/backend/app/db/session.py): Added `statement_cache_size=0` for `:6543/` PgBouncer transaction pooler alongside `ssl=True` for Supabase pooler hosts.

---

## 2. Idempotent Schema, `pgvector`, RLS & Data Migration Script
Created [backend/scripts/migrate_to_supabase.py](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/E-Learning/backend/scripts/migrate_to_supabase.py), which:
1. Enables `vector` (`pgvector`) and `uuid-ossp` extensions.
2. Creates all 20 SQLAlchemy tables (`users`, `subjects`, `modules`, `topics`, `diagrams`, `topic_sections`, `visual_assets`, `question_bank`, `assessments`, `attempts`, `coding_exercises`, `user_progress`, `subject_enrolments`, `faculty_subject_assignments`, `experiment_submissions`, `eqb_documents`, `eqb_questions`, `faculty_remarks`, `learning_resources`, `audit_logs`) plus `rag_chunks (vector(384))` and IVFFlat cosine index.
3. Applies auth-sync columns (`password_changed_at`, `password_reset_at`, `password_reset_by`, `last_login_at`, `auth_sync_status`) on `users`.
4. Enables Row-Level Security (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY`) on `users`, `user_progress`, `attempts`, `experiment_submissions`, and `audit_logs`.
5. Copies existing records read-only from `OLD_DATABASE_URL` to `DATABASE_URL` using `ON CONFLICT DO NOTHING` (never modifying or deleting the old database).

### Run Migration (after substituting your database password)
```powershell
$env:DATABASE_URL="postgresql://postgres.igepyqqpydtarzzovzrq:<URL_ENCODED_DB_PASSWORD>@aws-1-eu-west-1.pooler.supabase.com:5432/postgres?sslmode=require"
$env:OLD_DATABASE_URL="<OPTIONAL_OLD_SUPABASE_POSTGRES_URL>"
cd backend
python scripts/migrate_to_supabase.py
```

---

## 3. Updated Render Environment Configuration
Set in **Render -> Service -> Environment**:
- `ENVIRONMENT=production`
- `PORT=10000`
- `NEXT_PUBLIC_API_URL=/api/v1`
- `DATABASE_URL=postgresql://postgres.igepyqqpydtarzzovzrq:<URL_ENCODED_DB_PASSWORD>@aws-1-eu-west-1.pooler.supabase.com:5432/postgres?sslmode=require`
- `NEXT_PUBLIC_SUPABASE_URL=https://igepyqqpydtarzzovzrq.supabase.co`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_4e5BjuW8WossHyCdRzOPrg_gxaNltG9`
- `NEXT_PUBLIC_SUPABASE_STORAGE_URL=https://igepyqqpydtarzzovzrq.supabase.co/storage/v1/object/public/visual-assets`
- `FIREBASE_PROJECT_ID=medimage-ca668`
- `FIREBASE_API_KEY=<your-firebase-web-api-key>`
- `FIREBASE_SERVICE_ACCOUNT_B64=<base64-encoded-service-account-json>`
- `MONGODB_URI`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`

*(And add `NEXT_PUBLIC_FIREBASE_*` + `NEXT_PUBLIC_API_URL=/api/v1` in Render Secret File `.env` for Docker build-time Next.js bundling.)*

---

## 4. Verification & Rollback Plan
- **Verified in this session:**
  - `https://igepyqqpydtarzzovzrq.supabase.co/rest/v1/` reachable (HTTP `401` without JWT, confirming project & publishable key are active).
  - `cd backend; python -m pytest tests/test_dev_env.py tests/test_auth.py tests/test_auth_sync_e2e.py tests/test_security_audit.py -v`: **14 passed, 0 failed**.
  - `cd frontend; npx tsc --noEmit`: **0 errors**; `npm test`: **3 files, 21 tests passed**.
- **Pending live DB password:** Live PostgreSQL migration/row-count verification against `aws-1-eu-west-1.pooler.supabase.com:5432` requires your actual Supabase database password (placeholder `[YOUR-DATABASE-PASSWORD]` was not filled in).
- **Rollback Plan:** Because the old Supabase project (`kvczdcztgohgrdeswpvn`) is **not** modified or deleted, reverting `DATABASE_URL` and `NEXT_PUBLIC_SUPABASE_*` in Render and redeploying immediately restores the previous database with zero data loss.
