"use client";

import React, { useState } from "react";
import { FileSpreadsheet, UploadCloud, X, CheckCircle, AlertTriangle, RotateCcw } from "lucide-react";

interface PreviewRow {
  row_index: number;
  email: string;
  full_name: string;
  name_suggested?: boolean;
  role: "student" | "faculty" | "admin";
  enrollment_number?: string;
  faculty_id?: string;
  department?: string;
  academic_year?: string;
  semester?: string;
  batch?: string;
  designation?: string;
  assigned_subject_ids: string[];
  valid: boolean;
  errors: string[];
}

interface SmartBulkImportModalProps {
  isOpen: boolean;
  apiBase: string;
  token: string | null;
  onClose: () => void;
  onCompleted: (data: any) => void;
}

export function SmartBulkImportModal({
  isOpen,
  apiBase,
  token,
  onClose,
  onCompleted,
}: SmartBulkImportModalProps) {
  const [rows, setRows] = useState<PreviewRow[]>([]);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isLoadingPreview, setIsLoadingPreview] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [result, setResult] = useState<{
    message: string;
    succeeded: any[];
    failed: any[];
    skipped_emails: string[];
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setError(null);
    setResult(null);
    setIsLoadingPreview(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch(`${apiBase}/admin/roster/bulk-preview`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: fd,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.detail || `Preview failed (HTTP ${res.status})`);
        return;
      }
      setRows(data.rows || []);
    } catch (err: any) {
      setError(err?.message || "Failed to parse spreadsheet.");
    } finally {
      setIsLoadingPreview(false);
    }
  };

  const updateRowField = (idx: number, field: keyof PreviewRow, val: string) => {
    setRows((prev) =>
      prev.map((r, i) => (i === idx ? { ...r, [field]: val } : r))
    );
  };

  const executeImport = async (targetRows: PreviewRow[]) => {
    setIsImporting(true);
    setError(null);
    try {
      const res = await fetch(`${apiBase}/admin/roster/bulk`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          users: targetRows.map((r) => ({
            email: r.email,
            full_name: r.full_name,
            role: r.role,
            enrollment_number: r.enrollment_number || null,
            faculty_id: r.faculty_id || null,
            department: r.department || null,
            academic_year: r.academic_year || null,
            semester: r.semester || null,
            batch: r.batch || null,
            designation: r.designation || null,
            assigned_subject_ids: r.assigned_subject_ids || [],
          })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.detail || `Bulk import failed (HTTP ${res.status})`);
        return;
      }
      setResult({
        message: data.message,
        succeeded: data.succeeded || [],
        failed: data.failed || [],
        skipped_emails: data.skipped_emails || [],
      });
      onCompleted(data);
    } catch (err: any) {
      setError(err?.message || "Bulk import failed.");
    } finally {
      setIsImporting(false);
    }
  };

  const handleRetryFailed = () => {
    if (!result?.failed?.length) return;
    const retryRows: PreviewRow[] = result.failed.map((f: any) => ({
      ...(f.row_data || {}),
      row_index: f.row_index,
      assigned_subject_ids: f.row_data?.assigned_subject_ids || [],
      valid: true,
      errors: [],
    }));
    executeImport(retryRows);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-4xl w-full shadow-xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-adani-purple" />
            Smart Bulk Import (CSV &amp; XLSX)
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <label className="flex items-center justify-center gap-2 px-4 py-6 border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 hover:bg-slate-100 cursor-pointer text-xs font-bold text-slate-700">
          <UploadCloud className="w-5 h-5 text-adani-cyan" />
          <span>{fileName ? `Selected: ${fileName}` : "Upload .csv or .xlsx spreadsheet"}</span>
          <input type="file" accept=".csv,.xlsx" onChange={handleFileChange} className="hidden" />
        </label>

        {isLoadingPreview && <p className="text-xs text-slate-500">Analyzing columns &amp; checking duplicates...</p>}
        {error && <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-semibold">{error}</div>}

        {result && (
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
            <div className="font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              {result.message}
            </div>
            {result.failed.length > 0 && (
              <div className="space-y-1 text-red-700">
                <div className="font-bold flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Failed rows ({result.failed.length}):
                </div>
                {result.failed.map((f: any, idx: number) => (
                  <div key={idx} className="font-mono text-[11px]">
                    Row {f.row_index} ({f.email}): {f.error}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={handleRetryFailed}
                  className="mt-2 px-3 py-1.5 rounded-lg bg-amber-600 text-white font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" /> Retry Failed Rows
                </button>
              </div>
            )}
          </div>
        )}

        {rows.length > 0 && (
          <div className="space-y-3">
            <div className="overflow-x-auto border border-slate-200 rounded-xl max-h-72">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-[10px] font-bold uppercase text-slate-500 border-b">
                  <tr>
                    <th className="px-3 py-2">#</th>
                    <th className="px-3 py-2">Email</th>
                    <th className="px-3 py-2">Full Name (Editable)</th>
                    <th className="px-3 py-2">Role</th>
                    <th className="px-3 py-2">Dept / Batch</th>
                    <th className="px-3 py-2">Validation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((r, i) => (
                    <tr key={i} className={r.valid ? "" : "bg-red-50/50"}>
                      <td className="px-3 py-2 font-mono">{r.row_index}</td>
                      <td className="px-3 py-2">
                        <input
                          value={r.email}
                          onChange={(e) => updateRowField(i, "email", e.target.value)}
                          className="w-full px-2 py-1 border rounded text-[11px] font-mono"
                        />
                      </td>
                      <td className="px-3 py-2">
                        <input
                          value={r.full_name}
                          onChange={(e) => updateRowField(i, "full_name", e.target.value)}
                          className="w-full px-2 py-1 border rounded text-[11px]"
                        />
                      </td>
                      <td className="px-3 py-2">
                        <select
                          value={r.role}
                          onChange={(e) => updateRowField(i, "role", e.target.value)}
                          className="px-2 py-1 border rounded text-[11px]"
                        >
                          <option value="student">student</option>
                          <option value="faculty">faculty</option>
                          <option value="admin">admin</option>
                        </select>
                      </td>
                      <td className="px-3 py-2 text-[11px] text-slate-600">
                        {[r.department, r.batch].filter(Boolean).join(" / ") || "—"}
                      </td>
                      <td className="px-3 py-2 text-[11px]">
                        {r.valid ? (
                          <span className="text-emerald-700 font-bold">Ready</span>
                        ) : (
                          <span className="text-red-700 font-bold">{r.errors.join(", ")}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                disabled={isImporting || rows.filter((r) => r.valid).length === 0}
                onClick={() => executeImport(rows.filter((r) => r.valid))}
                className="px-4 py-2 rounded-xl bg-adani-navy text-white text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                {isImporting ? "Importing..." : `Import ${rows.filter((r) => r.valid).length} Valid Users`}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
