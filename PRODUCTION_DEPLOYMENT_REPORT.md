# GyaanLab — Production Deployment & Auth Sync Report

**Branch:** `fix/auth-db-sync`  
**Date:** 2026-12-17

---

## 1. Modified & Added Files
- [backend/app/api/v1/auth.py](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/E-Learning/backend/app/api/v1/auth.py): Added `GET /api/v1/auth/firebase-config` (public Web SDK config only, `503` if unconfigured), `GET /api/v1/auth/lookup-name`, and `POST /api/v1/auth/change-password`.
- [backend/app/core/config.py](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/E-Learning/backend/app/core/config.py): Added optional public Firebase Web config fields (`FIREBASE_AUTH_DOMAIN`, `FIREBASE_STORAGE_BUCKET`, `FIREBASE_MESSAGING_SENDER_ID`, `FIREBASE_APP_ID`, `FIREBASE_MEASUREMENT_ID`).
- [backend/app/core/firebase_admin.py](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/E-Learning/backend/app/core/firebase_admin.py): Enforced `project_id == medimage-ca668` validation on `FIREBASE_SERVICE_ACCOUNT_B64` and explicit `RuntimeError` if Admin credentials are missing in `ENVIRONMENT=production`.
- [backend/app/main.py](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/E-Learning/backend/app/main.py): Added startup validation in `lifespan()` for `ENVIRONMENT=production` (`FIREBASE_API_KEY`, `FIREBASE_PROJECT_ID`, `FIREBASE_SERVICE_ACCOUNT_B64`, hosted non-localhost `DATABASE_URL`).
- [backend/app/db/session.py](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/E-Learning/backend/app/db/session.py): Added `statement_cache_size=0` for Supabase `:6543/` PgBouncer transaction poolers alongside `ssl=True`.
- [backend/scripts/migrate_to_supabase.py](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/E-Learning/backend/scripts/migrate_to_supabase.py): Idempotent schema, `pgvector`, RLS, and read-only data copy script targeting `igepyqqpydtarzzovzrq`.
- [frontend/src/lib/firebase.ts](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/E-Learning/frontend/src/lib/firebase.ts): Removed `BUILD_FALLBACK_API_KEY` dummy key; added `ensureFirebaseAuth()` to initialize dynamically from `NEXT_PUBLIC_FIREBASE_*` or runtime `/api/v1/auth/firebase-config`.
- [frontend/src/context/AuthContext.tsx](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/E-Learning/frontend/src/context/AuthContext.tsx): Updated all Firebase operations to `await ensureFirebaseAuth()`.
- [render.yaml](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/E-Learning/render.yaml), [Dockerfile](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/E-Learning/Dockerfile), [frontend/.env.example](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/E-Learning/frontend/.env.example), [frontend/wrangler.jsonc](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/E-Learning/frontend/wrangler.jsonc): Removed `NEXT_PUBLIC_UPSTASH_REDIS_REST_*` client exposure and dummy Firebase key default; updated Supabase project references to `igepyqqpydtarzzovzrq`.

---

## 2. Required Render Environment Variable Names
- `ENVIRONMENT=production`
- `PORT=10000`
- `NEXT_PUBLIC_API_URL=/api/v1`
- `DATABASE_URL` (hosted Supabase pooler URL: `postgresql://postgres.igepyqqpydtarzzovzrq:<PASSWORD>@aws-1-eu-west-1.pooler.supabase.com:5432/postgres?sslmode=require`)
- `MONGODB_URI`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `FIREBASE_PROJECT_ID=medimage-ca668`
- `FIREBASE_API_KEY`
- `FIREBASE_SERVICE_ACCOUNT_B64`
- `NEXT_PUBLIC_SUPABASE_URL=https://igepyqqpydtarzzovzrq.supabase.co`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_SUPABASE_STORAGE_URL=https://igepyqqpydtarzzovzrq.supabase.co/storage/v1/object/public/visual-assets`
- `GEMINI_API_KEY` / `GEMINI_API_KEYS` (and optional `GROQ_API_KEY`, `OLLAMA_API_KEY`)

---

## 3. Verification & Status
- **Live Firebase Admin SDK (`medimage-ca668`):** Verified (`has_firebase_admin_credentials: True`, `39` live users listed via `list_all_firebase_users()`).
- **Live `/api/v1/auth/firebase-config`:** Verified returning public `medimage-ca668` Web config with no private keys or dummy key.
- **Dry-run user reconciliation (`backend/scripts/reconcile_users.py`):** Executed; wrote [USER_RECONCILIATION_REPORT.md](file:///c:/Users/jthak/OneDrive/Attachments/Desktop/E-Learning/USER_RECONCILIATION_REPORT.md).
- **Backend tests (`python -m pytest -v`):** **31 passed, 0 failed** (uses isolated in-memory Firebase & DB mocks for E2E auth lifecycle).
- **Frontend checks:** `npx tsc --noEmit` (**0 errors**), `npm test` (**3 files, 21 tests passed**), `npm run build` (**31/31 routes**).
- **Client bundle secret scan (`frontend/.next/static/**/*.js`):** **0 hits** for dummy Firebase key, `BEGIN PRIVATE KEY`, `UPSTASH_REDIS_REST_TOKEN`, `mongodb+srv://`, or `postgresql+asyncpg://`.

---

## 4. Remaining Blockers Before Live Production Cutover
1. **Hosted Supabase `DATABASE_URL` password:** `backend/.env` still has a local `localhost:5432` `DATABASE_URL` because the new Supabase database password for `igepyqqpydtarzzovzrq` has not been supplied. Run `python backend/scripts/migrate_to_supabase.py` with the real hosted `DATABASE_URL` (and optional `OLD_DATABASE_URL`) before switching Render traffic.
2. **Rotate pasted Firebase service account key:** Since the service account JSON was pasted in chat, rotate/replace that private key in Firebase Console and update `FIREBASE_SERVICE_ACCOUNT_B64` in Render Environment Variables.
3. **Live Render E2E smoke test:** Once deployed to Render with the hosted `DATABASE_URL` and `FIREBASE_SERVICE_ACCOUNT_B64`, execute one live admin-create -> first-login password change -> login with new password -> admin password reset check against the live Render URL.

---

## 5. Deployment & Rollback Instructions
1. Set all Render Environment Variables listed in Section 2.
2. Run `python backend/scripts/migrate_to_supabase.py` against the new Supabase `DATABASE_URL`.
3. Merge `fix/auth-db-sync` via PR and trigger Render **Clear build cache & deploy**.
4. **Rollback:** Old Supabase database (`kvczdcztgohgrdeswpvn`) was not modified or deleted. Revert `DATABASE_URL` in Render or redeploy the prior commit to roll back immediately.
