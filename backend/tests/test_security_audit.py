import uuid
import pytest
from decimal import Decimal
from unittest.mock import MagicMock, AsyncMock
from httpx import AsyncClient, ASGITransport

from app.main import app
from app.db.session import get_db
from app.api.deps import get_current_user
from app.models.user import User
from app.models.assessment import Assessment


@pytest.fixture(autouse=True)
def clear_dep_overrides():
    app.dependency_overrides.clear()
    yield
    app.dependency_overrides.clear()


def _make_user(role: str, email: str) -> User:
    return User(
        id=uuid.uuid4(),
        firebase_uid=f"uid-{email}",
        email=email,
        full_name="Test User",
        role=role,
        status="active",
        force_password_change=False,
    )


@pytest.mark.asyncio
async def test_unauthenticated_blocked_from_roster_and_curriculum_admin_routes():
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        for method, path, body in [
            ("GET", "/api/v1/admin/roster", None),
            ("POST", "/api/v1/admin/roster", {"email": "x@y.com", "full_name": "X"}),
            ("PATCH", "/api/v1/admin/roster/u1/role", {"role": "admin"}),
            ("POST", "/api/v1/admin/roster/change-password", {"email": "admin@y.com", "new_password": "p"}),
            ("POST", "/api/v1/curriculum/decisions/resolve", {"decision_number": 1, "resolution_note": "x"}),
            ("POST", "/api/v1/curriculum/questions/reassign", {"module_number": 1, "question_id": "q1", "target_topic_code": "1.1"}),
            ("GET", "/api/v1/curriculum/audit-logs", None),
        ]:
            res = await client.request(method, path, json=body)
            assert res.status_code in (401, 403, 422), f"{method} {path} returned {res.status_code}"
            res_bad = await client.request(method, path, json=body, headers={"Authorization": "InvalidFormat"})
            assert res_bad.status_code in (401, 403), f"{method} {path} bad auth returned {res_bad.status_code}"


@pytest.mark.asyncio
async def test_student_blocked_from_roster_escalation_and_other_password_change():
    student = _make_user("student", "student@gyaanlab.edu")
    app.dependency_overrides[get_current_user] = lambda: student

    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        r1 = await client.patch("/api/v1/admin/roster/u1/role", json={"role": "admin"})
        assert r1.status_code == 403

        r2 = await client.post(
            "/api/v1/admin/roster/change-password",
            json={"email": "other-admin@gyaanlab.edu", "new_password": "hacked"},
        )
        assert r2.status_code == 403

        r3 = await client.post(
            "/api/v1/curriculum/decisions/resolve",
            json={"decision_number": 1, "resolution_note": "unauthorized"},
        )
        assert r3.status_code == 403


@pytest.mark.asyncio
async def test_unknown_question_ids_score_zero_on_assessment_submit():
    student = _make_user("student", "student@gyaanlab.edu")
    assessment = Assessment(
        id=uuid.uuid4(),
        module_id=uuid.uuid4(),
        title="Audit Test Assessment",
        pass_threshold_pct=Decimal("75.00"),
        time_limit_minutes=30,
    )

    mock_db = MagicMock()
    res_ass = MagicMock()
    res_ass.scalar_one_or_none.return_value = assessment
    res_prev = MagicMock()
    res_prev.scalars.return_value.all.return_value = []
    res_q_missing = MagicMock()
    res_q_missing.scalar_one_or_none.return_value = None

    mock_db.execute = AsyncMock(side_effect=[res_ass, res_prev, res_q_missing, res_q_missing])
    mock_db.commit = AsyncMock()
    mock_db.refresh = AsyncMock()

    app.dependency_overrides[get_db] = lambda: mock_db
    app.dependency_overrides[get_current_user] = lambda: student

    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        res = await client.post(
            f"/api/v1/assessments/{assessment.id}/submit",
            json={
                "answers": [
                    {"question_id": str(uuid.uuid4()), "selected_option": "A"},
                    {"question_id": str(uuid.uuid4()), "selected_option": "B"},
                ],
                "duration_seconds": 10,
            },
        )
        assert res.status_code == 200
        body = res.json()
        assert body["score_pct"] == 0.0
        assert body["is_passed"] is False


def test_aes_256_gcm_packet_encryption_roundtrip_and_tamper_detection():
    from app.core.packet_crypto import encrypt_packet, decrypt_packet

    secret = "gyaanlab-audit-test-secret-32bytes!"
    payload = {"email": "student@gyaanlab.edu", "score": 92.5, "module": "ain-mod-1"}
    env = encrypt_packet(payload, secret)
    assert env["alg"] == "AES-256-GCM"
    assert decrypt_packet(env, secret) == payload

    # Tampered ciphertext must fail authentication
    tampered = dict(env)
    tampered["ciphertext"] = "A" + env["ciphertext"][1:]
    with pytest.raises(Exception):
        decrypt_packet(tampered, secret)

    # Wrong key must fail
    with pytest.raises(Exception):
        decrypt_packet(env, "wrong-secret-key-at-least-16-chars")


@pytest.mark.asyncio
async def test_encrypted_packet_middleware_and_transport_headers():
    from app.core.config import settings
    from app.core.packet_crypto import encrypt_packet

    orig_key = settings.PACKET_ENCRYPTION_KEY
    settings.PACKET_ENCRYPTION_KEY = "gyaanlab-audit-test-secret-32bytes!"
    try:
        async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
            health = await client.get("/api/v1/health")
            assert health.status_code == 200
            assert "max-age=31536000" in health.headers.get("strict-transport-security", "")
            assert health.headers.get("x-content-type-options") == "nosniff"
            assert health.headers.get("x-frame-options") == "DENY"
            assert health.headers.get("cache-control") == "no-store"

            # Tampered encrypted packet rejected with 400
            bad_env = encrypt_packet({"ping": 1}, "different-secret-key-16chars")
            bad_res = await client.post(
                "/api/v1/auth/session",
                json=bad_env,
                headers={"X-Encrypted-Packet": "AES-256-GCM"},
            )
            assert bad_res.status_code == 400
    finally:
        settings.PACKET_ENCRYPTION_KEY = orig_key


@pytest.mark.asyncio
async def test_student_progress_idor_and_faculty_progress_auth(monkeypatch):
    from app.api.deps import get_current_user
    from app.models.user import User

    student_a = User(
        id=uuid.uuid4(),
        firebase_uid="uid-student-a",
        email="studenta@gyaanlab.edu",
        full_name="Student A",
        role="student",
        status="active",
    )

    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        # Unauthenticated requests must be rejected with 401
        assert (await client.get("/api/v1/course/user-progress?email=studentb@gyaanlab.edu")).status_code == 401
        assert (
            await client.post(
                "/api/v1/course/user-progress",
                json={"email": "studentb@gyaanlab.edu", "topic_slug": "t1", "is_completed": True},
            )
        ).status_code == 401
        assert (
            await client.post(
                "/api/v1/course/user-progress/reset",
                json={"email": "studentb@gyaanlab.edu"},
            )
        ).status_code == 401
        assert (await client.get("/api/v1/faculty/students-progress")).status_code == 401

        # Authenticated Student A cannot read/modify/reset Student B's progress or view faculty progress
        app.dependency_overrides[get_current_user] = lambda: student_a
        try:
            assert (await client.get("/api/v1/course/user-progress?email=studentb@gyaanlab.edu")).status_code == 403
            assert (
                await client.post(
                    "/api/v1/course/user-progress",
                    json={"email": "studentb@gyaanlab.edu", "topic_slug": "t1", "is_completed": True},
                )
            ).status_code == 403
            assert (
                await client.post(
                    "/api/v1/course/user-progress/reset",
                    json={"email": "studentb@gyaanlab.edu"},
                )
            ).status_code == 403
            assert (await client.get("/api/v1/faculty/students-progress")).status_code == 403
        finally:
            app.dependency_overrides.clear()

