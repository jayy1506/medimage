import uuid
from datetime import datetime
from sqlalchemy import Column, String, Boolean, DateTime, ForeignKey
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import relationship
from app.db.session import Base


class User(Base):
    __tablename__ = "users"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    firebase_uid = Column(String(128), unique=True, nullable=False, index=True)
    email = Column(String(255), unique=True, nullable=False, index=True)
    full_name = Column(String(255), nullable=False)
    username = Column(String(120), unique=True, nullable=True, index=True)
    role = Column(String(50), nullable=False, default="student", index=True)
    enrollment_number = Column(String(64), unique=True, nullable=True, index=True)
    faculty_id = Column(String(64), unique=True, nullable=True, index=True)
    department = Column(String(120), nullable=True, index=True)
    academic_year = Column(String(32), nullable=True)
    semester = Column(String(32), nullable=True)
    batch = Column(String(64), nullable=True, index=True)
    designation = Column(String(120), nullable=True)
    permissions_json = Column(JSONB, nullable=False, default=list)
    status = Column(String(50), nullable=False, default="pending_first_login", index=True)
    force_password_change = Column(Boolean, nullable=False, default=True)
    password_changed_at = Column(DateTime(timezone=True), nullable=True)
    password_reset_at = Column(DateTime(timezone=True), nullable=True)
    password_reset_by = Column(String(255), nullable=True)
    temporary_password_expires_at = Column(DateTime(timezone=True), nullable=True)
    last_login_at = Column(DateTime(timezone=True), nullable=True)
    auth_sync_status = Column(String(50), nullable=False, default="synced")
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime(timezone=True), default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    audit_entries = relationship("AuditLog", back_populates="actor")


class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    actor_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True)
    action = Column(String(100), nullable=False)
    target_type = Column(String(50), nullable=False)
    target_id = Column(String(100), nullable=False)
    metadata_json = Column("metadata", JSONB, default=dict)
    ip_address = Column(String(45), nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.utcnow, nullable=False, index=True)

    actor = relationship("User", back_populates="audit_entries")

    def __init__(self, **kwargs):
        if "metadata" in kwargs:
            kwargs["metadata_json"] = kwargs.pop("metadata")
        super().__init__(**kwargs)


class PasswordResetRequest(Base):
    __tablename__ = "password_reset_requests"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String(255), nullable=False, index=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True)
    status = Column(String(32), nullable=False, default="pending", index=True)  # pending | resolved | rejected
    requested_ip = Column(String(45), nullable=True)
    requested_at = Column(DateTime(timezone=True), default=datetime.utcnow, nullable=False, index=True)
    resolved_at = Column(DateTime(timezone=True), nullable=True)
    resolved_by = Column(String(255), nullable=True)
    notes = Column(String(500), nullable=True)
