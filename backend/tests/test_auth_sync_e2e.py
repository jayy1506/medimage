import uuid
from datetime import datetime, timezone
from types import SimpleNamespace
from unittest.mock import patch

import pytest
from fastapi.testclient import TestClient

from app.main import app
from app.db.session import get_db


class InMemoryFirebaseStore:
    """Isolated in-memory Firebase Auth simulator for deterministic E2E auth testing."""

    def __init__(self):
        self.users_by_uid = {}
        self.uid_by_email = {}
        self.revoked_uids = set()
        self.last_token_revoked_at = {}

    def seed_user(self, uid: str, email: str, password: str, role: str):
        rec = SimpleNamespace(
            uid=uid,
            email=email,
            password=password,
            display_name=email.split("@")[0],
            custom_claims={"role": role},
            disabled=False,
        )
        self.users_by_uid[uid] = rec
        self.uid_by_email[email.lower()] = uid
        return rec

    def create_user(self, email: str, password: str, display_name: str, role: str):
        if email.lower() in self.uid_by_email:
            from firebase_admin import auth as fb_auth
            raise fb_auth.EmailAlreadyExistsError("EMAIL_EXISTS", cause=None, http_response=None)
        uid = f"fb-{uuid.uuid4().hex[:10]}"
        rec = SimpleNamespace(
            uid=uid,
            email=email.lower(),
            password=password,
            display_name=display_name,
            custom_claims={"role": role},
            disabled=False,
        )
        self.users_by_uid[uid] = rec
        self.uid_by_email[email.lower()] = uid
        return rec

    def update_password(self, uid: str, new_password: str):
        rec = self.users_by_uid[uid]
        rec.password = new_password
        self.revoked_uids.add(uid)

    def delete_user(self, uid: str):
        rec = self.users_by_uid.pop(uid, None)
        if rec:
            self.uid_by_email.pop(rec.email.lower(), None)

    def get_by_email(self, email: str):
        uid = self.uid_by_email.get(email.lower())
        return self.users_by_uid.get(uid) if uid else None

    def login_token(self, email: str, password: str) -> str:
        uid = self.uid_by_email.get(email.lower())
        if not uid:
            raise ValueError("auth/user-not-found")
        rec = self.users_by_uid[uid]
        if rec.password != password:
            raise ValueError("auth/wrong-password")
        if rec.disabled:
            raise ValueError("auth/user-disabled")
        self.revoked_uids.discard(uid)
        return f"tok::{uid}::{password}"

    def verify_token(self, token: str):
        if not token.startswith("tok::"):
            raise ValueError("Invalid token")
        _, uid, pwd = token.split("::", 2)
        if uid in self.revoked_uids or uid not in self.users_by_uid:
            from fastapi import HTTPException
            raise HTTPException(status_code=401, detail="Session revoked. Please log in again.")
        rec = self.users_by_uid[uid]
        if rec.password != pwd:
            from fastapi import HTTPException
            raise HTTPException(status_code=401, detail="Session revoked after password change.")
        return {
            "uid": uid,
            "email": rec.email,
            "role": (rec.custom_claims or {}).get("role", "student"),
            "auth_time": datetime.now(timezone.utc).timestamp(),
        }


class InMemoryDBSession:
    """Stateful fake AsyncSession backing User and AuditLog objects across requests."""

    def __init__(self, users_store, audits_store, reset_reqs_store=None, fail_on_commit: bool = False):
        self.users_store = users_store
        self.audits_store = audits_store
        self.reset_reqs_store = reset_reqs_store if reset_reqs_store is not None else []
        self.pending = []
        self.deleted = []
        self.fail_on_commit = fail_on_commit

    def add(self, obj):
        self.pending.append(obj)

    async def flush(self):
        return None

    async def delete(self, obj):
        self.deleted.append(obj)

    async def commit(self):
        if self.fail_on_commit:
            raise RuntimeError("Simulated PostgreSQL commit failure")
        from app.models.user import User, AuditLog, PasswordResetRequest
        for obj in self.pending:
            if isinstance(obj, User):
                self.users_store[obj.email.lower()] = obj
            elif isinstance(obj, AuditLog):
                self.audits_store.append(obj)
            elif isinstance(obj, PasswordResetRequest):
                if obj not in self.reset_reqs_store:
                    self.reset_reqs_store.append(obj)
        for obj in self.deleted:
            if isinstance(obj, User):
                self.users_store.pop(obj.email.lower(), None)
        self.pending.clear()
        self.deleted.clear()

    async def rollback(self):
        self.pending.clear()
        self.deleted.clear()

    async def refresh(self, obj):
        return obj

    async def execute(self, stmt):
        sql_str = str(stmt)
        params = stmt.compile().params
        if "FROM password_reset_requests" in sql_str:
            matched = list(self.reset_reqs_store)
            for k, v in params.items():
                if "email" in k:
                    matched = [r for r in matched if r.email.lower() == str(v).lower()]
                elif "status" in k:
                    matched = [r for r in matched if r.status == v]
                elif "id" in k:
                    matched = [r for r in matched if str(r.id) == str(v)]
        elif "FROM subjects" in sql_str or "FROM subject_enrolments" in sql_str or "FROM faculty_subject_assignments" in sql_str:
            matched = []
        else:
            users = list(self.users_store.values())
            matched = users
            for k, v in params.items():
                if "firebase_uid" in k:
                    matched = [u for u in matched if u.firebase_uid == v]
                elif "email" in k:
                    matched = [u for u in matched if u.email.lower() == str(v).lower()]
                elif "enrollment_number" in k:
                    matched = [u for u in matched if getattr(u, "enrollment_number", None) == v]
                elif "faculty_id" in k:
                    matched = [u for u in matched if getattr(u, "faculty_id", None) == v]
                elif "id" in k:
                    matched = [u for u in matched if str(u.id) == str(v)]

        class _ScalarRes:
            def __init__(self, items):
                self._items = items
            def scalar_one_or_none(self):
                return self._items[0] if self._items else None
            def scalars(self):
                return self
            def all(self):
                return self._items

        return _ScalarRes(matched)


@pytest.fixture
def isolated_env():
    from app.models.user import User
    fb = InMemoryFirebaseStore()
    users_db = {}
    audits_db = []
    reset_reqs_db = []

    admin_fb = fb.seed_user("fb-admin-1", "admin@gyaanlab.edu", "AdminPass@1", "admin")
    users_db["admin@gyaanlab.edu"] = User(
        id=uuid.uuid4(),
        firebase_uid=admin_fb.uid,
        email="admin@gyaanlab.edu",
        full_name="Test Admin",
        role="admin",
        status="active",
        force_password_change=False,
        auth_sync_status="synced",
        created_at=datetime.now(timezone.utc),
    )

    state = {"fail_commit": False}

    async def override_get_db():
        yield InMemoryDBSession(users_db, audits_db, reset_reqs_db, fail_on_commit=state["fail_commit"])

    app.dependency_overrides[get_db] = override_get_db

    async def noop(*args, **kwargs):
        return None

    async def fake_audit(*args, **kwargs):
        return []

    async def fake_get_roster():
        return []

    with (
        patch("app.api.deps.verify_firebase_token", side_effect=fb.verify_token),
        patch("app.api.v1.auth.verify_firebase_token", side_effect=fb.verify_token),
        patch("app.api.v1.roster.verify_firebase_token", side_effect=fb.verify_token),
        patch("app.api.v1.roster.has_firebase_admin_credentials", return_value=True),
        patch("app.api.v1.auth.has_firebase_admin_credentials", return_value=True),
        patch("app.api.v1.roster.get_firebase_user_by_email", side_effect=fb.get_by_email),
        patch("app.api.v1.roster.create_firebase_user", side_effect=fb.create_user),
        patch("app.api.v1.roster.delete_firebase_user", side_effect=fb.delete_user),
        patch("app.api.v1.roster.update_firebase_user_password", side_effect=fb.update_password),
        patch("app.api.v1.auth.update_firebase_user_password", side_effect=fb.update_password),
        patch("app.api.v1.roster.roster_redis_service._redis_set", side_effect=noop),
        patch("app.api.v1.roster.roster_redis_service._sync_to_mongodb", side_effect=noop),
        patch("app.api.v1.roster.roster_redis_service.add_audit_log", side_effect=fake_audit),
        patch("app.api.v1.roster.roster_redis_service.get_audit_logs", side_effect=fake_audit),
        patch("app.api.v1.roster.roster_redis_service.get_roster", side_effect=fake_get_roster),
        patch("app.api.v1.roster.roster_redis_service.mark_password_changed", side_effect=noop),
        patch("app.api.v1.roster.roster_redis_service.mark_password_reset", side_effect=noop),
        patch("app.api.v1.auth.roster_redis_service.mark_password_changed", side_effect=noop),
    ):
        yield TestClient(app), fb, users_db, audits_db, state

    app.dependency_overrides.clear()


def test_full_admin_create_first_login_change_and_reset_e2e(isolated_env):
    client, fb, users_db, audits_db, state = isolated_env
    admin_tok = fb.login_token("admin@gyaanlab.edu", "AdminPass@1")
    admin_hdr = {"Authorization": f"Bearer {admin_tok}"}

    # 1-5: Admin creates user, exists in Firebase & DB, duplicate rejected, appears in roster
    create_res = client.post(
        "/api/v1/admin/roster",
        headers=admin_hdr,
        json={
            "email": "student.e2e@gyaanlab.edu",
            "full_name": "E2E Student",
            "role": "student",
            "temporary_password": "TempPass@1",
        },
    )
    assert create_res.status_code == 201, create_res.text
    created_data = create_res.json()
    assert created_data["user"]["force_password_change"] is True
    assert created_data["user"]["status"] == "pending_first_login"
    assert "temporary_password" not in created_data["user"]
    assert fb.get_by_email("student.e2e@gyaanlab.edu") is not None
    assert "student.e2e@gyaanlab.edu" in users_db

    # Duplicate creation rejected (409)
    dup_res = client.post(
        "/api/v1/admin/roster",
        headers=admin_hdr,
        json={
            "email": "student.e2e@gyaanlab.edu",
            "full_name": "E2E Student",
            "role": "student",
            "temporary_password": "TempPass@1",
        },
    )
    assert dup_res.status_code == 409

    # Roster endpoint returns user without plaintext password
    roster_res = client.get("/api/v1/admin/roster", headers=admin_hdr)
    assert roster_res.status_code == 200
    listed = [u for u in roster_res.json()["users"] if u["email"] == "student.e2e@gyaanlab.edu"]
    assert len(listed) == 1
    assert listed[0]["force_password_change"] is True
    assert "temporary_password" not in listed[0]

    # 6-7: User logs in with temporary password -> session shows force_password_change=True;
    # protected routes are blocked (403) until password is changed
    stud_temp_tok = fb.login_token("student.e2e@gyaanlab.edu", "TempPass@1")
    sess_res = client.post("/api/v1/auth/session", headers={"Authorization": f"Bearer {stud_temp_tok}"})
    assert sess_res.status_code == 200
    assert sess_res.json()["user"]["force_password_change"] is True

    # Student cannot create users or bypass mandatory password change on protected endpoints
    blocked_res = client.post(
        "/api/v1/admin/roster",
        headers={"Authorization": f"Bearer {stud_temp_tok}"},
        json={"email": "x@y.com", "full_name": "X", "role": "student", "temporary_password": "TempPass@1"},
    )
    assert blocked_res.status_code == 403

    # 8-12: User changes password -> old password fails, new password works, DB & admin list reflect active
    chg_res = client.post(
        "/api/v1/auth/change-password",
        headers={"Authorization": f"Bearer {stud_temp_tok}"},
        json={"new_password": "NewPersonal@2026", "confirm_password": "NewPersonal@2026"},
    )
    assert chg_res.status_code == 200, chg_res.text
    assert chg_res.json()["force_password_change"] is False

    # Old temporary password fails in Firebase
    with pytest.raises(ValueError, match="auth/wrong-password"):
        fb.login_token("student.e2e@gyaanlab.edu", "TempPass@1")

    # Old token was revoked
    revoked_sess = client.post("/api/v1/auth/session", headers={"Authorization": f"Bearer {stud_temp_tok}"})
    assert revoked_sess.status_code == 401

    # New password succeeds
    stud_new_tok = fb.login_token("student.e2e@gyaanlab.edu", "NewPersonal@2026")
    new_sess = client.post("/api/v1/auth/session", headers={"Authorization": f"Bearer {stud_new_tok}"})
    assert new_sess.status_code == 200
    assert new_sess.json()["user"]["force_password_change"] is False
    assert new_sess.json()["user"]["status"] == "active"

    # Admin dashboard sees updated status & password_changed_at
    roster_after = client.get("/api/v1/admin/roster", headers=admin_hdr).json()["users"]
    stud_row = next(u for u in roster_after if u["email"] == "student.e2e@gyaanlab.edu")
    assert stud_row["status"] == "active"
    assert stud_row["force_password_change"] is False
    assert stud_row["password_changed_at"] is not None

    # 13-16: Admin resets password -> previous password fails, reset password works & triggers force_password_change
    reset_res = client.post(
        f"/api/v1/admin/roster/{stud_row['id']}/reset-password",
        headers=admin_hdr,
        json={"new_password": "ResetTemp@99"},
    )
    assert reset_res.status_code == 200
    with pytest.raises(ValueError, match="auth/wrong-password"):
        fb.login_token("student.e2e@gyaanlab.edu", "NewPersonal@2026")

    reset_tok = fb.login_token("student.e2e@gyaanlab.edu", "ResetTemp@99")
    reset_sess = client.post("/api/v1/auth/session", headers={"Authorization": f"Bearer {reset_tok}"})
    assert reset_sess.status_code == 200
    assert reset_sess.json()["user"]["force_password_change"] is True
    assert reset_sess.json()["user"]["status"] == "pending_password_change"

    # Reusing temporary password during mandatory password change is rejected
    reuse_res = client.post(
        "/api/v1/auth/change-password",
        headers={"Authorization": f"Bearer {reset_tok}"},
        json={"current_password": "ResetTemp@99", "new_password": "ResetTemp@99", "confirm_password": "ResetTemp@99"},
    )
    assert reuse_res.status_code == 400

    # 20: Unauthorized student cannot reset another user's password
    unauth_reset = client.post(
        f"/api/v1/admin/roster/{stud_row['id']}/reset-password",
        headers={"Authorization": f"Bearer {reset_tok}"},
        json={"new_password": "Hacked@123"},
    )
    assert unauth_reset.status_code == 403

    # 17: Database failure triggers compensating Firebase rollback (no orphaned Firebase user, no false success)
    state["fail_commit"] = True
    fail_res = client.post(
        "/api/v1/admin/roster",
        headers=admin_hdr,
        json={
            "email": "rollback@gyaanlab.edu",
            "full_name": "Rollback User",
            "role": "student",
            "temporary_password": "TempPass@1",
        },
    )
    assert fail_res.status_code == 500
    assert fb.get_by_email("rollback@gyaanlab.edu") is None
    assert "rollback@gyaanlab.edu" not in users_db


def test_forgot_password_autofill_and_bulk_preview_e2e(isolated_env):
    client, fb, users_db, audits_db, state = isolated_env
    admin_tok = fb.login_token("admin@gyaanlab.edu", "AdminPass@1")
    admin_hdr = {"Authorization": f"Bearer {admin_tok}"}

    # Intelligent autofill strips numeric suffixes & interprets dots/underscores/hyphens
    s1 = client.post("/api/v1/admin/roster/suggest-profile", headers=admin_hdr, json={"email": "aarav.sharma24@dmiher.edu.in"})
    assert s1.status_code == 200
    assert s1.json()["suggested_full_name"] == "Aarav Sharma"
    assert s1.json()["initials"] == "AS"

    s2 = client.post("/api/v1/admin/roster/suggest-profile", headers=admin_hdr, json={"email": "priya_patel-99@gyaanlab.edu"})
    assert s2.status_code == 200
    assert s2.json()["suggested_full_name"] == "Priya Patel"

    # Seed a student to test forgot-password + unique auto-reset without revoking the admin's own session
    from app.models.user import User
    s2_fb = fb.seed_user("fb-stud-2", "stud2@gyaanlab.edu", "OldPass@2", "student")
    users_db["stud2@gyaanlab.edu"] = User(
        id=uuid.uuid4(),
        firebase_uid=s2_fb.uid,
        email="stud2@gyaanlab.edu",
        full_name="Student Two",
        role="student",
        status="active",
        force_password_change=False,
        auth_sync_status="synced",
        created_at=datetime.now(timezone.utc),
    )
    stud2_old_tok = fb.login_token("stud2@gyaanlab.edu", "OldPass@2")

    # Forgot password returns generic message for both existing and unknown emails (no enumeration)
    fp1 = client.post("/api/v1/auth/forgot-password", json={"email": "stud2@gyaanlab.edu"})
    fp2 = client.post("/api/v1/auth/forgot-password", json={"email": "unknown.person@gyaanlab.edu"})
    assert fp1.status_code == 200 and fp2.status_code == 200
    assert fp1.json()["message"] == fp2.json()["message"]

    # Admin sees pending reset request and can issue a unique auto-generated temp password
    reqs = client.get("/api/v1/admin/roster/reset-requests", headers=admin_hdr).json()["requests"]
    assert len(reqs) == 1
    assert reqs[0]["email"] == "stud2@gyaanlab.edu"
    assert reqs[0]["status"] == "pending"

    auto_reset = client.post(
        f"/api/v1/admin/roster/{users_db['stud2@gyaanlab.edu'].id}/reset-password",
        headers=admin_hdr,
        json={},
    )
    assert auto_reset.status_code == 200
    assert "temporary_password" not in auto_reset.json()
    # Configured initial temporary password (Feat@123) now authenticates in Firebase
    stud2_temp_tok = fb.login_token("stud2@gyaanlab.edu", "Feat@123")
    assert stud2_temp_tok

    # Student's old session token is immediately revoked
    revoked_check = client.post("/api/v1/auth/session", headers={"Authorization": f"Bearer {stud2_old_tok}"})
    assert revoked_check.status_code == 401

    # Pending reset request is now marked resolved
    reqs_after = client.get("/api/v1/admin/roster/reset-requests", headers=admin_hdr).json()["requests"]
    assert reqs_after[0]["status"] == "resolved"

    # CSV bulk preview auto-suggests missing names and flags duplicates
    csv_bytes = b"email,full_name,role\nnew.student07@gyaanlab.edu,,student\nadmin@gyaanlab.edu,Dup Admin,admin\n"
    prev = client.post(
        "/api/v1/admin/roster/bulk-preview",
        headers=admin_hdr,
        files={"file": ("cohort.csv", csv_bytes, "text/csv")},
    )
    assert prev.status_code == 200
    rows = prev.json()["rows"]
    assert rows[0]["full_name"] == "New Student"
    assert rows[0]["valid"] is True
    assert rows[1]["valid"] is False


def test_initial_password_never_expires_and_disabled_account_message(isolated_env):
    from datetime import datetime, timedelta, timezone

    client, fb, users_db, audits_db, state = isolated_env
    admin_tok = fb.login_token("admin@gyaanlab.edu", "AdminPass@1")
    admin_hdr = {"Authorization": f"Bearer {admin_tok}"}

    # 1. Create a student and backdate created_at by 30 days (simulating 24h / 7d / 30d elapsed)
    res = client.post(
        "/api/v1/admin/roster",
        headers=admin_hdr,
        json={"full_name": "Long Pending", "email": "long.pending@gyaanlab.edu", "role": "student"},
    )
    assert res.status_code == 201
    assert "temporary_password_expires_at" not in res.json()["user"]
    u = users_db["long.pending@gyaanlab.edu"]
    u.created_at = datetime.now(timezone.utc) - timedelta(days=35)

    # 2. Initial password Feat@123 still works after 30+ days and mandatory change succeeds
    tok = fb.login_token("long.pending@gyaanlab.edu", "Feat@123")
    sess = client.post("/api/v1/auth/session", headers={"Authorization": f"Bearer {tok}"})
    assert sess.status_code == 200
    assert sess.json()["user"]["force_password_change"] is True

    chg = client.post(
        "/api/v1/auth/change-password",
        headers={"Authorization": f"Bearer {tok}"},
        json={"current_password": "Feat@123", "new_password": "ValidUser#2026", "confirm_password": "ValidUser#2026"},
    )
    assert chg.status_code == 200
    assert chg.json()["force_password_change"] is False

    # 3. Disabled account receives exact error message
    u.status = "disabled"
    new_tok = fb.login_token("long.pending@gyaanlab.edu", "ValidUser#2026")
    disabled_sess = client.post("/api/v1/auth/session", headers={"Authorization": f"Bearer {new_tok}"})
    assert disabled_sess.status_code == 403
    assert disabled_sess.json()["detail"] == "Your account has been disabled. Please contact your administrator."

