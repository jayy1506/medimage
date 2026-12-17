"use client";

import React, { useState, useEffect } from "react";
import { UserCog, X, ShieldAlert } from "lucide-react";
import { ManagedUser } from "@/data/initialRoster";

export interface SubjectOption {
  id: string;
  short_name: string;
  name: string;
  course_code: string;
}

interface EditUserModalProps {
  user: ManagedUser | null;
  subjects: SubjectOption[];
  apiBase: string;
  authHeaders: (withJson?: boolean) => Record<string, string>;
  onClose: () => void;
  onSaved: (data: any) => void;
}

export function EditUserModal({
  user,
  subjects,
  apiBase,
  authHeaders,
  onClose,
  onSaved,
}: EditUserModalProps) {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [role, setRole] = useState<"student" | "faculty" | "admin">("student");
  const [department, setDepartment] = useState("");
  const [enrollmentNumber, setEnrollmentNumber] = useState("");
  const [facultyId, setFacultyId] = useState("");
  const [academicYear, setAcademicYear] = useState("");
  const [semester, setSemester] = useState("");
  const [batch, setBatch] = useState("");
  const [designation, setDesignation] = useState("");
  const [assignedSubjects, setAssignedSubjects] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setFullName(user.full_name || "");
    setUsername(user.username || "");
    setRole(user.role);
    setDepartment(user.department || "");
    setEnrollmentNumber(user.enrollment_number || "");
    setFacultyId(user.faculty_id || "");
    setAcademicYear(user.academic_year || "");
    setSemester(user.semester || "");
    setBatch(user.batch || "");
    setDesignation(user.designation || "");
    setAssignedSubjects(user.assigned_subject_ids || []);
    setError(null);
  }, [user]);

  if (!user) return null;

  const toggleSubject = (sid: string) => {
    setAssignedSubjects((prev) =>
      prev.includes(sid) ? prev.filter((id) => id !== sid) : [...prev, sid]
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);
    try {
      const res = await fetch(`${apiBase}/admin/roster/${encodeURIComponent(user.id)}`, {
        method: "PATCH",
        headers: authHeaders(true),
        body: JSON.stringify({
          full_name: fullName.trim(),
          username: username.trim(),
          role,
          department: department.trim(),
          enrollment_number: role === "student" ? enrollmentNumber.trim() : null,
          faculty_id: role === "faculty" ? facultyId.trim() : null,
          academic_year: role === "student" ? academicYear.trim() : null,
          semester: role === "student" ? semester.trim() : null,
          batch: role === "student" ? batch.trim() : null,
          designation: role === "faculty" ? designation.trim() : null,
          assigned_subject_ids: assignedSubjects,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.detail || `Failed to update profile (HTTP ${res.status})`);
        return;
      }
      onSaved(data);
      onClose();
    } catch (err: any) {
      setError(err?.message || "Network error updating profile.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-lg w-full shadow-xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <UserCog className="w-4 h-4 text-adani-cyan" />
            Edit Institutional Profile
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-semibold flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-3 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-600 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-600 mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-600 mb-1">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              >
                <option value="student">Student</option>
                <option value="faculty">Faculty</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-600 mb-1">Department</label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="e.g. AI & DS"
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
          </div>

          {role === "student" && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-600 mb-1">Enrollment Number</label>
                <input
                  type="text"
                  value={enrollmentNumber}
                  onChange={(e) => setEnrollmentNumber(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Batch</label>
                <input
                  type="text"
                  value={batch}
                  onChange={(e) => setBatch(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Academic Year</label>
                <input
                  type="text"
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Semester</label>
                <input
                  type="text"
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
            </div>
          )}

          {role === "faculty" && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-600 mb-1">Faculty ID</label>
                <input
                  type="text"
                  value={facultyId}
                  onChange={(e) => setFacultyId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">Designation</label>
                <input
                  type="text"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>
            </div>
          )}

          {role !== "admin" && subjects.length > 0 && (
            <div>
              <label className="block font-bold text-slate-600 mb-1.5">Assigned Courses / Subjects</label>
              <div className="flex flex-wrap gap-2">
                {subjects.map((s) => {
                  const active = assignedSubjects.includes(s.id);
                  return (
                    <button
                      type="button"
                      key={s.id}
                      onClick={() => toggleSubject(s.id)}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                        active
                          ? "bg-adani-navy text-white border-adani-navy"
                          : "bg-slate-50 text-slate-600 border-slate-200"
                      }`}
                    >
                      {s.short_name} ({s.course_code})
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 font-bold text-slate-600 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-4 py-2 rounded-xl bg-adani-navy text-white font-bold cursor-pointer disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
