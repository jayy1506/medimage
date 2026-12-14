"""Read-only reconciliation audit for MTIP & DLMDA subjects, students, and faculty assignments."""
import argparse
import asyncio
import json
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from sqlalchemy.future import select
from app.db.session import AsyncSessionLocal
from app.models.user import User
from app.models.subject import Subject, SubjectEnrolment, FacultySubjectAssignment


async def generate_reconciliation_report(apply_legacy_mtip: bool = False) -> dict:
    async with AsyncSessionLocal() as db:
        subjects = (await db.execute(select(Subject))).scalars().all()
        valid_subject_ids = {s.id for s in subjects}

        users = (await db.execute(select(User))).scalars().all()
        students = [u for u in users if u.role == "student"]
        faculty = [u for u in users if u.role == "faculty"]

        enrols = (await db.execute(select(SubjectEnrolment))).scalars().all()
        f_assigns = (await db.execute(select(FacultySubjectAssignment))).scalars().all()

        student_ids = {s.id for s in students}
        enrol_by_user: dict = {}
        duplicates = []
        invalid_mappings = []
        seen_pairs = set()

        for e in enrols:
            pair = (str(e.user_id), e.subject_id)
            if pair in seen_pairs:
                duplicates.append(pair)
            seen_pairs.add(pair)
            if e.subject_id not in valid_subject_ids:
                invalid_mappings.append(pair)
            enrol_by_user.setdefault(e.user_id, set()).add(e.subject_id)

        mtip_only = [s for s in students if enrol_by_user.get(s.id) == {"subj-mtip"}]
        dlmda_only = [s for s in students if enrol_by_user.get(s.id) == {"subj-dlmda"}]
        both = [s for s in students if {"subj-mtip", "subj-dlmda"}.issubset(enrol_by_user.get(s.id, set()))]
        unmapped_students = [s for s in students if not enrol_by_user.get(s.id)]
        missing_firebase_uid = [u.email for u in users if not u.firebase_uid]

        report = {
            "subjects_present": [{"id": s.id, "course_code": s.course_code, "name": s.name} for s in subjects],
            "total_student_accounts": len(students),
            "total_faculty_accounts": len(faculty),
            "mtip_enrolments": sum(1 for e in enrols if e.subject_id == "subj-mtip" and e.user_id in student_ids),
            "dlmda_enrolments": sum(1 for e in enrols if e.subject_id == "subj-dlmda" and e.user_id in student_ids),
            "students_mtip_only": len(mtip_only),
            "students_dlmda_only": len(dlmda_only),
            "students_both_subjects": len(both),
            "students_without_subject_mapping": len(unmapped_students),
            "invalid_subject_mappings": len(invalid_mappings),
            "duplicate_enrolment_records": len(duplicates),
            "missing_firebase_uid_count": len(missing_firebase_uid),
            "faculty_assignments_count": len(f_assigns),
        }

        if apply_legacy_mtip and "subj-mtip" in valid_subject_ids:
            restored = 0
            for s in unmapped_students:
                db.add(SubjectEnrolment(user_id=s.id, subject_id="subj-mtip", status="active"))
                restored += 1
            if restored > 0:
                await db.commit()
            report["legacy_mtip_enrolments_restored"] = restored

        return report


async def main() -> None:
    parser = argparse.ArgumentParser(description="Read-only GyaanLab subject & enrolment reconciliation report")
    parser.add_argument("--apply-legacy-mtip", action="store_true", help="Safely restore subj-mtip for unmapped legacy students only")
    args = parser.parse_args()
    report = await generate_reconciliation_report(apply_legacy_mtip=args.apply_legacy_mtip)
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    asyncio.run(main())
