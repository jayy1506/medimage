# GyaanLab — Faculty Video Approval & Preview Audit

**Date:** 2026-12-19

## 1. Root Causes Identified
- `frontend/src/app/admin/curriculum/page.tsx` and `frontend/src/app/faculty/page.tsx` mutated only local React state on `Approve`, `Reject`, and `Approve All`.
- `backend/app/api/v1/subjects.py` restricted `PATCH /video-resources/{resource_id}` approvals to `admin` only (`403` for faculty).
- `frontend/src/components/topic/DualPanelViewer.tsx` read only static `getTopicVideos(topic.slug)` without querying DB-approved resources.
- Live DB audit showed `0` rows in `learning_resources`, confirming approvals were never reaching PostgreSQL.

## 2. Implemented Pipeline
`Submission / Discovery -> POST /api/v1/subjects/{subject_id}/video-resources/review (or /bulk-review) -> PostgreSQL learning_resources upsert (unique subject_id + import_id) -> AuditLog -> GET /api/v1/subjects/{subject_id}/video-resources -> DualPanelViewer -> YouTubeVideoPlayer`

- Supports `youtube.com/watch?v=`, `youtu.be/`, `youtube.com/embed/`, and `youtube.com/shorts/`.
- Students see only `review_status == "approved"` and `is_active == True`; `rejected` and `pending_review` items are hidden.
- `next.config.js` CSP permits `frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com` and `img-src 'self' data: blob: https:`.

## 3. Modified Video Files
- `backend/app/api/v1/subjects.py`
- `frontend/src/lib/videoResourcesApi.ts`
- `frontend/src/app/admin/curriculum/page.tsx`
- `frontend/src/app/faculty/page.tsx`
- `frontend/src/components/topic/DualPanelViewer.tsx`
