"use client";

import React, { useState } from "react";
import { RotateCcw, Copy, Check, ShieldAlert, X } from "lucide-react";

interface ResetPasswordModalProps {
  target: { id: string; email: string; full_name?: string } | null;
  authHeaders: (withJson?: boolean) => Record<string, string>;
  apiBase: string;
  onClose: () => void;
  onSuccess: (data: any) => void;
}

export function ResetPasswordModal({
  target,
  authHeaders,
  apiBase,
  onClose,
  onSuccess,
}: ResetPasswordModalProps) {
  const [customPassword, setCustomPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [issuedTemp, setIssuedTemp] = useState<{ password: string; expiresAt: string } | null>(null);
  const [copied, setCopied] = useState(false);

  if (!target) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      const res = await fetch(`${apiBase}/admin/roster/${encodeURIComponent(target.id)}/reset-password`, {
        method: "POST",
        headers: authHeaders(true),
        body: JSON.stringify({
          new_password: customPassword.trim() || null,
          generate_setup_link: false,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.detail || `Password reset failed (HTTP ${res.status})`);
        return;
      }
      setIssuedTemp({
        password: data.temporary_password,
        expiresAt: data.temporary_password_expires_at,
      });
      onSuccess(data);
    } catch (err: any) {
      setError(err?.message || "Failed to reach backend.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md w-full shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-amber-600" />
            Reset User Password
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="text-xs text-slate-600">
          Target: <span className="font-bold text-slate-900">{target.full_name || target.email}</span>{" "}
          <span className="font-mono text-slate-500">({target.email})</span>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-semibold flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            {error}
          </div>
        )}

        {issuedTemp ? (
          <div className="space-y-3">
            <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl space-y-2 text-xs text-amber-900">
              <p className="font-bold">One-Time Temporary Password Issued (Not Stored in DB):</p>
              <div className="flex items-center justify-between bg-white border border-amber-300 rounded-lg px-3 py-2 font-mono text-sm font-bold">
                <span>{issuedTemp.password}</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(issuedTemp.password);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="text-adani-navy hover:text-adani-cyan inline-flex items-center gap-1 text-xs font-sans cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <p className="text-[11px] text-amber-800">
                Existing sessions revoked. User must change this password on next login (expires{" "}
                {new Date(issuedTemp.expiresAt).toLocaleString()}).
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-adani-navy text-white text-xs font-bold cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                Temporary Password (leave blank to auto-generate unique 12-char password)
              </label>
              <input
                type="text"
                value={customPassword}
                onChange={(e) => setCustomPassword(e.target.value)}
                placeholder="Auto-generate unique secure password"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-adani-cyan"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? "Issuing..." : "Issue Temporary Password"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
