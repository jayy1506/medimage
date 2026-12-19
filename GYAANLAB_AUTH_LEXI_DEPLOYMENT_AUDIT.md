# GyaanLab — Auth, Lexi AI Guardrails & Deployment Audit Report

**Branch:** `fix/auth-db-sync`  
**Audit Date:** 2026-12-19

---

## 1. Verified Root Causes

1. **Lexi AI Curriculum & Internal Disclosure Leakage**
   - `frontend/src/app/api/chat/route.ts` previously relied on a narrow regex (`OFF_TOPIC_RE`), did not verify the student's assigned courses via `Authorization: Bearer` tokens, streamed raw LLM tokens before output validation, and did not block meta-questions about Lexi AI's own underlying LLM/provider/backend (`"What LLM is used for Lexi AI?"` returned `"Gemini"`).
   - `backend/app/api/v1/tutor.py` and `backend/app/services/rag_service.py` lacked unified pre-cache/pre-LLM disclosure & cross-course checks and post-generation output validation across Gemini, Ollama, and Groq fallbacks.
2. **Temporary Password Expiration**
   - User creation, admin reset, and sync scripts previously set `temporary_password_expires_at = now + 24h`, causing `POST /api/v1/auth/change-password` to fail after 24 hours with `"Temporary password has expired."`
   - `AuthContext.tsx` called `getIdToken(user, true)` immediately after backend `revoke_refresh_tokens`, risking an intermediate `auth/user-token-expired` sign-out before reauthentication.
3. **Missing Distributed 5-Minute Login Rate Limiter & Countdown UI**
   - No distributed Redis-backed 5-attempt / 300-second login lockout existed on `/api/v1/auth/*`, and the login page lacked an `MM:SS` countdown banner and cross-tab/refresh synchronization.
4. **Turbopack Dynamic Filesystem Tracing Warnings (6 warnings)**
   - `frontend/src/lib/lexi/knowledge-loader.ts` used `fs.existsSync`, `fs.statSync`, `fs.readdirSync`, `fs.readFileSync`, and `fs.writeFileSync` with `path.join(process.cwd(), ...)` at runtime, triggering 6 Turbopack project-tracing warnings in `knowledge-loader.ts` and `api/chat/route.ts` and breaking Cloudflare Workers compatibility.

---

## 2. Modified & Added Files

| Area | File | Change Summary |
|---|---|---|
| Lexi Guardrails (FE) | `frontend/src/lib/lexi/guardrails.ts` | Multi-layer pre-LLM classifier (injection, infra disclosure, greetings, follow-ups, English/Hindi/Hinglish, assigned-course scoping) + `validateLexiOutput`. |
| Lexi Guardrails (BE) | `backend/app/core/lexi_guardrails.py` | Matching Python multi-layer classifier and `validate_lexi_output`. |
| Lexi API & Context | `frontend/src/app/api/chat/route.ts`, `frontend/src/context/LexiChatContext.tsx` | Passes Firebase Bearer token, resolves assigned subjects, validates cached and buffered LLM responses before streaming. |
| Backend Tutor & RAG | `backend/app/api/v1/tutor.py`, `backend/app/services/rag_service.py` | Supports `subj-mtip`, `subj-dlmda`, `subj-ain`, and dynamic courses; validates cache and all LLM provider outputs (Gemini, Ollama, Groq). |
| Login Rate Limiter | `backend/app/core/config.py`, `backend/app/services/login_rate_limiter.py`, `backend/app/api/v1/auth.py` | Configurable 5-attempt / 300s atomic Redis rate limiter with in-memory fallback, `GET /auth/login-status`, `POST /auth/login-attempt`, HTTP 429 + `Retry-After`, session check & clear on success. |
| Login Countdown UI & Auth | `frontend/src/context/AuthContext.tsx`, `frontend/src/app/(auth)/login/page.tsx` | Pre-check + failed-attempt reporting, real-time `MM:SS` countdown banner, disabled submit during lock, cross-tab `storage` sync, refresh persistence, clean reauth after password change, standardized error messages. |
| Static Knowledge Index | `frontend/scripts/build-knowledge-index.mjs`, `frontend/src/lib/lexi/generated-knowledge-index.ts`, `frontend/src/lib/lexi/knowledge-loader.ts`, `frontend/package.json` | Build-time static index generation (56 chunks from 7 Markdown files) hooked into `predev` and `prebuild`; zero runtime `fs`/`path`. |
| Regression Tests | `backend/tests/test_lexi_and_rate_limit.py`, `frontend/src/__tests__/lexiGuardrails.test.ts` | Automated unit and API tests for guardrails, rate limiting, and static knowledge index. |

---

## 3. Before-and-After Workflow

- **Lexi AI:**  
  *Before:* Query -> tiny regex -> cache -> RAG (all files) -> raw SSE token stream.  
  *After:* Query + Bearer token -> resolve assigned courses -> `classifyLexiQuery` (injection / infra disclosure / course scope) -> scoped cache (`validateLexiOutput`) -> scoped static knowledge index -> LLM -> `validateLexiOutput` -> validated SSE response.
- **Login & Lockout:**  
  *Before:* Unlimited app-level attempts until Firebase `auth/too-many-requests`.  
  *After:* `check_status` -> Firebase sign-in -> on invalid credentials `record_failure` (atomic Redis pipeline; locks at 5 failures for 300s without resetting timer on retries; returns HTTP 429 + `Retry-After`) -> UI shows `MM:SS` countdown synced across tabs -> clears counters on valid `/auth/session`; admin-disabled accounts remain `403` disabled.

---

## 4. Verification & Test Results

| Check | Result | Details |
|---|---|---|
| Backend `pytest` (`python -m pytest -v`) | **39 passed, 0 failed** | Covers auth, RBAC, password lifecycle (`35+` days non-expiry), disabled account message, Lexi guardrails, `/tutor/ask` disclosure block, 5-attempt 429 lockout, non-restarting timer, concurrent retries, 300s unlock, and Redis outage fallback. |
| Frontend `vitest` (`npm test`) | **4 files, 26 passed, 0 failed** | Covers curriculum, topic videos, subjects, `lexiGuardrails` (disclosure, injection, Hindi/Hinglish, follow-ups, output validation), and static knowledge index (`56` chunks). |
| TypeScript (`npx tsc --noEmit`) | **Passed (0 errors)** | Verified across all updated frontend modules. |
| Production Build (`npm run build`) | **Passed (31 routes)** | `build-knowledge-index.mjs` generated `56` chunks from `7` Markdown files; **0 Turbopack dynamic filesystem warnings** (down from **6 warnings**). |
| Supabase Schema Migration | **Verified (`0` expiry columns)** | `temporary_password_expires_at` dropped from `users` table (`PG_EXPIRY_COLUMN_REMAINING: 0`). |

---

## 5. Deployment Compatibility & Remaining Limitations

- **Deployment Compatibility:** `knowledge-loader.ts` has zero Node `fs`/`path` runtime calls, making `/api/chat` compatible with Next.js 16 Turbopack, OpenNext, and Cloudflare Workers.
- **Remaining Limitations:**
  - `npm run lint` (`next lint`) failed because Next.js 16 removed the `next lint` subcommand (treats `lint` as a directory argument); `eslint` was not run separately.
  - `opennextjs-cloudflare build` / `wrangler` preview was not executed in this environment.
  - `frontend/src/lib/lexi/generated-knowledge-index.ts` is generated on `predev`/`prebuild` and must be regenerated when Markdown files under `frontend/knowledge/` change.
