import pytest
from unittest.mock import MagicMock
from httpx import AsyncClient, ASGITransport
from app.main import app, lifespan
from app.core.config import settings
from app.api.deps import get_db
from app.services.rag_service import rag_service
from scripts import dev_db


@pytest.fixture(autouse=True)
def clean_overrides():
    app.dependency_overrides.clear()
    yield
    app.dependency_overrides.clear()


@pytest.mark.asyncio
async def test_no_auth_bypass_in_production_or_development(monkeypatch):
    """Fake/bypass bearer tokens must always be rejected with 401 (no auth bypasses exist)."""
    monkeypatch.setattr(settings, "ENVIRONMENT", "development")

    async def override_get_db():
        yield MagicMock()

    app.dependency_overrides[get_db] = override_get_db

    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        res = await client.post(
            "/api/v1/auth/session",
            headers={"Authorization": "Bearer dev-mock-token:admin"},
        )
        assert res.status_code == 401


@pytest.mark.asyncio
async def test_production_lifespan_blocks_dev_flags(monkeypatch):
    """Production startup must abort if FIREBASE_AUTH_EMULATOR_HOST or LEXI_MOCK_MODE is enabled."""
    monkeypatch.setattr(settings, "ENVIRONMENT", "production")
    monkeypatch.setattr(settings, "LEXI_MOCK_MODE", True)

    with pytest.raises(RuntimeError, match="SECURITY BLOCK"):
        async with lifespan(app):
            pass

    monkeypatch.setattr(settings, "LEXI_MOCK_MODE", False)
    monkeypatch.setenv("FIREBASE_AUTH_EMULATOR_HOST", "127.0.0.1:9099")
    with pytest.raises(RuntimeError, match="SECURITY BLOCK"):
        async with lifespan(app):
            pass


def test_dev_db_blocks_production_and_remote_hosts(monkeypatch):
    """dev_db.assert_local_only must reject production env and non-local hosts."""
    monkeypatch.setattr(settings, "ENVIRONMENT", "production")
    with pytest.raises(RuntimeError, match="SECURITY BLOCK"):
        dev_db.assert_local_only()

    monkeypatch.setattr(settings, "ENVIRONMENT", "development")
    monkeypatch.setattr(settings, "DATABASE_URL", "postgresql+asyncpg://u:p@db.example.supabase.co:5432/postgres")
    with pytest.raises(RuntimeError, match="SECURITY BLOCK"):
        dev_db.assert_local_only()

    monkeypatch.setattr(settings, "DATABASE_URL", "postgresql+asyncpg://gyaanlab_dev:pw@localhost:5432/gyaanlab_dev")
    monkeypatch.setenv("FIREBASE_AUTH_EMULATOR_HOST", "evil.remote.host:9099")
    with pytest.raises(RuntimeError, match="SECURITY BLOCK"):
        dev_db.assert_local_only()


@pytest.mark.asyncio
async def test_lexi_mock_mode_generates_academic_response(monkeypatch):
    """Lexi mock mode responds cleanly in development without external API keys."""
    monkeypatch.setattr(settings, "ENVIRONMENT", "development")
    monkeypatch.setattr(settings, "LEXI_MOCK_MODE", True)
    monkeypatch.setattr(settings, "UPSTASH_REDIS_REST_URL", "")
    monkeypatch.setattr(settings, "UPSTASH_REDIS_REST_TOKEN", "")

    res = await rag_service.generate_response(
        topic_title="Radiology Modalities & Physics",
        topic_id="m1-t1-radiology",
        section_contexts=["Beer-Lambert Law and attenuation coefficient mu."],
        prompt="Explain Beer-Lambert attenuation law",
    )
    assert res["is_relevant"] is True
    assert "Local Dev Mode" in res["response"]
    assert len(res["citations"]) > 0
