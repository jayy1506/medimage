import re
import uuid
from datetime import datetime
from typing import List, Optional
from urllib.parse import urlparse, parse_qs
from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel, Field
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import func

from app.api.deps import get_current_user, require_role
from app.db.session import get_db
from app.models.user import User, AuditLog
from app.models.subject import (
    Subject,
    SubjectEnrolment,
    FacultySubjectAssignment,
    ExperimentSubmission,
    EQBQuestion,
    FacultyRemark,
    LearningResource,
)

router = APIRouter(prefix="/subjects", tags=["Multi-Subject Architecture & RBAC"])


async def _assert_subject_access(
    user: User, subject_id: str, db: AsyncSession, require_faculty_or_admin: bool = False
) -> Subject:
    subj_res = await db.execute(select(Subject).where(Subject.id == subject_id, Subject.is_active == True))
    subject = subj_res.scalar_one_or_none()
    if not subject:
        raise HTTPException(status_code=404, detail="Subject not found.")

    if user.role == "admin":
        return subject

    if user.role == "faculty":
        assign_res = await db.execute(
            select(FacultySubjectAssignment).where(
                FacultySubjectAssignment.user_id == user.id,
                FacultySubjectAssignment.subject_id == subject_id,
            )
        )
        if not assign_res.scalar_one_or_none():
            raise HTTPException(status_code=403, detail="Not assigned to this subject.")
        return subject

    if require_faculty_or_admin:
        raise HTTPException(status_code=403, detail="Faculty or Admin role required.")

    enrol_res = await db.execute(
        select(SubjectEnrolment).where(
            SubjectEnrolment.user_id == user.id,
            SubjectEnrolment.subject_id == subject_id,
            SubjectEnrolment.status == "active",
        )
    )
    if not enrol_res.scalar_one_or_none():
        raise HTTPException(status_code=403, detail="Not enrolled in this subject.")
    return subject


@router.get("")
async def list_authorized_subjects(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Returns only the subjects the authenticated user is enrolled in or assigned to."""
    if current_user.role == "admin":
        res = await db.execute(select(Subject).where(Subject.is_active == True).order_by(Subject.course_code))
        subjects = res.scalars().all()
    elif current_user.role == "faculty":
        res = await db.execute(
            select(Subject)
            .join(FacultySubjectAssignment, FacultySubjectAssignment.subject_id == Subject.id)
            .where(FacultySubjectAssignment.user_id == current_user.id, Subject.is_active == True)
            .order_by(Subject.course_code)
        )
        subjects = res.scalars().all()
    else:
        res = await db.execute(
            select(Subject)
            .join(SubjectEnrolment, SubjectEnrolment.subject_id == Subject.id)
            .where(
                SubjectEnrolment.user_id == current_user.id,
                SubjectEnrolment.status == "active",
                Subject.is_active == True,
            )
            .order_by(Subject.course_code)
        )
        subjects = res.scalars().all()

    return [
        {
            "id": s.id,
            "slug": s.slug,
            "course_code": s.course_code,
            "name": s.name,
            "short_name": s.short_name,
            "description": s.description,
            "teaching_hours": s.teaching_hours,
            "modules_count": s.modules_count,
            "icon": s.icon,
        }
        for s in subjects
    ]


class EnrolmentRequest(BaseModel):
    user_id: uuid.UUID
    subject_id: str
    status: str = "active"


@router.post("/enrolments")
async def create_enrolment(
    payload: EnrolmentRequest,
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    existing = await db.execute(
        select(SubjectEnrolment).where(
            SubjectEnrolment.user_id == payload.user_id,
            SubjectEnrolment.subject_id == payload.subject_id,
        )
    )
    if existing.scalar_one_or_none():
        raise HTTPException(status_code=409, detail="Student is already enrolled in this subject.")
    enrol = SubjectEnrolment(user_id=payload.user_id, subject_id=payload.subject_id, status=payload.status)
    db.add(enrol)
    db.add(
        AuditLog(
            actor_id=current_admin.id,
            action="SUBJECT_ENROLMENT_CREATED",
            target_type="SUBJECT_ENROLMENT",
            target_id=f"{payload.user_id}:{payload.subject_id}",
            metadata_json={"subject_id": payload.subject_id},
        )
    )
    await db.commit()
    return {"status": "enrolled", "user_id": str(payload.user_id), "subject_id": payload.subject_id}


@router.post("/faculty-assignments")
async def assign_faculty_subject(
    payload: EnrolmentRequest,
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    existing = await db.execute(
        select(FacultySubjectAssignment).where(
            FacultySubjectAssignment.user_id == payload.user_id,
            FacultySubjectAssignment.subject_id == payload.subject_id,
        )
    )
    if existing.scalar_one_or_none():
        raise HTTPException(status_code=409, detail="Faculty already assigned to this subject.")
    db.add(FacultySubjectAssignment(user_id=payload.user_id, subject_id=payload.subject_id))
    await db.commit()
    return {"status": "assigned", "user_id": str(payload.user_id), "subject_id": payload.subject_id}


@router.get("/{subject_id}/students")
async def list_subject_students(
    subject_id: str,
    search: str = Query("", max_length=100),
    page: int = Query(1, ge=1),
    limit: int = Query(50, ge=1, le=200),
    current_user: User = Depends(require_role(["faculty", "admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Returns minimal name-only student list strictly for an authorized subject."""
    await _assert_subject_access(current_user, subject_id, db, require_faculty_or_admin=True)
    stmt = (
        select(User)
        .join(SubjectEnrolment, SubjectEnrolment.user_id == User.id)
        .where(SubjectEnrolment.subject_id == subject_id, SubjectEnrolment.status == "active", User.role == "student")
        .order_by(User.full_name.asc())
    )
    if search.strip():
        stmt = stmt.where(User.full_name.ilike(f"%{search.strip()}%"))
    res = await db.execute(stmt)
    students = res.scalars().all()

    # Compute subject-scoped statistics without exposing PII in the list payload
    mod_prefix = "dl-mod-" if subject_id == "subj-dlmda" else "mod-"
    student_items = []
    scores_for_avg = []
    passed_count = 0
    remediation_count = 0
    in_progress_count = 0

    try:
        from app.services.roster_redis_service import roster_redis_service
    except Exception:
        roster_redis_service = None

    for s in students:
        avg_score = 0.0
        cleared_mods = 0
        st_status = "in_progress"
        if roster_redis_service and getattr(s, "email", None):
            try:
                progress = await roster_redis_service.get_user_progress(s.email.strip().lower())
                mod_scores = progress.get("module_scores", {}) if isinstance(progress, dict) else {}
                attempts = progress.get("attempts", {}) if isinstance(progress, dict) else {}
                scoped_scores = [
                    float(mod_scores[f"{mod_prefix}{m}"])
                    for m in range(1, 7)
                    if f"{mod_prefix}{m}" in mod_scores
                ]
                if scoped_scores:
                    avg_score = round(sum(scoped_scores) / len(scoped_scores), 1)
                    scores_for_avg.append(avg_score)
                    cleared_mods = sum(1 for sc in scoped_scores if sc > 75.0)
                    has_failed_attempt = any(
                        float(mod_scores.get(f"{mod_prefix}{m}", 0.0)) <= 75.0
                        and int(attempts.get(f"{mod_prefix}{m}", 0)) > 0
                        for m in range(1, 7)
                    )
                    if cleared_mods >= 5 or (len(scoped_scores) >= 3 and avg_score > 75.0):
                        st_status = "cleared"
                    elif has_failed_attempt:
                        st_status = "needs_remediation"
            except Exception:
                pass

        if st_status == "cleared":
            passed_count += 1
        elif st_status == "needs_remediation":
            remediation_count += 1
        else:
            in_progress_count += 1

        student_items.append({
            "id": str(s.id),
            "full_name": s.full_name,
            "status": st_status,
            "average_score_pct": avg_score,
            "cleared_modules": cleared_mods,
        })

    total = len(student_items)
    start = (page - 1) * limit
    page_items = student_items[start : start + limit]
    class_avg = round(sum(scores_for_avg) / len(scores_for_avg), 1) if scores_for_avg else 0.0
    return {
        "subject_id": subject_id,
        "total": total,
        "page": page,
        "limit": limit,
        "stats": {
            "total": total,
            "class_avg": class_avg,
            "passed_count": passed_count,
            "remediation_count": remediation_count,
            "in_progress_count": in_progress_count,
        },
        "students": page_items,
    }


@router.get("/{subject_id}/students/{student_id}")
async def get_subject_student_details(
    subject_id: str,
    student_id: uuid.UUID,
    current_user: User = Depends(require_role(["faculty", "admin"])),
    db: AsyncSession = Depends(get_db),
):
    """Authorized detailed student profile scoped to faculty's assigned subjects (prevents BOLA/IDOR)."""
    await _assert_subject_access(current_user, subject_id, db, require_faculty_or_admin=True)
    enrol_res = await db.execute(
        select(SubjectEnrolment).where(
            SubjectEnrolment.user_id == student_id,
            SubjectEnrolment.subject_id == subject_id,
        )
    )
    enrolment = enrol_res.scalar_one_or_none()
    if not enrolment:
        raise HTTPException(status_code=404, detail="Student not enrolled in this subject.")

    stu_res = await db.execute(select(User).where(User.id == student_id))
    student = stu_res.scalar_one_or_none()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found.")

    subs_res = await db.execute(
        select(ExperimentSubmission).where(
            ExperimentSubmission.user_id == student_id,
            ExperimentSubmission.subject_id == subject_id,
        )
    )
    submissions = subs_res.scalars().all()

    remarks_res = await db.execute(
        select(FacultyRemark).where(
            FacultyRemark.student_id == student_id,
            FacultyRemark.subject_id == subject_id,
        ).order_by(FacultyRemark.created_at.desc())
    )
    remarks = remarks_res.scalars().all()

    return {
        "overview": {
            "id": str(student.id),
            "full_name": student.full_name,
            "email": student.email,
            "account_status": student.status,
            "enrolment_status": enrolment.status,
            "enrolled_at": enrolment.enrolled_at.isoformat() if enrolment.enrolled_at else None,
        },
        "submissions": [
            {
                "id": str(sub.id),
                "experiment_id": sub.experiment_id,
                "status": sub.status,
                "marks": sub.marks,
                "feedback": sub.feedback,
                "submitted_output": sub.submitted_output,
                "submitted_at": sub.submitted_at.isoformat() if sub.submitted_at else None,
            }
            for sub in submissions
        ],
        "remarks": [
            {
                "id": str(r.id),
                "remark_text": r.remark_text,
                "improvement_action": r.improvement_action,
                "created_at": r.created_at.isoformat() if r.created_at else None,
            }
            for r in remarks
        ],
    }


class RemarkRequest(BaseModel):
    remark_text: str = Field(..., min_length=2, max_length=2000)
    improvement_action: Optional[str] = Field(None, max_length=500)


@router.post("/{subject_id}/students/{student_id}/remarks")
async def add_faculty_remark(
    subject_id: str,
    student_id: uuid.UUID,
    payload: RemarkRequest,
    current_user: User = Depends(require_role(["faculty", "admin"])),
    db: AsyncSession = Depends(get_db),
):
    await _assert_subject_access(current_user, subject_id, db, require_faculty_or_admin=True)
    remark = FacultyRemark(
        student_id=student_id,
        faculty_id=current_user.id,
        subject_id=subject_id,
        remark_text=payload.remark_text.strip(),
        improvement_action=payload.improvement_action,
    )
    db.add(remark)
    await db.commit()
    await db.refresh(remark)
    return {"id": str(remark.id), "remark_text": remark.remark_text}


class ExperimentSubmitRequest(BaseModel):
    experiment_id: str
    submitted_code: str = Field(..., min_length=1, max_length=30000)
    submitted_output: str = Field("", max_length=10000)


@router.post("/{subject_id}/experiments/submit")
async def submit_experiment(
    subject_id: str,
    payload: ExperimentSubmitRequest,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    await _assert_subject_access(current_user, subject_id, db)
    sub = ExperimentSubmission(
        user_id=current_user.id,
        subject_id=subject_id,
        experiment_id=payload.experiment_id,
        submitted_code=payload.submitted_code,
        submitted_output=payload.submitted_output,
    )
    db.add(sub)
    await db.commit()
    await db.refresh(sub)
    return {"id": str(sub.id), "status": sub.status, "experiment_id": sub.experiment_id}


@router.get("/{subject_id}/eqb")
async def get_subject_eqb(
    subject_id: str,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    await _assert_subject_access(current_user, subject_id, db)
    stmt = select(EQBQuestion).where(EQBQuestion.subject_id == subject_id)
    if current_user.role == "student":
        stmt = stmt.where(EQBQuestion.status == "published")
    res = await db.execute(stmt.order_by(EQBQuestion.module_number, EQBQuestion.marks))
    questions = res.scalars().all()
    if not questions:
        return {
            "subject_id": subject_id,
            "published": False,
            "empty_message": "Official EQB has not been published for this subject yet.",
            "questions": [],
        }
    return {
        "subject_id": subject_id,
        "published": True,
        "questions": [
            {
                "id": str(q.id),
                "module_number": q.module_number,
                "marks": q.marks,
                "question_type": q.question_type,
                "question_text": q.question_text,
                "status": q.status,
                "answer_text": q.answer_text if current_user.role != "student" or q.status == "published" else None,
            }
            for q in questions
        ],
    }


class EQBQuestionCreate(BaseModel):
    module_number: int = Field(..., ge=1, le=6)
    marks: int = Field(..., pattern=None)
    question_type: str
    question_text: str = Field(..., min_length=5)
    answer_text: str = ""
    explanation: str = ""


@router.post("/{subject_id}/eqb/questions")
async def create_eqb_question(
    subject_id: str,
    payload: EQBQuestionCreate,
    current_user: User = Depends(require_role(["faculty", "admin"])),
    db: AsyncSession = Depends(get_db),
):
    await _assert_subject_access(current_user, subject_id, db, require_faculty_or_admin=True)
    if payload.marks not in (2, 3, 5):
        raise HTTPException(status_code=400, detail="Marks must be 2, 3, or 5.")
    q = EQBQuestion(
        subject_id=subject_id,
        module_number=payload.module_number,
        marks=payload.marks,
        question_type=payload.question_type,
        question_text=payload.question_text,
        answer_text=payload.answer_text,
        explanation=payload.explanation,
        status="draft",
    )
    db.add(q)
    await db.commit()
    await db.refresh(q)
    return {"id": str(q.id), "status": q.status}


@router.patch("/{subject_id}/eqb/questions/{question_id}/publish")
async def publish_eqb_question(
    subject_id: str,
    question_id: uuid.UUID,
    current_user: User = Depends(require_role(["faculty", "admin"])),
    db: AsyncSession = Depends(get_db),
):
    await _assert_subject_access(current_user, subject_id, db, require_faculty_or_admin=True)
    res = await db.execute(select(EQBQuestion).where(EQBQuestion.id == question_id, EQBQuestion.subject_id == subject_id))
    q = res.scalar_one_or_none()
    if not q:
        raise HTTPException(status_code=404, detail="EQB question not found.")
    q.status = "published"
    q.reviewed_by = current_user.id
    await db.commit()
    return {"id": str(q.id), "status": q.status}


# =========================================================================
# MTIP & Multi-Subject YouTube Learning Resources (RBAC + URL Security)
# =========================================================================

_ALLOWED_YT_HOSTS = {
    "youtube.com",
    "www.youtube.com",
    "m.youtube.com",
    "youtu.be",
    "youtube-nocookie.com",
    "www.youtube-nocookie.com",
}
_YT_ID_REGEX = re.compile(r"^[A-Za-z0-9_-]{11}$")


def _sanitize_cell(val: str) -> str:
    s = (val or "").strip()
    if s.startswith(("=", "+", "-", "@", "\t", "\r")):
        return "'" + s
    return s


def _validate_youtube_url(url: str) -> str:
    raw = (url or "").strip()
    if "<" in raw or ">" in raw or "javascript:" in raw.lower():
        raise HTTPException(status_code=400, detail="Unsafe characters or HTML payload rejected.")
    parsed = urlparse(raw)
    if parsed.scheme != "https" or parsed.hostname not in _ALLOWED_YT_HOSTS:
        raise HTTPException(status_code=400, detail="Only HTTPS YouTube URLs (youtube.com / youtu.be) are permitted.")
    return raw


def _extract_youtube_id(url: str) -> Optional[str]:
    parsed = urlparse(url)
    host = (parsed.hostname or "").lower()
    if host == "youtu.be":
        seg = parsed.path.strip("/").split("/")[0]
        return seg if _YT_ID_REGEX.match(seg) else None
    qs = parse_qs(parsed.query)
    if "v" in qs and _YT_ID_REGEX.match(qs["v"][0]):
        return qs["v"][0]
    parts = [p for p in parsed.path.split("/") if p]
    if len(parts) >= 2 and parts[0] in {"embed", "shorts", "live", "v"} and _YT_ID_REGEX.match(parts[1]):
        return parts[1]
    return None


class LearningResourceCreate(BaseModel):
    module_id: str
    topic_id: str
    subtopic_id: Optional[str] = None
    import_id: str
    title: str = Field(..., min_length=2, max_length=255)
    description: str = ""
    resource_type: str = "youtube_video"
    source_url: str
    channel_name: Optional[str] = None
    language: str = "English"
    display_order: int = 1


class LearningResourcePatch(BaseModel):
    review_status: Optional[str] = None  # pending_review | approved | rejected
    video_url: Optional[str] = None
    title: Optional[str] = None
    description: Optional[str] = None
    display_order: Optional[int] = None
    is_active: Optional[bool] = None
    is_embeddable: Optional[bool] = None


class ImportResourceRow(BaseModel):
    import_id: str
    module_id: str
    topic_id: str
    subtopic_id: Optional[str] = None
    title: str
    description: str = ""
    source_url: str
    resource_type: str = "youtube_search"


class LearningResourceImportRequest(BaseModel):
    dry_run: bool = True
    rows: List[ImportResourceRow]


@router.get("/{subject_id}/video-resources")
async def list_subject_video_resources(
    subject_id: str,
    topic_id: Optional[str] = Query(None),
    module_id: Optional[str] = Query(None),
    review_status: Optional[str] = Query(None),
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    await _assert_subject_access(current_user, subject_id, db)
    stmt = select(LearningResource).where(LearningResource.subject_id == subject_id)
    if topic_id:
        stmt = stmt.where(LearningResource.topic_id == topic_id)
    if module_id:
        stmt = stmt.where(LearningResource.module_id == module_id)
    if current_user.role == "student":
        stmt = stmt.where(LearningResource.review_status == "approved", LearningResource.is_active == True)
    elif review_status:
        stmt = stmt.where(LearningResource.review_status == review_status)
    stmt = stmt.order_by(LearningResource.display_order.asc())
    res = await db.execute(stmt)
    items = res.scalars().all()
    return {
        "subject_id": subject_id,
        "count": len(items),
        "resources": [
            {
                "id": str(r.id),
                "import_id": r.import_id,
                "subject_id": r.subject_id,
                "module_id": r.module_id,
                "topic_id": r.topic_id,
                "subtopic_id": r.subtopic_id,
                "title": r.title,
                "description": r.description,
                "resource_type": r.resource_type,
                "source_url": r.source_url,
                "video_url": r.video_url,
                "youtube_video_id": r.youtube_video_id,
                "thumbnail_url": r.thumbnail_url,
                "channel_name": r.channel_name,
                "language": r.language,
                "display_order": r.display_order,
                "review_status": r.review_status,
                "is_embeddable": r.is_embeddable,
                "is_active": r.is_active,
                "verified_at": r.verified_at.isoformat() if r.verified_at else None,
            }
            for r in items
        ],
    }


@router.post("/{subject_id}/video-resources")
async def create_subject_video_resource(
    subject_id: str,
    payload: LearningResourceCreate,
    current_user: User = Depends(require_role(["faculty", "admin"])),
    db: AsyncSession = Depends(get_db),
):
    await _assert_subject_access(current_user, subject_id, db, require_faculty_or_admin=True)
    safe_url = _validate_youtube_url(payload.source_url)
    yt_id = _extract_youtube_id(safe_url)
    r_type = "youtube_video" if yt_id else "youtube_search"
    status_val = "approved" if (current_user.role == "admin" and yt_id) else "pending_review"

    res = LearningResource(
        subject_id=subject_id,
        module_id=_sanitize_cell(payload.module_id),
        topic_id=_sanitize_cell(payload.topic_id),
        subtopic_id=_sanitize_cell(payload.subtopic_id) if payload.subtopic_id else None,
        import_id=_sanitize_cell(payload.import_id),
        title=_sanitize_cell(payload.title),
        description=_sanitize_cell(payload.description),
        provider="youtube",
        resource_type=r_type,
        source_url=safe_url,
        video_url=safe_url if yt_id else None,
        youtube_video_id=yt_id,
        thumbnail_url=f"https://i.ytimg.com/vi/{yt_id}/hqdefault.jpg" if yt_id else None,
        channel_name=_sanitize_cell(payload.channel_name) if payload.channel_name else None,
        language=_sanitize_cell(payload.language),
        display_order=payload.display_order,
        review_status=status_val,
        is_embeddable=bool(yt_id),
        created_by=current_user.id,
        verified_by=current_user.id if status_val == "approved" else None,
        verified_at=datetime.utcnow() if status_val == "approved" else None,
    )
    db.add(res)
    db.add(
        AuditLog(
            actor_id=current_user.id,
            action="LEARNING_RESOURCE_CREATED",
            target_type="LEARNING_RESOURCE",
            target_id=res.import_id,
            metadata_json={"subject_id": subject_id, "review_status": status_val},
        )
    )
    await db.commit()
    await db.refresh(res)
    return {"id": str(res.id), "import_id": res.import_id, "review_status": res.review_status}


@router.patch("/{subject_id}/video-resources/{resource_id}")
async def update_subject_video_resource(
    subject_id: str,
    resource_id: uuid.UUID,
    payload: LearningResourcePatch,
    current_user: User = Depends(require_role(["faculty", "admin"])),
    db: AsyncSession = Depends(get_db),
):
    await _assert_subject_access(current_user, subject_id, db, require_faculty_or_admin=True)
    res = (
        await db.execute(
            select(LearningResource).where(LearningResource.id == resource_id, LearningResource.subject_id == subject_id)
        )
    ).scalar_one_or_none()
    if not res:
        raise HTTPException(status_code=404, detail="Learning resource not found.")

    if payload.review_status:
        norm_rs = payload.review_status.strip().lower()
        if norm_rs in ("pending", "pending_review"):
            norm_rs = "pending_review"
        if norm_rs not in ("pending_review", "approved", "rejected"):
            raise HTTPException(status_code=400, detail="review_status must be pending_review, approved, or rejected.")
        res.review_status = norm_rs
        if norm_rs == "approved":
            res.verified_by = current_user.id
            res.verified_at = datetime.utcnow()

    if payload.video_url is not None:
        safe_url = _validate_youtube_url(payload.video_url)
        yt_id = _extract_youtube_id(safe_url)
        res.video_url = safe_url if yt_id else None
        res.youtube_video_id = yt_id
        res.resource_type = "youtube_video" if yt_id else "youtube_search"
        res.thumbnail_url = f"https://i.ytimg.com/vi/{yt_id}/hqdefault.jpg" if yt_id else None

    if payload.title is not None:
        res.title = _sanitize_cell(payload.title)
    if payload.description is not None:
        res.description = _sanitize_cell(payload.description)
    if payload.display_order is not None:
        res.display_order = payload.display_order
    if payload.is_active is not None:
        res.is_active = payload.is_active
    if payload.is_embeddable is not None:
        res.is_embeddable = payload.is_embeddable

    db.add(
        AuditLog(
            actor_id=current_user.id,
            action="LEARNING_RESOURCE_UPDATED",
            target_type="LEARNING_RESOURCE",
            target_id=str(res.id),
            metadata_json={"subject_id": subject_id, "review_status": res.review_status},
        )
    )
    await db.commit()
    return {
        "id": str(res.id),
        "import_id": res.import_id,
        "subject_id": res.subject_id,
        "module_id": res.module_id,
        "topic_id": res.topic_id,
        "review_status": res.review_status,
        "youtube_video_id": res.youtube_video_id,
        "thumbnail_url": res.thumbnail_url,
        "video_url": res.video_url,
    }


class VideoReviewUpsertRequest(BaseModel):
    import_id: str
    module_id: str
    topic_id: str
    subtopic_id: Optional[str] = None
    title: str
    description: str = ""
    source_url: str
    channel_name: Optional[str] = None
    language: str = "English"
    review_status: str = "approved"  # approved | rejected | pending_review
    rejection_reason: Optional[str] = None


class BulkVideoReviewRequest(BaseModel):
    items: List[VideoReviewUpsertRequest]


def _normalize_review_status(raw: str) -> str:
    s = (raw or "").strip().lower()
    if s in ("approved", "approve"):
        return "approved"
    if s in ("rejected", "reject"):
        return "rejected"
    if s in ("pending", "pending_review"):
        return "pending_review"
    raise HTTPException(status_code=400, detail="review_status must be approved, rejected, or pending_review.")


async def _upsert_video_review(
    subject_id: str,
    item: VideoReviewUpsertRequest,
    current_user: User,
    db: AsyncSession,
) -> LearningResource:
    norm_status = _normalize_review_status(item.review_status)
    safe_url = _validate_youtube_url(item.source_url)
    yt_id = _extract_youtube_id(safe_url)
    r_type = "youtube_video" if yt_id else "youtube_search"
    thumb_url = f"https://i.ytimg.com/vi/{yt_id}/hqdefault.jpg" if yt_id else None
    now = datetime.utcnow()

    existing = (
        await db.execute(
            select(LearningResource).where(
                LearningResource.subject_id == subject_id,
                LearningResource.import_id == item.import_id,
            )
        )
    ).scalar_one_or_none()

    if existing:
        existing.module_id = _sanitize_cell(item.module_id)
        existing.topic_id = _sanitize_cell(item.topic_id)
        existing.title = _sanitize_cell(item.title)
        existing.description = _sanitize_cell(item.description)
        existing.source_url = safe_url
        existing.video_url = safe_url if yt_id else None
        existing.youtube_video_id = yt_id
        existing.thumbnail_url = thumb_url
        existing.resource_type = r_type
        existing.is_embeddable = bool(yt_id)
        existing.review_status = norm_status
        existing.is_active = norm_status != "rejected"
        if norm_status == "approved":
            existing.verified_by = current_user.id
            existing.verified_at = now
        res = existing
    else:
        res = LearningResource(
            subject_id=subject_id,
            module_id=_sanitize_cell(item.module_id),
            topic_id=_sanitize_cell(item.topic_id),
            subtopic_id=_sanitize_cell(item.subtopic_id) if item.subtopic_id else None,
            import_id=_sanitize_cell(item.import_id),
            title=_sanitize_cell(item.title),
            description=_sanitize_cell(item.description),
            provider="youtube",
            resource_type=r_type,
            source_url=safe_url,
            video_url=safe_url if yt_id else None,
            youtube_video_id=yt_id,
            thumbnail_url=thumb_url,
            channel_name=_sanitize_cell(item.channel_name) if item.channel_name else None,
            language=_sanitize_cell(item.language),
            review_status=norm_status,
            is_embeddable=bool(yt_id),
            is_active=norm_status != "rejected",
            created_by=current_user.id,
            verified_by=current_user.id if norm_status == "approved" else None,
            verified_at=now if norm_status == "approved" else None,
        )
        db.add(res)

    db.add(
        AuditLog(
            actor_id=current_user.id,
            action=f"LEARNING_RESOURCE_{norm_status.upper()}",
            target_type="LEARNING_RESOURCE",
            target_id=_sanitize_cell(item.import_id),
            metadata_json={
                "subject_id": subject_id,
                "topic_id": item.topic_id,
                "review_status": norm_status,
                "rejection_reason": item.rejection_reason,
            },
        )
    )
    return res


@router.post("/{subject_id}/video-resources/review")
async def review_subject_video_resource(
    subject_id: str,
    payload: VideoReviewUpsertRequest,
    current_user: User = Depends(require_role(["faculty", "admin"])),
    db: AsyncSession = Depends(get_db),
):
    await _assert_subject_access(current_user, subject_id, db, require_faculty_or_admin=True)
    res = await _upsert_video_review(subject_id, payload, current_user, db)
    await db.commit()
    await db.refresh(res)
    return {
        "id": str(res.id),
        "import_id": res.import_id,
        "subject_id": res.subject_id,
        "module_id": res.module_id,
        "topic_id": res.topic_id,
        "title": res.title,
        "source_url": res.source_url,
        "video_url": res.video_url,
        "youtube_video_id": res.youtube_video_id,
        "thumbnail_url": res.thumbnail_url,
        "review_status": res.review_status,
        "is_embeddable": res.is_embeddable,
        "verified_at": res.verified_at.isoformat() if res.verified_at else None,
    }


@router.post("/{subject_id}/video-resources/bulk-review")
async def bulk_review_subject_video_resources(
    subject_id: str,
    payload: BulkVideoReviewRequest,
    current_user: User = Depends(require_role(["faculty", "admin"])),
    db: AsyncSession = Depends(get_db),
):
    await _assert_subject_access(current_user, subject_id, db, require_faculty_or_admin=True)
    existing_rows = (
        await db.execute(select(LearningResource).where(LearningResource.subject_id == subject_id))
    ).scalars().all()
    existing_by_import = {r.import_id: r for r in existing_rows}

    now = datetime.utcnow()
    updated_items = []
    for item in payload.items:
        norm_status = _normalize_review_status(item.review_status)
        safe_url = _validate_youtube_url(item.source_url)
        yt_id = _extract_youtube_id(safe_url)
        r_type = "youtube_video" if yt_id else "youtube_search"
        thumb_url = f"https://i.ytimg.com/vi/{yt_id}/hqdefault.jpg" if yt_id else None

        existing = existing_by_import.get(item.import_id)
        if existing:
            existing.module_id = _sanitize_cell(item.module_id)
            existing.topic_id = _sanitize_cell(item.topic_id)
            existing.title = _sanitize_cell(item.title)
            existing.description = _sanitize_cell(item.description)
            existing.source_url = safe_url
            existing.video_url = safe_url if yt_id else None
            existing.youtube_video_id = yt_id
            existing.thumbnail_url = thumb_url
            existing.resource_type = r_type
            existing.is_embeddable = bool(yt_id)
            existing.review_status = norm_status
            existing.is_active = norm_status != "rejected"
            if norm_status == "approved":
                existing.verified_by = current_user.id
                existing.verified_at = now
            res = existing
        else:
            res = LearningResource(
                subject_id=subject_id,
                module_id=_sanitize_cell(item.module_id),
                topic_id=_sanitize_cell(item.topic_id),
                subtopic_id=_sanitize_cell(item.subtopic_id) if item.subtopic_id else None,
                import_id=_sanitize_cell(item.import_id),
                title=_sanitize_cell(item.title),
                description=_sanitize_cell(item.description),
                provider="youtube",
                resource_type=r_type,
                source_url=safe_url,
                video_url=safe_url if yt_id else None,
                youtube_video_id=yt_id,
                thumbnail_url=thumb_url,
                channel_name=_sanitize_cell(item.channel_name) if item.channel_name else None,
                language=_sanitize_cell(item.language),
                review_status=norm_status,
                is_embeddable=bool(yt_id),
                is_active=norm_status != "rejected",
                created_by=current_user.id,
                verified_by=current_user.id if norm_status == "approved" else None,
                verified_at=now if norm_status == "approved" else None,
            )
            db.add(res)
            existing_by_import[item.import_id] = res
        updated_items.append(res)

    db.add(
        AuditLog(
            actor_id=current_user.id,
            action="LEARNING_RESOURCE_BULK_REVIEW",
            target_type="SUBJECT",
            target_id=subject_id,
            metadata_json={"subject_id": subject_id, "count": len(updated_items)},
        )
    )
    await db.commit()
    return {
        "subject_id": subject_id,
        "count": len(updated_items),
        "resources": [
            {
                "id": str(r.id),
                "import_id": r.import_id,
                "topic_id": r.topic_id,
                "review_status": r.review_status,
                "youtube_video_id": r.youtube_video_id,
                "video_url": r.video_url,
            }
            for r in updated_items
        ],
    }


@router.post("/{subject_id}/video-resources/import")
async def import_subject_video_resources(
    subject_id: str,
    payload: LearningResourceImportRequest,
    current_admin: User = Depends(require_role(["admin"])),
    db: AsyncSession = Depends(get_db),
):
    await _assert_subject_access(current_admin, subject_id, db, require_faculty_or_admin=True)
    seen_ids = set()
    errors = []
    valid_rows = []

    for idx, row in enumerate(payload.rows, 1):
        imp_id = _sanitize_cell(row.import_id)
        if imp_id in seen_ids:
            errors.append({"row": idx, "import_id": imp_id, "error": "Duplicate import_id in batch"})
            continue
        seen_ids.add(imp_id)
        try:
            safe_url = _validate_youtube_url(row.source_url)
        except HTTPException as exc:
            errors.append({"row": idx, "import_id": imp_id, "error": exc.detail})
            continue
        valid_rows.append((idx, imp_id, safe_url, row))

    if payload.dry_run:
        return {
            "dry_run": True,
            "total": len(payload.rows),
            "valid_count": len(valid_rows),
            "error_count": len(errors),
            "errors": errors,
        }

    inserted = 0
    skipped = 0
    for idx, imp_id, safe_url, row in valid_rows:
        existing = (
            await db.execute(
                select(LearningResource).where(
                    LearningResource.subject_id == subject_id,
                    LearningResource.import_id == imp_id,
                )
            )
        ).scalar_one_or_none()
        if existing:
            skipped += 1
            continue
        yt_id = _extract_youtube_id(safe_url)
        db.add(
            LearningResource(
                subject_id=subject_id,
                module_id=_sanitize_cell(row.module_id),
                topic_id=_sanitize_cell(row.topic_id),
                subtopic_id=_sanitize_cell(row.subtopic_id) if row.subtopic_id else None,
                import_id=imp_id,
                title=_sanitize_cell(row.title),
                description=_sanitize_cell(row.description),
                provider="youtube",
                resource_type="youtube_video" if yt_id else "youtube_search",
                source_url=safe_url,
                video_url=safe_url if yt_id else None,
                youtube_video_id=yt_id,
                display_order=idx,
                review_status="pending_review",
                is_embeddable=bool(yt_id),
                created_by=current_admin.id,
            )
        )
        inserted += 1

    db.add(
        AuditLog(
            actor_id=current_admin.id,
            action="LEARNING_RESOURCE_BULK_IMPORT",
            target_type="SUBJECT",
            target_id=subject_id,
            metadata_json={"inserted": inserted, "skipped": skipped, "errors": len(errors)},
        )
    )
    await db.commit()
    return {"dry_run": False, "inserted": inserted, "skipped": skipped, "error_count": len(errors), "errors": errors}
