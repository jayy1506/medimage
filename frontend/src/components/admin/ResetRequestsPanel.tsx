"use client";

import React from "react";
import { Key, CheckCircle2, XCircle, Clock, RotateCcw } from "lucide-react";

export interface ResetRequestItem {
  id: string;
  email: string;
  user_id?: string | null;
  status: "pending" | "resolved" | "rejected";
  requested_ip?: string | null;
  requested_at: string;
  resolved_at?: string | null;
  resolved_by?: string | null;
}

interface ResetRequestsPanelProps {
  requests: ResetRequestItem[];
  onApproveReset: (email: string) => void;
  onRejectRequest: (requestId: string, email: string) => void;
}

export function ResetRequestsPanel({
  requests,
  onApproveReset,
  onRejectRequest,
}: ResetRequestsPanelProps) {
  if (!requests || requests.length === 0) return null;
  const pendingCount = requests.filter((r) => r.status === "pending").length;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
          <Key className="w-4 h-4 text-amber-600" />
          Password Reset Requests
          {pendingCount > 0 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-100 text-amber-800 border border-amber-200">
              {pendingCount} Pending
            </span>
          )}
        </h3>
      </div>

      <div className="divide-y divide-slate-100 max-h-56 overflow-y-auto">
        {requests.slice(0, 15).map((req) => (
          <div
            key={req.id}
            className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
          >
            <div>
              <span className="font-mono font-semibold text-slate-900">{req.email}</span>
              <span className="text-[11px] text-slate-500 ml-2">
                Requested {new Date(req.requested_at).toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {req.status === "pending" ? (
                <>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                    <Clock className="w-3 h-3" /> Pending
                  </span>
                  <button
                    type="button"
                    onClick={() => onApproveReset(req.email)}
                    className="px-2.5 py-1 rounded-lg bg-adani-navy text-white text-[11px] font-bold hover:opacity-90 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" /> Issue Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => onRejectRequest(req.id, req.email)}
                    className="px-2.5 py-1 rounded-lg bg-red-50 text-red-700 border border-red-200 text-[11px] font-bold hover:bg-red-100 cursor-pointer"
                  >
                    Reject
                  </button>
                </>
              ) : req.status === "resolved" ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="w-3 h-3" /> Resolved
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                  <XCircle className="w-3 h-3" /> Rejected
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
