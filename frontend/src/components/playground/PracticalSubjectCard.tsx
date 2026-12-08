"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Lock, CheckCircle2, Layers } from "lucide-react";
import type { PracticalSubjectConfig } from "@/data/practicalHubRegistry";

interface PracticalSubjectCardProps {
  config: PracticalSubjectConfig;
  isAuthorized: boolean;
  completedCount: number;
  totalTrackableCount: number;
  onEnter: (subjectId: string) => void;
}

export function PracticalSubjectCard({
  config,
  isAuthorized,
  completedCount,
  totalTrackableCount,
  onEnter,
}: PracticalSubjectCardProps) {
  const pct =
    totalTrackableCount > 0 ? Math.min(100, Math.round((completedCount / totalTrackableCount) * 100)) : 0;

  if (!isAuthorized) {
    return (
      <div
        aria-disabled="true"
        className="bg-slate-100/80 border border-slate-200 rounded-3xl p-6 flex flex-col justify-between opacity-75 cursor-not-allowed"
      >
        <div className="space-y-4">
          <div className="h-44 rounded-2xl bg-slate-200/70 p-4 flex items-center justify-center">
            <img
              src={config.illustration}
              alt={config.illustrationAlt}
              className="max-h-36 w-auto object-contain grayscale opacity-60"
            />
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-extrabold border bg-slate-200 text-slate-700 border-slate-300">
              {config.abbreviation} • {config.courseCode}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600">
              <Lock className="w-3.5 h-3.5" /> Locked
            </span>
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-800">{config.fullName}</h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{config.description}</p>
          </div>
        </div>
        <div className="mt-6 pt-4 border-t border-slate-200 text-xs font-semibold text-slate-500">
          Subject enrolment required to unlock {config.abbreviation} practical laboratories.
        </div>
      </div>
    );
  }

  return (
    <Link
      href={config.enterRoute}
      onClick={() => onEnter(config.subjectId)}
      className={`group bg-white border rounded-3xl p-6 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between focus:outline-none focus:ring-2 ${config.accentBorderClasses}`}
    >
      <div className="space-y-4">
        <div className="h-44 rounded-2xl bg-slate-50 border border-slate-100 p-4 flex items-center justify-center overflow-hidden">
          <img
            src={config.illustration}
            alt={config.illustrationAlt}
            className="max-h-36 w-auto object-contain group-hover:scale-[1.02] transition-transform"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-extrabold border ${config.badgeClasses}`}>
            {config.abbreviation} • {config.courseCode}
          </span>
          {config.metrics.categoriesCount && (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
              <Layers className="w-3 h-3 text-adani-purple" />
              {config.metrics.categoriesCount} Lab Categories
            </span>
          )}
        </div>

        <div>
          <h2 className="text-xl font-black text-slate-900 group-hover:text-adani-navy transition-colors">
            {config.fullName}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{config.description}</p>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-1 text-center">
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-base font-black text-slate-900">{config.metrics.virtualLabsCount}</div>
            <div className="text-[10px] font-semibold text-slate-500">{config.metrics.virtualLabsLabel}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-base font-black text-slate-900">{config.metrics.experimentsCount}</div>
            <div className="text-[10px] font-semibold text-slate-500">{config.metrics.experimentsLabel}</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-base font-black text-emerald-700 flex items-center justify-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {completedCount}
            </div>
            <div className="text-[10px] font-semibold text-slate-500">
              Completed ({pct}%)
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100">
        <span
          className={`w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors ${config.buttonClasses}`}
        >
          <span>Enter {config.abbreviation}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </Link>
  );
}
