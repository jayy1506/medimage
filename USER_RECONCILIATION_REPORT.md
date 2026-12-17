# GyaanLab User Reconciliation Report

- **Generated At:** 2026-12-17T11:31:44.647427+00:00
- **Mode:** `dry_run`
- **Firebase Admin Available:** `False` (0 users)
- **PostgreSQL Available:** `False` (0 users)
- **MongoDB Available:** `False` (0 users)

## Findings Summary

| Category | Count |
|---|---:|
| Firebase users missing from DB | 0 |
| DB users missing from Firebase | 0 |
| Duplicate email addresses | 0 |
| Firebase UID mismatches | 0 |
| Inconsistent password-change flags | 0 |
| Role claim mismatches | 0 |
| Orphaned MongoDB profiles | 0 |

## Execution Notes / Errors

- Firebase Admin credentials not configured; skipped live Firebase scan.
- PostgreSQL scan failed: [WinError 1225] The remote computer refused the network connection

## Raw Findings JSON

```json
{
  "firebase_missing_from_db": [],
  "db_missing_from_firebase": [],
  "duplicate_emails": [],
  "uid_mismatches": [],
  "inconsistent_password_flags": [],
  "role_mismatches": [],
  "orphaned_mongo_profiles": []
}
```
