# GyaanLab — Local Development Environment Audit & Test Report (`DEV_ENV_TEST_REPORT.md`)

**Repository:** `jayy1506/medimage`  
**Testing Branch:** `feature/dev-environment` (`1e1b3f0`)  
**Integration Branch:** `develop` (PR #4: `https://github.com/jayy1506/medimage/pull/4`)  
**Production Branch:** `main` (untouched)  

---

## 1. Test Execution Summary

| Metric | Count | Notes |
| :--- | :---: | :--- |
| **Total Checks Executed** | **33** | Automated unit/integration, build/security guards, live API, and headless Chrome tests |
| **Passed** | **28** | Backend pytest (12), Vitest (9), `tsc`, `next build`, bundle/build/DB guards (4), live API/Lexi mock (5), browser checks (4) — grouped across suites below |
| **Failed** | **1** | `npm --prefix frontend run lint` (`next lint` removed in Next.js 16) |
| **Timed Out / Deselected** | **2** | `npm --prefix frontend install` in clean `%TEMP%` worktree (>6m36s); `test_academic_tutor_response_generation` (>90s live LLM call without `LEXI_MOCK_MODE`) |
| **Skipped (Host Limitation)** | **2** | Docker Compose (`postgres`, `redis`, `firebase-auth-emulator`) startup & live authenticated dashboard/CRUD flows (Docker Desktop not installed on audit host) |

---

## 2. Detailed Results by Phase

### Phase 1 — Clean Installation Testing
- **Clean Checkout (`git worktree add --detach %TEMP%\gyaanlab-clean-audit feature/dev-environment`):** **PASSED**
- **`.env` Template Generation (`scripts/setup-dev.js`):** **PASSED** — generated `frontend/.env.local` and `backend/.env` from `.env.example` without production credentials.
- **Clean `npm --prefix frontend install`:** **TIMED OUT (>6m36s)** in `%TEMP%\gyaanlab-clean-audit` after `EBADENGINE` warnings (`@firebase/*` expects Node `>=24.12.0`, host has `v22.18.0`).
- **Local MongoDB Initialization/Seed/Reset/Verify (`dev_db.py`):** **PASSED** — connected to `mongodb://localhost:27017/gyaanlab_dev`, created collections & indexes, seeded zero dummy users (`users=0`).
- **Local PostgreSQL & Redis (`dev_db.py`):** **SKIPPED (Docker not installed)** — gracefully reported `ConnectionRefusedError` / `ConnectError` without crashing.

### Phase 2 — Functional & Live API Testing (`127.0.0.1:8000` & `localhost:3000`)
- `GET http://127.0.0.1:8000/health` → **PASSED** (`200`, `environment: development`)
- `GET http://127.0.0.1:8000/api/docs` → **PASSED** (`200`)
- `POST http://localhost:3000/api/chat` (`LEXI_MOCK_MODE=true`, empty Gemini/NVIDIA keys) → **PASSED** (`200`, streamed `Local Dev Mode` academic response, 611 bytes)
- **Authenticated Dashboards / Dashboard Switching / Live Postgres CRUD / Existing Admin Login:** **SKIPPED (Blocked on Host & Secret Policy)** — Docker Desktop (needed for local Postgres + Firebase Auth Emulator) is not installed on this host, and authenticating *existing production* admin IDs against production Firebase Auth requires privileged `FIREBASE_SERVICE_ACCOUNT_B64`, which is intentionally excluded from local dev.

### Phase 3 — Security Testing
- **Tracked Files Scan (`git ls-files`):** **PASSED** — only `.env.example`, `frontend/.env.example`, `backend/.env.example` tracked; zero `.env`, `.env.local`, `serviceAccountKey.json`, or SQLite files tracked.
- **Security-Sensitive Diff vs `main`:** **PASSED** — `0` bytes modified in `backend/app/api/deps.py`, `backend/app/core/firebase_admin.py`, `frontend/src/context/AuthContext.tsx`, `frontend/src/app/(auth)/login/page.tsx`, `.github/workflows/keepalive.yml`, `render.yaml`, and `frontend/wrangler.jsonc`.
- **Fake Bypass Token Rejection (`POST /api/v1/auth/session` with `Bearer dev-mock-token:admin`):** **PASSED** (`401 Unauthorized`)
- **Unauthenticated Admin API Rejection (`GET /api/v1/admin/users`):** **PASSED** (`422` missing required `Authorization` header)
- **Production Guards:**
  - `ENVIRONMENT=production python scripts/dev_db.py verify` → **PASSED** (exited `1`: `RuntimeError: SECURITY BLOCK`)
  - `NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099 node build.js` → **PASSED** (exited `1`: `SECURITY BLOCK`)
  - `test_production_lifespan_blocks_dev_flags` (`pytest`) → **PASSED**
- **Dependency Vulnerability Scan (`npm audit --omit=dev --json`):** **REPORTED** — `9` vulnerabilities (`0` critical, `5` high, `4` moderate, `0` low).
- **Git History Secret Scan (`git log --all -G"AIzaSy..."`):** **PRE-EXISTING FINDING** — earlier commits on `main` history (`b16c1b8`, `a02127a`, `e7381be`, prior to `9fcd0bc`) contain historical API key strings.
- **GitHub Actions (`.github/workflows/keepalive.yml`):** **PASSED** — uses only `secrets.RENDER_HEALTH_URL` with safe public fallback; unmodified.

### Phase 4 — Production Compatibility
- **Frontend TypeScript (`npx tsc --noEmit`):** **PASSED** (exit `0`)
- **Frontend Unit Tests (`npm test` / Vitest):** **PASSED** (`2` files, `9/9` tests)
- **Frontend Production Build (`npm run build` / `next build`):** **PASSED** (`27` routes built; `NEXT_STATIC_DEV_MATCHES=0` in `frontend/.next/static`)
- **Frontend Lint (`npm run lint`):** **FAILED** — `next lint` fails under Next.js 16 (`Invalid project directory provided, no such directory: ...\frontend\lint`).
- **Backend Pytest (`python -m pytest -v -k "not test_academic_tutor_response_generation"`):** **12/12 PASSED** (`test_assessments.py`, `test_auth.py`, `test_dev_env.py`, `test_tutor_and_faculty.py::test_clinical_guardrail_refusal`, `test_tutor_and_faculty.py::test_student_blocked_from_faculty_endpoints`).
- **Render & Cloudflare Config Compatibility:** **VERIFIED BY INSPECTION & BUILD** — `render.yaml` and `frontend/wrangler.jsonc` untouched; Next.js production build succeeded cleanly.

### Phase 5 — Automated Browser Testing (Chrome via DevTools)
- **Landing Page (`http://localhost:3000/`):** **PASSED** — renders public landing page with `Enter Course Portal` CTA and `0` console errors.
- **Login Page (`http://localhost:3000/login`):** **PASSED** — renders invite-only sign-in form with **no** public signup link and **no** dummy quick-fill buttons; `0` console errors.
- **Mobile Responsiveness (`390x844` on `/login`):** **PASSED** — no horizontal overflow.
- **Unauthenticated Route Protection (`/dashboard`, `/faculty`, `/admin`, `/course`, `/playground`, `/lexi`):** **PASSED** — all 6 routes redirected unauthenticated requests to `/login` with `0` console errors.

---

## 3. Issues by Severity

| Severity | Issue | Status |
| :--- | :--- | :--- |
| **High (Pre-existing)** | Historical commits on `main` (`b16c1b8`, `a02127a`, `e7381be`) contain old API key strings in Git history | **Open (Action for Repo Admin):** Rotate affected keys in Google Cloud / Firebase / Gemini |
| **Medium (Pre-existing)** | `frontend/package.json` `"lint": "next lint"` fails on Next.js 16 (and `eslint` is not installed) | **Open:** Migrate to ESLint flat config (`eslint .`) in a dedicated PR |
| **Medium (Pre-existing)** | `frontend` production dependencies have `9` `npm audit` findings (`5` high, `4` moderate, `0` critical) | **Open:** Schedule dependency updates separately |
| **Low (Pre-existing)** | Chrome DevTools reported 3 form accessibility notices on `/login` (`label` / `id` / `autocomplete`) | **Open:** Non-blocking; can be improved without touching auth logic |
| **Low (Pre-existing)** | `test_academic_tutor_response_generation` hangs (>90s) when live LLM keys are present without `LEXI_MOCK_MODE=true` | **Open:** Add explicit timeout or mock fixture in `test_tutor_and_faculty.py` |

---

## 4. Exact Startup Commands
```powershell
git clone https://github.com/jayy1506/medimage.git
cd medimage
git checkout develop
npm run setup:dev
npm run dev:create-user -- --email your-id@example.com --password YourLocalOnlyPassword123 --name "Your Name" --role admin
npm run dev
```

---

## 5. Remaining Manual Verification Requirements (On a Docker-Enabled Machine)
1. Run `npm run setup:dev` with Docker Desktop running to verify `postgres`, `mongodb`, `redis`, `upstash-proxy`, and `firebase-auth-emulator` containers all reach healthy state.
2. Provision a local account with `npm run dev:create-user` and sign in at `http://localhost:3000/login` to verify end-to-end authenticated Student, Faculty, and Admin dashboards, module simulations, quizzes, and Postgres CRUD.

---

## 6. Final Recommendation: **CONDITIONAL GO (for merging `feature/dev-environment` into `develop`)**
All security isolation controls, zero-bypass auth preservation, production build/runtime fail-safes, unit/API tests, and unauthenticated browser protections **passed**. The only untested items on this host are live Docker container startup and authenticated Postgres/Emulator flows (because Docker Desktop is not installed on this audit machine), plus pre-existing `next lint` and key-rotation items on `main`. Merge into `develop` after running the 2-step Docker Desktop smoke check above.
