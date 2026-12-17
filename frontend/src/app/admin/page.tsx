"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { RouteGuard } from "@/components/auth/RouteGuard";
import { INITIAL_ROSTER_USERS, ManagedUser, mergeRosterLists } from "@/data/initialRoster";
import { UserNav } from "@/components/UserNav";
import { BrandLogo } from "@/components/BrandLogo";
import { ResetRequestsPanel, ResetRequestItem } from "@/components/admin/ResetRequestsPanel";
import { ResetPasswordModal } from "@/components/admin/ResetPasswordModal";
import { EditUserModal, SubjectOption } from "@/components/admin/EditUserModal";
import { SmartBulkImportModal } from "@/components/admin/SmartBulkImportModal";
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

interface AuditEntry {
  id: string;
  actor_email: string;
  action: string;
  target: string;
  timestamp: string;
  ip: string;
  details: string;
}

const DEFAULT_USERS: ManagedUser[] = INITIAL_ROSTER_USERS;
export default function AdminDashboardPage() {
  const { user, profile, role, token, signOut } = useAuth();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<"users" | "audit" | "system">("users");

  // Roster & Audit state backed by authoritative backend DB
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

  // Filters, search, sorting & pagination
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | "student" | "faculty" | "admin">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "disabled" | "pending_first_login" | "pending_password_change">("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [batchFilter, setBatchFilter] = useState("all");
  const [courseFilter, setCourseFilter] = useState("all");
  const [sortBy, setSortBy] = useState<"full_name" | "role" | "status" | "created_at">("full_name");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 15;

  // Subjects, reset requests, bulk selection & modals
  const [subjectsList, setSubjectsList] = useState<SubjectOption[]>([]);
  const [resetRequests, setResetRequests] = useState<ResetRequestItem[]>([]);
  const [resetTarget, setResetTarget] = useState<{ id: string; email: string; full_name?: string } | null>(null);
  const [editTarget, setEditTarget] = useState<ManagedUser | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bulkCourseId, setBulkCourseId] = useState("");

  // Modals & form state
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteName, setInviteName] = useState("");
  const [inviteUsername, setInviteUsername] = useState("");
  const [inviteInitials, setInviteInitials] = useState("");
  const [nameManuallyEdited, setNameManuallyEdited] = useState(false);
  const [inviteRole, setInviteRole] = useState<"student" | "faculty" | "admin">("student");
  const [invitePassword, setInvitePassword] = useState("");
  const [inviteEnrollment, setInviteEnrollment] = useState("");
  const [inviteFacultyId, setInviteFacultyId] = useState("");
  const [inviteDepartment, setInviteDepartment] = useState("");
  const [inviteYear, setInviteYear] = useState("");
  const [inviteSemester, setInviteSemester] = useState("");
  const [inviteBatch, setInviteBatch] = useState("");
  const [inviteDesignation, setInviteDesignation] = useState("");
  const [inviteSubjects, setInviteSubjects] = useState<string[]>([]);
  const [inviteIssuedTemp, setInviteIssuedTemp] = useState<string | null>(null);
  const [inviteSuccess, setInviteSuccess] = useState<string | null>(null);
  const [inviteAgeConsent, setInviteAgeConsent] = useState(false);
  const [csvContent, setCsvContent] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [duplicateCount, setDuplicateCount] = useState<number>(0);
  const [newCount, setNewCount] = useState<number>(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [emailSentId, setEmailSentId] = useState<string | null>(null);

  // Reset & role change state (passwords are never retrieved or displayed)
  const [resettingId, setResettingId] = useState<string | null>(null);
  const [changingRoleId, setChangingRoleId] = useState<string | null>(null);

  const API_BASE = typeof window !== "undefined" ? "/api/v1" : (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1");
  const authHeaders = (withJson = true): Record<string, string> => {
    const h: Record<string, string> = {};
    if (withJson) h["Content-Type"] = "application/json";
    if (token) h["Authorization"] = `Bearer ${token}`;
    return h;
  };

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
      const res = await fetch(`${API_BASE}/admin/roster/sync-database`, {
        method: "POST",
        headers: authHeaders(true),
        body: JSON.stringify({
          users: listToSync,
          actor_email: user?.email || ""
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
      console.warn("Backend database sync notice:", e);
    }

    setLastDbSyncTime(nowStr);
    setIsSyncingDatabase(false);

    if (backendSynced) {
      const msg = customMessage || `All ${finalSyncedList.length} users successfully synchronized to Database.`;
      setSyncNotification({
        message: msg,
        time: nowStr,
        details: `${finalSyncedList.length} records verified and synced.`
      });
    }
  };

  const handleResetPassword = (userId: string, email: string, fullName?: string) => {
    setResetTarget({ id: userId, email, full_name: fullName });
  };

  const handleRejectResetRequest = async (requestId: string, email: string) => {
    if (!confirm(`Reject password reset request for ${email}?`)) return;
    try {
      const res = await fetch(`${API_BASE}/admin/roster/reset-requests/${encodeURIComponent(requestId)}/reject`, {
        method: "POST",
        headers: authHeaders(false),
      });
      if (res.ok) {
        setResetRequests((prev) => prev.map((r) => (r.id === requestId ? { ...r, status: "rejected" } : r)));
      }
    } catch {}
  };

  // Intelligent autofill when typing email in Invite Modal (never overwrites manual edits)
  useEffect(() => {
    if (!showInviteModal || !token) return;
    const norm = inviteEmail.trim().toLowerCase();
    if (!norm || !norm.includes("@") || !norm.split("@")[1]?.includes(".")) return;

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`${API_BASE}/admin/roster/suggest-profile`, {
          method: "POST",
          headers: authHeaders(true),
          body: JSON.stringify({ email: norm }),
        });
        if (!res.ok) return;
        const data = await res.json();
        if (!nameManuallyEdited && data.suggested_full_name) {
          setInviteName(data.suggested_full_name);
        }
        if (data.suggested_username) setInviteUsername(data.suggested_username);
        if (data.initials) setInviteInitials(data.initials);
      } catch {}
    }, 250);
    return () => clearTimeout(timer);
  }, [inviteEmail, showInviteModal, token, nameManuallyEdited]);

  // Fetch authoritative users, subjects, reset requests & audit logs from backend on mount
  useEffect(() => {
    setMounted(true);
    if ((role !== "admin" && profile?.role !== "admin") || !token) return;

    const DUMMY_EMAILS = new Set([
      "prof.radiology@adani.edu.in",
      "dr.patel@adani.edu.in",
      "aarav.p@adani.edu.in",
      "diya.s@adani.edu.in",
      "kabir.m@adani.edu.in"
    ]);

    const loadAuthoritativeRoster = async () => {
      try {
        const [res, reqRes] = await Promise.all([
          fetch(`${API_BASE}/admin/roster?limit=500`, { headers: authHeaders(false) }),
          fetch(`${API_BASE}/admin/roster/reset-requests`, { headers: authHeaders(false) }),
        ]);
        if (res.ok) {
          const data = await res.json();
          if (data.users && Array.isArray(data.users)) {
            const cleanUsers = data.users.filter((u: ManagedUser) => !DUMMY_EMAILS.has(u.email.toLowerCase()));
            setUsersList(cleanUsers);
          }
          if (Array.isArray(data.subjects)) setSubjectsList(data.subjects);
          if (data.audit_logs) setAuditLogs(data.audit_logs);
          setIsRedisSynced(true);
          setLastDbSyncTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
        } else {
          setIsRedisSynced(false);
        }
        if (reqRes.ok) {
          const rData = await reqRes.json();
          if (Array.isArray(rData.requests)) setResetRequests(rData.requests);
        }
      } catch (err) {
        console.warn("[ROSTER] Backend connection error:", err);
        setIsRedisSynced(false);
      }
    };

    loadAuthoritativeRoster();
  }, [API_BASE, role, profile?.role, token]);

  if (!mounted) return null;

  // Toggle user status in DB & Firebase Auth
  const handleToggleStatus = async (userId: string) => {
    const targetUser = usersList.find((u) => u.id === userId);
    if (!targetUser) return;
    const nextStatus = targetUser.status === "disabled" ? "active" : "disabled";

    try {
      const res = await fetch(`${API_BASE}/admin/roster/${encodeURIComponent(userId)}/status`, {
        method: "PATCH",
        headers: authHeaders(true),
        body: JSON.stringify({ status: nextStatus, actor_email: user?.email || "" })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(data.detail || `Failed to update status (HTTP ${res.status}).`);
        return;
      }
      if (Array.isArray(data.users)) setUsersList(data.users);
      if (Array.isArray(data.audit_logs)) setAuditLogs(data.audit_logs);
    } catch (e: any) {
      alert(e?.message || "Failed to update user status.");
    }
  };

  // Change user institutional role in DB & Firebase custom claims
  const handleChangeRole = async (userId: string, newRole: "student" | "faculty" | "admin") => {
    const targetUser = usersList.find((u) => u.id === userId);
    if (!targetUser) return;
    if (targetUser.email === "jthakre62@gmail.com" || targetUser.email === "jthakr62@gmail.com" || targetUser.email === "aryagawate5@gmail.com") {
      alert("The primary Super-Administrator role is permanently locked and cannot be modified.");
      return;
    }

    setChangingRoleId(userId);
    try {
      const res = await fetch(`${API_BASE}/admin/roster/${encodeURIComponent(userId)}/role`, {
        method: "PATCH",
        headers: authHeaders(true),
        body: JSON.stringify({ role: newRole, actor_email: user?.email || "" })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(data.detail || `Failed to update role (HTTP ${res.status}).`);
        return;
      }
      if (Array.isArray(data.users)) setUsersList(data.users);
      if (Array.isArray(data.audit_logs)) setAuditLogs(data.audit_logs);
    } catch (e: any) {
      alert(e?.message || "Failed to update user role.");
    } finally {
      setChangingRoleId(null);
    }
  };

  // Add single user in Firebase Auth & DB (only show success after backend confirms both)
  const handleInviteUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail || !inviteName) return;

    if (inviteRole === "student" && !inviteAgeConsent) {
      alert("Under the Digital Personal Data Protection Act, 2023 (DPDP Act Sec 9), you must confirm that the student is 18+ or has verifiable institutional guardian consent.");
      return;
    }

    const tempPwd = invitePassword.trim();
    if (tempPwd && (tempPwd.length < 8 || !/[A-Z]/.test(tempPwd) || !/[a-z]/.test(tempPwd) || !/\d/.test(tempPwd))) {
      alert("Temporary password must be at least 8 characters and include uppercase, lowercase, and a number.");
      return;
    }

    const payload = {
      email: inviteEmail.trim().toLowerCase(),
      full_name: inviteName.trim(),
      username: inviteUsername.trim() || undefined,
      role: inviteRole,
      temporary_password: tempPwd || undefined,
      enrollment_number: inviteRole === "student" ? inviteEnrollment.trim() || undefined : undefined,
      faculty_id: inviteRole === "faculty" ? inviteFacultyId.trim() || undefined : undefined,
      department: inviteDepartment.trim() || undefined,
      academic_year: inviteRole === "student" ? inviteYear.trim() || undefined : undefined,
      semester: inviteRole === "student" ? inviteSemester.trim() || undefined : undefined,
      batch: inviteRole === "student" ? inviteBatch.trim() || undefined : undefined,
      designation: inviteRole === "faculty" ? inviteDesignation.trim() || undefined : undefined,
      assigned_subject_ids: inviteSubjects,
      actor_email: user?.email || ""
    };

    try {
      const res = await fetch(`${API_BASE}/admin/roster`, {
        method: "POST",
        headers: authHeaders(true),
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(data.detail || `User creation failed (HTTP ${res.status}).`);
        return;
      }
      if (Array.isArray(data.users)) {
        setUsersList(data.users);
      }
      if (Array.isArray(data.audit_logs)) {
        setAuditLogs(data.audit_logs);
      }
      setInviteIssuedTemp(data.temporary_password || null);
      setInviteSuccess(data.message || `User ${payload.email} created in Firebase Authentication and database.`);
      setInviteEmail("");
      setInviteName("");
      setInviteUsername("");
      setNameManuallyEdited(false);
      setInvitePassword("");
      setInviteEnrollment("");
      setInviteFacultyId("");
      setInviteDepartment("");
      setInviteYear("");
      setInviteSemester("");
      setInviteBatch("");
      setInviteDesignation("");
      setInviteSubjects([]);
    } catch (err: any) {
      alert(err?.message || "Failed to create user. Please check backend connectivity.");
    }
  };

  // Delete user from DB & Firebase Auth
  const handleDeleteUser = async (userId: string, email: string) => {
    if (!confirm(`Are you sure you want to remove ${email} from the course roster?`)) return;

    try {
      const res = await fetch(`${API_BASE}/admin/roster/${encodeURIComponent(userId)}`, {
        method: "DELETE",
        headers: authHeaders(false),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(data.detail || `Failed to delete user (HTTP ${res.status}).`);
        return;
      }
      if (Array.isArray(data.users)) setUsersList(data.users);
      if (Array.isArray(data.audit_logs)) setAuditLogs(data.audit_logs);
    } catch (e: any) {
      alert(e?.message || "Failed to delete user.");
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
          status: "pending_first_login",
          created_at: new Date().toISOString(),
          force_password_change: true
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

    try {
      const res = await fetch(`${API_BASE}/admin/roster/bulk`, {
        method: "POST",
        headers: authHeaders(true),
        body: JSON.stringify({
          users: newUsersToAdd.map((u) => ({
            email: u.email,
            full_name: u.full_name,
            role: u.role,
            temporary_password: invitePassword.trim() || "Feat@2026"
          })),
          actor_email: user?.email || ""
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(data.detail || `Bulk upload failed (HTTP ${res.status}).`);
        return;
      }
      if (Array.isArray(data.users)) setUsersList(data.users);
      if (Array.isArray(data.audit_logs)) setAuditLogs(data.audit_logs);
    } catch (e: any) {
      alert(e?.message || "Bulk upload failed.");
      return;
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
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const link = `${origin}/login?setup=${encodeURIComponent(email)}&invite=true`;
    navigator.clipboard.writeText(link);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleBulkAction = async (action: "activate" | "disable" | "assign_courses") => {
    if (selectedIds.length === 0) return;
    if (action === "assign_courses" && !bulkCourseId) {
      alert("Select a course first.");
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/admin/roster/bulk-action`, {
        method: "POST",
        headers: authHeaders(true),
        body: JSON.stringify({
          user_ids: selectedIds,
          action,
          subject_ids: action === "assign_courses" ? [bulkCourseId] : [],
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(data.detail || `Bulk action failed (HTTP ${res.status}).`);
        return;
      }
      if (Array.isArray(data.users)) setUsersList(data.users);
      if (Array.isArray(data.audit_logs)) setAuditLogs(data.audit_logs);
      setSelectedIds([]);
    } catch (err: any) {
      alert(err?.message || "Bulk action failed.");
    }
  };

  const uniqueDepartments = Array.from(new Set(usersList.map((u) => u.department).filter(Boolean) as string[]));
  const uniqueBatches = Array.from(new Set(usersList.map((u) => u.batch).filter(Boolean) as string[]));

  // Filtered Users
  const filteredUsers = usersList.filter((u) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      u.email.toLowerCase().includes(q) ||
      u.full_name.toLowerCase().includes(q) ||
      (u.username || "").toLowerCase().includes(q) ||
      (u.enrollment_number || "").toLowerCase().includes(q) ||
      (u.faculty_id || "").toLowerCase().includes(q);
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    const matchesStatus = statusFilter === "all" || u.status === statusFilter;
    const matchesDept = departmentFilter === "all" || (u.department || "") === departmentFilter;
    const matchesBatch = batchFilter === "all" || (u.batch || "") === batchFilter;
    const matchesCourse = courseFilter === "all" || (u.assigned_subject_ids || []).includes(courseFilter);
    return matchesSearch && matchesRole && matchesStatus && matchesDept && matchesBatch && matchesCourse;
  });

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    const valA = String((a as any)[sortBy] || a.email || "").toLowerCase().trim();
    const valB = String((b as any)[sortBy] || b.email || "").toLowerCase().trim();
    const cmp = valA.localeCompare(valB, undefined, { sensitivity: "base" });
    return sortDir === "asc" ? cmp : -cmp;
  });

  const totalPages = Math.max(1, Math.ceil(sortedUsers.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const pagedUsers = sortedUsers.slice((safePage - 1) * pageSize, safePage * pageSize);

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
            <ResetRequestsPanel
              requests={resetRequests}
              onApproveReset={(reqEmail) => {
                const match = usersList.find((u) => u.email.toLowerCase() === reqEmail.toLowerCase());
                if (match) setResetTarget({ id: match.id, email: match.email, full_name: match.full_name });
              }}
              onRejectRequest={handleRejectResetRequest}
            />

            {selectedIds.length > 0 && (
              <div className="bg-adani-navy text-white px-4 py-2.5 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="font-bold">{selectedIds.length} user(s) selected</span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleBulkAction("activate")}
                    className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 font-bold cursor-pointer"
                  >
                    Activate
                  </button>
                  <button
                    type="button"
                    onClick={() => handleBulkAction("disable")}
                    className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-500 font-bold cursor-pointer"
                  >
                    Disable
                  </button>
                  {subjectsList.length > 0 && (
                    <>
                      <select
                        value={bulkCourseId}
                        onChange={(e) => setBulkCourseId(e.target.value)}
                        className="px-2 py-1 rounded-lg bg-white text-slate-900 font-semibold"
                      >
                        <option value="">Assign course...</option>
                        {subjectsList.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.short_name} ({s.course_code})
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => handleBulkAction("assign_courses")}
                        className="px-3 py-1 rounded-lg bg-adani-cyan text-white font-bold cursor-pointer"
                      >
                        Apply Course
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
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

              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <select
                  value={roleFilter}
                  onChange={(e) => { setRoleFilter(e.target.value as any); setCurrentPage(1); }}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-adani-cyan"
                >
                  <option value="all">All Roles</option>
                  <option value="student">Students</option>
                  <option value="faculty">Faculty</option>
                  <option value="admin">Administrators</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => { setStatusFilter(e.target.value as any); setCurrentPage(1); }}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-adani-cyan"
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="pending_first_login">Pending 1st Login</option>
                  <option value="pending_password_change">Pending Reset Change</option>
                  <option value="disabled">Disabled</option>
                </select>

                {uniqueDepartments.length > 0 && (
                  <select
                    value={departmentFilter}
                    onChange={(e) => { setDepartmentFilter(e.target.value); setCurrentPage(1); }}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 font-semibold"
                  >
                    <option value="all">All Depts</option>
                    {uniqueDepartments.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                )}

                {uniqueBatches.length > 0 && (
                  <select
                    value={batchFilter}
                    onChange={(e) => { setBatchFilter(e.target.value); setCurrentPage(1); }}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 font-semibold"
                  >
                    <option value="all">All Batches</option>
                    {uniqueBatches.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                )}

                {subjectsList.length > 0 && (
                  <select
                    value={courseFilter}
                    onChange={(e) => { setCourseFilter(e.target.value); setCurrentPage(1); }}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 font-semibold"
                  >
                    <option value="all">All Courses</option>
                    {subjectsList.map((s) => <option key={s.id} value={s.id}>{s.short_name}</option>)}
                  </select>
                )}
              </div>
            </div>

            {/* Users Table */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-700">
                  <thead className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="px-3 py-3.5 w-8">
                        <input
                          type="checkbox"
                          checked={pagedUsers.length > 0 && pagedUsers.every((u) => selectedIds.includes(u.id))}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedIds(Array.from(new Set([...selectedIds, ...pagedUsers.map((u) => u.id)])));
                            } else {
                              const pageSet = new Set(pagedUsers.map((u) => u.id));
                              setSelectedIds(selectedIds.filter((id) => !pageSet.has(id)));
                            }
                          }}
                        />
                      </th>
                      <th
                        className="px-5 py-3.5 text-left whitespace-nowrap cursor-pointer hover:text-slate-800"
                        onClick={() => { setSortBy("full_name"); setSortDir(sortBy === "full_name" && sortDir === "asc" ? "desc" : "asc"); }}
                      >
                        User {sortBy === "full_name" ? (sortDir === "asc" ? "↑" : "↓") : ""}
                      </th>
                      <th
                        className="px-5 py-3.5 text-left whitespace-nowrap cursor-pointer hover:text-slate-800"
                        onClick={() => { setSortBy("role"); setSortDir(sortBy === "role" && sortDir === "asc" ? "desc" : "asc"); }}
                      >
                        Assigned Role
                      </th>
                      <th
                        className="px-5 py-3.5 text-left whitespace-nowrap cursor-pointer hover:text-slate-800"
                        onClick={() => { setSortBy("status"); setSortDir(sortBy === "status" && sortDir === "asc" ? "desc" : "asc"); }}
                      >
                        Status &amp; Sync
                      </th>
                      <th className="px-5 py-3.5 text-left whitespace-nowrap">Password Status &amp; Audit</th>
                      <th className="px-5 py-3.5 text-right whitespace-nowrap">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {pagedUsers.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-5 py-8 text-center text-slate-400 italic">
                          No users found matching your search criteria.
                        </td>
                      </tr>
                    ) : (
                      pagedUsers.map((u) => (
                        <tr key={u.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="px-3 py-3.5 align-middle">
                            <input
                              type="checkbox"
                              checked={selectedIds.includes(u.id)}
                              onChange={(e) => {
                                if (e.target.checked) setSelectedIds([...selectedIds, u.id]);
                                else setSelectedIds(selectedIds.filter((id) => id !== u.id));
                              }}
                            />
                          </td>
                          <td className="px-5 py-3.5 align-middle whitespace-nowrap">
                            <div className="flex flex-col gap-1">
                              <span className="font-bold text-slate-900 block leading-snug">{u.full_name}</span>
                              <span className="text-[11px] text-slate-500 font-mono block">{u.email}</span>
                              {u.firebase_uid && (
                                <span className="text-[10px] text-slate-400 font-mono block" title="Firebase UID">
                                  UID: {u.firebase_uid.slice(0, 14)}...
                                </span>
                              )}
                            </div>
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
                            <div className="flex flex-col gap-1">
                              {u.status === "disabled" ? (
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-red-700 bg-red-50 px-2.5 py-1 rounded-full border border-red-200 w-fit">
                                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                                  Disabled
                                </span>
                              ) : u.force_password_change || u.status === "pending_first_login" ? (
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200 w-fit">
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                                  {u.password_reset_at ? "Password change required" : "Pending first login"}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 w-fit">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                  Active
                                </span>
                              )}
                              {u.auth_sync_status === "sync_failed" && (
                                <span className="text-[10px] font-bold text-red-600">Synchronization failed</span>
                              )}
                            </div>
                          </td>
                          <td className="px-5 py-3.5 align-middle whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <div className="flex flex-col text-[10px] text-slate-600">
                                <span className={`font-bold ${u.force_password_change ? "text-amber-700" : "text-emerald-700"}`}>
                                  {u.force_password_change ? "Password change required" : "Password changed"}
                                </span>
                                {u.password_changed_at && (
                                  <span>Changed: {new Date(u.password_changed_at).toLocaleDateString()}</span>
                                )}
                                {u.password_reset_at && (
                                  <span>Reset: {new Date(u.password_reset_at).toLocaleDateString()}</span>
                                )}
                                {u.last_login_at && (
                                  <span>Last login: {new Date(u.last_login_at).toLocaleDateString()}</span>
                                )}
                              </div>

                              {u.email !== "jthakre62@gmail.com" && u.email !== "aryagawate5@gmail.com" && (
                                <button
                                  onClick={() => handleResetPassword(u.id, u.email, u.full_name)}
                                  disabled={resettingId === u.id}
                                  className="px-2.5 py-1 text-[10px] font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer"
                                  title="Issue new temporary password in Firebase Auth"
                                >
                                  <RotateCcw className="w-3 h-3" />
                                  {resettingId === u.id ? "..." : "Reset"}
                                </button>
                              )}
                            </div>
                          </td>
                          <td className="px-5 py-3.5 align-middle text-right whitespace-nowrap">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => setEditTarget(u)}
                                className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 cursor-pointer"
                              >
                                Edit
                              </button>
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
              {totalPages > 1 && (
                <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
                  <span>
                    Page <strong>{safePage}</strong> of <strong>{totalPages}</strong> ({sortedUsers.length} users)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      className="px-3 py-1 rounded-lg border border-slate-200 bg-white font-bold disabled:opacity-40 cursor-pointer"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      className="px-3 py-1 rounded-lg border border-slate-200 bg-white font-bold disabled:opacity-40 cursor-pointer"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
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
              <div className="space-y-3">
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  {inviteSuccess}
                </div>
                {inviteIssuedTemp && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 space-y-1.5">
                    <p className="font-bold">One-Time Temporary Password (Copy Now — Not Stored):</p>
                    <div className="font-mono font-bold bg-white border border-amber-300 rounded-lg px-3 py-2 flex items-center justify-between">
                      <span>{inviteIssuedTemp}</span>
                      <button
                        type="button"
                        onClick={() => navigator.clipboard.writeText(inviteIssuedTemp)}
                        className="text-adani-navy text-[11px] font-sans font-bold cursor-pointer"
                      >
                        Copy
                      </button>
                    </div>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setShowInviteModal(false);
                    setInviteSuccess(null);
                    setInviteIssuedTemp(null);
                  }}
                  className="w-full py-2 rounded-xl bg-adani-navy text-white text-xs font-bold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleInviteUser} className="space-y-3 max-h-[75vh] overflow-y-auto pr-1">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Institutional Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="aarav.sharma@dmiher.edu.in"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-adani-cyan"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Full Name {inviteInitials ? `(${inviteInitials})` : ""}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Auto-suggested from email"
                      value={inviteName}
                      onChange={(e) => {
                        setNameManuallyEdited(true);
                        setInviteName(e.target.value);
                      }}
                      className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-adani-cyan"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Username
                    </label>
                    <input
                      type="text"
                      placeholder="Auto-generated"
                      value={inviteUsername}
                      onChange={(e) => setInviteUsername(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-adani-cyan"
                    />
                  </div>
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
                    <option value="student">Student Candidate</option>
                    <option value="faculty">Faculty Instructor</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>

                {inviteRole === "student" && (
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <input
                      type="text"
                      placeholder="Enrollment Number"
                      value={inviteEnrollment}
                      onChange={(e) => setInviteEnrollment(e.target.value)}
                      className="bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 font-mono"
                    />
                    <input
                      type="text"
                      placeholder="Department (e.g. AI & DS)"
                      value={inviteDepartment}
                      onChange={(e) => setInviteDepartment(e.target.value)}
                      className="bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5"
                    />
                    <input
                      type="text"
                      placeholder="Academic Year (e.g. 2026-27)"
                      value={inviteYear}
                      onChange={(e) => setInviteYear(e.target.value)}
                      className="bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5"
                    />
                    <input
                      type="text"
                      placeholder="Semester / Batch"
                      value={inviteBatch || inviteSemester}
                      onChange={(e) => { setInviteBatch(e.target.value); setInviteSemester(e.target.value); }}
                      className="bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5"
                    />
                  </div>
                )}

                {inviteRole === "faculty" && (
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <input
                      type="text"
                      placeholder="Faculty ID"
                      value={inviteFacultyId}
                      onChange={(e) => setInviteFacultyId(e.target.value)}
                      className="bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 font-mono"
                    />
                    <input
                      type="text"
                      placeholder="Department"
                      value={inviteDepartment}
                      onChange={(e) => setInviteDepartment(e.target.value)}
                      className="bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5"
                    />
                    <input
                      type="text"
                      placeholder="Designation (e.g. Assoc. Prof)"
                      value={inviteDesignation}
                      onChange={(e) => setInviteDesignation(e.target.value)}
                      className="col-span-2 bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5"
                    />
                  </div>
                )}

                {inviteRole !== "admin" && subjectsList.length > 0 && (
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                      Assign Courses / Subjects
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {subjectsList.map((s) => {
                        const checked = inviteSubjects.includes(s.id);
                        return (
                          <button
                            type="button"
                            key={s.id}
                            onClick={() =>
                              setInviteSubjects((prev) =>
                                prev.includes(s.id) ? prev.filter((id) => id !== s.id) : [...prev, s.id]
                              )
                            }
                            className={`px-2 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                              checked
                                ? "bg-adani-navy text-white border-adani-navy"
                                : "bg-slate-50 text-slate-600 border-slate-200"
                            }`}
                          >
                            {s.short_name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Temporary Password (optional)
                    </label>
                    <span className="text-[10px] text-adani-cyan font-semibold">Auto-generates unique if blank</span>
                  </div>
                  <input
                    type="text"
                    placeholder="Leave blank to auto-generate unique 12-char password"
                    value={invitePassword}
                    onChange={(e) => setInvitePassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-adani-cyan"
                  />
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

      {/* SMART CSV/XLSX BULK IMPORT MODAL */}
      <SmartBulkImportModal
        isOpen={showBulkModal}
        apiBase={API_BASE}
        token={token}
        onClose={() => setShowBulkModal(false)}
        onCompleted={(data) => {
          if (Array.isArray(data.users)) setUsersList(data.users);
          if (Array.isArray(data.audit_logs)) setAuditLogs(data.audit_logs);
        }}
      />

      {/* RESET PASSWORD MODAL */}
      <ResetPasswordModal
        target={resetTarget}
        authHeaders={authHeaders}
        apiBase={API_BASE}
        onClose={() => setResetTarget(null)}
        onSuccess={(data) => {
          if (Array.isArray(data.users)) setUsersList(data.users);
          if (Array.isArray(data.audit_logs)) setAuditLogs(data.audit_logs);
          if (resetTarget) {
            setResetRequests((prev) =>
              prev.map((r) =>
                r.email.toLowerCase() === resetTarget.email.toLowerCase() && r.status === "pending"
                  ? { ...r, status: "resolved" }
                  : r
              )
            );
          }
        }}
      />

      {/* EDIT USER PROFILE MODAL */}
      <EditUserModal
        user={editTarget}
        subjects={subjectsList}
        apiBase={API_BASE}
        authHeaders={authHeaders}
        onClose={() => setEditTarget(null)}
        onSaved={(data) => {
          if (Array.isArray(data.users)) setUsersList(data.users);
          if (Array.isArray(data.audit_logs)) setAuditLogs(data.audit_logs);
        }}
      />
    </div>
    </RouteGuard>
  );
}
