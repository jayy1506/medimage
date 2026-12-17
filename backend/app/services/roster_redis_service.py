import json
import os
import httpx
from typing import List, Dict, Any, Optional
from app.core.config import settings

BACKUP_FILE = os.path.join(os.path.dirname(__file__), "roster_backup.json")

INITIAL_ROSTER = [
    {
        "id": "u-1",
        "email": "jthakre62@gmail.com",
        "full_name": "Jay Thakre",
        "role": "admin",
        "status": "active",
        "temporary_password": "Jay1523",
        "force_password_change": False,
        "created_at": "2026-10-29T10:00:00Z"
    },
    {
        "id": "u-2",
        "email": "aryagawate5@gmail.com",
        "full_name": "Arya Gawate",
        "role": "admin",
        "status": "active",
        "temporary_password": "Feat@123",
        "force_password_change": False,
        "created_at": "2026-10-31T00:00:00Z"
    },
    {
        "id": "u-3",
        "email": "jaythakre128@gmail.com",
        "full_name": "Dr. Jay Thakre",
        "role": "faculty",
        "status": "active",
        "temporary_password": "JAY!@#$",
        "force_password_change": False,
        "created_at": "2026-10-30T00:00:00Z"
    },
    {
        "id": "u-4",
        "email": "cheekuv1523@gmail.com",
        "full_name": "Cheeku V",
        "role": "student",
        "status": "active",
        "temporary_password": "Cheeku1523",
        "force_password_change": False,
        "created_at": "2026-10-30T00:00:00Z"
    },
    {"id": "u-101", "email": "sohamgaul@gmail.com", "full_name": "Soham Gaul", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-102", "email": "daraut4118@gmail.com", "full_name": "Darshan Raut", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-103", "email": "sc2024fe00085@dmiher.edu.in", "full_name": "Alfiya Anjum Qureshi", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-104", "email": "gauravpohane2712@gmail.com", "full_name": "Gaurav Pohane", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-105", "email": "sc2024fe00089@dmiher.edu.in", "full_name": "Daksh Dhanjode", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-106", "email": "saadkamp21@gmail.com", "full_name": "Saad Amin Rizwan", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-107", "email": "ap7571762@gmail.com", "full_name": "Anand tale", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-108", "email": "krutikakale06@gmail.com", "full_name": "Krutika Surendra Kale", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-109", "email": "dhanshree1426@gmail.com", "full_name": "Dhanshree Nardelwar", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-110", "email": "saipraveenanulu17@gmail.com", "full_name": "Saipraveena Nulu", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-111", "email": "sc2024fe00173@dmiher.edu.in", "full_name": "Tejaswini P. Khelkar", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-112", "email": "freeu5306@gmail.com", "full_name": "PRIYANSHU LOKHANDE", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-113", "email": "bsawarbande@gmail.com", "full_name": "Bhavini Murlidhar Sawarbande", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-114", "email": "vasundhararatnaparkhi487@gmail.com", "full_name": "Wasundhara Ratnaparkhi", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-115", "email": "tejaswasuryawanshi@gmail.com", "full_name": "Tejaswa Premkumar Suryawanshi", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-116", "email": "thomaresayali@gmail.com", "full_name": "Sayali Thomare", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-117", "email": "sc2024fe00118@dmiher.edu.in", "full_name": "Tushar Sanjay Agrawal", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-118", "email": "ruthvikajampana@gmail.com", "full_name": "Jampana Ruthvika", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-119", "email": "anaskhan2006k@gmail.com", "full_name": "Mohammad Anas Amanullah Khan", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-120", "email": "palaknandane10@gmail.com", "full_name": "Palak Vitthal Nandane", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-121", "email": "yashpalsodkar@gmail.com", "full_name": "Yash Palsodkar", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-122", "email": "thakareharshal200@gmail.com", "full_name": "Harshal Thakare", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-123", "email": "sc2024fe00008@dmiher.edu.in", "full_name": "Phalguni Pund", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-124", "email": "devmaskar01@gmail.com", "full_name": "Dev Maskar", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": True, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-124b", "email": "dmet1222032.feat@dmiher.edu.in", "full_name": "Dev Maskar (Institutional)", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": True, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-125", "email": "sanikasakhale03@gmail.com", "full_name": "Sanika Sakhale", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-126", "email": "rg228321@gmail.com", "full_name": "Rishabh Gupta", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-127", "email": "sc2024fe00018@dmiher.edu.in", "full_name": "Saloni Sawarkar", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-128", "email": "thakareswaraj18@gmail.com", "full_name": "Swaraj Rajendra Thakare", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-129", "email": "amansheikh9451@gmail.com", "full_name": "Aman Sheikh", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-130", "email": "ishantpuri1312@gmail.com", "full_name": "Ishant A Puri", "role": "student", "status": "active", "temporary_password": "Feat@123", "force_password_change": False, "created_at": "2026-11-28T10:00:00Z"},
    {"id": "u-131", "email": "karandeaachal@gmail.com", "full_name": "Aachal Karande", "role": "admin", "status": "active", "temporary_password": "Feat@123", "force_password_change": True, "created_at": "2026-12-03T08:00:00Z"}
]

INITIAL_AUDIT_LOGS = [
    {
        "id": "aud-1",
        "actor_email": "jthakre62@gmail.com",
        "action": "BOOTSTRAP_ADMIN",
        "target": "jthakre62@gmail.com",
        "timestamp": "Just now",
        "ip": "127.0.0.1",
        "details": "Super-Admin access initialized with custom claims"
    },
    {
        "id": "aud-2",
        "actor_email": "jthakre62@gmail.com",
        "action": "INVITE_USER",
        "target": "kabir.m@adani.edu.in",
        "timestamp": "12 mins ago",
        "ip": "103.21.124.2",
        "details": "Provisioned student seat for AIDS 12605.1 with default password Feat@123"
    }
]

class RosterRedisService:
    def __init__(self):
        self.redis_url = settings.UPSTASH_REDIS_REST_URL
        self.redis_token = settings.UPSTASH_REDIS_REST_TOKEN
        self.roster_key = "medimage:roster:users"
        self.deleted_emails_key = "medimage:roster:deleted_emails"
        self.audit_key = "medimage:roster:audit_logs"
        self.curriculum_key = "medimage:curriculum:modules"
        self._in_memory_roster: List[Dict[str, Any]] = []
        self._mongo_unavailable_until: float = 0.0
        self._redis_unavailable_until: float = 0.0
        self._roster_cache_until: float = 0.0

    def _sanitize_user(self, u: Dict[str, Any]) -> Dict[str, Any]:
        """Never persist or expose plaintext passwords in cache, DB, or API responses."""
        cleaned = dict(u)
        cleaned.pop("temporary_password", None)
        cleaned.pop("password", None)
        return cleaned

    def _merge_rosters(self, primary: List[Dict[str, Any]], secondary: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Merges two roster lists by user email, preserving all users.
        Primary entries override secondary on field collisions, but users
        present only in secondary are retained.
        """
        user_map: Dict[str, Dict[str, Any]] = {}
        for u in secondary:
            if isinstance(u, dict) and u.get("email"):
                user_map[u["email"].lower()] = self._sanitize_user(u)
        for u in primary:
            if isinstance(u, dict) and u.get("email"):
                em = u["email"].lower()
                clean_u = self._sanitize_user(u)
                if em in user_map:
                    merged = dict(user_map[em])
                    merged.update(clean_u)
                    user_map[em] = merged
                else:
                    user_map[em] = clean_u
        return list(user_map.values())

    async def _redis_get_safe(self, key: str) -> tuple[bool, Optional[Any], bool]:
        """
        Returns (success: bool, data: Optional[Any], key_exists: bool).
        """
        import time
        if not self.redis_url or not self.redis_token or time.time() < self._redis_unavailable_until:
            return (False, None, False)
        try:
            async with httpx.AsyncClient(timeout=2.0) as client:
                res = await client.get(
                    f"{self.redis_url}/get/{key}",
                    headers={"Authorization": f"Bearer {self.redis_token}"}
                )
                if res.status_code == 200:
                    body = res.json()
                    val = body.get("result")
                    if val is None:
                        return (True, None, False)
                    return (True, json.loads(val), True)
                else:
                    print(f"[REDIS] HTTP {res.status_code} while reading {key}")
                    return (False, None, False)
        except Exception as e:
            self._redis_unavailable_until = time.time() + 30.0
            print(f"[REDIS] Transient read issue for {key}: {e}")
            return (False, None, False)

    async def _redis_set(self, key: str, data: Any) -> bool:
        if not self.redis_url or not self.redis_token:
            return False
        val_str = json.dumps(data)
        try:
            if key == self.roster_key and isinstance(data, list):
                try:
                    with open(BACKUP_FILE, "w", encoding="utf-8") as bf:
                        json.dump(data, bf)
                except Exception:
                    pass
            async with httpx.AsyncClient(timeout=8.0) as client:
                res = await client.post(
                    f"{self.redis_url}/set/{key}",
                    headers={"Authorization": f"Bearer {self.redis_token}"},
                    content=val_str
                )
                if res.status_code == 200:
                    return True
        except Exception as e:
            print(f"[REDIS] Notice: Background Redis sync deferred for {key}: {e}")
        return False

    async def _sync_to_postgres(self, roster: List[Dict[str, Any]]) -> bool:
        """
        Persists and synchronizes all users from roster into PostgreSQL users table.
        """
        try:
            from app.db.session import AsyncSessionLocal
            from app.models.user import User
            from sqlalchemy import select
            import uuid

            async with AsyncSessionLocal() as session:
                for u in roster:
                    if not isinstance(u, dict):
                        continue
                    email = (u.get("email") or "").strip().lower()
                    if not email:
                        continue
                    stmt = select(User).where(User.email == email)
                    res = await session.execute(stmt)
                    existing_user = res.scalar_one_or_none()
                    if existing_user:
                        existing_user.full_name = u.get("full_name") or existing_user.full_name
                        existing_user.role = u.get("role") or existing_user.role
                        existing_user.status = u.get("status") or existing_user.status
                    else:
                        new_user = User(
                            id=uuid.uuid4(),
                            firebase_uid=str(u.get("id") or uuid.uuid4()),
                            email=email,
                            full_name=u.get("full_name") or email.split("@")[0],
                            role=u.get("role") or "student",
                            status=u.get("status") or "active",
                            force_password_change=bool(u.get("force_password_change", False))
                        )
                        session.add(new_user)
                await session.commit()
                print(f"[DATABASE] Synced {len(roster)} users into PostgreSQL users table")
                return True
        except Exception as e:
            print(f"[DATABASE] PostgreSQL sync notice: {e}")
            return False

    def _get_mongo_collection(self):
        """
        Returns (client, collection) for MongoDB 'users' collection if MONGODB_URI is configured.
        """
        mongo_uri = (
            getattr(settings, "MONGODB_URI", "")
            or getattr(settings, "MONGO_URI", "")
            or os.getenv("MONGODB_URI")
            or os.getenv("MONGO_URI")
            or ""
        ).strip()
        if not mongo_uri:
            return None, None
        try:
            import pymongo
            client = pymongo.MongoClient(
                mongo_uri,
                serverSelectionTimeoutMS=1000,
                connectTimeoutMS=1000,
                socketTimeoutMS=1000,
            )
            db_name = "medimage"
            path_part = mongo_uri.split("?")[0].split("://")[-1]
            if "/" in path_part:
                parsed_name = path_part.split("/", 1)[1].strip("/")
                if parsed_name:
                    db_name = parsed_name
            db = client[db_name]
            return client, db["users"]
        except Exception as e:
            print(f"[MONGODB] Connection notice: {e}")
            return None, None

    async def _mongo_get_roster(self) -> List[Dict[str, Any]]:
        """
        Loads all persisted users from MongoDB 'users' collection.
        """
        import time
        if time.time() < self._mongo_unavailable_until:
            return []
        client, users_col = self._get_mongo_collection()
        if users_col is None:
            return []
        try:
            docs = list(users_col.find({}, {"_id": 0}))
            return [d for d in docs if isinstance(d, dict) and d.get("email")]
        except Exception as e:
            self._mongo_unavailable_until = time.time() + 60.0
            print(f"[MONGODB] Read notice: {e}")
            return []
        finally:
            try:
                if client:
                    client.close()
            except Exception:
                pass

    async def _mongo_delete_user(self, email: str) -> bool:
        """
        Deletes a single user from MongoDB 'users' collection.
        """
        client, users_col = self._get_mongo_collection()
        if users_col is None or not email:
            return False
        try:
            users_col.delete_one({"email": email.strip().lower()})
            return True
        except Exception as e:
            print(f"[MONGODB] Delete notice: {e}")
            return False
        finally:
            try:
                if client:
                    client.close()
            except Exception:
                pass

    async def _sync_to_mongodb(self, roster: List[Dict[str, Any]]) -> bool:
        """
        Persists and synchronizes all users from roster into MongoDB using atomic bulk_write upserts.
        """
        client, users_col = self._get_mongo_collection()
        if users_col is None:
            return False
        try:
            from pymongo import UpdateOne
            from datetime import datetime
            now_iso = datetime.utcnow().isoformat()
            ops = []
            for u in roster:
                if not isinstance(u, dict):
                    continue
                email = (u.get("email") or "").strip().lower()
                if not email:
                    continue
                ops.append(
                    UpdateOne(
                        {"email": email},
                        {"$set": {
                            "id": u.get("id"),
                            "firebase_uid": u.get("firebase_uid") or u.get("id"),
                            "email": email,
                            "full_name": u.get("full_name"),
                            "role": u.get("role", "student"),
                            "status": u.get("status", "pending_first_login"),
                            "force_password_change": bool(u.get("force_password_change", True)),
                            "password_changed_at": u.get("password_changed_at"),
                            "password_reset_at": u.get("password_reset_at"),
                            "password_reset_by": u.get("password_reset_by"),
                            "last_login_at": u.get("last_login_at"),
                            "auth_sync_status": u.get("auth_sync_status", "synced"),
                            "created_at": u.get("created_at") or now_iso,
                            "synced_at": now_iso
                        }, "$unset": {"temporary_password": "", "password": ""}},
                        upsert=True
                    )
                )
            if ops:
                users_col.bulk_write(ops, ordered=False)
            print(f"[MONGODB] Synced {len(ops)} users to MongoDB collection 'users'")
            return True
        except Exception as e:
            print(f"[MONGODB] MongoDB sync notice: {e}")
            return False
        finally:
            try:
                if client:
                    client.close()
            except Exception:
                pass

    async def sync_to_database(self, users: Optional[List[Dict[str, Any]]] = None, actor_email: str = "jthakre62@gmail.com") -> Dict[str, Any]:
        """
        Full synchronization routine:
        1. Loads existing roster from MongoDB + Upstash Redis + cohort defaults
        2. Safely merges supplied users list (NEVER shrinks/wipes existing users!)
        3. Persists to Upstash Redis & local backup
        4. Upserts into PostgreSQL users table
        5. Upserts into MongoDB users collection
        6. Records an audit trail log
        """
        from datetime import datetime
        existing_roster = await self.get_roster()
        if users and isinstance(users, list) and len(users) > 0:
            roster = self._merge_rosters(users, existing_roster)
        else:
            roster = existing_roster

        self._in_memory_roster = roster

        # 1. Upstash Redis & local backup
        await self._redis_set(self.roster_key, roster)

        # 2. PostgreSQL sync
        pg_synced = await self._sync_to_postgres(roster)

        # 3. MongoDB sync
        mongo_synced = await self._sync_to_mongodb(roster)

        # 4. Audit entry
        now_time_str = datetime.now().strftime("%I:%M:%S %p")
        now_iso = datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC")

        databases = ["Upstash Redis", "Local Cloud Disk Backup"]
        if pg_synced:
            databases.append("PostgreSQL")
        if mongo_synced:
            databases.append("MongoDB")

        await self.add_audit_log({
            "id": f"aud-sync-db-{int(id(roster))}",
            "actor_email": actor_email,
            "action": "SYNC_DATABASE",
            "target": f"roster_{len(roster)}_users",
            "timestamp": "Just now",
            "ip": "127.0.0.1",
            "details": f"Synchronized all {len(roster)} users to database ({', '.join(databases)}) at {now_time_str}"
        })

        return {
            "status": "success",
            "message": f"Successfully synchronized all {len(roster)} users to database ({', '.join(databases)})",
            "synced_count": len(roster),
            "users": roster,
            "audit_logs": await self.get_audit_logs(),
            "timestamp": now_iso,
            "time_str": now_time_str,
            "databases": databases,
            "mongodb_synced": mongo_synced
        }

    async def _get_deleted_emails(self) -> set:
        success, data, key_exists = await self._redis_get_safe(self.deleted_emails_key)
        if success and key_exists and isinstance(data, list):
            return {str(e).strip().lower() for e in data if e}
        return set()

    async def get_roster(self) -> List[Dict[str, Any]]:
        import asyncio, time
        if self._in_memory_roster and time.time() < self._roster_cache_until:
            return self._in_memory_roster

        deleted_emails, (success, redis_data, key_exists), mongo_data = await asyncio.gather(
            self._get_deleted_emails(),
            self._redis_get_safe(self.roster_key),
            self._mongo_get_roster(),
        )

        redis_list = redis_data if (success and key_exists and isinstance(redis_data, list)) else []

        # Check local disk backup if available
        disk_list = []
        if os.path.exists(BACKUP_FILE):
            try:
                with open(BACKUP_FILE, "r", encoding="utf-8") as bf:
                    b_data = json.load(bf)
                    if isinstance(b_data, list):
                        disk_list = b_data
            except Exception:
                pass

        # Union across all persistent layers (MongoDB + Redis + Disk + Memory + Cohort Seed)
        # while respecting explicitly deleted users.
        # Priority order: Redis/MongoDB override defaults, preserving custom passwords & edits.
        merged = self._merge_rosters(self._in_memory_roster, INITIAL_ROSTER)
        if disk_list:
            merged = self._merge_rosters(disk_list, merged)
        if mongo_data:
            merged = self._merge_rosters(mongo_data, merged)
        if redis_list:
            merged = self._merge_rosters(redis_list, merged)

        # Filter out explicitly deleted accounts (except root super-admin)
        merged = [
            u for u in merged
            if (u.get("email") or "").strip().lower() not in deleted_emails
            or (u.get("email") or "").strip().lower() == "jthakre62@gmail.com"
        ]

        has_changes = False
        for u in merged:
            if "temporary_password" in u or "password" in u:
                u.pop("temporary_password", None)
                u.pop("password", None)
                has_changes = True
            if "force_password_change" not in u:
                u["force_password_change"] = False
                has_changes = True
            if u.get("status") not in ("active", "disabled", "pending_first_login", "pending_password_change"):
                u["status"] = "active"
                has_changes = True

        import time
        self._in_memory_roster = merged
        self._roster_cache_until = time.time() + 30.0

        # Auto-heal Redis & MongoDB if either was missing records
        if success and (has_changes or len(merged) > len(redis_list)):
            await self._redis_set(self.roster_key, merged)
        if len(merged) > len(mongo_data):
            await self._sync_to_mongodb(merged)

        return self._in_memory_roster

    async def _sync_to_firebase(self, email: str, password: str = "Feat@123") -> bool:
        """
        Provisions user into Firebase Console via Identity Toolkit API
        and immediately dispatches password setup/change link to their mailbox.
        """
        api_key = settings.FIREBASE_API_KEY
        signup_url = f"https://identitytoolkit.googleapis.com/v1/accounts:signUp?key={api_key}"
        reset_url = f"https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key={api_key}"
        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                res = await client.post(signup_url, json={"email": email, "password": password, "returnSecureToken": False})
                if res.status_code == 200:
                    print(f"[FIREBASE] Successfully added user to Firebase Console: {email}")
                else:
                    err = res.json().get("error", {}).get("message", "")
                    if "EMAIL_EXISTS" in err:
                        print(f"[FIREBASE] User already exists in Firebase Console: {email}")
                    else:
                        print(f"[FIREBASE] Notice: {err}")

                # Automatically trigger official password setup/change email from Firebase to user
                try:
                    mail_res = await client.post(reset_url, json={"requestType": "PASSWORD_RESET", "email": email})
                    if mail_res.status_code == 200:
                        print(f"[FIREBASE] Password setup email dispatched to user inbox: {email}")
                    else:
                        print(f"[FIREBASE] Password reset email dispatch HTTP {mail_res.status_code}")
                except Exception as m_err:
                    print(f"[FIREBASE] Email dispatch exception for {email}: {m_err}")

                return True
        except Exception as e:
            print(f"[FIREBASE] Sync exception: {e}")
        return False

    async def _update_firebase_password(self, email: str, old_password: str, new_password: str) -> bool:
        """
        Syncs newly chosen password into Firebase Auth using Identity Toolkit.
        """
        api_key = settings.FIREBASE_API_KEY
        login_url = f"https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key={api_key}"
        update_url = f"https://identitytoolkit.googleapis.com/v1/accounts:update?key={api_key}"
        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                token = None
                # Try signing in with previous known password or fallback defaults
                for candidate in [old_password, "Feat@123", "Jay1523", "Cheeku1523", "JAY!@#$"]:
                    if not candidate:
                        continue
                    res = await client.post(login_url, json={"email": email, "password": candidate, "returnSecureToken": True})
                    if res.status_code == 200:
                        token = res.json().get("idToken")
                        break

                if token:
                    up_res = await client.post(update_url, json={"idToken": token, "password": new_password, "returnSecureToken": True})
                    if up_res.status_code == 200:
                        print(f"[FIREBASE] Successfully synced updated password to Firebase Auth for {email}")
                        return True
                    else:
                        print(f"[FIREBASE] Update password status: {up_res.status_code}")
        except Exception as e:
            print(f"[FIREBASE] Exception while updating password: {e}")
        return False

    async def _delete_from_firebase(self, email: str, known_password: Optional[str] = None) -> bool:
        """
        Deletes user from Firebase Auth using Identity Toolkit accounts:delete.
        """
        api_key = settings.FIREBASE_API_KEY
        login_url = f"https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key={api_key}"
        delete_url = f"https://identitytoolkit.googleapis.com/v1/accounts:delete?key={api_key}"
        
        candidates = [known_password, "Feat@123", "Jay1523", "Cheeku1523", "JAY!@#$"]
        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                token = None
                for pwd in candidates:
                    if not pwd:
                        continue
                    res = await client.post(login_url, json={"email": email, "password": pwd, "returnSecureToken": True})
                    if res.status_code == 200:
                        token = res.json().get("idToken")
                        break
                
                if token:
                    del_res = await client.post(delete_url, json={"idToken": token})
                    if del_res.status_code == 200:
                        print(f"[FIREBASE] Successfully deleted {email} from Firebase Auth.")
                        return True
                    else:
                        print(f"[FIREBASE] accounts:delete returned {del_res.status_code}")
        except Exception as e:
            print(f"[FIREBASE] accounts:delete exception for {email}: {e}")
        return False

    async def add_user(self, user: Dict[str, Any], actor_email: str = "jthakre62@gmail.com") -> List[Dict[str, Any]]:
        # Fetch current roster safely
        roster = await self.get_roster()
        user["temporary_password"] = user.get("temporary_password") or "Feat@123"
        user["force_password_change"] = user.get("force_password_change", user.get("role") != "admin")
        user["status"] = "active"

        # Merge new user into roster (deduplicating by email)
        email_clean = user["email"].strip().lower()
        deleted = await self._get_deleted_emails()
        if email_clean in deleted:
            deleted.discard(email_clean)
            await self._redis_set(self.deleted_emails_key, list(deleted))
        updated_roster = [u for u in roster if u["email"].strip().lower() != email_clean]
        updated_roster.insert(0, user)

        # Always update in-memory state immediately
        self._in_memory_roster = updated_roster

        # Persist to Upstash Redis & local backup
        await self._redis_set(self.roster_key, updated_roster)

        # Automatically sync into PostgreSQL & MongoDB databases
        await self._sync_to_postgres(self._in_memory_roster)
        await self._sync_to_mongodb(self._in_memory_roster)

        # Provision into Firebase Console & dispatch setup email
        await self._sync_to_firebase(user["email"], user["temporary_password"])

        # Audit log
        await self.add_audit_log({
            "id": f"aud-{int(id(user))}",
            "actor_email": actor_email,
            "action": "INVITE_USER",
            "target": user["email"],
            "timestamp": "Just now",
            "ip": "127.0.0.1",
            "details": f"Added active {user.get('role', 'user')} {user.get('full_name')} with direct access"
        })
        return self._in_memory_roster

    async def bulk_add_users(self, new_users: List[Dict[str, Any]], actor_email: str = "jthakre62@gmail.com") -> Dict[str, Any]:
        """
        Deduplicates against existing roster and stores new users with active status directly.
        """
        roster = await self.get_roster()
        existing_emails = {u.get("email", "").strip().lower() for u in roster if u.get("email")}

        added = []
        skipped = []

        for u in new_users:
            email_clean = (u.get("email") or "").strip().lower()
            if not email_clean or email_clean in existing_emails:
                skipped.append(email_clean or "unknown")
                continue

            existing_emails.add(email_clean)
            u["status"] = "active"
            u["temporary_password"] = u.get("temporary_password") or "Feat@123"
            u["force_password_change"] = u.get("force_password_change", u.get("role") != "admin")
            u["created_at"] = u.get("created_at") or "2026-10-30T00:00:00Z"
            added.append(u)

        if added:
            added_emails = {(u.get("email") or "").strip().lower() for u in added}
            deleted = await self._get_deleted_emails()
            if deleted & added_emails:
                deleted -= added_emails
                await self._redis_set(self.deleted_emails_key, list(deleted))
            updated_roster = added + roster
            self._in_memory_roster = updated_roster
            await self._redis_set(self.roster_key, updated_roster)
            await self._sync_to_postgres(self._in_memory_roster)
            await self._sync_to_mongodb(self._in_memory_roster)
            await self.add_audit_log({
                "id": f"aud-bulk-{len(added)}",
                "actor_email": actor_email,
                "action": "BULK_CSV_INVITE",
                "target": f"{len(added)}_users",
                "timestamp": "Just now",
                "ip": "127.0.0.1",
                "details": f"Bulk imported {len(added)} active users from CSV, skipped {len(skipped)} duplicates"
            })

        return {
            "roster": self._in_memory_roster,
            "added_count": len(added),
            "skipped_count": len(skipped),
            "skipped_emails": skipped
        }

    async def update_user_status(self, user_id: str, new_status: str, actor_email: str = "jthakre62@gmail.com") -> List[Dict[str, Any]]:
        roster = await self.get_roster()
        target_email = ""
        for u in roster:
            if u["id"] == user_id:
                u["status"] = new_status
                target_email = u["email"]
                break
        self._in_memory_roster = roster
        await self._redis_set(self.roster_key, roster)
        await self._sync_to_postgres(self._in_memory_roster)
        await self._sync_to_mongodb(self._in_memory_roster)
        if target_email:
            await self.add_audit_log({
                "id": f"aud-status-{user_id}",
                "actor_email": actor_email,
                "action": "UPDATE_STATUS",
                "target": target_email,
                "timestamp": "Just now",
                "ip": "127.0.0.1",
                "details": f"Status updated to {new_status}"
            })
        return self._in_memory_roster

    async def update_user_role(self, user_id: str, new_role: str, actor_email: str = "jthakre62@gmail.com") -> List[Dict[str, Any]]:
        roster = await self.get_roster()
        target_email = ""
        old_role = ""
        for u in roster:
            if u["id"] == user_id:
                # Protect root super-admin from demotion
                if u.get("email", "").lower() in ["jthakre62@gmail.com", "jthakr62@gmail.com"]:
                    return roster
                old_role = u.get("role", "student")
                u["role"] = new_role
                target_email = u.get("email", "")
                break
        self._in_memory_roster = roster
        await self._redis_set(self.roster_key, roster)
        await self._sync_to_postgres(self._in_memory_roster)
        await self._sync_to_mongodb(self._in_memory_roster)
        if target_email:
            await self.add_audit_log({
                "id": f"aud-role-{user_id}-{int(id(new_role))}",
                "actor_email": actor_email,
                "action": "UPDATE_ROLE",
                "target": target_email,
                "timestamp": "Just now",
                "ip": "127.0.0.1",
                "details": f"Institutional role updated from {old_role} to {new_role}"
            })
        return self._in_memory_roster

    async def reset_user_password(self, user_id: str, new_password: str = "Feat@123", actor_email: str = "jthakre62@gmail.com") -> List[Dict[str, Any]]:
        roster = await self.get_roster()
        target_email = ""
        for u in roster:
            if u["id"] == user_id:
                u["temporary_password"] = new_password
                u["force_password_change"] = True
                u["status"] = "pending_first_login"
                target_email = u["email"]
                break
        self._in_memory_roster = roster
        await self._redis_set(self.roster_key, roster)
        await self._sync_to_postgres(self._in_memory_roster)
        await self._sync_to_mongodb(self._in_memory_roster)
        if target_email:
            # Trigger Firebase password reset email to user inbox
            api_key = settings.FIREBASE_API_KEY
            reset_url = f"https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key={api_key}"
            try:
                async with httpx.AsyncClient(timeout=8.0) as client:
                    await client.post(reset_url, json={"requestType": "PASSWORD_RESET", "email": target_email})
            except Exception as e:
                print(f"[FIREBASE] Reset email exception for {target_email}: {e}")

            await self.add_audit_log({
                "id": f"aud-reset-{user_id}",
                "actor_email": actor_email,
                "action": "RESET_PASSWORD",
                "target": target_email,
                "timestamp": "Just now",
                "ip": "127.0.0.1",
                "details": f"Password reset to common default ({new_password}) and Firebase email dispatched"
            })
        return self._in_memory_roster

    async def change_user_password(self, email: str, new_password: str) -> bool:
        roster = await self.get_roster()
        matched = False
        old_password = "Feat@123"
        for u in roster:
            if u["email"].lower() == email.lower():
                old_password = u.get("temporary_password", "Feat@123")
                u["temporary_password"] = new_password
                u["force_password_change"] = False
                u["status"] = "active"
                matched = True
                break
        if matched:
            self._in_memory_roster = roster
            await self._redis_set(self.roster_key, roster)
            await self._sync_to_postgres(self._in_memory_roster)
            await self._sync_to_mongodb(self._in_memory_roster)
            
            # Sync new password directly to Firebase Auth Console
            await self._update_firebase_password(email, old_password, new_password)

            await self.add_audit_log({
                "id": f"aud-change-{hash(email)}",
                "actor_email": email,
                "action": "CHANGE_PASSWORD_FIRST_LOGIN",
                "target": email,
                "timestamp": "Just now",
                "ip": "127.0.0.1",
                "details": "User successfully set personal password on first login. Status set to active."
            })
            return True
        return False

    async def delete_user(self, user_id: str, actor_email: str = "jthakre62@gmail.com") -> List[Dict[str, Any]]:
        roster = await self.get_roster()
        target_email = ""
        known_pwd = None
        user_id_clean = user_id.strip().lower()
        for u in roster:
            if str(u.get("id", "")).lower() == user_id_clean or str(u.get("email", "")).lower() == user_id_clean:
                target_email = u.get("email", "")
                known_pwd = u.get("temporary_password")
                break

        # Never delete root admin
        if target_email.lower() == "jthakre62@gmail.com":
            return roster

        roster = [
            u for u in roster 
            if str(u.get("id", "")).lower() != user_id_clean and str(u.get("email", "")).lower() != user_id_clean
        ]
        self._in_memory_roster = roster
        if target_email:
            deleted = await self._get_deleted_emails()
            deleted.add(target_email.strip().lower())
            await self._redis_set(self.deleted_emails_key, list(deleted))
            await self._mongo_delete_user(target_email)
        await self._redis_set(self.roster_key, roster)
        await self._sync_to_postgres(self._in_memory_roster)
        await self._sync_to_mongodb(self._in_memory_roster)

        # Remove from Firebase Auth directly using Identity Toolkit REST API
        if target_email:
            await self._delete_from_firebase(target_email, known_pwd)

            await self.add_audit_log({
                "id": f"aud-del-{hash(user_id)}",
                "actor_email": actor_email,
                "action": "DELETE_USER",
                "target": target_email,
                "timestamp": "Just now",
                "ip": "127.0.0.1",
                "details": f"Permanently removed {target_email} from course roster and system"
            })
        return self._in_memory_roster

    async def add_audit_log(self, entry: Dict[str, Any]) -> List[Dict[str, Any]]:
        logs = await self.get_audit_logs()
        entry.setdefault("timestamp", "Just now")
        entry.setdefault("ip", "127.0.0.1")
        logs.insert(0, entry)
        # Retain last 100 audit events in Redis
        logs = logs[:100]
        await self._redis_set(self.audit_key, logs)
        return logs

    async def get_audit_logs(self) -> List[Dict[str, Any]]:
        success, data, key_exists = await self._redis_get_safe(self.audit_key)
        if success and key_exists and isinstance(data, list):
            return data
        if success and not key_exists:
            await self._redis_set(self.audit_key, INITIAL_AUDIT_LOGS)
            return INITIAL_AUDIT_LOGS
        return INITIAL_AUDIT_LOGS

    async def get_user_progress(self, email: str) -> Dict[str, Any]:
        """
        Retrieves user-specific dynamic progress from Upstash Redis.
        If a new user logs in, returns a fresh progress state initialized to ZERO.
        """
        clean_email = email.strip().lower()
        key = f"medimage:progress:{clean_email}"
        success, data, key_exists = await self._redis_get_safe(key)
        if success and key_exists and isinstance(data, dict):
            return data
        
        # Default fresh state: 0% completion for new users
        default_progress = {
            "email": clean_email,
            "completed_topics": [],
            "module_scores": {},
            "attempts": {},
            "cleared_modules": [],
            "last_updated": "2026-10-30T00:00:00Z"
        }
        return default_progress

    async def update_user_progress(
        self,
        email: str,
        topic_slug: Optional[str] = None,
        is_completed: Optional[bool] = None,
        module_id: Optional[str] = None,
        score_pct: Optional[float] = None
    ) -> Dict[str, Any]:
        """
        Dynamically updates user progress for topics and module assessments.
        """
        clean_email = email.strip().lower()
        key = f"medimage:progress:{clean_email}"
        progress = await self.get_user_progress(clean_email)

        completed_topics = set(progress.get("completed_topics", []))
        module_scores = dict(progress.get("module_scores", {}))
        attempts = dict(progress.get("attempts", {}))
        cleared_modules = set(progress.get("cleared_modules", []))

        # 1. Topic completion update
        if topic_slug:
            if is_completed is None or is_completed:
                completed_topics.add(topic_slug)
            else:
                completed_topics.discard(topic_slug)

        # 2. Module assessment update (>75.0% Pass Rule)
        if module_id is not None and score_pct is not None:
            attempts[module_id] = attempts.get(module_id, 0) + 1
            prev_best = module_scores.get(module_id, 0.0)
            module_scores[module_id] = max(prev_best, float(score_pct))
            if float(score_pct) > 75.0:
                cleared_modules.add(module_id)

        updated_data = {
            "email": clean_email,
            "completed_topics": list(completed_topics),
            "module_scores": module_scores,
            "attempts": attempts,
            "cleared_modules": list(cleared_modules),
            "last_updated": httpx.Response(200).headers.get("date", "Just now")
        }

        await self._redis_set(key, updated_data)
        return updated_data

    async def reset_user_progress(self, email: str) -> Dict[str, Any]:
        clean_email = email.strip().lower()
        key = f"medimage:progress:{clean_email}"
        reset_data = {
            "email": clean_email,
            "completed_topics": [],
            "module_scores": {},
            "attempts": {},
            "cleared_modules": [],
            "last_updated": "2026-10-30T00:00:00Z"
        }
        await self._redis_set(key, reset_data)
        return reset_data

    async def get_username_by_email(self, email: str) -> Optional[str]:
        roster = await self.get_roster()
        clean_email = email.strip().lower()
        for u in roster:
            if u.get("email", "").strip().lower() == clean_email:
                return u.get("username") or u.get("full_name") or None
        return None

    async def update_username_by_email(self, email: str, username: str) -> bool:
        roster = await self.get_roster()
        clean_email = email.strip().lower()
        clean_user = username.strip()
        found = False
        for u in roster:
            if u.get("email", "").strip().lower() == clean_email:
                u["username"] = clean_user
                if not u.get("full_name") or u.get("full_name").lower() in ["student", "scholar", "user"]:
                    u["full_name"] = clean_user
                found = True
                break
        if not found:
            # If not in roster, create an entry so their username is remembered in the database
            roster.append({
                "id": f"u-{abs(hash(clean_email))}",
                "email": clean_email,
                "full_name": clean_user,
                "username": clean_user,
                "role": "student",
                "status": "active",
                "temporary_password": "",
                "force_password_change": False,
                "created_at": "2026-11-01T00:00:00Z"
            })
            found = True

        self._in_memory_roster = roster
        await self._redis_set(self.roster_key, roster)
        return True

    async def mark_password_changed(self, email: str, firebase_uid: str, changed_at: str) -> None:
        """Updates Redis/MongoDB cache after authoritative Firebase+PG password change (no plaintext stored)."""
        roster = await self.get_roster()
        clean_email = email.strip().lower()
        updated = False
        for u in roster:
            if (u.get("email") or "").strip().lower() == clean_email:
                u.pop("temporary_password", None)
                u["firebase_uid"] = firebase_uid
                u["force_password_change"] = False
                u["status"] = "active"
                u["password_changed_at"] = changed_at
                u["auth_sync_status"] = "synced"
                updated = True
                break
        if updated:
            self._in_memory_roster = roster
            await self._redis_set(self.roster_key, roster)
            await self._sync_to_mongodb(roster)

    async def mark_password_reset(self, email: str, firebase_uid: str, reset_at: str, reset_by: str) -> None:
        """Updates Redis/MongoDB cache after authoritative Firebase+PG admin password reset (no plaintext stored)."""
        roster = await self.get_roster()
        clean_email = email.strip().lower()
        updated = False
        for u in roster:
            if (u.get("email") or "").strip().lower() == clean_email:
                u.pop("temporary_password", None)
                u["firebase_uid"] = firebase_uid
                u["force_password_change"] = True
                u["status"] = "pending_password_change"
                u["password_reset_at"] = reset_at
                u["password_reset_by"] = reset_by
                u["auth_sync_status"] = "synced"
                updated = True
                break
        if updated:
            self._in_memory_roster = roster
            await self._redis_set(self.roster_key, roster)
            await self._sync_to_mongodb(roster)

roster_redis_service = RosterRedisService()

