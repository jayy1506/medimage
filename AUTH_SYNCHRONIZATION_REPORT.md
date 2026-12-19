# GyaanLab — Authentication Synchronization Report

**Date:** 2026-12-19

## 1. Architecture & Synchronization Guarantees
- **Authoritative Identity:** Firebase Authentication verifies credentials; PostgreSQL (`users`) stores `role`, `status`, `force_password_change`, `password_changed_at`, and `auth_sync_status`.
- **Account Lifecycle States:** `pending_activation`, `pending_first_login`, `pending_password_change`, `active`, `disabled`, `rejected`.
- **Rate-Limiting Isolation:**
  - Account key: `auth:login:v2:acct:{sha256(email)}` (max 5 failed attempts in 300s -> 300s lock).
  - IP key: `auth:login:v2:ip:{sha256(ip)}` (max 30 failed attempts in 300s -> supports shared campus Wi-Fi).
  - `pending_activation`, `force_password_change`, and server errors do not increment failed-password counters.
  - Redis outage automatically falls back to `asyncio.Lock`-guarded in-memory counters.

## 2. Modified Auth Files
- `backend/app/core/config.py`
- `backend/app/services/login_rate_limiter.py`
- `backend/app/core/password_policy.py`
- `backend/app/api/deps.py`
- `backend/app/api/v1/roster.py`
- `frontend/src/app/(auth)/login/page.tsx`

## 3. Verification
- Live Redis scan found `0` legacy `auth:login:*` lock keys.
- `pytest` (`43 passed`) verified shared campus Wi-Fi isolation, 8-char + special-char policy, and `pending_activation` HTTP 403 message.
