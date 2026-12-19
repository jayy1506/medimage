import asyncio
import uuid
from fastapi.testclient import TestClient

from app.core.password_policy import validate_password_policy
from app.main import app
from app.services.login_rate_limiter import LoginRateLimiter


def test_account_specific_lockout_preserves_shared_campus_wifi(monkeypatch):
    limiter = LoginRateLimiter()

    async def no_redis(_cmds):
        return None

    monkeypatch.setattr(limiter, "_redis_pipeline", no_redis)

    async def scenario():
        shared_ip = "198.51.100.42"
        # Student A fails 5 times -> Student A is locked
        for _ in range(4):
            st = await limiter.record_failure("student.a@gyaanlab.edu", shared_ip)
            assert st.locked is False
        st_a5 = await limiter.record_failure("student.a@gyaanlab.edu", shared_ip)
        assert st_a5.locked is True
        assert st_a5.scope == "account"
        assert st_a5.error_code == "LOGIN_TEMPORARILY_LOCKED"

        # Student B on the SAME institutional Wi-Fi IP is NOT locked!
        st_b = await limiter.check_status("student.b@gyaanlab.edu", shared_ip)
        assert st_b.locked is False
        assert st_b.attempts_remaining == 5

        # Student A clearing failures does not affect Student B
        await limiter.clear_failures("student.a@gyaanlab.edu", shared_ip)
        st_a_after = await limiter.check_status("student.a@gyaanlab.edu", shared_ip)
        assert st_a_after.locked is False

    asyncio.run(scenario())


def test_password_policy_enforces_8_chars_and_special_character():
    assert validate_password_policy("Ab1!xyz")[0] is False  # < 8 chars
    assert validate_password_policy("ab1!wxyz")[0] is False  # no uppercase
    assert validate_password_policy("AB1!WXYZ")[0] is False  # no lowercase
    assert validate_password_policy("Abcd!xyz")[0] is False  # no digit
    assert validate_password_policy("Abcd1234")[0] is False  # no special char
    assert validate_password_policy("Feat@123", require_not_default=True)[0] is False
    ok, err = validate_password_policy("Strong#2026", require_not_default=True)
    assert ok is True and err == ""


def test_pending_activation_error_message_and_no_rate_limit_penalty(monkeypatch):
    from types import SimpleNamespace
    from app.api import deps as deps_mod
    from app.core import firebase_admin as fb_mod
    from app.db.session import get_db

    pending_user = SimpleNamespace(
        id=uuid.uuid4(),
        email="pending.student@gyaanlab.edu",
        firebase_uid="uid-pending-1",
        role="student",
        status="pending_activation",
        force_password_change=True,
    )

    class _FakeResult:
        def __init__(self, obj):
            self._obj = obj

        def scalar_one_or_none(self):
            return self._obj

    class _FakeDB:
        async def execute(self, *_args, **_kwargs):
            return _FakeResult(pending_user)

        async def commit(self):
            return None

        async def refresh(self, _obj):
            return None

        async def rollback(self):
            return None

    async def override_db():
        yield _FakeDB()

    monkeypatch.setattr(
        fb_mod,
        "verify_firebase_token",
        lambda tok: {"uid": "uid-pending-1", "email": "pending.student@gyaanlab.edu", "auth_time": 9999999999},
    )
    monkeypatch.setattr(
        deps_mod,
        "verify_firebase_token",
        lambda tok: {"uid": "uid-pending-1", "email": "pending.student@gyaanlab.edu", "auth_time": 9999999999},
    )
    app.dependency_overrides[get_db] = override_db
    try:
        client = TestClient(app)
        res = client.post("/api/v1/auth/session", headers={"Authorization": "Bearer fake-pending-token"})
        assert res.status_code == 403
        assert (
            res.json()["detail"]
            == "Your account is pending administrator approval. You will be able to sign in once your account is activated."
        )
    finally:
        app.dependency_overrides.clear()


def test_video_review_idempotency_and_student_visibility(monkeypatch):
    from types import SimpleNamespace
    from app.api.v1 import subjects as subj_mod
    from app.api import deps as deps_mod
    from app.db.session import get_db

    store = {}
    faculty_user = SimpleNamespace(
        id=uuid.uuid4(),
        firebase_uid="uid-fac-1",
        email="fac@gyaanlab.edu",
        role="faculty",
        status="active",
        force_password_change=False,
    )
    student_user = SimpleNamespace(
        id=uuid.uuid4(),
        firebase_uid="uid-stu-1",
        email="stu@gyaanlab.edu",
        role="student",
        status="active",
        force_password_change=False,
    )
    active_actor = {"user": faculty_user}

    async def allow_access(*_args, **_kwargs):
        return None

    class _FakeScalarRes:
        def __init__(self, items):
            self._items = items

        def scalar_one_or_none(self):
            return self._items[0] if self._items else None

        def scalars(self):
            return self

        def all(self):
            return self._items

    class _FakeVideoDB:
        def add(self, obj):
            if hasattr(obj, "import_id"):
                if not getattr(obj, "id", None):
                    obj.id = uuid.uuid4()
                store[(obj.subject_id, obj.import_id)] = obj

        async def execute(self, stmt):
            sql = str(stmt)
            if "learning_resources.import_id" in sql:
                # Lookup by (subject_id, import_id)
                for (sid, iid), rec in store.items():
                    return _FakeScalarRes([rec])
                return _FakeScalarRes([])
            items = list(store.values())
            if "learning_resources.review_status =" in sql and active_actor["user"].role == "student":
                items = [i for i in items if i.review_status == "approved" and i.is_active]
            return _FakeScalarRes(items)

        async def commit(self):
            return None

        async def refresh(self, _obj):
            return None

    async def override_db():
        yield _FakeVideoDB()

    app.dependency_overrides[deps_mod.get_current_user] = lambda: active_actor["user"]
    app.dependency_overrides[deps_mod.get_current_user_allow_pending_password] = lambda: active_actor["user"]
    app.dependency_overrides[get_db] = override_db
    monkeypatch.setattr(subj_mod, "_assert_subject_access", allow_access)

    try:
        client = TestClient(app)
        # Faculty approves YouTube Shorts URL -> persisted as approved
        r1 = client.post(
            "/api/v1/subjects/subj-mtip/video-resources/review",
            json={
                "import_id": "M01-T04",
                "module_id": "M01",
                "topic_id": "attenuation-laws",
                "title": "X-Ray Attenuation",
                "source_url": "https://www.youtube.com/shorts/HoXU_rzdU5o",
                "review_status": "approved",
            },
        )
        assert r1.status_code == 200
        assert r1.json()["review_status"] == "approved"
        assert r1.json()["youtube_video_id"] == "HoXU_rzdU5o"

        # Repeated approval is idempotent (still 1 record in store)
        r2 = client.post(
            "/api/v1/subjects/subj-mtip/video-resources/review",
            json={
                "import_id": "M01-T04",
                "module_id": "M01",
                "topic_id": "attenuation-laws",
                "title": "X-Ray Attenuation",
                "source_url": "https://youtu.be/HoXU_rzdU5o",
                "review_status": "approved",
            },
        )
        assert r2.status_code == 200
        assert len(store) == 1

        # Student sees only approved video
        active_actor["user"] = student_user
        r_stu = client.get("/api/v1/subjects/subj-mtip/video-resources", params={"topic_id": "attenuation-laws"})
        assert r_stu.status_code == 200
        assert r_stu.json()["count"] == 1
        assert r_stu.json()["resources"][0]["youtube_video_id"] == "HoXU_rzdU5o"
    finally:
        app.dependency_overrides.clear()
