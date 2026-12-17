from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.v1.auth import router as auth_router
from app.api.v1.admin import router as admin_router
from app.api.v1.course import router as course_router
from app.api.v1.assessments import router as assessments_router
from app.api.v1.tutor import router as tutor_router
from app.api.v1.faculty import router as faculty_router
from app.api.v1.roster import router as roster_router
from app.api.v1.curriculum import router as curriculum_router
from app.api.v1.missions import router as missions_router
from app.api.v1.subjects import router as subjects_router

# Initialize Sentry Monitoring (Free Tier)
if settings.SENTRY_DSN:
    import sentry_sdk
    sentry_sdk.init(
        dsn=settings.SENTRY_DSN,
        environment=settings.ENVIRONMENT,
        traces_sample_rate=0.1
    )

import os
import asyncio
import httpx
from contextlib import asynccontextmanager

async def _keep_render_alive():
    """
    Background keep-alive heartbeat for Render free-tier and MongoDB Atlas deployments.
    Pings the public external endpoint and MongoDB every 10 minutes (600s) to keep both active.
    """
    await asyncio.sleep(20)  # Wait for initial boot
    url = os.getenv("RENDER_EXTERNAL_URL") or os.getenv("KEEP_ALIVE_URL")
    target = None
    if url:
        target = url.rstrip("/")
        if not target.endswith("/health"):
            target = f"{target}/health"
        print(f"[KEEPALIVE] Anti-sleep heartbeat active targeting: {target}")

    while True:
        if target:
            try:
                async with httpx.AsyncClient(timeout=15.0) as client:
                    res = await client.get(target)
                    print(f"[KEEPALIVE] Keep-alive ping sent to {target} (Status: {res.status_code})")
            except Exception as e:
                print(f"[KEEPALIVE] Keep-alive ping notice: {e}")

        # Keep MongoDB Atlas cluster & connection warm
        try:
            from app.services.roster_redis_service import roster_redis_service
            mongo_client, _ = roster_redis_service._get_mongo_collection()
            if mongo_client is not None:
                mongo_client.admin.command("ping")
                mongo_client.close()
                print("[KEEPALIVE] MongoDB Atlas ping OK")
        except Exception as e:
            print(f"[KEEPALIVE] MongoDB ping notice: {e}")

        await asyncio.sleep(600)  # Ping every 10 minutes (well within Render's 15m limit)

@asynccontextmanager
async def lifespan(app: FastAPI):
    if settings.ENVIRONMENT.strip().lower() == "production":
        if os.getenv("FIREBASE_AUTH_EMULATOR_HOST") or settings.LEXI_MOCK_MODE:
            raise RuntimeError(
                "SECURITY BLOCK: FIREBASE_AUTH_EMULATOR_HOST and LEXI_MOCK_MODE cannot be enabled in production."
            )
        from app.core.firebase_admin import get_firebase_app, has_firebase_admin_credentials
        if not settings.FIREBASE_API_KEY or not settings.FIREBASE_PROJECT_ID:
            raise RuntimeError("STARTUP BLOCK: FIREBASE_API_KEY and FIREBASE_PROJECT_ID are required in production.")
        if not has_firebase_admin_credentials():
            raise RuntimeError("STARTUP BLOCK: FIREBASE_SERVICE_ACCOUNT_B64 is required in production.")
        if not settings.DATABASE_URL or "localhost" in settings.DATABASE_URL or "127.0.0.1" in settings.DATABASE_URL:
            raise RuntimeError("STARTUP BLOCK: Hosted PostgreSQL DATABASE_URL is required in production.")
        get_firebase_app()
    task = asyncio.create_task(_keep_render_alive())
    yield
    task.cancel()

app = FastAPI(
    title="Medical Text and Image Processing Learning Platform API",
    description="API for AIDS 12605.1 - Faculty of Engineering and Technology, Adani Institute of Higher Education and Research",
    version="1.0.0",
    docs_url=None if settings.ENVIRONMENT == "production" else "/api/docs",
    redoc_url=None if settings.ENVIRONMENT == "production" else "/api/redoc",
    lifespan=lifespan
)

import json
from starlette.requests import Request
from fastapi.responses import JSONResponse
from app.core.packet_crypto import decrypt_packet

# Security Headers & Transport/Packet Encryption Middleware
@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    # Transparently unwrap AES-256-GCM encrypted request packets when X-Encrypted-Packet: AES-256-GCM is sent
    if request.headers.get("x-encrypted-packet") == "AES-256-GCM":
        if not settings.PACKET_ENCRYPTION_KEY:
            return JSONResponse(status_code=400, content={"detail": "Encrypted packet mode not configured on server."})
        try:
            raw_body = await request.body()
            envelope = json.loads(raw_body.decode("utf-8"))
            decrypted = decrypt_packet(envelope, settings.PACKET_ENCRYPTION_KEY)
            new_body = json.dumps(decrypted).encode("utf-8")
            request._body = new_body
        except Exception:
            return JSONResponse(status_code=400, content={"detail": "Invalid or tampered encrypted network packet."})

    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"
    response.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains; preload"
    if request.url.path.startswith("/api/v1/"):
        response.headers["Cache-Control"] = "no-store"
    return response

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_origin_regex=r"^https?://(localhost|127\.0\.0\.1)(:[0-9]+)?$|^https://([a-z0-9-]+\.)?(workers\.dev|onrender\.com)$",
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "Accept", "Origin", "X-Requested-With", "X-Encrypted-Packet"],
)

# Register API v1 Routers
app.include_router(auth_router, prefix="/api/v1")
app.include_router(admin_router, prefix="/api/v1")
app.include_router(course_router, prefix="/api/v1")
app.include_router(assessments_router, prefix="/api/v1")
app.include_router(tutor_router, prefix="/api/v1")
app.include_router(faculty_router, prefix="/api/v1")
app.include_router(roster_router, prefix="/api/v1")
app.include_router(curriculum_router, prefix="/api/v1")
app.include_router(missions_router, prefix="/api/v1")
app.include_router(subjects_router, prefix="/api/v1")


@app.get("/health", tags=["System"])
@app.get("/api/v1/health", tags=["System"])
async def health_check():
    """System health check endpoint."""
    return {
        "status": "healthy",
        "service": "medical-image-learning-platform-backend",
        "environment": settings.ENVIRONMENT,
        "database_target": "hosted_postgresql",
        "institution": "Adani Institute of Higher Education and Research"
    }


@app.get("/", tags=["System"])
async def root():
    return {
        "message": "Welcome to Medical Text and Image Processing (AIDS 12605.1) API",
        "docs": "/api/docs"
    }
