# GyaanLab — Authentication & Database Synchronization Root Cause Report

## 1. Executive Summary
An end-to-end audit of `frontend/src/context/AuthContext.tsx`, `frontend/src/app/admin/page.tsx`, `frontend/src/app/(auth)/login/page.tsx`, `frontend/src/components/auth/RouteGuard.tsx`, `backend/app/api/v1/roster.py`, `backend/app/api/v1/auth.py`, `backend/app/api/deps.py`, `backend/app/core/firebase_admin.py`, and `backend/app/services/roster_redis_service.py` revealed **six interconnected root causes** explaining every reported failure.

## 2. Root Causes Identified

1. **False Success & Missing Auth Headers in Admin Dashboard (`frontend/src/app/admin/page.tsx`):**
   - `handleInviteUser`, `handleResetPassword`, `handleToggleStatus`, `handleChangeRole`, `handleDeleteUser`, and `handleBulkUpload` performed optimistic updates into React state and `localStorage` (`medimage_permanent_roster_cache_v3`) and displayed success banners **without waiting for or checking `res.ok`** from the backend.
   - None of the `/api/v1/admin/roster*` `fetch` calls included an `Authorization: Bearer <idToken>` header, so FastAPI's `Depends(require_role(["admin"]))` rejected them (`401`/`403`/`422`), while the UI silently ignored the error and showed a fake success notification.

2. **Client-Side Hardcoded & Roster Password Bypass (`frontend/src/context/AuthContext.tsx`):**
   - `signIn()` short-circuited before Firebase Authentication for hardcoded admin passwords and for cached `INITIAL_ROSTER_USERS` / `localStorage` `temporary_password` values, issuing fake static tokens (`"master-admin-jwt-token"` and `"user-roster-session-token"`).
   - Because those tokens were not real Firebase ID tokens, subsequent backend API calls failed authentication.

3. **Broken Password Change Sync (`frontend/src/context/AuthContext.tsx` & `backend/app/services/roster_redis_service.py`):**
   - `updateUserPassword()` called `/api/v1/admin/roster/change-password` without an `Authorization` header, caught errors silently, and ended with `return success || true` — **always returning `true` even when both backend and Firebase failed**.
   - On the backend, `_update_firebase_password()` attempted to sign in via Identity Toolkit guessing from a hardcoded list of candidate passwords instead of using the Firebase Admin SDK (`fb_auth.update_user`), failing silently when the password differed or when Firebase creation had not occurred.

4. **Plaintext Passwords Stored & Exposed (`frontend/src/data/initialRoster.ts`, `roster_redis_service.py`, `admin/page.tsx`):**
   - Plaintext `temporary_password` values were stored in `INITIAL_ROSTER_USERS`, Redis, MongoDB, `roster_backup.json`, and `localStorage`, and exposed in the Admin Dashboard with show/copy buttons.

5. **Missing Mandatory Password Change Enforcement (`backend/app/api/deps.py` & `frontend/src/components/auth/RouteGuard.tsx`):**
   - Neither `get_current_user` on the backend nor `RouteGuard` on the frontend blocked users with `force_password_change=True`, allowing direct route/API access before changing their temporary password.
   - `add_roster_user` in `roster.py` also hardcoded `"force_password_change": False` and `"id": f"u-{int(id(payload))}"` instead of using Firebase UIDs.

6. **Missing Firebase Admin Credentials in Local Backend Environment (`backend/.env`):**
   - `FIREBASE_SERVICE_ACCOUNT_B64` and `serviceAccountKey.json` were not present in `backend/.env` / `backend/`, causing `firebase_admin` to initialize without privileged credentials while frontend and backend shared `FIREBASE_PROJECT_ID=medimage-ca668`.
