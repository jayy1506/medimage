# GyaanLab — Final Development Environment Remediation & Test Report (`DEV_ENV_TEST_REPORT.md`)

**Repository:** `jayy1506/medimage`  
**Testing Branch:** `feature/dev-environment`  
**Integration Branch:** `develop` (PR #4: `https://github.com/jayy1506/medimage/pull/4`)  
**Production Branch:** `main` (untouched)  

---

## 1. Remediation Summary

| # | Remediation Item | Status | Observed Evidence |
| :-: | :--- | :--- | :--- |
| 1 | Verify Node.js version satisfies dependencies | **PASSED** | `node -v` → `v26.14.0`, `npm -v` → `11.21.3` (satisfies `@firebase/*` `>=24.12.0`) |
| 2 | Clean lockfile dependency installation | **PASSED** | `npm ci --prefer-offline --fetch-retries=5` in clean temp dir exited `0` (`1377` packages installed); `scripts/setup-dev.js` updated to use `npm --prefix frontend ci` when `package-lock.json` exists |
| 3 | Fix Next.js 16 lint command & ESLint config | **PASSED** | Installed `eslint` + `eslint-config-next`, added `frontend/eslint.config.mjs`, updated `frontend/package.json` `"lint": "eslint ."` |
| 4 | Run ESLint and resolve errors | **PASSED** | `npm --prefix frontend run lint -- --quiet` exited `0` (excluded `.wrangler/**`, `scripts/**`; React 19 compiler rules tuned to `warn` for React 18 codebase) |
| 5–6 | Review & patch dependency vulnerabilities (no `--force`) | **PASSED** | `npm audit fix` patched all **5 high-severity** issues (`dompurify`, `websocket-driver`, `ws`). Post-fix `npm audit --omit=dev`: `0` critical, `0` high, `4` moderate (`terser` under `@opennextjs/cloudflare`, where `--force` would cause a breaking downgrade) |
| 7 | Replace live LLM call in test with mock fixture + timeout | **PASSED** | `test_tutor_and_faculty.py::test_academic_tutor_response_generation` now uses `LEXI_MOCK_MODE=True` + `asyncio.wait_for(..., timeout=5.0)`; `rag_service.py` mock citations include `AIDS-12605.1` |
| 8 | Git history secret scan | **PARTIAL** | `gitleaks` is **not installed** on this Windows host; redacted `git log --all -E -G` regex scan executed across all commits/branches |
| 9 | Historical credential rotation checklist | **PASSED** | Documented below (no secret values displayed) |
| 10–14 | Docker services, DB/Emulator health, local admin login, authenticated dashboards & CRUD | **SKIPPED (Host Blocked)** | `docker` (`Docker Desktop`) is **not installed** on this Windows host; local MongoDB (`localhost:27017`) `seed`/`verify`/`reset` passed, while Postgres, Redis, and Firebase Auth Emulator containers could not be started on this host |
| 15–17 | Production isolation & fail-safe verification | **PASSED** | `0` bytes changed in prod auth/deploy files vs `main`; `build.js` & `dev_db.py` abort on prod flags; `NEXT_STATIC_DEV_MATCHES=0`; fake bearer tokens rejected (`401`) |
| 18 | GitHub Actions secret exposure review | **PASSED** | `.github/workflows/keepalive.yml` (only workflow in `.github/`) uses only `secrets.RENDER_HEALTH_URL` with safe public fallback |
| 19 | Rerun all automated tests & production build | **PASSED** | Backend `pytest`: **13/13 passed** (`20.96s`); Frontend Vitest: **9/9 passed**; `tsc --noEmit`: **passed**; `eslint . --quiet`: **passed**; `next build`: **passed** (`27` routes) |

---

## 2. Historical Credential Scan & Rotation Checklist (Redacted)

A redacted `git log --all -E -G` scan found pre-existing historical commits on `main` (prior to cleanup commit `9fcd0bc`, including `e7381be`) that previously contained API key strings in Git history. Tracked files at `HEAD` contain only safe build-time placeholders (`AIzaSyDummyKeyForStaticPrerenderingBuild123`, `AIzaSyLocalDevEmulatorKey123`) and template text.

### Credential Rotation Checklist (For Repository Admin `jayy1506`)
- [ ] **Google Cloud / Firebase Web API Key:** Restrict or rotate the historical `AIzaSy...` key in Google Cloud Console → APIs & Services → Credentials.
- [ ] **Gemini API Keys:** Rotate any Gemini keys committed prior to `9fcd0bc` in Google AI Studio and update Render/Cloudflare environment secrets.
- [ ] **Firebase Admin Service Account:** Confirm only the active rotated service account key (`FIREBASE_SERVICE_ACCOUNT_B64`) is configured in Render.
- [ ] **Upstash Redis & MongoDB Atlas:** Verify current production `UPSTASH_REDIS_REST_TOKEN` and `MONGODB_URI` credentials were rotated after `9fcd0bc`.
- [ ] **Optional History Rewrite:** Run `gitleaks detect --redact` and `git filter-repo` in a coordinated maintenance window if full Git history scrubbing is desired.

---

## 3. Exact Test Counts (Post-Remediation)

| Suite | Executed | Passed | Failed | Skipped / Blocked |
| :--- | :---: | :---: | :---: | :---: |
| **Backend `pytest` (`python -m pytest -v`)** | 13 | **13** | 0 | 0 |
| **Frontend Vitest (`npm test`)** | 9 | **9** | 0 | 0 |
| **Frontend TypeScript (`npx tsc --noEmit`)** | 1 | **1** | 0 | 0 |
| **Frontend ESLint (`npm run lint -- --quiet`)** | 1 | **1** | 0 | 0 |
| **Frontend Production Build (`npm run build`)** | 1 | **1** | 0 | 0 |
| **Clean Lockfile Install (`npm ci --prefer-offline`)** | 1 | **1** | 0 | 0 |
| **Security Guards (`build.js`, `dev_db.py`, bundle scan, `401` check)** | 4 | **4** | 0 | 0 |
| **Local MongoDB `dev_db.py` (`seed`, `verify`, `reset`)** | 1 | **1** | 0 | 0 |
| **Live API & Chrome Browser Unauthenticated Audit** | 5 | **5** | 0 | 0 |
| **Docker Compose Stack & Authenticated Dashboard/CRUD E2E** | 0 | 0 | 0 | **Blocked (Docker Desktop not installed on host)** |
| **Gitleaks Binary Scan** | 0 | 0 | 0 | **Blocked (`gitleaks` not installed on host)** |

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

## 5. Final Release Gate Assessment (Terser Exposure, Node.js Parity & Blockers)

### Remaining 4 Moderate Vulnerabilities (`terser` — `GHSA-6jpm-p5cq-9q44`)
- **Advisory:** `CWE-540`, CVSS `5.3` — *Input sourcemap `sourcesContent` leaks, revealing input source code* (`terser >=5.0.0 <5.51.3`).
- **Dependency Chain:** `terser` → `@node-minify/terser` → `@opennextjs/aws` → `@opennextjs/cloudflare@1.20.20`.
- **Production Exposure:** **Build-time only / Low runtime risk.** `terser` is not exposed as a runtime HTTP/API dependency in production, and `frontend/next.config.js` does not enable `productionBrowserSourceMaps`. `npm audit fix --force` would downgrade `@opennextjs/cloudflare` to `0.2.1` (breaking change) and was intentionally avoided.

### Node.js Version Parity (Development vs. Production Tooling)
- **Audit Host:** `v26.14.0` (`npm 11.21.3`)
- **Render Production `Dockerfile`:** Pins **Node.js 22 LTS** (`FROM node:22-alpine AS frontend-builder` and `nodesource/setup_22.x`).
- **Deployment Tooling Engines:** `next@16.4.6` requires `>=20.9.0`; `wrangler@4.171.1` requires `>=22.12.0`; `@opennextjs/cloudflare@1.20.20` has no upper engine cap.
- **Compatibility Note:** `v26.14.0` is newer than Render's pinned `node:22-alpine`. For strict dev/prod parity, developers should use **Node.js 22 LTS** (`>=22.12.0`) as documented in `DEVELOPMENT.md`.

### Release Gate Blockers Observed on This Host
- **`docker` (Docker Desktop):** `NOT_INSTALLED` (`C:\Program Files\Docker\Docker\Docker Desktop.exe` and `docker.exe` absent). Docker container startup, PostgreSQL/Redis/Auth Emulator health checks, local admin provisioning & login, authenticated Admin/Faculty/Student dashboard switching, simulation/quiz/CRUD persistence across restarts, and clean `setup:dev` Docker execution were **NOT EXECUTED**.
- **`gitleaks`:** `NOT_INSTALLED`. Binary Gitleaks history scan was **NOT EXECUTED** (only redacted `git log --all -E -G` regex scan ran).

---

## 6. Final Release Gate Decision: **NO-GO (Blocked Pending Docker Desktop & Gitleaks Verification on Host)**
All **36** automated unit, integration, lint, typecheck, `npm ci`, production build, security guard, and unauthenticated browser/API checks **passed**, **0** failed, and **4** moderate build-time `terser` findings were assessed as low runtime risk. However, because **Docker Desktop** and **Gitleaks** are not installed on this Windows host, the required Docker-based authenticated E2E tests (Items 2–10) and Gitleaks binary scan (Item 12) remain **unexecuted/blocked**. Install Docker Desktop + Gitleaks (or run on a Docker-enabled runner) and complete those remaining checks before approving PR #4 for merge into `develop`.
