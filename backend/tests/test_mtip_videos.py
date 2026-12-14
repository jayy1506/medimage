import uuid
import pytest
from unittest.mock import MagicMock, AsyncMock
from httpx import AsyncClient, ASGITransport

from app.main import app
from app.db.session import get_db
from app.api.deps import get_current_user
from app.models.user import User
from app.models.subject import Subject, LearningResource
from app.api.v1.subjects import (
    _validate_youtube_url,
    _sanitize_cell,
    _extract_youtube_id,
)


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


def test_youtube_url_validation_rejects_unsafe_and_non_youtube_urls():
    assert _validate_youtube_url("https://www.youtube.com/watch?v=T2gdCk6SOIc")
    assert _validate_youtube_url("https://youtu.be/T2gdCk6SOIc")
    assert _validate_youtube_url("https://www.youtube-nocookie.com/embed/T2gdCk6SOIc")

    for bad in [
        "http://www.youtube.com/watch?v=T2gdCk6SOIc",
        "javascript:alert(1)",
        "https://youtube.com.evil.com/watch?v=T2gdCk6SOIc",
        "https://example.com/watch?v=T2gdCk6SOIc",
        "https://www.youtube.com/watch?v=T2gdCk6SOIc<script>",
    ]:
        with pytest.raises(Exception):
            _validate_youtube_url(bad)


def test_formula_injection_sanitization():
    assert _sanitize_cell("=CMD|'/C calc'!A0").startswith("'")
    assert _sanitize_cell("+SUM(A1:A2)").startswith("'")
    assert _sanitize_cell("-1+1").startswith("'")
    assert _sanitize_cell("@evil").startswith("'")
    assert _sanitize_cell("Radiology Modalities & Physics") == "Radiology Modalities & Physics"


def test_extract_youtube_id_ignores_search_urls():
    assert _extract_youtube_id("https://www.youtube.com/watch?v=T2gdCk6SOIc") == "T2gdCk6SOIc"
    assert _extract_youtube_id("https://youtu.be/T2gdCk6SOIc") == "T2gdCk6SOIc"
    assert _extract_youtube_id("https://www.youtube.com/results?search_query=Radon+transform") is None


@pytest.mark.asyncio
async def test_student_blocked_from_video_import_and_patch():
    student = _make_user("student", "student@gyaanlab.edu")
    mtip = Subject(id="subj-mtip", course_code="AIDS 12605.1", name="MTIP", short_name="MTIP")
    db = _mock_db_sequence([mtip])

    app.dependency_overrides[get_current_user] = lambda: student
    app.dependency_overrides[get_db] = lambda: db

    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        res_import = await client.post(
            "/api/v1/subjects/subj-mtip/video-resources/import",
            json={"dry_run": True, "items": []},
        )
        assert res_import.status_code == 403

        res_patch = await client.patch(
            "/api/v1/subjects/subj-mtip/video-resources/res-1",
            json={"review_status": "approved"},
        )
        assert res_patch.status_code == 403


@pytest.mark.asyncio
async def test_admin_dry_run_import_and_url_validation():
    admin = _make_user("admin", "admin@gyaanlab.edu")
    mtip = Subject(id="subj-mtip", course_code="AIDS 12605.1", name="MTIP", short_name="MTIP")
    db = _mock_db_sequence([mtip, mtip])

    app.dependency_overrides[get_current_user] = lambda: admin
    app.dependency_overrides[get_db] = lambda: db

    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        ok_res = await client.post(
            "/api/v1/subjects/subj-mtip/video-resources/import",
            json={
                "dry_run": True,
                "rows": [
                    {
                        "import_id": "M01-T01",
                        "module_id": "mod-1",
                        "topic_id": "m1-t1-radiology",
                        "title": "Radiology Modalities & Physics",
                        "resource_type": "youtube_search",
                        "source_url": "https://www.youtube.com/results?search_query=Radiology",
                    }
                ],
            },
        )
        assert ok_res.status_code == 200
        body = ok_res.json()
        assert body["dry_run"] is True
        assert body["valid_count"] == 1
        assert body["error_count"] == 0

        bad_res = await client.post(
            "/api/v1/subjects/subj-mtip/video-resources/import",
            json={
                "dry_run": True,
                "rows": [
                    {
                        "import_id": "M01-T02",
                        "module_id": "mod-1",
                        "topic_id": "m1-t2-electromagnetic-spectrum",
                        "title": "Bad URL",
                        "resource_type": "youtube_search",
                        "source_url": "https://evil.example.com/phish",
                    }
                ],
            },
        )
        assert bad_res.status_code == 200
        bad_body = bad_res.json()
        assert bad_body["error_count"] == 1
        assert bad_body["valid_count"] == 0
