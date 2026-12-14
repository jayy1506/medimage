import uuid
from datetime import datetime
from sqlalchemy import (
    Column, String, Text, Integer, Float, Boolean, DateTime, ForeignKey, UniqueConstraint, Index
)
from sqlalchemy.dialects.postgresql import UUID
from app.db.session import Base


class Subject(Base):
    __tablename__ = "subjects"

    id = Column(String(64), primary_key=True)  # e.g. "subj-mtip", "subj-dlmda"
    slug = Column(String(64), unique=True, nullable=False, index=True)
    course_code = Column(String(64), unique=True, nullable=False)
    name = Column(String(255), nullable=False)
    short_name = Column(String(120), nullable=False)
    description = Column(Text, nullable=False, default="")
    teaching_hours = Column(Integer, nullable=False, default=45)
    modules_count = Column(Integer, nullable=False, default=6)
    icon = Column(String(64), nullable=False, default="BookOpen")
    is_active = Column(Boolean, nullable=False, default=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)


class SubjectEnrolment(Base):
    __tablename__ = "subject_enrolments"
    __table_args__ = (
        UniqueConstraint("user_id", "subject_id", name="uq_user_subject_enrolment"),
        Index("ix_enrolment_subject_status", "subject_id", "status"),
    )

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    subject_id = Column(String(64), ForeignKey("subjects.id", ondelete="CASCADE"), nullable=False, index=True)
    status = Column(String(32), nullable=False, default="active")  # active | pending | disabled
    enrolled_at = Column(DateTime(timezone=True), default=datetime.utcnow)


class FacultySubjectAssignment(Base):
    __tablename__ = "faculty_subject_assignments"
    __table_args__ = (
        UniqueConstraint("user_id", "subject_id", name="uq_faculty_subject_assignment"),
    )

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    subject_id = Column(String(64), ForeignKey("subjects.id", ondelete="CASCADE"), nullable=False, index=True)
    assigned_at = Column(DateTime(timezone=True), default=datetime.utcnow)


class ExperimentSubmission(Base):
    __tablename__ = "experiment_submissions"
    __table_args__ = (Index("ix_exp_sub_subject_user", "subject_id", "user_id"),)

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    subject_id = Column(String(64), ForeignKey("subjects.id", ondelete="CASCADE"), nullable=False)
    experiment_id = Column(String(64), nullable=False)
    submitted_code = Column(Text, nullable=False)
    submitted_output = Column(Text, nullable=False, default="")
    status = Column(String(32), nullable=False, default="submitted")  # submitted | evaluated
    marks = Column(Float, nullable=True)
    feedback = Column(Text, nullable=True)
    evaluated_by = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    submitted_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    evaluated_at = Column(DateTime(timezone=True), nullable=True)


class EQBDocument(Base):
    __tablename__ = "eqb_documents"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    subject_id = Column(String(64), ForeignKey("subjects.id", ondelete="CASCADE"), nullable=False, index=True)
    title = Column(String(255), nullable=False)
    filename = Column(String(255), nullable=False)
    storage_url = Column(Text, nullable=False, default="")
    uploaded_by = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    version = Column(Integer, nullable=False, default=1)
    status = Column(String(32), nullable=False, default="draft")  # draft | published
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)


class EQBQuestion(Base):
    __tablename__ = "eqb_questions"
    __table_args__ = (Index("ix_eqb_q_subject_status", "subject_id", "status"),)

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    subject_id = Column(String(64), ForeignKey("subjects.id", ondelete="CASCADE"), nullable=False)
    document_id = Column(UUID(as_uuid=True), ForeignKey("eqb_documents.id", ondelete="SET NULL"), nullable=True)
    module_number = Column(Integer, nullable=False)
    marks = Column(Integer, nullable=False)  # 2 | 3 | 5
    question_type = Column(String(64), nullable=False)  # theory | numerical | diagram | case
    question_text = Column(Text, nullable=False)
    answer_text = Column(Text, nullable=False, default="")
    explanation = Column(Text, nullable=False, default="")
    status = Column(String(32), nullable=False, default="draft")  # draft | approved | rejected | published
    version = Column(Integer, nullable=False, default=1)
    reviewed_by = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)


class FacultyRemark(Base):
    __tablename__ = "faculty_remarks"
    __table_args__ = (Index("ix_remark_subject_student", "subject_id", "student_id"),)

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    student_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    faculty_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    subject_id = Column(String(64), ForeignKey("subjects.id", ondelete="CASCADE"), nullable=False)
    remark_text = Column(Text, nullable=False)
    improvement_action = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)


class LearningResource(Base):
    __tablename__ = "learning_resources"
    __table_args__ = (
        UniqueConstraint("subject_id", "import_id", name="uq_subject_resource_import_id"),
        Index("ix_learning_res_subject_topic_status", "subject_id", "topic_id", "review_status"),
    )

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    subject_id = Column(String(64), ForeignKey("subjects.id", ondelete="CASCADE"), nullable=False, index=True)
    module_id = Column(String(64), nullable=False, index=True)
    topic_id = Column(String(128), nullable=False, index=True)  # Canonical topic slug
    subtopic_id = Column(String(128), nullable=True)
    import_id = Column(String(64), nullable=False)
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=False, default="")
    provider = Column(String(64), nullable=False, default="youtube")
    resource_type = Column(String(32), nullable=False, default="youtube_search")  # youtube_search | youtube_video
    source_url = Column(Text, nullable=False)
    video_url = Column(Text, nullable=True)
    youtube_video_id = Column(String(16), nullable=True, index=True)
    thumbnail_url = Column(Text, nullable=True)
    channel_name = Column(String(255), nullable=True)
    duration_seconds = Column(Integer, nullable=True)
    language = Column(String(64), nullable=True, default="English")
    display_order = Column(Integer, nullable=False, default=1)
    review_status = Column(String(32), nullable=False, default="pending_review")  # pending_review | approved | rejected
    is_embeddable = Column(Boolean, nullable=True)
    is_active = Column(Boolean, nullable=False, default=True)
    created_by = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    verified_by = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    verified_at = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow)
