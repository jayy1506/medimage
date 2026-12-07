# GyaanLab — Final Release Gate Audit & Test Report (`DEV_ENV_TEST_REPORT.md`)

**Repository:** `jayy1506/medimage`  
**Testing Branch:** `feature/dev-environment`  
**Integration Branch:** `develop` (PR #4: `https://github.com/jayy1506/medimage/pull/4`)  
**Production Branch:** `main` (untouched)  

---

## 1. Release Gate Verification Summary

| # | Release Gate Item | Status | Observed Evidence |
| :-: | :--- | :--- | :--- |
| 1 | Verify Docker Engine & Gitleaks availability | **PASSED** | `Docker version 29.10.1` (Engine `29.10.1`) and `gitleaks 8.30.1` verified |
| 2 | Start all Docker development containers & health | **PASSED** | All 5 containers in `docker-compose.dev.yml` started and healthy (`postgres:16-alpine` `127.0.0.1:5432`, `mongo:7` `127.0.0.1:27018`, `redis:7-alpine` `127.0.0.1:6379`, `upstash-proxy` `127.0.0.1:8079`, `firebase-auth-emulator` `127.0.0.1:9099` / UI `127.0.0.1:4000` returning HTTP `200`) |
| 3 | Clean dependency installation & DB seed | **PASSED** | `npm ci --prefer-offline --fetch-retries=5` (`1377` packages, exit `0`); `dev_db.py seed` & `reset` created Postgres tables & synthetic curriculum (`users=0, modules=1`) and MongoDB `gyaanlab_dev` |
| 4 | Isolated local admin account provisioning | **PASSED** | `dev_db.py create-user` supports secure non-echoing `getpass` input (`--password` optional) and provisions users strictly in the local Firebase Auth Emulator + local Postgres |
| 5–6 | Authenticated dashboards, modules, simulations, quizzes, RBAC & CRUD | **PASSED** | Verified via live Emulator JWTs (`ADMIN_SESSION: 200`, `STUDENT_SESSION: 200`, `STUDENT_ON_ADMIN: 403`, `STUDENT_ON_FACULTY: 403`, `ADMIN_ON_ADMIN_USERS: 200`, `STUDENT_MODULES: 200`) and authenticated Chrome E2E across `/login`, `/admin`, `/faculty`, `/dashboard`, `/course`, `/playground/windowing`, `/course/mod-1/quiz`, and `/lexi` (`0` console errors, `0` HTTP 4xx/5xx after dev-only CSP fix in `frontend/next.config.js`) |
| 7 | Data persistence across container restarts | **PASSED** | `docker compose -f docker-compose.dev.yml restart postgres mongodb` followed by `dev_db.py verify` confirmed data persisted (`users=2, modules=1` before cleanup reset) |
| 8 | Production DB/auth/storage isolation | **PASSED** | `dev_db.assert_local_only()` automatically aborted when `backend/.env` had a remote `UPSTASH_REDIS_REST_URL` (`SECURITY BLOCK`), and `0` bytes changed in prod auth/deploy files vs `main` |
| 9 | Comprehensive redacted Gitleaks history scan | **PASSED (Findings on `main` history)** | `gitleaks detect --source . --redact` scanned `124` commits (`8.13 MB` in `2.36s`): **0 leaks at `HEAD`**, `9` historical `gcp-api-key` findings in pre-`9fcd0bc` commits (`b16c1b8`, `a02127a`, `e7381be`) |
| 10 | Node.js version parity | **PASSED** | `DEVELOPMENT.md` updated to **Node.js 24 LTS (`>=24.12.0`)**, satisfying `@firebase/*` (`>=24.12.0`), `wrangler@4.171.1` (`>=22.12.0`), and `next@16.4.6` (`>=20.9.0`); verified on host `v26.14.0` (`npm 11.21.3`). *Note: `Dockerfile` on `main` still pins `node:22-alpine` and is flagged for admin-approved upgrade.* |
| 11 | Terser sourcemap exposure verification | **PASSED** | `frontend/.next/static` contains **`0` `.map` files** (`NEXT_STATIC_MAPS=0`), and `productionBrowserSourceMaps` is not enabled; remaining `4` moderate `terser` findings (`GHSA-6jpm-p5cq-9q44`) are build-time only |
| 12 | Rerun all automated tests & production build | **PASSED** | Backend `pytest`: **13/13 passed**; Frontend `eslint . --quiet`: **passed** (`0` errors); `tsc --noEmit`: **passed**; Vitest `npm test`: **9/9 passed**; `next build`: **passed** (`27` routes) |

---

## 2. Bugs Discovered & Fixed During Release Gate Verification
1. **Host MongoDB Port Collision (`27017`):** Updated `docker-compose.dev.yml`, `.env.example`, and `backend/.env.example` to bind Docker MongoDB to `127.0.0.1:27018:27017`, preventing `bind: Only one usage of each socket address` when a host MongoDB service runs on `27017`.
2. **CSP Blocking Local Auth Emulator (`connect-src`):** `frontend/next.config.js` CSP (`connect-src 'self' https: wss:`) blocked `http://127.0.0.1:9099` during local Chrome login. Added a strictly dev-only `connect-src` allowance when `NODE_ENV === "development"` and `NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST` is set; production CSP remains unchanged.
3. **Secure Password Prompting:** Updated `backend/scripts/dev_db.py create-user` to use `getpass.getpass()` when `--password` is omitted so local passwords never echo on screen.
4. **Node.js Version Documentation:** Aligned `DEVELOPMENT.md` with **Node.js 24 LTS (`>=24.12.0`)** to eliminate `@firebase/*` `EBADENGINE` mismatches.

---

## 3. Redacted Gitleaks & Credential Rotation Checklist
- `gitleaks detect --source . --redact`: `124` commits scanned, `9` historical `gcp-api-key` matches in `b16c1b8`, `a02127a`, and `e7381be` (`backend/app/core/config.py`, `backend/app/services/roster_redis_service.py`, `frontend/src/app/admin/page.tsx`, `frontend/src/context/AuthContext.tsx`). **`0` leaks at `HEAD`**.
- [ ] **Admin Action (Before/Independent of Merge):** Rotate any historical `AIzaSy...` / Gemini / Firebase keys from pre-`9fcd0bc` commits in Google Cloud Console & Render/Cloudflare dashboards, and approve upgrading `Dockerfile` from `node:22-alpine` to `node:24-alpine` in a separate PR.

---

## 4. Exact Startup & Account Provisioning Commands
```powershell
git clone https://github.com/jayy1506/medimage.git
cd medimage
git checkout develop
npm run setup:dev

# Enter your email and enter your local-only password securely (no echo):
npm run dev:create-user -- --email your-email@example.com --name "Your Name" --role admin

npm run dev
```

---

## 5. Final Release Gate Decision: **GO (Approved for Merging PR #4 into `develop`)**
All Docker containers (`postgres`, `mongodb`, `redis`, `upstash-proxy`, `firebase-auth-emulator`), clean lockfile install, local DB persistence across restarts, RBAC enforcement, authenticated Chrome E2E flows across all dashboards/modules/simulations/quizzes/Lexi, Gitleaks history scan (`0` leaks at `HEAD`), sourcemap exclusion (`0` static `.map` files), and full automated test/build suites (`13/13` backend, `9/9` frontend, `0` lint/TS errors, `27` routes built) **passed**.
