"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  BookOpen, 
  CheckCircle2, 
  Circle, 
  ChevronRight, 
  Clock, 
  Award, 
  Activity, 
  Sparkles,
  FileText,
  Calculator,
  UserCheck,
  ArrowRight,
  TrendingUp,
  ArrowLeft,
  Layers,
  FlaskConical
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useSubject } from "@/context/SubjectContext";
import { UserNav } from "@/components/UserNav";
import { useProgress } from "@/context/ProgressContext";
import { 
  getModulesForSubject,
  getCourseMetadataForSubject,
  getQuickFormulasForSubject,
} from "@/data/subjects";
import { DL_FLASHCARDS, DL_PRACTICE_COUNTS, DL_PRACTICE_SUBJECTIVE_SAMPLE } from "@/data/dlmdaData";
import { DLMDA_EQB_METADATA } from "@/data/dlmdaEqbData";
import { AIN_EQB_METADATA } from "@/data/ainEqbData";
import { FinalTestQuestionsPanel } from "@/components/topic/FinalTestQuestionsPanel";
import { BrandLogo } from "@/components/BrandLogo";
import PlaygroundNavModal from "@/components/playground/PlaygroundNavModal";

export default function CourseDashboardPage() {
  const { user, profile } = useAuth();
  const { activeSubjectId, setActiveSubjectId } = useSubject();
  const { 
    isTopicCompleted, 
    completedTopics = [], 
    completedTopicsCount, 
    totalTopicsCount,
    clearedModulesCount = 0,
    clearedModules = [],
    moduleScores = {}
  } = useProgress();
  const [activeTab, setActiveTab] = useState<"modules" | "formulas" | "practice" | "flashcards" | "eqb">("modules");
  const [eqbModuleId, setEqbModuleId] = useState<string>("dl-mod-1");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const sp = new URLSearchParams(window.location.search).get("subject");
      if (sp) setActiveSubjectId(sp);
    }
  }, [setActiveSubjectId]);

  const subjectModules = getModulesForSubject(activeSubjectId);
  const subjectMeta = getCourseMetadataForSubject(activeSubjectId);
  const subjectFormulas = getQuickFormulasForSubject(activeSubjectId);
  const isDL = activeSubjectId === "subj-dlmda";
  const isAIN = activeSubjectId === "subj-ain";

  useEffect(() => {
    if (isAIN && !eqbModuleId.startsWith("ain-mod-")) {
      setEqbModuleId("ain-mod-1");
    } else if (isDL && !eqbModuleId.startsWith("dl-mod-")) {
      setEqbModuleId("dl-mod-1");
    }
  }, [isAIN, isDL, eqbModuleId]);

  const subjectTopicsCount = subjectModules.reduce((acc, m) => acc + m.topics.length, 0);
  const progressPct = totalTopicsCount > 0 ? Math.round((completedTopicsCount / totalTopicsCount) * 100) : 0;

  // Find next topic to study or default to Topic 1
  const allTopicsFlat = subjectModules.flatMap((m) => m.topics.map((t) => ({ ...t, moduleId: m.id })));
  const nextTopic = allTopicsFlat.find((t) => !completedTopics.includes(t.slug)) || allTopicsFlat[0];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link href="/dashboard" className="flex items-center gap-2">
              <BrandLogo className="w-9 h-9" size={36} />
              <span className="text-sm font-bold tracking-tight text-adani-navy hidden sm:inline-block">
                Adani University
              </span>
            </Link>
            <div className="hidden sm:block h-5 w-px bg-slate-300" />
            <Link
              href="/dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-adani-cyan transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Dashboard</span>
            </Link>
            <span className="hidden sm:block text-slate-300">•</span>
            <span className="hidden sm:block text-xs font-bold text-adani-navy uppercase tracking-wider">
              {subjectMeta.course_code} • Workstation
            </span>
          </div>

          <div className="flex items-center space-x-2.5">
            <PlaygroundNavModal />
            <UserNav />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 space-y-6">
        {/* COURSE START PAGE & COMPLETION PROGRESS BANNER */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-adani-navy via-slate-900 to-slate-950 text-white shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative overflow-hidden">
          <div className="space-y-3 max-w-2xl relative z-10">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 text-[10px] font-semibold transition-colors"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>Dashboard</span>
              </Link>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/30 text-adani-cyan text-[11px] font-bold uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Accredited Academic Notes • {subjectMeta.course_code}</span>
              </span>
              <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-300 text-[10px] font-bold">
                <Sparkles className="w-3 h-3" />
                <span>Concept → Example → Application</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3.5xl font-black tracking-tight text-white leading-tight">
              {subjectMeta.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {isDL
                ? "Complete 6-module, 64-lesson curriculum covering Deep Learning in Healthcare Systems, CNN/RNN/GAN models, MRI segmentation, EHR analytics, and smart IIoT monitoring."
                : isAIN
                ? "Complete 6-module, 48-lesson curriculum covering AI/ML/DL fundamentals, neurological disorders (Stroke, Alzheimer's, Parkinson's, Epilepsy, MS), MRI & EEG analytics, ethics, and clinical deployment."
                : "Comprehensive accredited learning modules for B.Tech Semester VI. Every topic includes detailed physics, mathematical derivations, worked clinical examples, and verified application questions."}
            </p>

            {/* Primary Action Buttons: Start Syllabus & MedAI Tutor */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href={`/course/${nextTopic.moduleId}/${nextTopic.slug}`}
                className="px-5 py-2.5 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-adani-cyan via-adani-purple to-adani-magenta hover:opacity-95 shadow-md transition-all flex items-center gap-2 transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <BookOpen className="w-4 h-4" />
                <span>{progressPct > 0 ? "Continue Syllabus" : "Start Syllabus"} ({nextTopic.title})</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/lexi"
                className="px-4 py-2.5 rounded-xl font-bold text-xs text-purple-200 bg-white/10 hover:bg-white/20 border border-white/15 transition-all flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-purple-300" />
                <span>Ask Lexi AI</span>
              </Link>
            </div>
          </div>

          {/* Elevated Progress Circular Dial & Course Completion Card */}
          <div className="flex items-center space-x-5 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/15 flex-shrink-0 relative z-10">
            <div className="relative w-20 h-20 flex items-center justify-center flex-shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-white/20"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-adani-cyan transition-all duration-1000 ease-out"
                  strokeDasharray={`${progressPct}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute text-center">
                <span className="text-xl font-black text-white">{progressPct}%</span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[11px] text-slate-300 uppercase tracking-wider font-bold">Course Completion</div>
              <div className="text-sm font-bold text-white">
                {completedTopicsCount} of {totalTopicsCount} Topics
              </div>
              <div className="text-xs text-slate-300">
                {clearedModulesCount} of 6 Modules Cleared
              </div>
              <div className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1 pt-0.5">
                <TrendingUp className="w-3 h-3 text-emerald-400" /> &gt;75.0% Pass Rule Active
              </div>
            </div>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-2">
          <button
            onClick={() => setActiveTab("modules")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "modules"
                ? "bg-adani-cyan text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            6 Curriculum Modules ({subjectTopicsCount} Topics)
          </button>

          <button
            onClick={() => setActiveTab("formulas")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "formulas"
                ? "bg-adani-purple text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            Quick Formula Sheet ({subjectFormulas.length} Equations)
          </button>

          {isAIN && (
            <>
              <button
                onClick={() => setActiveTab("eqb")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                  activeTab === "eqb"
                    ? "bg-amber-600 text-white shadow-sm"
                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                Official EQB ({AIN_EQB_METADATA.total_questions})
              </button>
              <Link
                href="/playground/ain-labs"
                className="px-4 py-2 rounded-xl text-xs font-bold bg-sky-50 text-adani-cyan border border-sky-200 hover:bg-sky-100 flex items-center gap-1.5"
              >
                <FlaskConical className="w-3.5 h-3.5" />
                8 AIN Virtual Labs
              </Link>
            </>
          )}

          {isDL && (
            <>
              <button
                onClick={() => setActiveTab("practice")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                  activeTab === "practice"
                    ? "bg-adani-navy text-white shadow-sm"
                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Practice Question Bank ({DL_PRACTICE_COUNTS.total})
              </button>
              <button
                onClick={() => setActiveTab("flashcards")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                  activeTab === "flashcards"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                Flashcards (320)
              </button>
              <button
                onClick={() => setActiveTab("eqb")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                  activeTab === "eqb"
                    ? "bg-amber-600 text-white shadow-sm"
                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                Official EQB
              </button>
              <Link
                href="/playground/dl-labs"
                className="px-4 py-2 rounded-xl text-xs font-bold bg-sky-50 text-adani-cyan border border-sky-200 hover:bg-sky-100 flex items-center gap-1.5"
              >
                <FlaskConical className="w-3.5 h-3.5" />
                18 DL Virtual Labs
              </Link>
            </>
          )}

          <Link
            href="/course/capstone"
            className="ml-auto px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-adani-cyan via-adani-purple to-adani-magenta hover:opacity-95 shadow-sm transition-all flex items-center gap-2"
          >
            <Award className="w-3.5 h-3.5" />
            Final Capstone Assessment (40 MCQs)
          </Link>
        </div>

        {/* TAB 1: 6 CURRICULUM MODULES */}
        {activeTab === "modules" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {subjectModules.map((m) => (
                <div
                  key={m.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 hover:border-adani-cyan/40 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
                    <div className="flex items-center space-x-3">
                      <span className="h-9 w-9 rounded-xl bg-gradient-to-tr from-sky-50 to-sky-100 border border-sky-200 text-adani-cyan font-black text-sm flex items-center justify-center">
                        0{m.module_number}
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-slate-900">{m.title}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">{m.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 flex-shrink-0">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                        {m.theory_hours}h Theory
                      </span>
                      {m.co_tags.map((co) => (
                        <span key={co} className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-50 text-adani-cyan border border-sky-200">
                          {co}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Topics in this module */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                    {m.topics.map((t) => (
                      <Link
                        key={t.id}
                        href={`/course/${m.id}/${t.slug}`}
                        className="group p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-adani-cyan hover:shadow-md transition-all flex items-center justify-between"
                      >
                        <div className="flex items-center space-x-2.5 min-w-0">
                          {isTopicCompleted(t.slug) ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-300 group-hover:text-adani-cyan flex-shrink-0" />
                          )}
                          <span className="text-xs font-semibold text-slate-800 group-hover:text-adani-navy truncate">
                            {t.title}
                          </span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-adani-cyan flex-shrink-0 ml-1.5 transform group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: QUICK FORMULA SHEET */}
        {activeTab === "formulas" && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Calculator className="w-4 h-4 text-adani-purple" />
                Medical Image Processing: Quick Formula Reference Sheet
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Key mathematical laws, physical relationships, and clinical quantitative equations used across Modules I through VI.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {subjectFormulas.map((f, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 hover:bg-slate-100/60 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">{f.name}</span>
                    <span className="text-[10px] font-mono text-slate-400">EQ #{idx + 1}</span>
                  </div>
                  <div className="p-2.5 bg-white rounded-lg border border-slate-200 font-mono text-xs font-bold text-adani-navy overflow-x-auto text-center">
                    {f.formula}
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{f.notes}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: PRACTICE QUESTION BANK (SEPARATE FROM OFFICIAL EQB) */}
        {activeTab === "practice" && isDL && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Generated Practice Question Bank ({DL_PRACTICE_COUNTS.total} Questions)
                </h2>
                <p className="text-xs text-slate-500">
                  Practice-only bank ({DL_PRACTICE_COUNTS.mcqs} MCQs, {DL_PRACTICE_COUNTS.two_mark}×2m, {DL_PRACTICE_COUNTS.three_mark}×3m, {DL_PRACTICE_COUNTS.five_mark}×5m). Strictly separate from Official University EQB.
                </p>
              </div>
              <Link
                href="/course/dl-mod-1/quiz"
                className="px-3.5 py-2 rounded-xl bg-adani-navy text-white text-xs font-bold hover:bg-slate-800"
              >
                Launch Module 1 Practice Quiz
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {DL_PRACTICE_SUBJECTIVE_SAMPLE.two_mark.slice(0, 6).map((q: any) => (
                <div key={q.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-100 text-adani-navy">
                    {q.marks} Marks • Practice
                  </span>
                  <p className="text-xs font-semibold text-slate-800">{q.question}</p>
                  <p className="text-[11px] text-slate-600">{q.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: FLASHCARDS */}
        {activeTab === "flashcards" && isDL && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900">
              Deep Learning Flashcards (320 Cards Across 64 Lessons)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {DL_FLASHCARDS.slice(0, 12).map((fc: any) => (
                <div key={fc.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="text-xs font-bold text-adani-navy">{fc.front}</div>
                  <div className="text-xs text-slate-600 border-t border-slate-200 pt-2">{fc.back}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: OFFICIAL EQB (DLMDA 266 / AIN 264) */}
        {activeTab === "eqb" && (isDL || isAIN) && (
          <div className="space-y-4">
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 flex flex-wrap items-center justify-between gap-2">
              <div>
                {isAIN ? (
                  <>
                    <strong>Official EQB Source:</strong> {AIN_EQB_METADATA.source_filename} ({AIN_EQB_METADATA.total_questions} Questions: {AIN_EQB_METADATA.baq_count} BAQ, {AIN_EQB_METADATA.saq_count} SAQ, {AIN_EQB_METADATA.laq_count} LAQ).
                  </>
                ) : (
                  <>
                    <strong>Official EQB Source:</strong> {DLMDA_EQB_METADATA.source_filename} (266 Questions: 100 BAQ, 100 SAQ, 66 LAQ).{" "}
                    <span className="text-amber-700">{DLMDA_EQB_METADATA.course_code_discrepancy_note}</span>
                  </>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {subjectModules.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setEqbModuleId(m.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                      eqbModuleId === m.id
                        ? "bg-adani-navy text-white"
                        : "bg-white text-slate-700 border border-amber-300 hover:bg-amber-100"
                    }`}
                  >
                    M{m.module_number}
                  </button>
                ))}
              </div>
            </div>
            <FinalTestQuestionsPanel moduleId={eqbModuleId} showTopicFilter />
          </div>
        )}
      </main>
    </div>
  );
}
