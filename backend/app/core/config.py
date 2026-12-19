from typing import List
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    ENVIRONMENT: str = "development"
    LEXI_MOCK_MODE: bool = False
    ALLOWED_ORIGINS: str = "http://localhost:3000,http://127.0.0.1:3000,http://localhost:3001,http://127.0.0.1:3001,http://localhost:3002,http://127.0.0.1:3002"

    # Hosted PostgreSQL Database
    DATABASE_URL: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/postgres"
    DIRECT_DATABASE_URL: str = ""

    # MongoDB Database (Persistent Roster & User Storage)
    MONGODB_URI: str = ""
    MONGO_URI: str = ""

    # Firebase Admin SDK & Web Auth
    FIREBASE_SERVICE_ACCOUNT_B64: str = ""
    FIREBASE_PROJECT_ID: str = ""
    FIREBASE_API_KEY: str = ""
    FIREBASE_AUTH_DOMAIN: str = ""
    FIREBASE_STORAGE_BUCKET: str = ""
    FIREBASE_MESSAGING_SENDER_ID: str = ""
    FIREBASE_APP_ID: str = ""
    FIREBASE_MEASUREMENT_ID: str = ""

    # Upstash Redis
    UPSTASH_REDIS_REST_URL: str = ""
    UPSTASH_REDIS_REST_TOKEN: str = ""

    # AI LLM Keys
    GEMINI_API_KEY: str = ""
    GEMINI_API_KEYS: str = ""
    GROQ_API_KEY: str = ""
    OLLAMA_API_KEY: str = ""
    OLLAMA_BASE_URL: str = "https://ollama.com"
    OLLAMA_MODEL: str = "llama3.2"

    # Sentry Monitoring
    SENTRY_DSN: str = ""

    # Optional Application-Layer Network Packet Encryption (AES-256-GCM)
    PACKET_ENCRYPTION_KEY: str = ""

    # Configured Initial Temporary Password (server-side only; never stored in DB or frontend)
    INITIAL_TEMPORARY_PASSWORD: str = "Feat@123"

    # Five-Minute Automatic Login Unblocking (Redis-backed rate limiter)
    LOGIN_MAX_FAILED_ATTEMPTS: int = 5
    LOGIN_IP_MAX_FAILED_ATTEMPTS: int = 30
    LOGIN_OBSERVATION_WINDOW_SECONDS: int = 300
    LOGIN_LOCK_DURATION_SECONDS: int = 300
    LOGIN_AUTO_UNLOCK_ENABLED: bool = True

    @property
    def cors_origins(self) -> List[str]:
        return [origin.strip() for origin in self.ALLOWED_ORIGINS.split(",") if origin.strip()]

    @property
    def gemini_keys_list(self) -> List[str]:
        keys = [k.strip() for k in self.GEMINI_API_KEYS.split(",") if k.strip()]
        if not keys and self.GEMINI_API_KEY:
            keys.append(self.GEMINI_API_KEY.strip())
        return keys

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )


settings = Settings()
