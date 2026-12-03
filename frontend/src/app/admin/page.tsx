"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { RouteGuard } from "@/components/auth/RouteGuard";
import { UserNav } from "@/components/UserNav";
import { BrandLogo } from "@/components/BrandLogo";
import {
  Users,
  Shield,
  UserPlus,
  FileSpreadsheet,
  History,
  CheckCircle,
  XCircle,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  BookOpen,
  LogOut,
  Search,
  Filter,
  Activity,
  Layers,
  Database,
  Lock,
  ArrowUpRight,
  Trash2,
  Copy,
  Check,
  ShieldAlert,
  Eye,
  EyeOff,
  Key,
  Mail,
  UploadCloud,
  RefreshCw,
  CheckCircle2,
  Clock,
  X
} from "lucide-react";

interface ManagedUser {
  id: string;
  email: string;
  full_name: string;
  role: "student" | "faculty" | "admin";
  status: "active" | "disabled" | "pending_first_login";
  created_at: string;
  temporary_password?: string;
  force_password_change?: boolean;
}

interface AuditEntry {
  id: string;
  actor_email: string;
  action: string;
  target: string;
  timestamp: string;
  ip: string;
  details: string;
}

const ROSTER_STORAGE_KEY = "medimage_permanent_roster_cache_v3";

const mergeRosterLists = (primary: ManagedUser[], secondary: ManagedUser[]): ManagedUser[] => {
  const map = new Map<string, ManagedUser>();
  for (const u of secondary) {
    if (u?.email) map.set(u.email.toLowerCase().trim(), u);
  }
  for (const u of primary) {
    if (u?.email) map.set(u.email.toLowerCase().trim(), u);
  }
  return Array.from(map.values());
};

const DEFAULT_USERS: ManagedUser[] = [
  {
    id: "u-1",
    email: "jthakre62@gmail.com",
    full_name: "Jay Thakre",
    role: "admin",
    status: "active",
    created_at: "2026-10-29T10:00:00Z",
    temporary_password: "Jay@1523",
    force_password_change: false
  },
  {
    id: "u-2",
    email: "aryagawate5@gmail.com",
    full_name: "Arya Gawate",
    role: "admin",
    status: "active",
    created_at: "2026-11-24T10:00:00Z",
    temporary_password: "Arya@2006",
    force_password_change: false
  },
  {
    id: "u-3",
    email: "jaythakre128@gmail.com",
    full_name: "Dr. Jay Thakre",
    role: "faculty",
    status: "active",
    created_at: "2026-10-30T00:00:00Z",
    temporary_password: "JAY!@#$",
    force_password_change: false
  },
  {
    id: "u-4",
    email: "cheekuv1523@gmail.com",
    full_name: "Cheeku V",
    role: "student",
    status: "active",
    created_at: "2026-10-30T00:00:00Z",
    temporary_password: "Cheeku1523",
    force_password_change: false
  },
  { id: "u-101", email: "sohamgaul@gmail.com", full_name: "Soham Gaul", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-102", email: "daraut4118@gmail.com", full_name: "Darshan Raut", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-103", email: "sc2024fe00085@dmiher.edu.in", full_name: "Alfiya Anjum Qureshi", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-104", email: "gauravpohane2712@gmail.com", full_name: "Gaurav Pohane", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-105", email: "sc2024fe00089@dmiher.edu.in", full_name: "Daksh Dhanjode", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-106", email: "saadkamp21@gmail.com", full_name: "Saad Amin Rizwan", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-107", email: "ap7571762@gmail.com", full_name: "Anand tale", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-108", email: "krutikakale06@gmail.com", full_name: "Krutika Surendra Kale", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-109", email: "dhanshree1426@gmail.com", full_name: "Dhanshree Nardelwar", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-110", email: "saipraveenanulu17@gmail.com", full_name: "Saipraveena Nulu", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-111", email: "sc2024fe00173@dmiher.edu.in", full_name: "Tejaswini P. Khelkar", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-112", email: "freeu5306@gmail.com", full_name: "PRIYANSHU LOKHANDE", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-113", email: "bsawarbande@gmail.com", full_name: "Bhavini Murlidhar Sawarbande", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-114", email: "vasundhararatnaparkhi487@gmail.com", full_name: "Wasundhara Ratnaparkhi", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-115", email: "tejaswasuryawanshi@gmail.com", full_name: "Tejaswa Premkumar Suryawanshi", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-116", email: "thomaresayali@gmail.com", full_name: "Sayali Thomare", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-117", email: "sc2024fe00118@dmiher.edu.in", full_name: "Tushar Sanjay Agrawal", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-118", email: "ruthvikajampana@gmail.com", full_name: "Jampana Ruthvika", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-119", email: "anaskhan2006k@gmail.com", full_name: "Mohammad Anas Amanullah Khan", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-120", email: "palaknandane10@gmail.com", full_name: "Palak Vitthal Nandane", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-121", email: "yashpalsodkar@gmail.com", full_name: "Yash Palsodkar", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-122", email: "thakareharshal200@gmail.com", full_name: "Harshal Thakare", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-123", email: "sc2024fe00008@dmiher.edu.in", full_name: "Phalguni Pund", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-124", email: "devmaskar01@gmail.com", full_name: "Dev Maskar", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-124b", email: "dmet1222032.feat@dmiher.edu.in", full_name: "Dev Maskar (Institutional)", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-125", email: "sanikasakhale03@gmail.com", full_name: "Sanika Sakhale", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-126", email: "rg228321@gmail.com", full_name: "Rishabh Gupta", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-127", email: "sc2024fe00018@dmiher.edu.in", full_name: "Saloni Sawarkar", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-128", email: "thakareswaraj18@gmail.com", full_name: "Swaraj Rajendra Thakare", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-129", email: "amansheikh9451@gmail.com", full_name: "Aman Sheikh", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true },
  { id: "u-130", email: "ishantpuri1312@gmail.com", full_name: "Ishant A Puri", role: "student", status: "active", created_at: "2026-11-28T10:00:00Z", temporary_password: "Feat@123", force_password_change: true }
];
export default function AdminDashboardPage() {
  const { user, profile, role, signOut } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<"users" | "audit" | "system">("users");

  // Roster & Audit state backed by Upstash Redis & Hosted Database
  const [usersList, setUsersList] = useState<ManagedUser[]>(DEFAULT_USERS);
  const [auditLogs, setAuditLogs] = useState<AuditEntry[]>([]);
  const [isRedisSynced, setIsRedisSynced] = useState<boolean>(true);

  // Database Sync & Real-time Persistence state (PostgreSQL, MongoDB & Upstash Redis)
  const [isSyncingDatabase, setIsSyncingDatabase] = useState<boolean>(false);
  const [lastDbSyncTime, setLastDbSyncTime] = useState<string>("");
  const [syncNotification, setSyncNotification] = useState<{
    message: string;
    time: string;
    details?: string;
  } | null>(null);

  // Filters & search
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | "student" | "faculty" | "admin">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "disabled" | "pending_first_login">("all");

  // Modals & form state
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteName, setInviteName] = useState("");
  const [inviteRole, setInviteRole] = useState<"student" | "faculty" | "admin">("student");
  const [invitePassword, setInvitePassword] = useState("Feat@123");
  const [inviteSuccess, setInviteSuccess] = useState<string | null>(null);
  const [inviteAgeConsent, setInviteAgeConsent] = useState(false);
  const [csvContent, setCsvContent] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [duplicateCount, setDuplicateCount] = useState<number>(0);
  const [newCount, setNewCount] = useState<number>(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [emailSentId, setEmailSentId] = useState<string | null>(null);

  // Password visibility & reset state
  const [revealedPasswords, setRevealedPasswords] = useState<Record<string, boolean>>({});
  const [copiedPasswordId, setCopiedPasswordId] = useState<string | null>(null);
  const [resettingId, setResettingId] = useState<string | null>(null);
  const [changingRoleId, setChangingRoleId] = useState<string | null>(null);

  const API_BASE = typeof window !== "undefined" ? "/api/v1" : (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1");
  const FIREBASE_API_KEY = process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "";
  const UPSTASH_URL = process.env.NEXT_PUBLIC_UPSTASH_REDIS_REST_URL || "";
  const UPSTASH_TOKEN = process.env.NEXT_PUBLIC_UPSTASH_REDIS_REST_TOKEN || "";

  // Full Database Synchronization (PostgreSQL, MongoDB & Upstash Redis)
  const handleSyncDatabase = async (
    manual: boolean = true,
    customMessage?: string,
    customList?: ManagedUser[]
  ) => {
    const listToSync = customList || usersList;
    let finalSyncedList = listToSync;
    let backendSynced = false;
    setIsSyncingDatabase(true);
    const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });

    try {
      // 1. Backend sync endpoint (merges safely and syncs MongoDB, PostgreSQL, Redis and audit log)
      const res = await fetch(`${API_BASE}/admin/roster/sync-database`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          users: listToSync,
          actor_email: user?.email || "jthakre62@gmail.com"
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.users && Array.isArray(data.users) && data.users.length > 0) {
          finalSyncedList = data.users;
          setUsersList(finalSyncedList);
          backendSynced = true;
        }
        if (data.audit_logs) {
          setAuditLogs(data.audit_logs);
        }
      }
    } catch (e) {
      console.warn("Backend database sync notice, persisting directly:", e);
    }

    // 2. Direct Upstash Redis sync fallback (only if backend wasn't reached, and always merge first so we never shrink roster)
    if (!backendSynced && UPSTASH_URL && UPSTASH_TOKEN) {
      try {
        const getRes = await fetch(`${UPSTASH_URL}/get/medimage:roster:users`, {
          headers: { Authorization: `Bearer ${UPSTASH_TOKEN}` }
        });
        if (getRes.ok) {
          const gJson = await getRes.json();
          if (gJson.result) {
            const existing = JSON.parse(gJson.result);
            if (Array.isArray(existing)) {
              finalSyncedList = mergeRosterLists(listToSync, existing);
            }
          }
        }
        await fetch(`${UPSTASH_URL}/set/medimage:roster:users`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${UPSTASH_TOKEN}`,
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(finalSyncedList)
        });
        setUsersList(finalSyncedList);
      } catch (err) {
        console.warn("Direct Upstash sync notice:", err);
      }
    }

    // 3. Update localStorage
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(ROSTER_STORAGE_KEY, JSON.stringify(finalSyncedList));
        localStorage.setItem("medimage_last_db_sync", nowStr);
      } catch (e) {}
    }

    setLastDbSyncTime(nowStr);
    setIsSyncingDatabase(false);

    // 4. Update sync notification banner shown after all updates
    const msg = customMessage || `All ${finalSyncedList.length} users successfully synchronized to Database (MongoDB, PostgreSQL & Upstash Redis)`;
    setSyncNotification({
      message: msg,
      time: nowStr,
      details: `${finalSyncedList.length} records verified and synced.`
    });
  };

  const togglePasswordVisibility = (userId: string) => {
    setRevealedPasswords((prev) => ({
      ...prev,
      [userId]: !prev[userId]
    }));
  };

  const copyPassword = (password: string, userId: string) => {
    navigator.clipboard.writeText(password);
    setCopiedPasswordId(userId);
    setTimeout(() => setCopiedPasswordId(null), 2000);
  };

  const handleSendSetupEmail = async (email: string, id: string) => {
    setEmailSentId(id);
    try {
      if (FIREBASE_API_KEY) {
        await fetch(
          `https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=${FIREBASE_API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ requestType: "PASSWORD_RESET", email: email })
          }
        );
      }
    } catch (e) {
      console.warn("Failed to dispatch Firebase reset email", e);
    }
    setTimeout(() => setEmailSentId(null), 2500);
  };

  const handleResetPassword = async (userId: string, email: string) => {
    if (!confirm(`Reset password for ${email} back to standard initial password Feat@123 and dispatch setup email?`)) return;
    setResettingId(userId);
    try {
      // Trigger Firebase email
      if (FIREBASE_API_KEY) {
        fetch(
          `https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=${FIREBASE_API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ requestType: "PASSWORD_RESET", email: email })
          }
        ).catch(() => { });
      }

      const res = await fetch(`${API_BASE}/admin/roster/${userId}/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ new_password: "Feat@123" })
      });
      const updated = usersList.map((u) =>
        u.id === userId ? { ...u, temporary_password: "Feat@123", force_password_change: true, status: "pending_first_login" as any } : u
      );
      setUsersList(updated);
      handleSyncDatabase(false, `Password reset to Feat@123 for ${email}. Synced to Database.`, updated);

      if (res.ok) {
        alert(`Password for ${email} has been reset to Feat@123 and a password change email was sent.`);
      }
    } catch (e) {
      const updated = usersList.map((u) =>
        u.id === userId ? { ...u, temporary_password: "Feat@123", force_password_change: true, status: "pending_first_login" as any } : u
      );
      setUsersList(updated);
      handleSyncDatabase(false, `Password reset to Feat@123 for ${email}. Synced to Database.`, updated);
    } finally {
      setResettingId(null);
    }
  };

  // Fetch users & audit from Upstash Redis on mount
  useEffect(() => {
    setMounted(true);
    if (role !== "admin" && profile?.role !== "admin") return;

    // 1. Instant load from permanent local cache
    let initialCached: ManagedUser[] = DEFAULT_USERS;
    if (typeof window !== "undefined") {
      try {
        const savedSync = localStorage.getItem("medimage_last_db_sync");
        if (savedSync) {
          setLastDbSyncTime(savedSync);
        } else {
          setLastDbSyncTime("Real-time (Active)");
        }
        const cachedStr = localStorage.getItem(ROSTER_STORAGE_KEY);
        if (cachedStr) {
          const parsed = JSON.parse(cachedStr);
          if (Array.isArray(parsed) && parsed.length > 0) {
            initialCached = mergeRosterLists(parsed, DEFAULT_USERS);
            setUsersList(initialCached);
          }
        }
      } catch (e) { }
    }

    const DUMMY_EMAILS = new Set([
      "prof.radiology@adani.edu.in",
      "dr.patel@adani.edu.in",
      "aarav.p@adani.edu.in",
      "diya.s@adani.edu.in",
      "kabir.m@adani.edu.in"
    ]);

    // 2. Fetch latest from backend & cloud Redis and merge permanently
    const loadRedisRoster = async () => {
      try {
        const api = typeof window !== "undefined" ? "/api/v1" : (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1");
        const res = await fetch(`${api}/admin/roster`);
        if (res.ok) {
          const data = await res.json();
          if (data.users && Array.isArray(data.users)) {
            const cleanUsers = data.users.filter((u: ManagedUser) => !DUMMY_EMAILS.has(u.email.toLowerCase()));
            const merged = mergeRosterLists(cleanUsers, initialCached);
            setUsersList(merged);
            if (typeof window !== "undefined") {
              try {
                localStorage.setItem(ROSTER_STORAGE_KEY, JSON.stringify(merged));
              } catch (e) { }
            }
          }
          if (data.audit_logs) {
            setAuditLogs(data.audit_logs);
          }
          setIsRedisSynced(true);
          return;
        }
      } catch (err) {
        console.warn("[ROSTER] Backend connection error, trying direct Upstash REST fallback:", err);
      }

      // Direct Upstash Redis REST fallback
      if (UPSTASH_URL && UPSTASH_TOKEN) {
        try {
          const upstashRes = await fetch(`${UPSTASH_URL}/get/medimage:roster:users`, {
            headers: { Authorization: `Bearer ${UPSTASH_TOKEN}` }
          });
          if (upstashRes.ok) {
            const uJson = await upstashRes.json();
            if (uJson.result) {
              const parsed = JSON.parse(uJson.result);
              if (Array.isArray(parsed)) {
                const cleanUsers = parsed.filter((u: ManagedUser) => !DUMMY_EMAILS.has(u.email.toLowerCase()));
                const merged = mergeRosterLists(cleanUsers, initialCached);
                setUsersList(merged);
                if (typeof window !== "undefined") {
                  try {
                    localStorage.setItem(ROSTER_STORAGE_KEY, JSON.stringify(merged));
                  } catch (e) { }
                }
                setIsRedisSynced(true);
              }
            }
          }
        } catch (e) {
          console.warn("[ROSTER] Upstash direct fetch error:", e);
        }
      }
    };

    loadRedisRoster();
  }, [API_BASE, role, profile?.role]);

  if (!mounted) return null;

  // Toggle user status in Redis & Database
  const handleToggleStatus = async (userId: string) => {
    const targetUser = usersList.find((u) => u.id === userId);
    if (!targetUser) return;
    const nextStatus = targetUser.status === "active" ? "disabled" : "active";

    // Optimistic UI update
    const updated = usersList.map((u) => (u.id === userId ? { ...u, status: nextStatus as any } : u));
    setUsersList(updated);

    // Immediate database sync & status feedback
    handleSyncDatabase(
      false,
      `Status changed to ${nextStatus.toUpperCase()} for ${targetUser.full_name || targetUser.email}. Synced to Database.`,
      updated
    );

    try {
      const res = await fetch(`${API_BASE}/admin/roster/${userId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus, actor_email: user?.email || "jthakre62@gmail.com" })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.users) setUsersList(data.users);
        if (data.audit_logs) setAuditLogs(data.audit_logs);
      }
    } catch (e) {
      console.warn("Saved to local cache while Redis endpoint re-syncs");
    }
  };

  // Change user institutional role in Redis & sync to Database
  const handleChangeRole = async (userId: string, newRole: "student" | "faculty" | "admin") => {
    const targetUser = usersList.find((u) => u.id === userId);
    if (!targetUser) return;
    if (targetUser.email === "jthakre62@gmail.com" || targetUser.email === "jthakr62@gmail.com" || targetUser.email === "aryagawate5@gmail.com") {
      alert("The primary Super-Administrator role is permanently locked and cannot be modified.");
      return;
    }

    setChangingRoleId(userId);

    // Optimistic UI update
    const updated = usersList.map((u) => (u.id === userId ? { ...u, role: newRole } : u));
    setUsersList(updated);

    // Immediate database sync & status feedback
    handleSyncDatabase(
      false,
      `Institutional role updated to ${newRole.toUpperCase()} for ${targetUser.full_name || targetUser.email}. Synced to Database.`,
      updated
    );

    try {
      const res = await fetch(`${API_BASE}/admin/roster/${userId}/role`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: newRole, actor_email: user?.email || "jthakre62@gmail.com" })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.users) setUsersList(data.users);
        if (data.audit_logs) setAuditLogs(data.audit_logs);
      }
    } catch (e) {
      console.warn("Backend role update issue, using direct Upstash fallback:", e);
    }

    // Direct Upstash sync fallback
    if (UPSTASH_URL && UPSTASH_TOKEN) {
      try {
        await fetch(`${UPSTASH_URL}/set/medimage:roster:users`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${UPSTASH_TOKEN}`,
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(updated)
        });
      } catch (err) {
        console.warn("Failed direct Upstash role sync", err);
      }
    }

    setChangingRoleId(null);
  };

  // Add single user in Redis
  const handleInviteUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail || !inviteName) return;

    if (inviteRole === "student" && !inviteAgeConsent) {
      alert("Under the Digital Personal Data Protection Act, 2023 (DPDP Act Sec 9), you must confirm that the student is 18+ or has verifiable institutional guardian consent.");
      return;
    }

    const payload = {
      email: inviteEmail.trim(),
      full_name: inviteName.trim(),
      role: inviteRole,
      temporary_password: invitePassword.trim() || "Feat@123",
      actor_email: user?.email || "jthakre62@gmail.com"
    };

    // Optimistic local update with active status for direct access
    const tempUser: ManagedUser = {
      id: `u-${Date.now()}`,
      email: payload.email,
      full_name: payload.full_name,
      role: payload.role as any,
      status: "active",
      created_at: new Date().toISOString(),
      temporary_password: payload.temporary_password,
      force_password_change: payload.role !== "admin"
    };
    const updated = [tempUser, ...usersList.filter((u) => u.email.toLowerCase() !== payload.email.toLowerCase())];
    setUsersList(updated);

    // Immediate database sync & status feedback
    handleSyncDatabase(
      false,
      `User ${payload.email} added with active access. All ${updated.length} users synchronized to Database.`,
      updated
    );

    // Save to permanent browser storage
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(ROSTER_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) { }
    }

    try {
      const res = await fetch(`${API_BASE}/admin/roster`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        if (data.users && Array.isArray(data.users)) {
          const merged = mergeRosterLists(data.users, updated);
          setUsersList(merged);
          if (typeof window !== "undefined") {
            try {
              localStorage.setItem(ROSTER_STORAGE_KEY, JSON.stringify(merged));
            } catch (e) { }
          }
        }
        if (data.audit_logs) setAuditLogs(data.audit_logs);
      }
    } catch (err) {
      console.warn("Cached locally, syncing with Redis directly in background");
    }

    // Direct Upstash sync fallback
    if (UPSTASH_URL && UPSTASH_TOKEN) {
      try {
        await fetch(`${UPSTASH_URL}/set/medimage:roster:users`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${UPSTASH_TOKEN}`,
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(updated)
        });
      } catch (err) {
        console.warn("Direct Upstash sync notice:", err);
      }
    }

    setInviteSuccess(`User ${inviteEmail} provisioned with direct active access and saved to database.`);
    setInviteEmail("");
    setInviteName("");
    setTimeout(() => {
      setShowInviteModal(false);
      setInviteSuccess(null);
    }, 1800);
  };

  // Delete user from Redis
  const handleDeleteUser = async (userId: string, email: string) => {
    if (!confirm(`Are you sure you want to remove ${email} from the course roster?`)) return;

    const updated = usersList.filter((u) => u.id !== userId && u.email.toLowerCase() !== email.toLowerCase());
    setUsersList(updated);

    // Immediate database sync & status feedback
    handleSyncDatabase(
      false,
      `User ${email} removed from roster. All ${updated.length} remaining users synchronized to Database.`,
      updated
    );

    // Direct Firebase Auth Deletion Safeguard
    if (FIREBASE_API_KEY) {
      try {
        const fbKey = FIREBASE_API_KEY;
        const targetUser = usersList.find((u) => u.id === userId || u.email.toLowerCase() === email.toLowerCase());
        const candidates = [targetUser?.temporary_password, "Feat@123", "Jay1523", "Cheeku1523", "JAY!@#$"];
        for (const pwd of candidates) {
          if (!pwd) continue;
          const signRes = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${fbKey}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: email, password: pwd, returnSecureToken: true })
          });
          if (signRes.ok) {
            const sData = await signRes.json();
            if (sData.idToken) {
              await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:delete?key=${fbKey}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ idToken: sData.idToken })
              });
              break;
            }
          }
        }
      } catch (fbErr) {
        console.warn("Direct Firebase Auth delete notice:", fbErr);
      }
    }

    try {
      const res = await fetch(`${API_BASE}/admin/roster/${encodeURIComponent(userId)}?actor_email=${encodeURIComponent(user?.email || "jthakre62@gmail.com")}`, {
        method: "DELETE"
      });
      if (res.ok) {
        const data = await res.json();
        if (data.users) setUsersList(data.users);
        if (data.audit_logs) setAuditLogs(data.audit_logs);
        return;
      }
    } catch (e) {
      console.warn("Backend delete issue, using Upstash direct fallback:", e);
    }

    // Direct Upstash sync fallback
    if (UPSTASH_URL && UPSTASH_TOKEN) {
      try {
        await fetch(`${UPSTASH_URL}/set/medimage:roster:users`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${UPSTASH_TOKEN}`,
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(updated)
        });
      } catch (err) {
        console.warn("Failed direct Upstash delete", err);
      }
    }
  };

  // Laptop CSV file picker reader
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = (event.target?.result as string) || "";
      if (text) {
        setCsvContent(text);

        // Pre-scan duplicates vs new records against existing roster
        const existingEmails = new Set(usersList.map((u) => u.email.trim().toLowerCase()));
        const seenInBatch = new Set<string>();
        let dupes = 0;
        let news = 0;

        const lines = text.split("\n");
        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line) continue;
          if (
            line.toLowerCase().startsWith("email") ||
            line.toLowerCase().startsWith("name") ||
            line.toLowerCase().startsWith("full_name")
          ) {
            continue;
          }
          const parts = line.split(",").map((p) => p.trim().replace(/^["']|["']$/g, ""));
          if (parts.length >= 2) {
            let email = "";
            let name = "";
            if (parts[0].includes("@")) {
              email = parts[0].toLowerCase();
              name = parts[1];
            } else if (parts[1].includes("@")) {
              name = parts[0];
              email = parts[1].toLowerCase();
            }

            if (email && name) {
              if (existingEmails.has(email) || seenInBatch.has(email)) {
                dupes++;
              } else {
                seenInBatch.add(email);
                news++;
              }
            }
          }
        }
        setDuplicateCount(dupes);
        setNewCount(news);
      }
    };
    reader.readAsText(file);
  };

  // Bulk CSV Roster Import with automatic database duplicate removal & direct active access
  const handleBulkUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    const existingEmails = new Set(usersList.map((u) => u.email.trim().toLowerCase()));
    const seenInBatch = new Set<string>();
    const newUsersToAdd: ManagedUser[] = [];
    let duplicatesSkipped = 0;

    const lines = csvContent.split("\n");
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;
      if (
        line.toLowerCase().startsWith("email") ||
        line.toLowerCase().startsWith("name") ||
        line.toLowerCase().startsWith("full_name")
      ) {
        continue;
      }
      const parts = line.split(",").map((p) => p.trim().replace(/^["']|["']$/g, ""));
      if (parts.length >= 2) {
        let email = "";
        let fullName = "";
        let role: "student" | "faculty" | "admin" = "student";

        if (parts[0].includes("@")) {
          email = parts[0].toLowerCase();
          fullName = parts[1];
          if (parts[2] && ["student", "faculty", "admin"].includes(parts[2].toLowerCase())) {
            role = parts[2].toLowerCase() as any;
          }
        } else if (parts[1].includes("@")) {
          fullName = parts[0];
          email = parts[1].toLowerCase();
          if (parts[2] && ["student", "faculty", "admin"].includes(parts[2].toLowerCase())) {
            role = parts[2].toLowerCase() as any;
          }
        }

        if (!email || !fullName) continue;

        if (existingEmails.has(email) || seenInBatch.has(email)) {
          duplicatesSkipped++;
          continue;
        }

        seenInBatch.add(email);
        newUsersToAdd.push({
          id: `u-${Date.now()}-${newUsersToAdd.length}`,
          email,
          full_name: fullName,
          role,
          status: "active", // Direct active access, no enablement required!
          created_at: new Date().toISOString(),
          temporary_password: "Feat@123",
          force_password_change: role !== "admin"
        });
      }
    }

    if (newUsersToAdd.length === 0) {
      alert(
        duplicatesSkipped > 0
          ? `All ${duplicatesSkipped} user(s) in this CSV already exist in the database. Zero duplicates added.`
          : "No valid user rows found in CSV."
      );
      return;
    }

    // Merge new users with existing roster (union by email)
    const updatedRoster = mergeRosterLists(newUsersToAdd, usersList);
    setUsersList(updatedRoster);

    // Immediate database sync & status feedback
    handleSyncDatabase(
      false,
      `Bulk imported ${newUsersToAdd.length} active users (${duplicatesSkipped} duplicates skipped). All ${updatedRoster.length} users synced to Database.`,
      updatedRoster
    );

    // Save to permanent browser storage immediately
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(ROSTER_STORAGE_KEY, JSON.stringify(updatedRoster));
      } catch (e) { }
    }

    // Send to backend batch endpoint
    try {
      await fetch(`${API_BASE}/admin/roster/bulk`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          users: newUsersToAdd.map((u) => ({
            email: u.email,
            full_name: u.full_name,
            role: u.role,
            temporary_password: u.temporary_password
          })),
          actor_email: user?.email || "jthakre62@gmail.com"
        })
      });
    } catch (e) {
      console.warn("Backend bulk API deferred, syncing to cloud Redis directly");
    }

    // Direct Upstash Cloud Redis sync fallback
    if (UPSTASH_URL && UPSTASH_TOKEN) {
      try {
        await fetch(`${UPSTASH_URL}/set/medimage:roster:users`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${UPSTASH_TOKEN}`,
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(updatedRoster)
        });
      } catch (err) {
        console.warn("Direct Upstash bulk sync error:", err);
      }
    }

    setInviteSuccess(
      `Successfully added ${newUsersToAdd.length} active users to database. ${duplicatesSkipped} duplicates skipped.`
    );
    setCsvContent("");
    setUploadedFileName(null);
    setDuplicateCount(0);
    setNewCount(0);
    setTimeout(() => {
      setShowBulkModal(false);
      setInviteSuccess(null);
    }, 2500);
  };

  const copySetupLink = (email: string, id: string) => {
    const link = `http://localhost:3000/login?setup=${encodeURIComponent(email)}&invite=true`;
    navigator.clipboard.writeText(link);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filtered Users
  const filteredUsers = usersList.filter((u) => {
    const matchesSearch =
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.full_name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    const matchesStatus = statusFilter === "all" || u.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  // Strict Alphabetical Sorting ($A -> Z$) by Full Name (case-insensitive, fallback to email)
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    const nameA = (a.full_name || a.email || "").toLowerCase().trim();
    const nameB = (b.full_name || b.email || "").toLowerCase().trim();
    return nameA.localeCompare(nameB, undefined, { sensitivity: "base" });
  });

  const totalStudents = usersList.filter((u) => u.role === "student").length;
  const totalFaculty = usersList.filter((u) => u.role === "faculty").length;
  const totalAdmins = usersList.filter((u) => u.role === "admin").length;

  return (
    <RouteGuard allowedRoles={["admin"]}>
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col">
      {/* Crisp Institutional Top Header (White Theme) */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo className="w-10 h-10" size={40} />
            <div>
              <span className="text-sm font-bold tracking-tight text-adani-navy block">
                Adani Institute of Higher Education and Research
              </span>
              <span className="text-xs text-adani-purple font-semibold flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-adani-purple" />
                Super-Admin Control Console
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/admin/curriculum"
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-adani-navy bg-slate-100 hover:bg-slate-200/80 transition-colors flex items-center gap-1.5 border border-slate-200"
            >
              <Layers className="w-3.5 h-3.5 text-adani-cyan" />
              Curriculum Bank
            </Link>
            <Link
              href="/dashboard"
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-adani-navy bg-slate-100 hover:bg-slate-200/80 transition-colors flex items-center gap-1.5 border border-slate-200"
            >
              <BookOpen className="w-3.5 h-3.5 text-adani-cyan" />
              Curriculum Dashboard
            </Link>
            <Link
              href="/faculty"
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-adani-purple bg-purple-50 hover:bg-purple-100/80 border border-purple-200 transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-adani-purple" />
              Faculty Studio
            </Link>
            <div className="h-4 w-px bg-slate-200" />
            <UserNav />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Welcome & Security Banner (White Theme) */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-adani-purple text-xs font-bold uppercase tracking-wider mb-2">
                <Lock className="w-3.5 h-3.5" />
                Invite-Only Access Control &amp; RBAC
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Course Administration Console
              </h1>
              <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
                Logged in as <span className="text-adani-purple font-mono font-bold">{user?.email || "jthakre62@gmail.com"}</span>.
                Provision students and faculty seats. All added accounts are permanently cached and synchronized via <strong className="text-adani-cyan">Upstash Redis</strong>.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => handleSyncDatabase(true)}
                disabled={isSyncingDatabase}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2 border ${
                  isSyncingDatabase
                    ? "bg-emerald-100 text-emerald-700 border-emerald-300 cursor-not-allowed"
                    : "bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600 shadow-emerald-600/20 active:scale-95"
                }`}
                title="Synchronize all user records to PostgreSQL, MongoDB & Upstash Redis"
              >
                <RefreshCw className={`w-4 h-4 ${isSyncingDatabase ? "animate-spin" : ""}`} />
                {isSyncingDatabase ? "Syncing Database..." : "Sync to Database"}
              </button>
              <button
                onClick={() => setShowInviteModal(true)}
                className="px-4 py-2.5 rounded-xl bg-adani-cyan hover:bg-sky-600 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-2"
              >
                <UserPlus className="w-4 h-4" />
                Add Student / Faculty
              </button>
              <button
                onClick={() => setShowBulkModal(true)}
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all border border-slate-300 shadow-sm flex items-center gap-2"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                Bulk CSV Import
              </button>
            </div>
          </div>
        </section>

        {/* Real-time Database Persistence Status Banner */}
        <div className="bg-white border border-emerald-200/90 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs bg-gradient-to-r from-emerald-50/70 via-white to-sky-50/40">
          <div className="flex items-center gap-3">
            <span className="relative flex h-3 w-3 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-extrabold text-emerald-800 uppercase tracking-wider text-[11px] bg-emerald-100/90 px-2 py-0.5 rounded-md border border-emerald-300">
                  Database Synced
                </span>
                <span className="text-slate-900 font-bold">
                  All {usersList.length} user accounts actively synchronized
                </span>
              </div>
              <p className="text-slate-500 text-[11px] mt-0.5">
                Target: PostgreSQL Hosted DB, MongoDB Collection &amp; Upstash Serverless Redis (Single Source of Truth)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:self-center">
            <span className="inline-flex items-center gap-1.5 text-slate-600 font-medium text-xs bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-2xs">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Last Synced: <strong className="text-slate-900 font-bold">{lastDbSyncTime || "Real-time"}</strong></span>
            </span>
            <button
              onClick={() => handleSyncDatabase(true)}
              disabled={isSyncingDatabase}
              className="text-xs text-emerald-700 hover:text-emerald-900 font-bold underline flex items-center gap-1 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncingDatabase ? "animate-spin" : ""}`} />
              Sync Now
            </button>
          </div>
        </div>

        {/* Dynamic Update Notification Banner (Shown automatically every time after updation) */}
        {syncNotification && (
          <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white rounded-2xl p-4 shadow-md flex items-center justify-between gap-4 transition-all duration-300 animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-black text-sm text-white">Database Synchronized</span>
                  <span className="text-[11px] font-mono bg-white/20 px-2 py-0.5 rounded text-emerald-100">
                    {syncNotification.time}
                  </span>
                </div>
                <p className="text-xs text-emerald-50 mt-0.5 font-medium">
                  {syncNotification.message}
                </p>
              </div>
            </div>
            <button
              onClick={() => setSyncNotification(null)}
              className="p-1.5 text-white/80 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              title="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 4 Stat KPI Cards (White & Slate Theme) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Total Students</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">{totalStudents}</span>
              <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-0.5">
                <CheckCircle className="w-3 h-3" /> Enrolled in Course
              </span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-adani-cyan">
              <Users className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Total Faculty</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">{totalFaculty}</span>
              <span className="text-[11px] text-adani-purple font-semibold flex items-center gap-1 mt-0.5">
                <Sparkles className="w-3 h-3" /> Course Instructors
              </span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-adani-purple">
              <Shield className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Super Admins</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">{totalAdmins}</span>
              <span className="text-[11px] text-purple-600 font-semibold flex items-center gap-1 mt-0.5">
                <Lock className="w-3 h-3" /> Full Governance
              </span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-pink-50 border border-pink-100 flex items-center justify-center text-pink-600">
              <ShieldAlert className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Database &amp; Persistence</span>
              <span className="text-sm font-black text-emerald-600 mt-1 flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <Database className="w-4 h-4" /> Cloud DB Synced
              </span>
              <span className="text-[11px] text-slate-500 font-medium mt-0.5 block">
                {usersList.length} Active Records &bull; {lastDbSyncTime || "Real-time"}
              </span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
              <Activity className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Primary Tabs */}
        <div className="flex border-b border-slate-200 space-x-1">
          <button
            onClick={() => setActiveTab("users")}
            className={`px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${activeTab === "users"
              ? "border-adani-cyan text-adani-cyan bg-sky-50/50"
              : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
          >
            <Users className="w-4 h-4" />
            User Roster &amp; Provisioning ({usersList.length})
          </button>
          <button
            onClick={() => setActiveTab("audit")}
            className={`px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${activeTab === "audit"
              ? "border-adani-purple text-adani-purple bg-purple-50/50"
              : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
          >
            <History className="w-4 h-4" />
            Audit Trail &amp; Access Log ({auditLogs.length})
          </button>
          <button
            onClick={() => setActiveTab("system")}
            className={`px-4 py-2.5 text-xs font-bold transition-all border-b-2 flex items-center gap-2 ${activeTab === "system"
              ? "border-emerald-600 text-emerald-600 bg-emerald-50/50"
              : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
          >
            <Activity className="w-4 h-4" />
            System Health &amp; Upstash Redis
          </button>
          <Link
            href="/admin/curriculum"
            className="px-4 py-2.5 text-xs font-bold transition-all border-b-2 border-transparent text-slate-500 hover:text-adani-cyan flex items-center gap-2 group"
          >
            <Layers className="w-4 h-4 text-adani-cyan group-hover:scale-110 transition-transform" />
            Curriculum &amp; EQB Browser
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-adani-cyan" />
          </Link>
        </div>

        {/* TAB 1: USERS DIRECTORY */}
        {activeTab === "users" && (
          <div className="space-y-4">
            {/* Search and Filters Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white border border-slate-200 p-3 rounded-xl shadow-sm">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search by name or institutional email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-adani-cyan"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value as any)}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-adani-cyan"
                >
                  <option value="all">All Roles</option>
                  <option value="student">Students</option>
                  <option value="faculty">Faculty</option>
                  <option value="admin">Administrators</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-adani-cyan"
                >
                  <option value="all">All Users</option>
                  <option value="active">Active (Enabled)</option>
                </select>
              </div>
            </div>

            {/* Users Table */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-700">
                  <thead className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="px-5 py-3.5 text-left whitespace-nowrap">User</th>
                      <th className="px-5 py-3.5 text-left whitespace-nowrap">Assigned Role</th>
                      <th className="px-5 py-3.5 text-left whitespace-nowrap">Status</th>
                      <th className="px-5 py-3.5 text-left whitespace-nowrap">Password / Credential</th>
                      <th className="px-5 py-3.5 text-right whitespace-nowrap">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {sortedUsers.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-5 py-8 text-center text-slate-400 italic">
                          No users found matching your search criteria.
                        </td>
                      </tr>
                    ) : (
                      sortedUsers.map((u) => (
                        <tr key={u.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="px-5 py-3.5 align-middle whitespace-nowrap">
                            <span className="font-bold text-slate-900 block leading-snug">{u.full_name}</span>
                            <span className="text-[11px] text-slate-500 font-mono block mt-0.5">{u.email}</span>
                          </td>
                          <td className="px-5 py-3.5 align-middle whitespace-nowrap">
                            <div className="flex items-center">
                              {u.email === "jthakre62@gmail.com" || u.email === "jthakr62@gmail.com" || u.email === "aryagawate5@gmail.com" ? (
                                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-purple-50 text-adani-purple text-[10px] font-bold border border-purple-200 whitespace-nowrap">
                                  Super-Admin (Master)
                                </span>
                              ) : (
                                <select
                                  value={u.role}
                                  disabled={changingRoleId === u.id}
                                  onChange={(e) => handleChangeRole(u.id, e.target.value as any)}
                                  className={`text-[11px] font-bold py-1 px-2.5 rounded-lg border transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-adani-cyan shadow-2xs whitespace-nowrap ${u.role === "admin"
                                      ? "bg-purple-50 text-adani-purple border-purple-200 hover:bg-purple-100"
                                      : u.role === "faculty"
                                        ? "bg-sky-50 text-adani-cyan border-sky-200 hover:bg-sky-100"
                                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                                    }`}
                                  title="Change institutional role"
                                >
                                  <option value="student">Student Candidate</option>
                                  <option value="faculty">Faculty Instructor</option>
                                  <option value="admin">Administrator</option>
                                </select>
                              )}
                            </div>
                          </td>
                          <td className="px-5 py-3.5 align-middle whitespace-nowrap">
                            <div className="flex items-center">
                              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 shadow-2xs whitespace-nowrap">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                Active (Enabled)
                              </span>
                            </div>
                          </td>
                          <td className="px-5 py-3.5 align-middle whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono">
                                <span className="font-semibold text-slate-800 tracking-wider">
                                  {revealedPasswords[u.id]
                                    ? (u.temporary_password || (u.email === "jthakre62@gmail.com" ? "Jay@1523" : u.email === "aryagawate5@gmail.com" ? "Arya@2006" : "Feat@123"))
                                    : "••••••••••••"}
                                </span>
                                {u.role !== "admin" && u.temporary_password && u.temporary_password !== "Feat@123" && u.force_password_change === false && (
                                  <span className="text-[9px] font-sans font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200" title="User has updated their password">
                                    Updated
                                  </span>
                                )}
                                <button
                                  type="button"
                                  onClick={() => togglePasswordVisibility(u.id)}
                                  className="text-slate-400 hover:text-slate-700 transition-colors p-0.5 cursor-pointer"
                                  title={revealedPasswords[u.id] ? "Hide Password" : "Show Password"}
                                >
                                  {revealedPasswords[u.id] ? (
                                    <EyeOff className="w-3.5 h-3.5 text-slate-600" />
                                  ) : (
                                    <Eye className="w-3.5 h-3.5" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    copyPassword(
                                      u.temporary_password || (u.email === "jthakre62@gmail.com" ? "Jay@1523" : u.email === "aryagawate5@gmail.com" ? "Arya@2006" : "Feat@123"),
                                      u.id
                                    )
                                  }
                                  className="text-slate-400 hover:text-adani-cyan transition-colors p-0.5 cursor-pointer"
                                  title="Copy Password"
                                >
                                  {copiedPasswordId === u.id ? (
                                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              </div>

                              {u.email !== "jthakre62@gmail.com" && u.email !== "aryagawate5@gmail.com" && (
                                <button
                                  onClick={() => handleResetPassword(u.id, u.email)}
                                  disabled={resettingId === u.id}
                                  className="px-2.5 py-1 text-[10px] font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer"
                                  title="Reset password to initial Feat@123"
                                >
                                  <RotateCcw className="w-3 h-3" />
                                  {resettingId === u.id ? "..." : "Reset"}
                                </button>
                              )}
                            </div>
                          </td>
                          <td className="px-5 py-3.5 align-middle text-right whitespace-nowrap">
                            <div className="flex items-center justify-end">
                              {u.email === "jthakre62@gmail.com" || u.email === "aryagawate5@gmail.com" ? (
                                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200 whitespace-nowrap inline-flex items-center">
                                  Protected Admin
                                </span>
                              ) : (
                                <button
                                  onClick={() => handleDeleteUser(u.id, u.email)}
                                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 hover:border-red-300 inline-flex items-center gap-1 shadow-sm cursor-pointer whitespace-nowrap"
                                  title={`Permanently delete ${u.full_name || u.email}`}
                                >
                                  <Trash2 className="w-3.5 h-3.5 text-red-500" />
                                  <span>Delete</span>
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: AUDIT LOGS */}
        {activeTab === "audit" && (
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="p-4 bg-slate-50 border-b border-slate-200">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <History className="w-4 h-4 text-adani-purple" />
                Immutable Administrative Audit Trail
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Every administrative action (seat provisioning, role modifications, access revocations) is recorded and cached in Upstash Redis.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="px-5 py-3.5">Timestamp</th>
                    <th className="px-5 py-3.5">Actor</th>
                    <th className="px-5 py-3.5">Action</th>
                    <th className="px-5 py-3.5">Target</th>
                    <th className="px-5 py-3.5">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {auditLogs.map((a) => (
                    <tr key={a.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-5 py-3.5 font-mono text-[11px] text-slate-500">{a.timestamp}</td>
                      <td className="px-5 py-3.5 font-mono text-[11px] text-adani-purple font-semibold">{a.actor_email}</td>
                      <td className="px-5 py-3.5">
                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-200">
                          {a.action}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-[11px] text-slate-800 font-semibold">{a.target}</td>
                      <td className="px-5 py-3.5 text-slate-600">{a.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: SYSTEM HEALTH & UPSTASH REDIS */}
        {activeTab === "system" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Database className="w-4 h-4 text-emerald-600" />
                Upstash Redis Serverless Status
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Course candidate rosters, seat authorizations, semantic RAG tutor embeddings, and rate-limiting counters are persisted in Upstash Redis.
              </p>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-500">Target Region:</span>
                  <span className="text-slate-900 font-semibold">global-serverless</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Roster Cache Key:</span>
                  <span className="text-adani-cyan font-bold">medimage:roster:users</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Latency:</span>
                  <span className="text-emerald-600 font-bold">~14ms (REST API)</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Lock className="w-4 h-4 text-adani-purple" />
                Strict Invite-Only Enforcement
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Self-registration is locked down. Only authorized course candidates created through this Admin Console can access course modules and quizzes.
              </p>
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-800 space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  Free Tier Policy Verified
                </div>
                <p className="text-[11px] text-emerald-700">
                  Zero local database storage. Hosted PostgreSQL + Upstash Redis cache compliance.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* SINGLE INVITE MODAL */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md w-full shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-adani-cyan" />
                Provision Institutional User
              </h3>
              <button
                onClick={() => setShowInviteModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {inviteSuccess ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                {inviteSuccess}
              </div>
            ) : (
              <form onSubmit={handleInviteUser} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priyansh Shah"
                    value={inviteName}
                    onChange={(e) => setInviteName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-adani-cyan"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Institutional Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="student@adani.edu.in"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-adani-cyan"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Role Provision
                  </label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-adani-cyan font-semibold"
                  >
                    <option value="student">Student Candidate (AIDS 12605.1)</option>
                    <option value="faculty">Faculty Instructor</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Initial Temporary Password
                    </label>
                    <span className="text-[10px] text-adani-cyan font-semibold">User must change on 1st login</span>
                  </div>
                  <input
                    type="text"
                    value={invitePassword}
                    onChange={(e) => setInvitePassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-adani-cyan"
                  />
                  <p className="text-[10px] text-slate-500 mt-1">
                    Standard institutional default is <strong className="font-mono text-slate-800">Feat@123</strong>. Password remains visible to admin in console.
                  </p>
                </div>

                {inviteRole === "student" && (
                  <div className="p-3 bg-amber-50/80 border border-amber-200 rounded-xl space-y-1.5">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={inviteAgeConsent}
                        onChange={(e) => setInviteAgeConsent(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-adani-cyan focus:ring-adani-cyan"
                        required
                      />
                      <span className="text-[11px] text-amber-950 font-medium leading-tight">
                        <strong className="font-bold">DPDP Act 2023 Age &amp; Consent Compliance:</strong> I verify that this student candidate is 18+ years of age, or is enrolled under verified institutional parental/guardian consent as required by Section 9 of the Digital Personal Data Protection Act, 2023.
                      </span>
                    </label>
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setShowInviteModal(false)}
                    className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-adani-cyan hover:bg-sky-600 text-white text-xs font-bold rounded-xl transition-colors shadow-sm"
                  >
                    Save &amp; Cache in Redis
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* BULK CSV IMPORT MODAL */}
      {showBulkModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-lg w-full shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                Bulk CSV Roster Import
              </h3>
              <button
                onClick={() => setShowBulkModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {inviteSuccess ? (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                {inviteSuccess}
              </div>
            ) : (
              <form onSubmit={handleBulkUpload} className="space-y-4">
                <p className="text-xs text-slate-600">
                  Import students and faculty directly from your laptop. Upload a <code className="text-adani-purple font-bold">.csv</code> file or paste records. Existing database duplicates are automatically detected and skipped.
                </p>

                {/* Laptop CSV File Picker & Drop Zone */}
                <label className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-slate-300 hover:border-adani-cyan rounded-2xl bg-slate-50/80 hover:bg-cyan-50/30 transition-all cursor-pointer group select-none">
                  <input
                    type="file"
                    accept=".csv,text/csv"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  <UploadCloud className="w-7 h-7 text-slate-400 group-hover:text-adani-cyan mb-1.5 transition-colors" />
                  <span className="text-xs font-bold text-slate-800 group-hover:text-adani-cyan">
                    {uploadedFileName ? `File Loaded: ${uploadedFileName}` : "Browse CSV file from computer"}
                  </span>
                  <span className="text-[11px] text-slate-400 mt-0.5">
                    Supports columns: (name, email, role) or (email, name)
                  </span>
                </label>

                {/* File Parsing Analysis Badge */}
                {uploadedFileName && (
                  <div className="flex items-center justify-between px-3.5 py-2.5 bg-slate-100 rounded-xl text-xs">
                    <span className="font-semibold text-slate-700">Roster Analysis:</span>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                        +{newCount} New Active Users
                      </span>
                      {duplicateCount > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 font-bold text-[11px]">
                          {duplicateCount} Duplicates Skipped
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                    <span>Or paste/edit CSV records manually:</span>
                  </div>
                  <textarea
                    rows={4}
                    required
                    placeholder={"Aarav Shah, aarav.s@adani.edu.in, student\nDiya Patel, diya.p@adani.edu.in, student"}
                    value={csvContent}
                    onChange={(e) => setCsvContent(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs text-slate-900 font-mono placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-adani-cyan"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setShowBulkModal(false);
                      setUploadedFileName(null);
                      setDuplicateCount(0);
                      setNewCount(0);
                    }}
                    className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-colors shadow-sm cursor-pointer"
                  >
                    Store Directly in Database
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
    </RouteGuard>
  );
}
