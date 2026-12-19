import asyncio
import hashlib
import math
import time
from dataclasses import dataclass
from typing import Dict, Optional, Tuple
import httpx

from app.core.config import settings


@dataclass
class LockStatus:
    locked: bool
    retry_after_seconds: int = 0
    error_code: Optional[str] = None
    attempts_remaining: int = 5
    backend: str = "redis"


class LoginRateLimiter:
    """
    Distributed Redis-backed login rate limiter with atomic INCR/EXPIRE/SET-NX
    and a process-local asyncio-locked fallback when Redis is unavailable.

    - Protects both normalized account identifier (email) and client IP.
    - Never restarts the lock timer on retry while already locked.
    - Automatically unlocks after LOGIN_LOCK_DURATION_SECONDS (default 300s).
    - Never modifies PostgreSQL user.status (admin-disabled accounts stay disabled).
    """

    def __init__(self) -> None:
        self._mem_lock = asyncio.Lock()
        # key -> (count, window_expires_at)
        self._mem_fails: Dict[str, Tuple[int, float]] = {}
        # key -> lock_expires_at
        self._mem_locks: Dict[str, float] = {}

    @staticmethod
    def _norm_email(email: Optional[str]) -> str:
        return (email or "").strip().lower()

    @staticmethod
    def _hash(val: str) -> str:
        return hashlib.sha256(val.encode("utf-8")).hexdigest()[:32]

    def _keys(self, email: Optional[str], ip: str) -> Tuple[Optional[str], Optional[str], str, str]:
        clean_email = self._norm_email(email)
        clean_ip = (ip or "unknown").strip() or "unknown"
        ip_hash = self._hash(clean_ip)
        ip_fail_key = f"auth:login:fail:ip:{ip_hash}"
        ip_lock_key = f"auth:login:lock:ip:{ip_hash}"
        if clean_email:
            acct_hash = self._hash(clean_email)
            return f"auth:login:fail:acct:{acct_hash}", f"auth:login:lock:acct:{acct_hash}", ip_fail_key, ip_lock_key
        return None, None, ip_fail_key, ip_lock_key

    def _redis_configured(self) -> bool:
        return bool(
            settings.UPSTASH_REDIS_REST_URL
            and settings.UPSTASH_REDIS_REST_TOKEN
            and "localhost" not in settings.UPSTASH_REDIS_REST_URL
            or (settings.UPSTASH_REDIS_REST_URL and settings.UPSTASH_REDIS_REST_TOKEN)
        )

    async def _redis_pipeline(self, commands: list) -> Optional[list]:
        if not (settings.UPSTASH_REDIS_REST_URL and settings.UPSTASH_REDIS_REST_TOKEN):
            return None
        url = f"{settings.UPSTASH_REDIS_REST_URL.rstrip('/')}/pipeline"
        headers = {
            "Authorization": f"Bearer {settings.UPSTASH_REDIS_REST_TOKEN}",
            "Content-Type": "application/json",
        }
        try:
            async with httpx.AsyncClient(timeout=2.5) as client:
                res = await client.post(url, headers=headers, json=commands)
                if res.status_code == 200:
                    return res.json()
        except Exception:
            return None
        return None

    async def check_status(self, email: Optional[str], ip: str) -> LockStatus:
        acct_fail, acct_lock, ip_fail, ip_lock = self._keys(email, ip)
        max_attempts = max(1, int(settings.LOGIN_MAX_FAILED_ATTEMPTS))

        # 1. Try distributed Redis
        cmds = [["TTL", ip_lock], ["GET", ip_fail]]
        if acct_lock and acct_fail:
            cmds = [["TTL", acct_lock], ["TTL", ip_lock], ["GET", acct_fail], ["GET", ip_fail]]

        pipe = await self._redis_pipeline(cmds)
        if pipe is not None:
            if acct_lock and acct_fail and len(pipe) >= 4:
                acct_ttl = int(pipe[0].get("result") or -2)
                ip_ttl = int(pipe[1].get("result") or -2)
                acct_cnt = int(pipe[2].get("result") or 0)
                ip_cnt = int(pipe[3].get("result") or 0)
                rem = max(acct_ttl if acct_ttl > 0 else 0, ip_ttl if ip_ttl > 0 else 0)
                if rem > 0:
                    return LockStatus(True, rem, "LOGIN_TEMPORARILY_LOCKED", 0, "redis")
                return LockStatus(False, 0, None, max(0, max_attempts - max(acct_cnt, ip_cnt)), "redis")
            elif len(pipe) >= 2:
                ip_ttl = int(pipe[0].get("result") or -2)
                ip_cnt = int(pipe[1].get("result") or 0)
                if ip_ttl > 0:
                    return LockStatus(True, ip_ttl, "LOGIN_TEMPORARILY_LOCKED", 0, "redis")
                return LockStatus(False, 0, None, max(0, max_attempts - ip_cnt), "redis")

        # 2. Secure in-memory fallback
        async with self._mem_lock:
            now = time.time()
            rem = 0
            for lk in [k for k in (acct_lock, ip_lock) if k]:
                exp = self._mem_locks.get(lk, 0.0)
                if exp > now:
                    rem = max(rem, min(int(settings.LOGIN_LOCK_DURATION_SECONDS), max(1, math.ceil(exp - now))))
                elif lk in self._mem_locks:
                    del self._mem_locks[lk]
            if rem > 0:
                return LockStatus(True, rem, "LOGIN_TEMPORARILY_LOCKED", 0, "memory_fallback")

            max_cnt = 0
            for fk in [k for k in (acct_fail, ip_fail) if k]:
                cnt, exp = self._mem_fails.get(fk, (0, 0.0))
                if exp > now:
                    max_cnt = max(max_cnt, cnt)
                elif fk in self._mem_fails:
                    del self._mem_fails[fk]
            return LockStatus(False, 0, None, max(0, max_attempts - max_cnt), "memory_fallback")

    async def record_failure(self, email: Optional[str], ip: str) -> LockStatus:
        """
        Atomically increments failure counters. If already locked, returns remaining TTL
        WITHOUT restarting the lock timer.
        """
        current = await self.check_status(email, ip)
        if current.locked:
            return current

        acct_fail, acct_lock, ip_fail, ip_lock = self._keys(email, ip)
        max_attempts = max(1, int(settings.LOGIN_MAX_FAILED_ATTEMPTS))
        window_sec = max(1, int(settings.LOGIN_OBSERVATION_WINDOW_SECONDS))
        lock_sec = max(1, int(settings.LOGIN_LOCK_DURATION_SECONDS))

        # 1. Atomic Redis pipeline
        cmds = [["INCR", ip_fail], ["EXPIRE", ip_fail, window_sec, "NX"]]
        if acct_fail:
            cmds.extend([["INCR", acct_fail], ["EXPIRE", acct_fail, window_sec, "NX"]])

        pipe = await self._redis_pipeline(cmds)
        if pipe is not None:
            ip_cnt = int(pipe[0].get("result") or 0)
            acct_cnt = int(pipe[2].get("result") or 0) if acct_fail and len(pipe) >= 4 else 0

            lock_cmds = []
            if ip_cnt >= max_attempts:
                lock_cmds.append(["SET", ip_lock, "1", "EX", lock_sec, "NX"])
                lock_cmds.append(["TTL", ip_lock])
            if acct_lock and acct_cnt >= max_attempts:
                lock_cmds.append(["SET", acct_lock, "1", "EX", lock_sec, "NX"])
                lock_cmds.append(["TTL", acct_lock])

            if lock_cmds:
                lock_res = await self._redis_pipeline(lock_cmds) or []
                ttls = [int(item.get("result") or 0) for item in lock_res[1::2]]
                rem = max([t for t in ttls if t > 0] or [lock_sec])
                return LockStatus(True, rem, "LOGIN_TEMPORARILY_LOCKED", 0, "redis")

            return LockStatus(False, 0, None, max(0, max_attempts - max(acct_cnt, ip_cnt)), "redis")

        # 2. Secure in-memory fallback (atomic under _mem_lock)
        async with self._mem_lock:
            now = time.time()
            # Re-check lock inside lock for concurrency safety
            rem = 0
            for lk in [k for k in (acct_lock, ip_lock) if k]:
                exp = self._mem_locks.get(lk, 0.0)
                if exp > now:
                    rem = max(rem, min(lock_sec, max(1, math.ceil(exp - now))))
            if rem > 0:
                return LockStatus(True, rem, "LOGIN_TEMPORARILY_LOCKED", 0, "memory_fallback")

            max_cnt = 0
            for fk, lk in [(k, l) for k, l in ((acct_fail, acct_lock), (ip_fail, ip_lock)) if k and l]:
                cnt, exp = self._mem_fails.get(fk, (0, 0.0))
                if exp <= now:
                    cnt = 1
                    exp = now + window_sec
                else:
                    cnt += 1
                self._mem_fails[fk] = (cnt, exp)
                max_cnt = max(max_cnt, cnt)
                if cnt >= max_attempts and lk not in self._mem_locks:
                    self._mem_locks[lk] = now + lock_sec

            for lk in [k for k in (acct_lock, ip_lock) if k]:
                exp = self._mem_locks.get(lk, 0.0)
                if exp > now:
                    rem = max(rem, min(lock_sec, max(1, math.ceil(exp - now))))
            if rem > 0:
                return LockStatus(True, rem, "LOGIN_TEMPORARILY_LOCKED", 0, "memory_fallback")
            return LockStatus(False, 0, None, max(0, max_attempts - max_cnt), "memory_fallback")

    async def clear_failures(self, email: Optional[str], ip: str) -> None:
        acct_fail, acct_lock, ip_fail, ip_lock = self._keys(email, ip)
        del_keys = [k for k in (acct_fail, acct_lock, ip_fail, ip_lock) if k]
        if del_keys:
            await self._redis_pipeline([["DEL", *del_keys]])
        async with self._mem_lock:
            for k in del_keys:
                self._mem_fails.pop(k, None)
                self._mem_locks.pop(k, None)


login_rate_limiter = LoginRateLimiter()
