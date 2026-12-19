# GyaanLab — Production Bug Fix Report

**Branch:** `fix/auth-db-sync`  
**Date:** 2026-12-19

## 1. Executive Summary
Resolved four recurring production defects across authentication, rate limiting, password validation, and faculty/student video workflows.

## 2. Verified Root Causes & Fixes
1. **Global Login Lockout:**
   - *Root cause:* `LoginRateLimiter` locked shared IP addresses at 5 failures across all users, and `login/page.tsx` persisted `localStorage` lock state across email edits.
   - *Fix:* Separated account-specific lockouts (`auth:login:v2:acct:*`, 5 failures / 300s) from institutional Wi-Fi IP protection (`auth:login:v2:ip:*`, 30 failures / 300s), scoped `login/page.tsx` countdowns to the entered email, and scanned/cleaned legacy `auth:login:*` keys without `FLUSHALL`/`FLUSHDB`.
2. **Registration & Pending Activation:**
   - *Root cause:* Pending/rejected activation statuses were not cleanly surfaced in `deps.py`, and admin activation did not reconcile missing Firebase identities/UID mappings.
   - *Fix:* Added explicit `pending_activation` and `rejected` handling in `backend/app/api/deps.py` and Firebase UID/enablement reconciliation in `backend/app/api/v1/roster.py` without overwriting already-changed passwords.
3. **Password Policy Mismatch:**
   - *Root cause:* Frontend enforced 6 characters while backend enforced 8 characters without requiring a special character.
   - *Fix:* Aligned `backend/app/core/password_policy.py` and `frontend/src/app/(auth)/login/page.tsx` on 8+ chars, 1 uppercase, 1 lowercase, 1 digit, and 1 special character, with a live checklist and strength indicator.
4. **Faculty Video Approval & Student Previews:**
   - *Root cause:* `admin/curriculum/page.tsx` and `faculty/page.tsx` stored approvals only in React state; `subjects.py` blocked faculty from approving; `DualPanelViewer.tsx` only read static registries.
   - *Fix:* Added idempotent `POST /api/v1/subjects/{subject_id}/video-resources/review` and `/bulk-review` endpoints, enabled faculty/admin approvals, wired `videoResourcesApi.ts` into Faculty Studio & Admin Curriculum, and wired `DualPanelViewer.tsx` to load DB-approved videos.

## 3. Deployment & Remaining Notes
- Commit and push changes to `fix/auth-db-sync`, then merge via Pull Request into `main` for Render and Cloudflare deployment.
- `opennextjs-cloudflare` Worker preview and `next lint` (removed in Next.js 16) were not run in this pass.
