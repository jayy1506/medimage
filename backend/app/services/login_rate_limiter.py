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
    scope: Optional[str] = None


class LoginRateLimiter:
    """
    Distributed Redis-backed login rate limiter with atomic INCR/EXPIRE/SET-NX
    and a process-local asyncio-locked fallback when Redis is unavailable.

    - Account-specific lockouts (5 failed attempts in 300s -> 300s lock for that email only).
    - Separate IP-based abuse protection (30 failed attempts in 300s -> supports shared campus Wi-Fi).
    - Never restarts the lock timer on retry while already locked.
    - Automatically unlocks after LOGIN_LOCK_DURATION_SECONDS (default 300s).
    - Never modifies PostgreSQL user.status or Firebase disabled state.
    """

    def __init__(self) -> None:
        self._mem_lock = asyncio.Lock()
        self._mem_fails: Dict[str, Tuple[int, float]] = {}
        self._mem_locks: Dict[str, float] = {}
        self._http_client: Optional[httpx.AsyncClient] = None

    def _get_http_client(self) -> httpx.AsyncClient:
        if self._http_client is None or self._http_client.is_closed:
            self._http_client = httpx.AsyncClient(
                timeout=2.0,
                limits=httpx.Limits(max_connections=50, max_keepalive_connections=20),
            )
        return self._http_client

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
        ip_fail_key = f"auth:login:v2:fail:ip:{ip_hash}"
        ip_lock_key = f"auth:login:v2:lock:ip:{ip_hash}"
        if clean_email:
            acct_hash = self._hash(clean_email)
            return f"auth:login:v2:fail:acct:{acct_hash}", f"auth:login:v2:lock:acct:{acct_hash}", ip_fail_key, ip_lock_key
        return None, None, ip_fail_key, ip_lock_key

    async def _redis_pipeline(self, commands: list) -> Optional[list]:
        if not (settings.UPSTASH_REDIS_REST_URL and settings.UPSTASH_REDIS_REST_TOKEN):
            return None
        url = f"{settings.UPSTASH_REDIS_REST_URL.rstrip('/')}/pipeline"
        headers = {
            "Authorization": f"Bearer {settings.UPSTASH_REDIS_REST_TOKEN}",
            "Content-Type": "application/json",
        }
        try:
            client = self._get_http_client()
            res = await client.post(url, headers=headers, json=commands)
            if res.status_code == 200:
                return res.json()
        except Exception:
            return None
        return None

    async def check_status(self, email: Optional[str], ip: str) -> LockStatus:
        acct_fail, acct_lock, ip_fail, ip_lock = self._keys(email, ip)
        max_acct = max(1, int(settings.LOGIN_MAX_FAILED_ATTEMPTS))

        # 1. Distributed Redis
        if acct_lock and acct_fail:
            cmds = [["TTL", acct_lock], ["TTL", ip_lock], ["GET", acct_fail], ["GET", ip_fail]]
            pipe = await self._redis_pipeline(cmds)
            if pipe is not None and len(pipe) >= 4:
                acct_ttl = int(pipe[0].get("result") or -2)
                ip_ttl = int(pipe[1].get("result") or -2)
                acct_cnt = int(pipe[2].get("result") or 0)
                if acct_ttl > 0:
                    return LockStatus(True, acct_ttl, "LOGIN_TEMPORARILY_LOCKED", 0, "redis", "account")
                if ip_ttl > 0:
                    return LockStatus(True, ip_ttl, "IP_ABUSE_TEMPORARILY_LOCKED", 0, "redis", "ip")
                return LockStatus(False, 0, None, max(0, max_acct - acct_cnt), "redis", None)
        else:
            cmds = [["TTL", ip_lock], ["GET", ip_fail]]
            pipe = await self._redis_pipeline(cmds)
            if pipe is not None and len(pipe) >= 2:
                ip_ttl = int(pipe[0].get("result") or -2)
                if ip_ttl > 0:
                    return LockStatus(True, ip_ttl, "IP_ABUSE_TEMPORARILY_LOCKED", 0, "redis", "ip")
                return LockStatus(False, 0, None, max_acct, "redis", None)

        # 2. Secure in-memory fallback
        async with self._mem_lock:
            now = time.time()
            lock_sec = max(1, int(settings.LOGIN_LOCK_DURATION_SECONDS))
            if acct_lock:
                acct_exp = self._mem_locks.get(acct_lock, 0.0)
                if acct_exp > now:
                    rem = min(lock_sec, max(1, math.ceil(acct_exp - now)))
                    return LockStatus(True, rem, "LOGIN_TEMPORARILY_LOCKED", 0, "memory_fallback", "account")
                self._mem_locks.pop(acct_lock, None)

            ip_exp = self._mem_locks.get(ip_lock, 0.0)
            if ip_exp > now:
                rem = min(lock_sec, max(1, math.ceil(ip_exp - now)))
                return LockStatus(True, rem, "IP_ABUSE_TEMPORARILY_LOCKED", 0, "memory_fallback", "ip")
            self._mem_locks.pop(ip_lock, None)

            acct_cnt = 0
            if acct_fail:
                cnt, exp = self._mem_fails.get(acct_fail, (0, 0.0))
                if exp > now:
                    acct_cnt = cnt
                else:
                    self._mem_fails.pop(acct_fail, None)
            return LockStatus(False, 0, None, max(0, max_acct - acct_cnt), "memory_fallback", None)

    async def record_failure(self, email: Optional[str], ip: str) -> LockStatus:
        """
        Atomically increments account-specific (5 max) and IP-abuse (30 max) counters.
        If already locked, returns remaining TTL WITHOUT restarting the lock timer.
        """
        current = await self.check_status(email, ip)
        if current.locked:
            return current

        acct_fail, acct_lock, ip_fail, ip_lock = self._keys(email, ip)
        max_acct = max(1, int(settings.LOGIN_MAX_FAILED_ATTEMPTS))
        max_ip = max(max_acct, int(settings.LOGIN_IP_MAX_FAILED_ATTEMPTS))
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
            triggered_scope = None
            if acct_lock and acct_cnt >= max_acct:
                lock_cmds.append(["SET", acct_lock, "1", "EX", lock_sec, "NX"])
                lock_cmds.append(["TTL", acct_lock])
                triggered_scope = "account"
            if ip_cnt >= max_ip:
                lock_cmds.append(["SET", ip_lock, "1", "EX", lock_sec, "NX"])
                lock_cmds.append(["TTL", ip_lock])
                if not triggered_scope:
                    triggered_scope = "ip"

            if lock_cmds:
                lock_res = await self._redis_pipeline(lock_cmds) or []
                ttls = [int(item.get("result") or 0) for item in lock_res[1::2]]
                rem = max([t for t in ttls if t > 0] or [lock_sec])
                err_code = "LOGIN_TEMPORARILY_LOCKED" if triggered_scope == "account" else "IP_ABUSE_TEMPORARILY_LOCKED"
                return LockStatus(True, rem, err_code, 0, "redis", triggered_scope)

            return LockStatus(False, 0, None, max(0, max_acct - acct_cnt), "redis", None)

        # 2. Secure in-memory fallback (atomic under _mem_lock)
        async with self._mem_lock:
            now = time.time()
            if acct_lock and self._mem_locks.get(acct_lock, 0.0) > now:
                rem = min(lock_sec, max(1, math.ceil(self._mem_locks[acct_lock] - now)))
                return LockStatus(True, rem, "LOGIN_TEMPORARILY_LOCKED", 0, "memory_fallback", "account")
            if self._mem_locks.get(ip_lock, 0.0) > now:
                rem = min(lock_sec, max(1, math.ceil(self._mem_locks[ip_lock] - now)))
                return LockStatus(True, rem, "IP_ABUSE_TEMPORARILY_LOCKED", 0, "memory_fallback", "ip")

            acct_cnt = 0
            if acct_fail and acct_lock:
                cnt, exp = self._mem_fails.get(acct_fail, (0, 0.0))
                cnt = 1 if exp <= now else cnt + 1
                exp = now + window_sec if exp <= now else exp
                self._mem_fails[acct_fail] = (cnt, exp)
                acct_cnt = cnt
                if cnt >= max_acct:
                    self._mem_locks[acct_lock] = now + lock_sec
                    return LockStatus(True, lock_sec, "LOGIN_TEMPORARILY_LOCKED", 0, "memory_fallback", "account")

            ip_cnt, ip_exp = self._mem_fails.get(ip_fail, (0, 0.0))
            ip_cnt = 1 if ip_exp <= now else ip_cnt + 1
            ip_exp = now + window_sec if ip_exp <= now else ip_exp
            self._mem_fails[ip_fail] = (ip_cnt, ip_exp)
            if ip_cnt >= max_ip:
                self._mem_locks[ip_lock] = now + lock_sec
                return LockStatus(True, lock_sec, "IP_ABUSE_TEMPORARILY_LOCKED", 0, "memory_fallback", "ip")

            return LockStatus(False, 0, None, max(0, max_acct - acct_cnt), "memory_fallback", None)

    async def clear_failures(self, email: Optional[str], ip: str) -> None:
        # Clear account-specific failure & lock keys on successful auth (do not wipe IP abuse history if other users are abusing)
        acct_fail, acct_lock, _, _ = self._keys(email, ip)
        del_keys = [k for k in (acct_fail, acct_lock) if k]
        if del_keys:
            await self._redis_pipeline([["DEL", *del_keys]])
        async with self._mem_lock:
            for k in del_keys:
                self._mem_fails.pop(k, None)
                self._mem_locks.pop(k, None)


login_rate_limiter = LoginRateLimiter()
