"""Idempotent multi-subject seed & rollback utility for GyaanLab."""
import argparse
import asyncio
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from sqlalchemy import delete
from sqlalchemy.future import select
from app.db.session import Base, engine, AsyncSessionLocal
from app.models.user import User
from app.models.subject import Subject, SubjectEnrolment, FacultySubjectAssignment

SUBJECTS = [
    {
        "id": "subj-mtip",
        "slug": "mtip",
        "course_code": "AIDS 12605.1",
        "name": "Medical Text and Image Processing",
        "short_name": "MTIP",
        "description": "Radiology modalities, DICOM/PACS standards, filtering, segmentation, and 3D bioimage visualization.",
        "teaching_hours": 45,
        "modules_count": 6,
        "icon": "Activity",
    },
    {
        "id": "subj-dlmda",
        "slug": "dlmda",
        "course_code": "AIDS 12804.1",
        "name": "Deep Learning in Medical Data Analytics",
        "short_name": "DL Medical Analytics",
        "description": "Deep learning in healthcare systems, CNN/RNN/GAN models, X-ray & MRI segmentation, EHR analytics, and smart IIoT monitoring.",
        "teaching_hours": 45,
        "modules_count": 6,
        "icon": "Brain",
    },
    {
        "id": "subj-ain",
        "slug": "ai-for-neurology",
        "course_code": "CSME 15809.1",
        "name": "AI for Neurology",
        "short_name": "AIN",
        "description": "AI, machine learning, and deep learning for neurological imaging, EEG signal analysis, clinical records, ethics, and clinical deployment.",
        "teaching_hours": 45,
        "modules_count": 6,
        "icon": "Cpu",
    },
]


async def seed_subjects() -> None:
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as session:
        for item in SUBJECTS:
            res = await session.execute(select(Subject).where(Subject.id == item["id"]))
            if not res.scalar_one_or_none():
                session.add(Subject(**item))
        await session.flush()

        # Preserve existing MTIP students & faculty without duplicating accounts
        users_res = await session.execute(select(User))
        for u in users_res.scalars().all():
            if u.role == "student":
                enr = await session.execute(
                    select(SubjectEnrolment).where(
                        SubjectEnrolment.user_id == u.id, SubjectEnrolment.subject_id == "subj-mtip"
                    )
                )
                if not enr.scalar_one_or_none():
                    session.add(SubjectEnrolment(user_id=u.id, subject_id="subj-mtip", status="active"))
            elif u.role == "faculty":
                asn = await session.execute(
                    select(FacultySubjectAssignment).where(
                        FacultySubjectAssignment.user_id == u.id, FacultySubjectAssignment.subject_id == "subj-mtip"
                    )
                )
                if not asn.scalar_one_or_none():
                    session.add(FacultySubjectAssignment(user_id=u.id, subject_id="subj-mtip"))

        await session.commit()
        print("[SEED_SUBJECTS] Seeded subj-mtip, subj-dlmda & subj-ain and preserved existing enrolments.")


async def rollback_dlmda() -> None:
    async with AsyncSessionLocal() as session:
        await session.execute(delete(SubjectEnrolment).where(SubjectEnrolment.subject_id == "subj-dlmda"))
        await session.execute(delete(FacultySubjectAssignment).where(FacultySubjectAssignment.subject_id == "subj-dlmda"))
        await session.execute(delete(Subject).where(Subject.id == "subj-dlmda"))
        await session.commit()
        print("[SEED_SUBJECTS] Rolled back subj-dlmda safely; other subjects preserved.")


async def rollback_ain() -> None:
    async with AsyncSessionLocal() as session:
        await session.execute(delete(SubjectEnrolment).where(SubjectEnrolment.subject_id == "subj-ain"))
        await session.execute(delete(FacultySubjectAssignment).where(FacultySubjectAssignment.subject_id == "subj-ain"))
        await session.execute(delete(Subject).where(Subject.id == "subj-ain"))
        await session.commit()
        print("[SEED_SUBJECTS] Rolled back subj-ain safely; subj-mtip & subj-dlmda preserved.")


async def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--rollback", action="store_true", help="Remove subj-dlmda seed data cleanly")
    parser.add_argument("--rollback-ain", action="store_true", help="Remove subj-ain seed data cleanly")
    args = parser.parse_args()
    if args.rollback:
        await rollback_dlmda()
    elif args.rollback_ain:
        await rollback_ain()
    else:
        await seed_subjects()


if __name__ == "__main__":
    asyncio.run(main())
