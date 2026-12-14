"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { ChevronLeft, User, BookOpen, BarChart3, FlaskConical, Award, MessageSquare, Send } from "lucide-react";
import { RouteGuard } from "@/components/auth/RouteGuard";
import { BrandLogo } from "@/components/BrandLogo";
import { UserNav } from "@/components/UserNav";
import { useAuth } from "@/context/AuthContext";
import { getSubjectById, getModulesForSubject } from "@/data/subjects";

type DetailTab = "overview" | "subjects" | "progress" | "labs" | "assessments" | "eqb" | "remarks";

export default function FacultyStudentDetailPage() {
  const params = useParams<{ studentId: string }>();
  const searchParams = useSearchParams();
  const { token } = useAuth();

  const studentId = decodeURIComponent(params?.studentId || "");
  const subjectId = searchParams.get("subject") || "subj-mtip";
  const initialName = searchParams.get("name") || "Student";
  const initialEmail = searchParams.get("email") || "";
  const subject = getSubjectById(subjectId);
  const modules = getModulesForSubject(subjectId);

  const [tab, setTab] = useState<DetailTab>("overview");
  const [detailData, setDetailData] = useState<any>(null);
  const [remarkText, setRemarkText] = useState("");
  const [remarkStatus, setRemarkStatus] = useState("");

  useEffect(() => {
    if (!token || !studentId || token.startsWith("master-admin") || token.startsWith("user-roster")) return;
    fetch(`/api/v1/subjects/${encodeURIComponent(subjectId)}/students/${encodeURIComponent(studentId)}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) setDetailData(d);
      })
      .catch(() => {});
  }, [token, subjectId, studentId]);

  const handleAddRemark = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!remarkText.trim()) return;
    setRemarkStatus("Saving...");
    try {
      const res = await fetch(
        `/api/v1/subjects/${encodeURIComponent(subjectId)}/students/${encodeURIComponent(studentId)}/remarks`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({ remark_text: remarkText.trim() }),
        }
      );
      if (res.ok) {
        const created = await res.json();
        setDetailData((prev: any) => ({
          ...(prev || {}),
          remarks: [created, ...(prev?.remarks || [])],
        }));
        setRemarkText("");
        setRemarkStatus("Remark recorded.");
      } else {
        setRemarkStatus(`Failed (HTTP ${res.status}).`);
      }
    } catch {
      setRemarkStatus("Backend unreachable.");
    }
  };

  const tabs: { id: DetailTab; label: string; icon: any }[] = [
    { id: "overview", label: "Overview", icon: User },
    { id: "subjects", label: "Enrolled Subjects", icon: BookOpen },
    { id: "progress", label: "Learning Progress", icon: BarChart3 },
    { id: "labs", label: "Lab & Playground", icon: FlaskConical },
    { id: "assessments", label: "Assessments", icon: Award },
    { id: "eqb", label: "EQB Performance", icon: Award },
    { id: "remarks", label: "Faculty Remarks", icon: MessageSquare },
  ];

  return (
    <RouteGuard allowedRoles={["faculty", "admin"]}>
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/faculty" className="text-xs font-bold text-slate-600 hover:text-adani-purple flex items-center gap-1">
                <ChevronLeft className="w-4 h-4" /> Back to Student List
              </Link>
              <span className="text-slate-300">|</span>
              <BrandLogo className="w-7 h-7" size={28} />
              <span className="text-sm font-bold text-slate-900">
                {detailData?.overview?.full_name || initialName} • {subject.course_code}
              </span>
            </div>
            <UserNav />
          </div>
        </header>

        <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
            {tabs.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                    tab === t.id
                      ? "bg-adani-purple text-white shadow-xs"
                      : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>

          {tab === "overview" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div><span className="text-slate-500 block">Student Name</span><strong className="text-slate-900 text-sm">{detailData?.overview?.full_name || initialName}</strong></div>
              <div><span className="text-slate-500 block">Registered Email</span><strong className="text-slate-900 font-mono">{detailData?.overview?.email || initialEmail || "Authorized session"}</strong></div>
              <div><span className="text-slate-500 block">Account Status</span><strong className="text-emerald-700 uppercase">{detailData?.overview?.account_status || "active"}</strong></div>
              <div><span className="text-slate-500 block">Authorized Subject</span><strong className="text-slate-900">{subject.course_code} • {subject.name}</strong></div>
              <div><span className="text-slate-500 block">Enrolment Status</span><strong className="text-slate-900">{detailData?.overview?.enrolment_status || "active"}</strong></div>
            </div>
          )}

          {tab === "subjects" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 text-xs">
              <h2 className="text-sm font-bold text-slate-900">Authorized Subject Enrolment</h2>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900">{subject.name} ({subject.course_code})</div>
                  <div className="text-slate-500">{subject.modules_count} Modules • {subject.teaching_hours} Hours</div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">Active</span>
              </div>
            </div>
          )}

          {tab === "progress" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 text-xs">
              <h2 className="text-sm font-bold text-slate-900">Module-Wise Completion ({subject.short_name})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {modules.map((m) => (
                  <div key={m.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="font-bold text-slate-900">Module {m.module_number}: {m.title}</div>
                    <div className="text-slate-500 mt-1">{m.topics.length} Lessons • {m.theory_hours}h</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "labs" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 text-xs">
              <h2 className="text-sm font-bold text-slate-900">Laboratory &amp; Playground Submissions</h2>
              {(!detailData?.submissions || detailData.submissions.length === 0) ? (
                <p className="text-slate-500">No experiment submissions recorded yet for {subject.course_code}.</p>
              ) : (
                detailData.submissions.map((s: any) => (
                  <div key={s.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="font-bold text-slate-900">{s.experiment_id} • {s.status}</div>
                    <pre className="text-[11px] font-mono text-slate-600 mt-1 whitespace-pre-wrap">{s.submitted_output}</pre>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === "assessments" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 text-xs text-slate-600">
              Module tests and mock examination history are scoped strictly to {subject.course_code}.
            </div>
          )}

          {tab === "eqb" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 text-xs text-slate-600">
              {subjectId === "subj-dlmda"
                ? "Official EQB has not been published for this subject yet."
                : "MTIP Official EQB tracking is active."}
            </div>
          )}

          {tab === "remarks" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 text-xs">
              <form onSubmit={handleAddRemark} className="space-y-2">
                <label className="font-bold text-slate-800 block">Add Academic Remark (Audited)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={remarkText}
                    onChange={(e) => setRemarkText(e.target.value)}
                    placeholder="Enter constructive academic feedback..."
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-adani-purple text-white font-bold inline-flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Save Remark
                  </button>
                </div>
                {remarkStatus && <div className="text-emerald-700 font-semibold">{remarkStatus}</div>}
              </form>
              <div className="space-y-2">
                {(detailData?.remarks || []).map((r: any) => (
                  <div key={r.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-slate-800 font-medium">{r.remark_text}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </RouteGuard>
  );
}
