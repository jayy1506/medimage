# GyaanLab — Local Development Environment Security Audit (`SECURITY_DEV_AUDIT.md`)

**Branch:** `feature/dev-environment` (branched from `develop`, PR targeting `develop`)  
**Scope:** Isolated local development environment, Firebase Auth Emulator integration, local database provisioning, mock Lexi AI mode, and production isolation verification.

---

## 1. Executive Summary

- **Production Auth & RBAC Unmodified:** Zero modifications were made to `backend/app/api/deps.py`, `backend/app/core/firebase_admin.py`, `frontend/src/context/AuthContext.tsx`, or `frontend/src/app/(auth)/login/page.tsx` (`git diff main --stat` returned empty for all four files). No authentication bypasses or hardcoded passwords exist in production code.
- **Deployment Configs Unmodified:** `.github/workflows/keepalive.yml`, `render.yaml`, and `frontend/wrangler.jsonc` were left 100% untouched.
- **Isolated Local Auth:** Local authentication uses the standard **Firebase Auth Emulator** (`127.0.0.1:9099`, project `gyaanlab-dev`) via `connectAuthEmulator` in `frontend/src/lib/firebase.ts` (strictly gated on `NODE_ENV === "development"` + `NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST`) and native `FIREBASE_AUTH_EMULATOR_HOST` support in `firebase-admin`.
- **No Dummy Accounts Seeded:** `backend/scripts/dev_db.py` seeds only synthetic academic content (modules, topics, sections, diagrams, question bank, assessments, coding exercises) — zero dummy user accounts or hardcoded passwords are created or seeded.
- **Privileged Credential Dependency Reported:** Authenticating *existing production* Firebase admin IDs locally against production Firebase Auth (`verify_id_token(..., check_revoked=True)`) requires privileged Firebase Admin SDK credentials (`FIREBASE_SERVICE_ACCOUNT_B64`). Per security policy, production credentials are not shared; developers use the isolated Firebase Auth Emulator (`127.0.0.1:9099`, project `gyaanlab-dev`) and provision their own local-only accounts via `npm run dev:create-user`, which cannot modify production accounts, passwords, or permissions.

---

## 2. Security-Sensitive File Changes (Before vs. After `main`)

| File | Change Summary | Risk & Mitigation |
| :--- | :--- | :--- |
| `backend/app/api/deps.py` | **Unchanged** | Production JWT verification, Postgres user lookup, and `require_role` RBAC remain identical to `main`. |
| `backend/app/core/firebase_admin.py` | **Unchanged** | Production `verify_id_token(..., check_revoked=True)` unchanged; `firebase-admin` natively routes to `FIREBASE_AUTH_EMULATOR_HOST` only when that env var is set. |
| `frontend/src/context/AuthContext.tsx` | **Unchanged** | Production login flow unchanged. |
| `frontend/src/app/(auth)/login/page.tsx` | **Unchanged** | Production login UI unchanged; no dev credentials or quick-fill buttons added. |
| `frontend/src/lib/firebase.ts` | Added `connectAuthEmulator` gated on `NODE_ENV === "development"` and `NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST` | **Mitigation:** Tree-shaken out of production `.next` client bundles (`NEXT_STATIC_DEV_MATCHES=0` verified). |
| `frontend/next.config.js` & `build.js` | Added production build fail-safe guards | **Mitigation:** Build immediately aborts (`exit 1`) if `NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST`, `FIREBASE_AUTH_EMULATOR_HOST`, `DEV_AUTH_MODE`, `NEXT_PUBLIC_DEV_AUTH_MODE`, or `LEXI_MOCK_MODE` is enabled. |
| `backend/app/core/config.py` & `backend/app/main.py` | Added `LEXI_MOCK_MODE: bool = False` and production `lifespan` guard | **Mitigation:** `lifespan` raises `RuntimeError("SECURITY BLOCK: ...")` if `ENVIRONMENT=production` and `FIREBASE_AUTH_EMULATOR_HOST` or `LEXI_MOCK_MODE` is set. |
| `frontend/src/app/api/chat/route.ts` & `backend/app/services/rag_service.py` | Added `LEXI_MOCK_MODE` academic mock responses | **Mitigation:** Strictly gated on `NODE_ENV === "development"` (frontend) and `ENVIRONMENT == "development"` (backend). |
| `docker-compose.dev.yml` & `firebase.dev.json` | Added local Postgres, MongoDB, Redis, Upstash HTTP proxy, and Firebase Auth Emulator | **Mitigation:** All published ports bound strictly to `127.0.0.1` (`5432`, `27017`, `6379`, `8079`, `9099`, `4000`). |
| `backend/scripts/dev_db.py` | Local DB init/seed/reset + `create-user` CLI | **Mitigation:** `assert_local_only()` aborts on `ENVIRONMENT=production` or any non-local host (`supabase.co`, `supabase.com`, `neon.tech`, `mongodb.net`, `upstash.io`, `onrender.com`, or remote emulator hosts). |

---

## 3. Secret Scan & Git History Findings

1. **Working Tree / Tracked Files at `HEAD`:**
   - Tracked files contain only intentional static build-prerender placeholder strings (`AIzaSyDummyKeyForStaticPrerenderingBuild123`, `AIzaSyLocalDevEmulatorKey123`, and `-----BEGIN PRIVATE KEY-----` placeholder template text in docs/config).
   - No `.env`, `.env.local`, or `serviceAccountKey.json` files are tracked or staged (verified via `git status -s` and `.gitignore`).
2. **Git History Finding (Pre-existing on `main`):**
   - `git log --all -G"AIzaSy..."` detected earlier historical commits (`b16c1b8`, `a02127a`, `e7381be`, prior to cleanup commit `9fcd0bc`) that previously contained real API key strings in git history.
   - **Recommended Remediation (Outside this PR):** Rotate any previously committed API keys in Google Cloud / Firebase / Gemini / Render dashboards and optionally rewrite history with `git filter-repo` if repository-wide history scrubbing is desired.

---

## 4. Dependency Vulnerability Audit

- **Frontend (`cd frontend; npm audit --omit=dev --json`):**
  - `info`: `0`
  - `low`: `0`
  - `moderate`: `4`
  - `high`: `5`
  - `critical`: `0`
  - `total`: `9`
- **Backend (`pip-audit`):** Not executed (no `pip-audit` run recorded in this session).

---

## 5. Verification & Test Results (Observed)

| Check | Result | Observed Evidence |
| :--- | :--- | :--- |
| **Frontend TypeScript (`npx tsc --noEmit`)** | **PASSED** | Exit code `0` |
| **Frontend Unit Tests (`npm test` / Vitest)** | **PASSED** | `2` test files, `9/9` tests passed (`topicVideos.test.ts`, `curriculum.test.ts`) |
| **Frontend Production Build (`npm run build`)** | **PASSED** | Exit code `0` (`next build`, 27 static/dynamic pages generated) |
| **Production Bundle Exclusion Check** | **PASSED** | Searched `frontend/.next/static` for `DevStudent@123`, `DevAdmin@123`, `dev.student@gyaanlab.dev`, `dev-mock-token`, `127.0.0.1:9099` → `NEXT_STATIC_DEV_MATCHES=0` |
| **Production Build Fail-Safe (`build.js`)** | **PASSED** | `NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099 node build.js` → exited `1` with `SECURITY BLOCK` |
| **Backend Security & Dev Guard Tests (`pytest`)** | **PASSED** | `python -m pytest tests/test_dev_env.py tests/test_auth.py tests/test_assessments.py -v` → `10/10` passed (`test_no_auth_bypass_in_production_or_development`, `test_production_lifespan_blocks_dev_flags`, `test_dev_db_blocks_production_and_remote_hosts`, `test_lexi_mock_mode_generates_academic_response`, plus `test_auth.py` and `test_assessments.py`) |
| **`dev_db.py` Production Environment Guard** | **PASSED** | `ENVIRONMENT=production python scripts/dev_db.py verify` → exited `1` with `RuntimeError: SECURITY BLOCK: dev_db.py cannot run when ENVIRONMENT=production.` |
| **Node Script Syntax Checks (`node -c`)** | **PASSED** | `scripts/setup-dev.js`, `scripts/reset-dev.js`, `scripts/stop-dev.js`, `scripts/test-all.js`, `scripts/create-dev-user.js`, `build.js` all passed `node -c` |
| **Docker Compose Startup & Live Local DB Seeding** | **NOT TESTED ON THIS HOST** | Docker CLI is not installed on this Windows host (`docker --version` unavailable), so `docker compose -f docker-compose.dev.yml up -d`, live Firebase Auth Emulator login, and live Postgres/Mongo/Redis seeding must be verified on a machine with Docker Desktop running. |

---

## 6. Branch & Deployment Isolation Controls

- `feature/dev-environment` is branched from `develop` and targets `develop` via Pull Request.
- No commits were pushed to `main` and no auto-merge or deployment was triggered.
- Teammates work on `feature/module-1` and `feature/module-2` branched from `develop` and open PRs into `develop`.
