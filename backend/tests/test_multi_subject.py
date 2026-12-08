import uuid
import pytest
from unittest.mock import MagicMock, AsyncMock
from httpx import AsyncClient, ASGITransport

from app.main import app
from app.core.config import settings
from app.db.session import get_db
from app.api.deps import get_current_user
from app.models.user import User
from app.models.subject import Subject


@pytest.fixture(autouse=True)
def clean_overrides():
    app.dependency_overrides.clear()
    yield
    app.dependency_overrides.clear()


def _make_user(role: str, email: str) -> User:
    return User(
        id=uuid.uuid4(),
        firebase_uid=f"uid-{email}",
        email=email,
        full_name=email.split("@")[0].title(),
        role=role,
        status="active",
        force_password_change=False,
    )


def _mock_db_sequence(results):
    """Returns a mock AsyncSession whose execute() pops from `results` in order."""
    db = MagicMock()
    idx = {"i": 0}

    async def _exec(*args, **kwargs):
        res = MagicMock()
        val = results[idx["i"]] if idx["i"] < len(results) else None
        idx["i"] += 1
        res.scalar_one_or_none.return_value = val
        scalars_obj = MagicMock()
        scalars_obj.all.return_value = val if isinstance(val, list) else []
        res.scalars.return_value = scalars_obj
        return res

    db.execute = AsyncMock(side_effect=_exec)
    db.commit = AsyncMock()
    db.refresh = AsyncMock()
    return db


@pytest.mark.asyncio
async def test_student_blocked_from_unenrolled_subject_eqb():
    """Student enrolled only in MTIP must receive 403 when accessing DL EQB."""
    student = _make_user("student", "mtip.only@gyaanlab.dev")
    dl_subject = Subject(id="subj-dlmda", slug="dlmda", course_code="AIDS 12804.1", name="DL", short_name="DL", is_active=True)
    db = _mock_db_sequence([dl_subject, None])  # Subject found, SubjectEnrolment = None

    app.dependency_overrides[get_current_user] = lambda: student
    app.dependency_overrides[get_db] = lambda: db

    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        res = await client.get("/api/v1/subjects/subj-dlmda/eqb")
        assert res.status_code == 403
        assert "Not enrolled" in res.json()["detail"]


@pytest.mark.asyncio
async def test_faculty_blocked_from_unassigned_subject_students():
    """Faculty assigned only to MTIP must receive 403 when querying DL students."""
    faculty = _make_user("faculty", "mtip.faculty@gyaanlab.dev")
    dl_subject = Subject(id="subj-dlmda", slug="dlmda", course_code="AIDS 12804.1", name="DL", short_name="DL", is_active=True)
    db = _mock_db_sequence([dl_subject, None])  # Subject found, FacultySubjectAssignment = None

    app.dependency_overrides[get_current_user] = lambda: faculty
    app.dependency_overrides[get_db] = lambda: db

    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        res = await client.get("/api/v1/subjects/subj-dlmda/students")
        assert res.status_code == 403
        assert "Not assigned" in res.json()["detail"]


@pytest.mark.asyncio
async def test_student_blocked_from_faculty_student_list():
    """Students must never access faculty student roster or details (403)."""
    student = _make_user("student", "both@gyaanlab.dev")
    app.dependency_overrides[get_current_user] = lambda: student
    app.dependency_overrides[get_db] = lambda: _mock_db_sequence([])

    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        res = await client.get("/api/v1/subjects/subj-dlmda/students")
        assert res.status_code == 403


@pytest.mark.asyncio
async def test_dl_eqb_empty_state_when_unpublished():
    """Enrolled student / admin sees official empty state until official EQB is published."""
    admin = _make_user("admin", "admin@gyaanlab.dev")
    dl_subject = Subject(id="subj-dlmda", slug="dlmda", course_code="AIDS 12804.1", name="DL", short_name="DL", is_active=True)
    db = _mock_db_sequence([dl_subject, []])  # Subject found, EQBQuestion list = []

    app.dependency_overrides[get_current_user] = lambda: admin
    app.dependency_overrides[get_db] = lambda: db

    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        res = await client.get("/api/v1/subjects/subj-dlmda/eqb")
        assert res.status_code == 200
        body = res.json()
        assert body["published"] is False
        assert body["empty_message"] == "Official EQB has not been published for this subject yet."


@pytest.mark.asyncio
async def test_lexi_tutor_subject_grounding_dlmda(monkeypatch):
    """Tutor endpoint accepts subject_id='subj-dlmda' cleanly in mock mode."""
    monkeypatch.setattr(settings, "ENVIRONMENT", "development")
    monkeypatch.setattr(settings, "LEXI_MOCK_MODE", True)
    monkeypatch.setattr(settings, "UPSTASH_REDIS_REST_URL", "")
    monkeypatch.setattr(settings, "UPSTASH_REDIS_REST_TOKEN", "")

    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        res = await client.post(
            "/api/v1/tutor/ask",
            json={
                "subject_id": "subj-dlmda",
                "topic_title": "DenseNet-Based MRI Segmentation",
                "prompt": "Explain Dice coefficient and DenseNet segmentation decoder.",
            },
        )
        assert res.status_code == 200
        data = res.json()
        assert data["is_relevant"] is True
        assert len(data["citations"]) > 0


@pytest.mark.asyncio
async def test_faculty_authorized_subjects_scoping():
    """Faculty sees only their assigned subjects: both, MTIP-only, or DLMDA-only."""
    mtip = Subject(id="subj-mtip", slug="mtip", course_code="AIDS 12605.1", name="MTIP", short_name="MTIP", is_active=True)
    dlmda = Subject(id="subj-dlmda", slug="dlmda", course_code="AIDS 12804.1", name="DLMDA", short_name="DLMDA", is_active=True)

    faculty_both = _make_user("faculty", "both.faculty@gyaanlab.dev")
    app.dependency_overrides[get_current_user] = lambda: faculty_both
    app.dependency_overrides[get_db] = lambda: _mock_db_sequence([[mtip, dlmda]])
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        res_both = await client.get("/api/v1/subjects")
        assert res_both.status_code == 200
        assert [s["id"] for s in res_both.json()] == ["subj-mtip", "subj-dlmda"]

    faculty_mtip = _make_user("faculty", "mtip.only.fac@gyaanlab.dev")
    app.dependency_overrides[get_current_user] = lambda: faculty_mtip
    app.dependency_overrides[get_db] = lambda: _mock_db_sequence([[mtip]])
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        res_mtip = await client.get("/api/v1/subjects")
        assert res_mtip.status_code == 200
        assert [s["id"] for s in res_mtip.json()] == ["subj-mtip"]

    faculty_dl = _make_user("faculty", "dl.only.fac@gyaanlab.dev")
    app.dependency_overrides[get_current_user] = lambda: faculty_dl
    app.dependency_overrides[get_db] = lambda: _mock_db_sequence([[dlmda]])
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        res_dl = await client.get("/api/v1/subjects")
        assert res_dl.status_code == 200
        assert [s["id"] for s in res_dl.json()] == ["subj-dlmda"]


@pytest.mark.asyncio
async def test_dual_enrolled_student_appears_in_both_subject_lists():
    """Student enrolled in both MTIP and DLMDA appears in both lists with zero PII."""
    faculty = _make_user("faculty", "both.faculty@gyaanlab.dev")
    mtip = Subject(id="subj-mtip", slug="mtip", course_code="AIDS 12605.1", name="MTIP", short_name="MTIP", is_active=True)
    dlmda = Subject(id="subj-dlmda", slug="dlmda", course_code="AIDS 12804.1", name="DLMDA", short_name="DLMDA", is_active=True)
    dual_student = _make_user("student", "dual.student@gyaanlab.dev")
    dummy_assign = object()

    app.dependency_overrides[get_current_user] = lambda: faculty
    transport = ASGITransport(app=app)

    app.dependency_overrides[get_db] = lambda: _mock_db_sequence([mtip, dummy_assign, [dual_student]])
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        res1 = await client.get("/api/v1/subjects/subj-mtip/students")
        assert res1.status_code == 200
        assert res1.json()["total"] == 1
        assert res1.json()["students"][0]["id"] == str(dual_student.id)
        assert "email" not in res1.json()["students"][0]

    app.dependency_overrides[get_db] = lambda: _mock_db_sequence([dlmda, dummy_assign, [dual_student]])
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        res2 = await client.get("/api/v1/subjects/subj-dlmda/students")
        assert res2.status_code == 200
        assert res2.json()["total"] == 1
        assert res2.json()["students"][0]["id"] == str(dual_student.id)
