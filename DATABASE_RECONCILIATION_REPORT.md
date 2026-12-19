# GyaanLab — Database & Auth Integrity Reconciliation Report

**Date:** 2026-12-19  
**Script:** `backend/scripts/audit_db_integrity.py` (Read-Only Dry-Run)

## 1. Live Audit Results (Supabase `igepyqqpydtarzzovzrq` + Firebase `medimage-ca668` + Upstash Redis)

| Metric | Count | Status |
|---|---|---|
| Total PostgreSQL `users` | `112` | Audited |
| Duplicate emails | `0` | Clean |
| Duplicate Firebase UIDs | `0` | Clean |
| Missing `firebase_uid` in PostgreSQL | `0` | Clean |
| Missing Firebase Auth records | `1` | Flagged for admin review (no destructive action taken) |
| UID / Email mismatches | `0` | Clean |
| Stale `force_password_change` flags | `0` | Clean |
| `pending_activation` accounts | `0` | Clean |
| `learning_resources` rows | `0` | Expected prior to first persistent UI approval |
| Duplicate `(subject_id, import_id)` videos | `0` | Clean |
| Approved videos missing `youtube_video_id` | `0` | Clean |
| Redis `auth:login:*` keys | `legacy=0, v2=0` | Clean |

## 2. Migration Requirements
- Schema already includes `learning_resources` (`uq_subject_resource_import_id`) and `users` without `temporary_password_expires_at`.
- No destructive production mutations were executed.
