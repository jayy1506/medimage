# MTIP Video Learning Resource Integration Report

**Branch:** `feature/mtip-video-resources`  
**Subject:** Medical Text & Image Processing (MTIP — `AIDS 12605.1`)  
**DLMDA Preservation:** Zero modifications to DLMDA curriculum, labs, videos, or assessments.

---

## 1. Source Data & Inventory Reconciliation

- **Workbook Availability:** `GyaanLab_MTIP_YouTube_Resources.xlsx` was not present on disk in the repository or `.user_uploaded`; all 36 main topic rows (`M01-T01` through `M06-T07`) and 128 semicolon-delimited suggested subtopics were ingested directly from the user-supplied tabular dataset and spreadsheet screenshot (`media_1796798862796_683b8268.jpg`).
- **Normalized Manifest & Registry:**
  - `academic-content/mtip-video-manifest.json`
  - `frontend/src/data/mtipVideoResources.ts`
- **Verified Counts:**
  - **36** main MTIP topics (`M01-T01`–`M06-T07`), mapped 1:1 to all 36 canonical `ALL_MODULES` topic slugs (`m1-t1-radiology` .. `m6-t7-surface-rendering-marching-cubes`).
  - **128** suggested subtopic discovery resources.
  - **164** total YouTube search discovery URLs (`youtube_search`, `pending_review`).
  - **0** fabricated YouTube video IDs; **0** search result URLs embedded as `<iframe>`.
  - Existing **12** verified MTIP video lectures in `TOPIC_VIDEOS_REGISTRY` (Modules 1 & 2) remain intact with privacy-enhanced click-to-load `youtube-nocookie.com` embeds.

---

## 2. Architecture, UI & Security Changes

### Database & Importer (`backend/`)
- **`backend/app/models/subject.py`**: Added `LearningResource` table (`subject_id`, `module_id`, `topic_id`, `subtopic_id`, `import_id`, `title`, `description`, `provider`, `resource_type`, `source_url`, `video_url`, `youtube_video_id`, `thumbnail_url`, `channel_name`, `duration_seconds`, `language`, `display_order`, `review_status`, `is_embeddable`, `is_active`, `created_by`, `verified_by`, `verified_at`, with unique constraint `uq_subject_resource_import_id`).
- **`backend/scripts/import_mtip_videos.py`**: Idempotent CLI importer supporting `--dry-run` and Excel/manifest validation.
- **`backend/app/api/v1/subjects.py`**: Added `GET /api/v1/subjects/{subject_id}/video-resources`, `POST /video-resources`, `PATCH /video-resources/{resource_id}`, and `POST /video-resources/import` with:
  - Strict HTTPS + hostname-parsed YouTube validation (`youtube.com`, `youtu.be`, `youtube-nocookie.com`), rejecting HTTP, `javascript:`, HTML `<`/`>`, and lookalike domains.
  - Spreadsheet formula-injection sanitization (`=`, `+`, `-`, `@` prefix neutralization).
  - Role-based authorization (`admin` for import/publish, `faculty` scoped to assigned subjects, `student` read-only for `approved` & `is_active` resources) and `AuditLog` entries.

### Student, Faculty, Admin & Lexi AI (`frontend/`)
- **`frontend/src/components/topic/DualPanelViewer.tsx`**: Extended the `Video Lectures` tab (desktop & mobile) to render both approved `YouTubeVideoPlayer` embeds and the `Explore YouTube Lectures` discovery card (`mtipDiscovery` + `mtipSubtopics`), marking external link clicks as `"Opened"` without altering mastery quiz completion rules.
- **`frontend/src/app/admin/curriculum/page.tsx`**: Added the `Video Resources (36 / 128)` governance tab with module/status/search filters, dry-run validation KPIs, approve/reject controls, and HTTPS YouTube URL verification.
- **`frontend/src/app/faculty/page.tsx`**: Added `MTIP Video Resource Discovery & Recommendations (36 Topics)` under `subj-mtip` so faculty can recommend verified URLs or flag broken links.
- **`frontend/src/app/api/chat/route.ts`**: Added topic-scoped MTIP video resource grounding for Lexi AI when `!isDl` and the user asks about videos/lectures/topics, citing only stored links without injecting the full 164-row catalog into the prompt.

---

## 3. Automated Verification Results

| Check | Command | Result |
| --- | --- | --- |
| Offline Manifest Dry-Run | `python backend/scripts/import_mtip_videos.py --dry-run` | **Passed** (`topics_checked: 36`, `subtopics_checked: 128`, `total_urls_checked: 164`, `errors: []`, `valid: true`) |
| Backend Test Suite | `cd backend; python -m pytest -v` | **25 passed, 0 failed** (including 5 new tests in `backend/tests/test_mtip_videos.py` with mocked `AsyncSession`; local PostgreSQL not running on host) |
| Frontend TypeScript | `cd frontend; npx tsc --noEmit` | **Passed** (0 errors) |
| Frontend Unit Tests | `cd frontend; npm test` | **3 test files passed, 19 tests passed** (including all 36 MTIP topics + 128 subtopics in `frontend/src/__tests__/topicVideos.test.ts`) |
| Production Build | `cd frontend; npm run build` | **Passed** (`next build` compiled cleanly, 29 routes generated) |

---

## 4. Remaining Manual / Operational Notes

1. When PostgreSQL is active in your target environment, run Alembic/schema sync and execute `python backend/scripts/import_mtip_videos.py` (without `--dry-run`) to populate `learning_resources`.
2. As faculty/admins curate direct lecture links for the 36 `pending_review` MTIP topics in Admin Curriculum Governance, update `verifiedVideoUrl` and `reviewStatus: "approved"` to enable click-to-load `youtube-nocookie.com` embeds.
