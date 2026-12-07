# GyaanLab — Local Developer Onboarding & Contribution Guide

Welcome to **GyaanLab** (`jayy1506/medimage`)! This guide walks you step by step through setting up a **100% isolated local development environment** on Windows (or macOS/Linux) without needing any production credentials, paid API keys, or production database access.

---

## 1. Required Software & Installation Links

Install these tools before cloning:

1. **Git** — [https://git-scm.com/downloads](https://git-scm.com/downloads)
2. **GitHub Desktop** (recommended for visual Git) — [https://desktop.github.com/](https://desktop.github.com/)
3. **Node.js 24 LTS (`>=24.12.0`)** (includes `npm`; satisfies Firebase `>=24.12.0`, Next.js 16, and Wrangler) — [https://nodejs.org/](https://nodejs.org/)
4. **Python 3.11+** (check **"Add Python to PATH"** during Windows install) — [https://www.python.org/downloads/](https://www.python.org/downloads/)
5. **Docker Desktop** (for local PostgreSQL, MongoDB, and Redis containers) — [https://www.docker.com/products/docker-desktop/](https://www.docker.com/products/docker-desktop/)
6. **VS Code** (recommended IDE) — [https://code.visualstudio.com/](https://code.visualstudio.com/)

---

## 2. Repository Cloning & Branch Setup

> **Rule:** Never work directly on `main`. Always branch from `develop`.

### Option A: Using GitHub Desktop
1. Open **GitHub Desktop** → **File → Clone Repository**.
2. Select **`jayy1506/medimage`** and choose a local folder (avoid OneDrive-synced folders if possible, e.g. `C:\dev\medimage`).
3. Click **Current Branch** → select **`develop`**.
4. Click **Branch → New Branch** → choose your assigned branch:
   - **Teammate 1:** `feature/module-1` (from `develop`)
   - **Teammate 2:** `feature/module-2` (from `develop`)

### Option B: Using Terminal (PowerShell)
```powershell
git clone https://github.com/jayy1506/medimage.git
cd medimage
git checkout develop
git pull origin develop

# Switch to your feature branch (create if it doesn't exist yet):
git checkout -b feature/module-1
# (or for Teammate 2: git checkout -b feature/module-2)
```

---

## 3. Automated Environment & Database Setup

Make sure **Docker Desktop** is running, then run **one command** from the repository root:

```powershell
npm run setup:dev
```

What `npm run setup:dev` does automatically:
1. Creates `frontend/.env.local` from `frontend/.env.example` (if missing).
2. Creates `backend/.env` from `backend/.env.example` (if missing).
3. Installs all Node.js packages in `frontend/`.
4. Installs all Python packages in `backend/`.
5. Starts isolated Docker containers (`postgres`, `mongodb`, `redis`, `upstash-proxy`, `firebase-auth-emulator`) via `docker-compose.dev.yml`.
6. Initializes database schemas/indexes and seeds synthetic sample data + emulator dev accounts via `backend/scripts/dev_db.py`.

---

## 4. Starting & Stopping GyaanLab Locally

```powershell
# Start both FastAPI (port 8000) and Next.js (port 3000)
npm run dev
```

Other helpful commands:
```powershell
npm run test:all     # Run TypeScript check, Vitest, and Backend Pytest
npm run reset:dev    # Wipe local dev DBs and re-seed fresh sample data
npm run stop:dev     # Stop local Docker database containers
```

---

## 5. Localhost URLs

| Service | URL |
| :--- | :--- |
| **GyaanLab Web App** | `http://localhost:3000` |
| **Login Page** | `http://localhost:3000/login` |
| **Student Dashboard** | `http://localhost:3000/dashboard` |
| **Course Syllabus** | `http://localhost:3000/course` |
| **Playgrounds** | `http://localhost:3000/playground` |
| **Lexi AI Workspace** | `http://localhost:3000/lexi` |
| **Faculty Studio** | `http://localhost:3000/faculty` |
| **Admin Console** | `http://localhost:3000/admin` |
| **FastAPI Docs (Swagger)** | `http://127.0.0.1:8000/api/docs` |
| **Backend Health** | `http://127.0.0.1:8000/health` |
| **Firebase Auth Emulator UI** | `http://127.0.0.1:4000` |

---

## 6. Local Authentication (Isolated Firebase Auth Emulator — Zero Dummy Accounts)

Local development preserves GyaanLab's exact authentication, RBAC (`require_role`), and security middleware with **zero dummy accounts**, **zero mock auth**, and **zero authentication bypasses**.

> **Dependency Notice on Existing Production Admin Accounts:**  
> GyaanLab's backend (`backend/app/core/firebase_admin.py`) verifies production Firebase ID tokens with `verify_id_token(token, check_revoked=True)` and queries PostgreSQL `users` by `firebase_uid`. Authenticating existing production Firebase accounts directly against production Firebase Auth requires privileged Firebase Admin SDK credentials (`FIREBASE_SERVICE_ACCOUNT_B64`) and production project configuration. To protect production secrets and prevent local services from touching production accounts, local development uses the **isolated Firebase Auth Emulator** (`127.0.0.1:9099`, project `gyaanlab-dev`) instead.

### Provision Your Own Local Account
After `npm run setup:dev` starts the local Docker containers (including `firebase-auth-emulator`), create your own local account in the isolated emulator + local PostgreSQL database using your own GyaanLab email/ID and a **local-only** password:

```powershell
npm run dev:create-user -- --email your-id@example.com --password YourLocalOnlyPassword123 --name "Your Name" --role admin
```

Or run `npm run dev:create-user` without flags for an interactive prompt (or manage local emulator users in the Emulator UI at `http://127.0.0.1:4000`).

> **Security Guarantees:**
> - Local authentication runs exclusively against `127.0.0.1:9099` and local Postgres `gyaanlab_dev`.
> - It **cannot** read, authenticate against, or modify production Firebase accounts, passwords, or RBAC permissions.
> - Production builds (`build.js` / `next.config.js`) and production backend startup (`backend/app/main.py`) automatically abort if `FIREBASE_AUTH_EMULATOR_HOST`, `NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST`, or `LEXI_MOCK_MODE` is set.

---

## 7. Lexi AI Development Mode (No API Keys Needed)

- With `LEXI_MOCK_MODE=true` (or when `GEMINI_API_KEY` / `GEMINI_API_KEYS` are empty in local dev), Lexi AI (`/api/chat` and `/api/v1/tutor/ask`) automatically streams realistic mock Markdown, LaTeX (`$I = I_0 e^{-\mu x}$`), Mermaid diagrams, and topic citations.
- To test real Gemini responses locally, optionally add a free personal key to `GEMINI_API_KEY` in `frontend/.env.local` and set `LEXI_MOCK_MODE=false` (never commit `.env.local`!).

---

## 8. Existing Module Architecture & Creating a New Module

### Where Everything Lives
- **Module Index & Module 1 Content:** `frontend/src/data/curriculumData.ts`
- **Modules 2–6 Content:** `frontend/src/data/modules2to6Data.ts`, `modules4to6Data.ts`, `modules5to6Data.ts`, `modules6Data.ts`
- **YouTube Video Lectures:** `frontend/src/data/topicVideos.ts`
- **Module Quizzes (15 MCQs each):** `frontend/src/data/quizDatabase.ts`
- **Final Test Questions:** `frontend/src/data/finalTestQuestions.ts`
- **Interactive Simulations / Playgrounds:** `frontend/src/app/playground/<sim-name>/page.tsx`
- **Topic Viewer:** `frontend/src/components/topic/DualPanelViewer.tsx`
- **Backend API Routers:** `backend/app/api/v1/` (`course.py`, `assessments.py`, `curriculum.py`, etc.)
- **SQLAlchemy Models:** `backend/app/models/` (`user.py`, `course.py`, `assessment.py`)

### Starter Template for New Modules
Copy from **`templates/module-starter/`** to build your new module cleanly:
1. `templates/module-starter/moduleData.template.ts` — module metadata, topic theory sections, LaTeX formulas, Mermaid diagram, and quiz MCQs.
2. `templates/module-starter/SimulationTemplate.tsx` — interactive simulation page starter matching GyaanLab's UI.
3. `templates/module-starter/seed_module_template.py` — version-controlled Python seed script so your module can be pushed safely to PostgreSQL/MongoDB later.

See `templates/module-starter/README.md` for step-by-step instructions.

---

## 9. Common Errors & Troubleshooting

| Issue | Fix |
| :--- | :--- |
| **`502 Bad Gateway` on `/api/v1/*`** | Backend isn't running on port `8000` or `BACKEND_ORIGIN` in `frontend/.env.local` isn't `http://127.0.0.1:8000`. Run `npm run dev`. |
| **Postgres `ConnectionRefusedError`** | Start Docker Desktop and run `docker compose -f docker-compose.dev.yml up -d`. |
| **Port `3000` or `8000` already in use** | Close old terminals or run `Get-NetTCPConnection -LocalPort 3000,8000` and stop the old process. |
| **Dev login accounts don't work** | Confirm `NEXT_PUBLIC_DEV_AUTH_MODE=true` in `frontend/.env.local` and restart `npm run dev`. |
| **Build fails with `SECURITY BLOCK`** | Production builds forbid `DEV_AUTH_MODE=true` and `LEXI_MOCK_MODE=true`. Unset them before running `npm run build`. |

---

## 10. Git Commit, Push & Pull Request Workflow

1. Run all tests before committing:
   ```powershell
   npm run test:all
   ```
2. Verify `git status` shows **no** `.env`, `.env.local`, or secret files.
3. Commit and push to your feature branch:
   ```powershell
   git add <your-files>
   git commit -m "feat(module-1): add new radiology module and interactive quiz"
   git push -u origin feature/module-1
   ```
4. Open a **Pull Request** on GitHub from `feature/module-1` (or `feature/module-2`) into **`develop`** (never directly into `main`).
5. Wait for the project administrator (`jayy1506`) to review and merge.
