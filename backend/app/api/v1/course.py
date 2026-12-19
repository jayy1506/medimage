import uuid
from typing import List, Optional, Dict, Any
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy.orm import selectinload

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models.user import User
from app.models.course import Module, Topic, TopicSection, Diagram, VisualAsset, UserProgress
from app.services.roster_redis_service import roster_redis_service

router = APIRouter(prefix="/course", tags=["Curriculum & Topic Viewer"])


class ProgressUpdateRequest(BaseModel):
    is_completed: bool = True
    time_spent_seconds: int = 0


class UserProgressSyncRequest(BaseModel):
    email: str
    topic_slug: Optional[str] = None
    is_completed: Optional[bool] = None
    module_id: Optional[str] = None
    score_pct: Optional[float] = None


@router.get("/modules")
async def get_modules(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """Returns all 6 course modules with metadata and topic counts."""
    query = select(Module).options(selectinload(Module.topics)).order_by(Module.order_index)
    res = await db.execute(query)
    modules = res.scalars().all()

    # Get student progress count
    prog_res = await db.execute(select(UserProgress).where(UserProgress.user_id == current_user.id))
    completed_topic_ids = {p.topic_id for p in prog_res.scalars().all() if p.is_completed}

    return [
        {
            "id": str(m.id),
            "module_number": m.module_number,
            "title": m.title,
            "description": m.description,
            "theory_hours": m.theory_hours,
            "co_tags": m.co_tags,
            "order_index": m.order_index,
            "topics_count": len(m.topics),
            "completed_topics_count": sum(1 for t in m.topics if t.id in completed_topic_ids),
            "topics": [
                {
                    "id": str(t.id),
                    "slug": t.slug,
                    "title": t.title,
                    "order_index": t.order_index,
                    "co_tags": t.co_tags,
                    "read_time_minutes": t.read_time_minutes,
                    "is_completed": t.id in completed_topic_ids
                }
                for t in m.topics
            ]
        }
        for m in modules
    ]


@router.get("/modules/{module_id}")
async def get_module_detail(
    module_id: uuid.UUID,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """Returns module details and full topic outline."""
    query = select(Module).where(Module.id == module_id).options(selectinload(Module.topics))
    res = await db.execute(query)
    module = res.scalar_one_or_none()
    if not module:
        raise HTTPException(status_code=404, detail="Module not found.")

    return {
        "id": str(module.id),
        "module_number": module.module_number,
        "title": module.title,
        "description": module.description,
        "theory_hours": module.theory_hours,
        "co_tags": module.co_tags,
        "topics": [
            {
                "id": str(t.id),
                "slug": t.slug,
                "title": t.title,
                "order_index": t.order_index,
                "co_tags": t.co_tags,
                "read_time_minutes": t.read_time_minutes
            }
            for t in module.topics
        ]
    }


@router.get("/topics/{slug}")
async def get_topic_by_slug(
    slug: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """
    Returns complete topic data for the synchronized dual-panel viewer,
    including sections, linked diagrams, and approved visual assets.
    """
    query = (
        select(Topic)
        .where(Topic.slug == slug)
        .options(
            selectinload(Topic.module),
            selectinload(Topic.sections),
            selectinload(Topic.diagrams),
            selectinload(Topic.visual_assets)
        )
    )
    res = await db.execute(query)
    topic = res.scalar_one_or_none()
    if not topic:
        raise HTTPException(status_code=404, detail="Topic not found.")

    # Fetch user completion status
    prog_res = await db.execute(
        select(UserProgress).where(
            UserProgress.user_id == current_user.id,
            UserProgress.topic_id == topic.id
        )
    )
    progress = prog_res.scalar_one_or_none()

    # Filter visual assets: students see only approved assets; faculty/admin see drafts too
    if current_user.role == "student":
        assets = [v for v in topic.visual_assets if v.status == "approved"]
    else:
        assets = topic.visual_assets

    return {
        "id": str(topic.id),
        "slug": topic.slug,
        "title": topic.title,
        "order_index": topic.order_index,
        "co_tags": topic.co_tags,
        "read_time_minutes": topic.read_time_minutes,
        "is_completed": progress.is_completed if progress else False,
        "module": {
            "id": str(topic.module.id),
            "module_number": topic.module.module_number,
            "title": topic.module.title
        },
        "sections": [
            {
                "id": str(s.id),
                "section_number": s.section_number,
                "section_type": s.section_type,
                "title": s.title,
                "content_markdown": s.content_markdown,
                "formula_latex": s.formula_latex,
                "linked_diagram_id": str(s.linked_diagram_id) if s.linked_diagram_id else None,
                "order_index": s.order_index
            }
            for s in topic.sections
        ],
        "diagrams": [
            {
                "id": str(d.id),
                "title": d.title,
                "diagram_type": d.diagram_type,
                "code_or_markup": d.code_or_markup,
                "layer_config": d.layer_config,
                "interactive_node_map": d.interactive_node_map
            }
            for d in topic.diagrams
        ],
        "visual_assets": [
            {
                "id": str(a.id),
                "title": a.title,
                "asset_type": a.asset_type,
                "storage_url": a.storage_url,
                "alt_text": a.alt_text,
                "license": a.license,
                "attribution": a.attribution,
                "status": a.status
            }
            for a in assets
        ]
    }


@router.post("/topics/{topic_id}/progress")
async def update_topic_progress(
    topic_id: uuid.UUID,
    payload: ProgressUpdateRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    """Records topic completion and study duration."""
    res = await db.execute(
        select(UserProgress).where(
            UserProgress.user_id == current_user.id,
            UserProgress.topic_id == topic_id
        )
    )
    prog = res.scalar_one_or_none()

    if prog:
        prog.is_completed = payload.is_completed
        prog.time_spent_seconds += payload.time_spent_seconds
    else:
        prog = UserProgress(
            user_id=current_user.id,
            topic_id=topic_id,
            is_completed=payload.is_completed,
            time_spent_seconds=payload.time_spent_seconds
        )
        db.add(prog)

    await db.commit()
    return {"status": "success", "is_completed": prog.is_completed}


def _infer_subject_for_slug(identifier: str) -> str:
    low = (identifier or "").strip().lower()
    if low.startswith("dl-") or low.startswith("dlmda-"):
        return "subj-dlmda"
    if low.startswith("ain-"):
        return "subj-ain"
    return "subj-mtip"


def _filter_progress_by_subjects(data: dict, allowed_subjects: Optional[set]) -> dict:
    if allowed_subjects is None:
        return data
    filtered = dict(data)
    filtered["completed_topics"] = [
        t for t in (data.get("completed_topics") or []) if _infer_subject_for_slug(t) in allowed_subjects
    ]
    filtered["module_scores"] = {
        k: v for k, v in (data.get("module_scores") or {}).items() if _infer_subject_for_slug(k) in allowed_subjects
    }
    filtered["attempts"] = {
        k: v for k, v in (data.get("attempts") or {}).items() if _infer_subject_for_slug(k) in allowed_subjects
    }
    filtered["cleared_modules"] = [
        m for m in (data.get("cleared_modules") or []) if _infer_subject_for_slug(m) in allowed_subjects
    ]
    return filtered


@router.get("/user-progress")
async def get_dynamic_user_progress(
    email: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """
    Returns user's real progress stored in Upstash Redis, scoped to authorized subjects.
    Students can only read their own progress; faculty can read students in assigned subjects.
    """
    target_email = (email or current_user.email or "").strip().lower()
    if not target_email:
        raise HTTPException(status_code=400, detail="User email is required.")

    own_email = (current_user.email or "").strip().lower()
    allowed_subjects: Optional[set] = None
    if current_user.role == "student":
        if target_email != own_email:
            raise HTTPException(status_code=403, detail="Not authorized to access another student's progress.")
        from app.models.subject import SubjectEnrolment
        allowed_subjects = {
            r[0] for r in (
                await db.execute(
                    select(SubjectEnrolment.subject_id).where(
                        SubjectEnrolment.user_id == current_user.id,
                        SubjectEnrolment.status == "active",
                    )
                )
            ).all()
        }
    elif current_user.role == "faculty":
        from app.models.subject import FacultySubjectAssignment, SubjectEnrolment
        fac_subjs = {
            r[0] for r in (
                await db.execute(
                    select(FacultySubjectAssignment.subject_id).where(FacultySubjectAssignment.user_id == current_user.id)
                )
            ).all()
        }
        if target_email != own_email:
            target_user = (await db.execute(select(User).where(User.email == target_email))).scalar_one_or_none()
            if not target_user:
                raise HTTPException(status_code=404, detail="Student not found.")
            stu_subjs = {
                r[0] for r in (
                    await db.execute(
                        select(SubjectEnrolment.subject_id).where(
                            SubjectEnrolment.user_id == target_user.id,
                            SubjectEnrolment.status == "active",
                        )
                    )
                ).all()
            }
            shared = fac_subjs & stu_subjs
            if not shared:
                raise HTTPException(status_code=403, detail="Student is not enrolled in any of your assigned subjects.")
            allowed_subjects = shared
        else:
            allowed_subjects = fac_subjs
    elif current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized.")

    data = await roster_redis_service.get_user_progress(target_email)
    return _filter_progress_by_subjects(data, allowed_subjects)


@router.post("/user-progress")
async def update_dynamic_user_progress(
    payload: UserProgressSyncRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """
    Updates completion of a topic or assessment score for the authenticated user,
    enforcing active subject enrollment for students.
    """
    own_email = (current_user.email or "").strip().lower()
    req_email = (payload.email or own_email).strip().lower()
    if req_email != own_email and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to modify another user's progress.")
    target_email = req_email if current_user.role == "admin" else own_email
    if not target_email:
        raise HTTPException(status_code=400, detail="User email is required.")

    if current_user.role == "student":
        from app.models.subject import SubjectEnrolment
        enrolled = {
            r[0] for r in (
                await db.execute(
                    select(SubjectEnrolment.subject_id).where(
                        SubjectEnrolment.user_id == current_user.id,
                        SubjectEnrolment.status == "active",
                    )
                )
            ).all()
        }
        for ident in (payload.topic_slug, payload.module_id):
            if ident and _infer_subject_for_slug(ident) not in enrolled:
                raise HTTPException(status_code=403, detail="Not enrolled in this subject.")

    updated = await roster_redis_service.update_user_progress(
        email=target_email,
        topic_slug=payload.topic_slug,
        is_completed=payload.is_completed,
        module_id=payload.module_id,
        score_pct=payload.score_pct
    )
    return updated


@router.post("/user-progress/reset")
async def reset_dynamic_user_progress(
    payload: UserProgressSyncRequest,
    current_user: User = Depends(get_current_user),
):
    """
    Resets progress to 0% for the authenticated user (or target user by admin).
    """
    own_email = (current_user.email or "").strip().lower()
    req_email = (payload.email or own_email).strip().lower()
    if req_email != own_email and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to reset another user's progress.")
    target_email = req_email if current_user.role == "admin" else own_email
    if not target_email:
        raise HTTPException(status_code=400, detail="User email is required.")
    reset_data = await roster_redis_service.reset_user_progress(target_email)
    return reset_data
