# GyaanLab User Reconciliation Report

- **Generated At:** 2026-12-17T13:46:41.644678+00:00
- **Mode:** `dry_run`
- **Firebase Admin Available:** `True` (39 users)
- **PostgreSQL Available:** `True` (38 users)
- **MongoDB Available:** `True` (38 users)

## Findings Summary

| Category | Count |
|---|---:|
| Firebase users missing from DB | 0 |
| DB users missing from Firebase | 0 |
| Duplicate email addresses | 1 |
| Firebase UID mismatches | 1 |
| Inconsistent password-change flags | 0 |
| Role claim mismatches | 0 |
| Orphaned MongoDB profiles | 1 |

## Execution Notes / Errors

- No infrastructure errors encountered during scan.

## Raw Findings JSON

```json
{
  "firebase_missing_from_db": [],
  "db_missing_from_firebase": [],
  "duplicate_emails": [
    {
      "source": "firebase",
      "email": "daraut4118@gmail.com"
    }
  ],
  "uid_mismatches": [
    {
      "email": "daraut4118@gmail.com",
      "db_firebase_uid": "Dh3RKxeQfxZSbkgBPyqhNccsspr1",
      "actual_firebase_uid": "yRVCqx1GrLU29bPfdC9q0LwbOad2"
    }
  ],
  "inconsistent_password_flags": [],
  "role_mismatches": [],
  "orphaned_mongo_profiles": [
    {
      "email": "cheekuv1523@gmail.com"
    }
  ]
}
```
