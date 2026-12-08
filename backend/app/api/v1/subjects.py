import uuid
from datetime import datetime
from typing import List, Optional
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
