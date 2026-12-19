# GyaanLab — Regression Test Report

**Date:** 2026-12-19

## 1. Executed Test Suites

| Suite | Command | Result | Scope |
|---|---|---|---|
| Backend Pytest | `cd backend; python -m pytest -v` | **43 passed, 0 failed** | Auth, RBAC, 5-attempt account lockout, shared Wi-Fi isolation, 8-char + special-char policy, pending activation 403, idempotent video approval, student video visibility, Lexi guardrails, security audit. |
| Frontend Vitest | `cd frontend; npm test` | **4 files, 29 passed, 0 failed** | 101-query Lexi guardrail benchmark (`TP=78, FN=0, TN=23, FP=0`, `100%` precision/recall), 16 multi-course resolution scenarios, curriculum, subjects, topic videos, static knowledge index (`56` chunks). |
| TypeScript | `cd frontend; npx tsc --noEmit` | **Passed (0 errors)** | Full frontend type check. |
| Production Build | `cd frontend; npm run build` | **Passed (31 routes)** | Build-time knowledge index (`56` chunks from `7` Markdown files), **0 Turbopack warnings**. |

## 2. Not Run in This Environment
- `npm run lint` (`next lint` removed in Next.js 16).
- `opennextjs-cloudflare` Worker preview.
