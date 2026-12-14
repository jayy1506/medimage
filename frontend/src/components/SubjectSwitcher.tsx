"use client";

import React from "react";
import { useSubject } from "@/context/SubjectContext";
import { BookOpen } from "lucide-react";

export const SubjectSwitcher: React.FC<{
  onSwitch?: (subjectId: string) => void;
  className?: string;
}> = ({ onSwitch, className = "" }) => {
  const { activeSubjectId, authorizedSubjects, setActiveSubjectId } = useSubject();

  if (!authorizedSubjects || authorizedSubjects.length <= 1) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-adani-navy text-xs font-bold border border-slate-200 ${className}`}
      >
        <BookOpen className="w-3.5 h-3.5 text-adani-cyan" />
        <span>{authorizedSubjects[0]?.course_code || "AIDS 12605.1"}</span>
      </span>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <BookOpen className="w-3.5 h-3.5 text-adani-cyan hidden sm:block" />
      <select
        aria-label="Active Subject"
        value={activeSubjectId}
        onChange={(e) => {
          setActiveSubjectId(e.target.value);
          onSwitch?.(e.target.value);
        }}
        className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200/70 text-adani-navy text-xs font-bold border border-slate-200 focus:outline-none focus:ring-2 focus:ring-adani-cyan cursor-pointer"
      >
        {authorizedSubjects.map((s) => (
          <option key={s.id} value={s.id}>
            {s.course_code} • {s.short_name}
          </option>
        ))}
      </select>
    </div>
  );
};
