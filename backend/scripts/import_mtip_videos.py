"""Idempotent MTIP YouTube Video Resource dry-run & DB import script."""
import argparse
import asyncio
import json
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

BACKEND_DIR = Path(__file__).resolve().parent.parent
REPO_ROOT = BACKEND_DIR.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

ALLOWED_YT_HOSTS = {
    "youtube.com",
    "www.youtube.com",
    "m.youtube.com",
    "youtu.be",
    "youtube-nocookie.com",
    "www.youtube-nocookie.com",
}
YT_ID_RE = re.compile(r"^[A-Za-z0-9_-]{11}$")


def sanitize_cell(val: str) -> str:
    s = (val or "").strip()
    if s.startswith(("=", "+", "-", "@", "\t", "\r")):
        return "'" + s
    return s


def validate_youtube_url(url: str) -> bool:
    try:
        parsed = urlparse((url or "").strip())
        return parsed.scheme == "https" and parsed.hostname in ALLOWED_YT_HOSTS
    except Exception:
        return False


def run_dry_run(manifest_path: Path) -> dict:
    data = json.loads(manifest_path.read_text(encoding="utf-8"))
    topics = data.get("topics", [])
    subs = data.get("subtopic_resources", [])
    errors = []
    seen_ids = set()

    for t in topics:
        imp_id = sanitize_cell(t.get("importId", ""))
        if imp_id in seen_ids:
            errors.append({"id": imp_id, "error": "Duplicate topic importId"})
        seen_ids.add(imp_id)
        if not validate_youtube_url(t.get("youtubeSearchUrl", "")):
            errors.append({"id": imp_id, "error": "Invalid or non-HTTPS YouTube domain"})

    for s in subs:
        rid = sanitize_cell(s.get("resourceId", ""))
        if rid in seen_ids:
            errors.append({"id": rid, "error": "Duplicate subtopic resourceId"})
        seen_ids.add(rid)
        if not validate_youtube_url(s.get("youtubeSearchUrl", "")):
            errors.append({"id": rid, "error": "Invalid or non-HTTPS YouTube domain"})

    return {
        "mode": "dry_run",
        "topics_checked": len(topics),
        "subtopics_checked": len(subs),
        "total_urls_checked": len(topics) + len(subs),
        "errors": errors,
        "valid": len(errors) == 0,
    }


async def commit_import(manifest_path: Path) -> dict:
    from sqlalchemy.future import select
    from app.db.session import Base, engine, AsyncSessionLocal
    from app.models.subject import LearningResource

    dry = run_dry_run(manifest_path)
    if not dry["valid"]:
        raise ValueError(f"Validation failed: {dry['errors']}")

    data = json.loads(manifest_path.read_text(encoding="utf-8"))
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    inserted = 0
    skipped = 0
    async with AsyncSessionLocal() as db:
        for idx, t in enumerate(data.get("topics", []), 1):
            imp_id = sanitize_cell(t["importId"])
            existing = (
                await db.execute(
                    select(LearningResource).where(
                        LearningResource.subject_id == "subj-mtip",
                        LearningResource.import_id == imp_id,
                    )
                )
            ).scalar_one_or_none()
            if existing:
                skipped += 1
                continue
            db.add(
                LearningResource(
                    subject_id="subj-mtip",
                    module_id=sanitize_cell(t["moduleId"]),
                    topic_id=sanitize_cell(t["topicSlug"]),
                    import_id=imp_id,
                    title=sanitize_cell(t["topicTitle"]),
                    description=sanitize_cell("; ".join(t.get("suggestedSubtopics", []))),
                    provider="youtube",
                    resource_type="youtube_search",
                    source_url=t["youtubeSearchUrl"],
                    display_order=idx,
                    review_status="pending_review",
                    is_embeddable=False,
                )
            )
            inserted += 1

        for idx, s in enumerate(data.get("subtopic_resources", []), 100):
            rid = sanitize_cell(s["resourceId"])
            existing = (
                await db.execute(
                    select(LearningResource).where(
                        LearningResource.subject_id == "subj-mtip",
                        LearningResource.import_id == rid,
                    )
                )
            ).scalar_one_or_none()
            if existing:
                skipped += 1
                continue
            db.add(
                LearningResource(
                    subject_id="subj-mtip",
                    module_id=f"mod-{rid[2]}",
                    topic_id=sanitize_cell(s["topicSlug"]),
                    subtopic_id=rid,
                    import_id=rid,
                    title=sanitize_cell(s["subtopicTitle"]),
                    provider="youtube",
                    resource_type="youtube_search",
                    source_url=s["youtubeSearchUrl"],
                    display_order=idx,
                    review_status="pending_review",
                    is_embeddable=False,
                )
            )
            inserted += 1
        await db.commit()
    return {"mode": "commit", "inserted": inserted, "skipped_existing": skipped}


async def main() -> None:
    parser = argparse.ArgumentParser(description="Import MTIP YouTube learning resources safely")
    parser.add_argument("--dry-run", action="store_true", help="Validate manifest without DB writes")
    parser.add_argument(
        "--manifest",
        default=str(REPO_ROOT / "academic-content" / "mtip-video-manifest.json"),
        help="Path to mtip-video-manifest.json",
    )
    args = parser.parse_args()
    manifest_path = Path(args.manifest)
    if args.dry_run:
        print(json.dumps(run_dry_run(manifest_path), indent=2))
    else:
        print(json.dumps(await commit_import(manifest_path), indent=2))


if __name__ == "__main__":
    asyncio.run(main())
