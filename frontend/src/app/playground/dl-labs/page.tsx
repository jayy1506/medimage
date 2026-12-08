"use client";

import React, { useState, useMemo, useCallback, Suspense } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  CheckCircle2,
  Sparkles,
  BookOpen,
  FlaskConical,
  ArrowRight,
  Clock,
  ShieldAlert,
  HelpCircle,
  LayoutGrid,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { UserNav } from "@/components/UserNav";
import { EquationCard } from "@/components/ui/MathView";
import { useProgress } from "@/context/ProgressContext";
import { useLexiChat } from "@/context/LexiChatContext";
import { useSubject } from "@/context/SubjectContext";
import {
  DLMDA_LAB_CATEGORIES,
  DLMDA_VIRTUAL_LABS,
  DLMDA_LABS_BY_ID,
} from "@/data/dlmdaLabsData";
import type { LabRuntimeState } from "@/components/dlmda/labs/Module1Labs";

// Lazy-load module lab suites so only the active module's code is loaded
const Module1Labs = dynamic(() => import("@/components/dlmda/labs/Module1Labs"), { ssr: false });
const Module2Labs = dynamic(() => import("@/components/dlmda/labs/Module2Labs"), { ssr: false });
const Module3Labs = dynamic(() => import("@/components/dlmda/labs/Module3Labs"), { ssr: false });
const Module4Labs = dynamic(() => import("@/components/dlmda/labs/Module4Labs"), { ssr: false });
const Module5Labs = dynamic(() => import("@/components/dlmda/labs/Module5Labs"), { ssr: false });
const Module6Labs = dynamic(() => import("@/components/dlmda/labs/Module6Labs"), { ssr: false });

function DlmdaLabsInner() {
  const searchParams = useSearchParams();
  const initialLabParam = searchParams.get("lab");
  const initialCatParam = searchParams.get("cat");

  const { isTopicCompleted, toggleTopicCompletion } = useProgress();
  const { openChat, sendMessage, isStreaming } = useLexiChat();
  const { setActiveSubjectId } = useSubject();

  const [viewMode, setViewMode] = useState<"landing" | "workspace">(
    initialLabParam || initialCatParam ? "workspace" : "landing"
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    initialLabParam && DLMDA_LABS_BY_ID[initialLabParam]
      ? DLMDA_LABS_BY_ID[initialLabParam].categoryId
      : initialCatParam || DLMDA_LAB_CATEGORIES[0].id
  );
  const [selectedLabId, setSelectedLabId] = useState<string>(
    initialLabParam && DLMDA_LABS_BY_ID[initialLabParam]
      ? initialLabParam
      : (DLMDA_LAB_CATEGORIES.find((c) => c.id === initialCatParam)?.labIds[0] || "VL01")
  );
  const [runtimeState, setRuntimeState] = useState<LabRuntimeState>({ parameters: {}, results: {} });
  const [observations, setObservations] = useState<Record<string, string>>({});
  const [openVivaIdx, setOpenVivaIdx] = useState<number | null>(0);
  const [infoTab, setInfoTab] = useState<"overview" | "observations" | "viva">("overview");

  const activeCategory = useMemo(
    () => DLMDA_LAB_CATEGORIES.find((c) => c.id === selectedCategoryId) || DLMDA_LAB_CATEGORIES[0],
    [selectedCategoryId]
  );

  const activeLab = useMemo(
    () => DLMDA_LABS_BY_ID[selectedLabId] || DLMDA_VIRTUAL_LABS[0],
    [selectedLabId]
  );

  const labCompletionKey = `dl-lab-${activeLab.id}`;
  const isCompleted = isTopicCompleted(labCompletionKey);

  const handleStateChange = useCallback((st: LabRuntimeState) => {
    setRuntimeState(st);
  }, []);

  const openCategory = (catId: string) => {
    const cat = DLMDA_LAB_CATEGORIES.find((c) => c.id === catId);
    if (!cat) return;
    setSelectedCategoryId(cat.id);
    const firstIncomplete = cat.labIds.find((id) => !isTopicCompleted(`dl-lab-${id}`));
    setSelectedLabId(firstIncomplete || cat.labIds[0]);
    setViewMode("workspace");
  };

  const handleAskLexi = async (promptPrefix: string) => {
    if (isStreaming) return;
    setActiveSubjectId("subj-dlmda");
    openChat();
    const prompt = `${promptPrefix} for Virtual Lab ${activeLab.id}: ${activeLab.title} (Module ${activeLab.moduleNumber}, Topic: ${activeLab.topicTitle}). Current parameters: ${JSON.stringify(runtimeState.parameters)}. Current calculated results: ${JSON.stringify(runtimeState.results)}.`;
    await sendMessage(prompt, {
      subjectId: "subj-dlmda",
      subjectName: "Deep Learning in Medical Data Analytics (AIDS 12804.1)",
    });
  };

  const completedLabCount = DLMDA_VIRTUAL_LABS.filter((l) => isTopicCompleted(`dl-lab-${l.id}`)).length;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Link href="/playground" className="text-xs font-bold text-slate-600 hover:text-adani-navy flex items-center gap-1 shrink-0">
              <ChevronLeft className="w-4 h-4" /> Practical Learning Hub
            </Link>
            <span className="text-slate-300">/</span>
            <Link href="/playground?subject=subj-dlmda" className="text-xs font-bold text-adani-purple hover:underline shrink-0">
              DLMDA
            </Link>
            <span className="text-slate-300">/</span>
            <BrandLogo className="w-6 h-6 shrink-0 hidden sm:block" size={24} />
            <span className="text-xs sm:text-sm font-bold text-adani-navy truncate">
              Virtual Labs ({completedLabCount}/29)
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/playground?subject=subj-mtip"
              onClick={() => setActiveSubjectId("subj-mtip")}
              className="hidden sm:inline-flex px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-adani-navy text-xs font-bold border border-slate-200"
            >
              Switch to MTIP
            </Link>
            <Link
              href="/dashboard"
              className="hidden md:inline-flex px-2.5 py-1.5 rounded-lg bg-adani-navy text-white text-xs font-bold"
            >
              Dashboard
            </Link>
            {viewMode === "workspace" && (
              <button
                onClick={() => setViewMode("landing")}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-adani-navy text-xs font-bold flex items-center gap-1.5 border border-slate-200"
              >
                <LayoutGrid className="w-3.5 h-3.5" /> All 6 Labs
              </button>
            )}
            <UserNav />
          </div>
        </div>
      </header>

      {viewMode === "landing" ? (
        <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          {/* Hero Banner */}
          <div className="rounded-3xl bg-gradient-to-r from-adani-navy via-slate-900 to-adani-dark text-white p-6 sm:p-8 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-adani-cyan/20 text-adani-cyan text-[11px] font-bold uppercase tracking-wider">
                <FlaskConical className="w-3.5 h-3.5" /> Deep Learning in Medical Data Analytics (AIDS 12804.1)
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                DLMDA Virtual Laboratories (VL01–VL29)
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Six interactive research laboratories mapped strictly to Modules 1–6 (45 teaching hours, 31 syllabus topics). Every simulator executes live calculations and links directly to Lexi AI tutoring.
              </p>
            </div>
            <div className="bg-white/10 border border-white/15 rounded-2xl p-4 text-center shrink-0 min-w-[160px]">
              <div className="text-[11px] uppercase tracking-wider text-slate-300 font-bold">Lab Mastery</div>
              <div className="text-2xl font-black text-white mt-1">{completedLabCount} / 29</div>
              <div className="text-[11px] text-adani-cyan font-semibold mt-0.5">Tracked Separately from MTIP</div>
            </div>
          </div>

          {/* 6 Laboratory Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DLMDA_LAB_CATEGORIES.map((cat) => {
              const catDone = cat.labIds.filter((id) => isTopicCompleted(`dl-lab-${id}`)).length;
              const isStarted = catDone > 0;
              return (
                <div
                  key={cat.id}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-adani-cyan shadow-xs hover:shadow-md transition-all flex flex-col overflow-hidden"
                >
                  <div className="h-40 bg-slate-50 border-b border-slate-100 p-3 flex items-center justify-center">
                    <img
                      src={cat.illustration}
                      alt={cat.title}
                      className="max-h-34 w-auto object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-100 text-adani-navy">
                          Module {cat.moduleNumber}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          {cat.difficulty}
                        </span>
                      </div>
                      <h2 className="text-base font-extrabold text-slate-900">{cat.title}</h2>
                      <p className="text-xs text-slate-600 leading-relaxed">{cat.shortDescription}</p>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-slate-100">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600">
                        <span>{cat.labIds.length} Virtual Labs ({cat.labIds[0]}–{cat.labIds[cat.labIds.length - 1]})</span>
                        <span className={catDone === cat.labIds.length ? "text-emerald-700 font-bold" : "text-adani-cyan font-bold"}>
                          {catDone}/{cat.labIds.length} Completed
                        </span>
                      </div>
                      <button
                        onClick={() => openCategory(cat.id)}
                        className="w-full py-2.5 rounded-xl bg-adani-navy hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span>{isStarted ? "Continue Laboratory" : "Start Laboratory"}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      ) : (
        <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Panel: Category Switcher & Lab Selector + Aim/Formula */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Laboratory Category</div>
              <select
                value={activeCategory.id}
                onChange={(e) => openCategory(e.target.value)}
                className="w-full p-2 rounded-xl border border-slate-300 text-xs font-bold text-adani-navy bg-slate-50"
              >
                {DLMDA_LAB_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    Mod {c.moduleNumber}: {c.title} ({c.labIds.length})
                  </option>
                ))}
              </select>

              <div className="space-y-1.5 pt-1">
                {activeCategory.labIds.map((id) => {
                  const lab = DLMDA_LABS_BY_ID[id];
                  const done = isTopicCompleted(`dl-lab-${id}`);
                  return (
                    <button
                      key={id}
                      onClick={() => setSelectedLabId(id)}
                      className={`w-full text-left p-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 transition-all ${
                        selectedLabId === id
                          ? "bg-sky-50 border-adani-cyan text-adani-navy font-bold"
                          : "bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-white"
                      }`}
                    >
                      <span className="truncate"><span className="font-mono text-[10px] mr-1.5">{id}</span>{lab.title}</span>
                      {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Experiment Metadata & Guided Activity */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-bold">
                  {activeLab.id} • {activeLab.difficulty}
                </span>
                <span className="text-slate-500 flex items-center gap-1"><Clock className="w-3 h-3" /> {activeLab.durationMinutes}m</span>
              </div>
              <div>
                <div className="font-bold text-slate-900">Aim</div>
                <p className="text-slate-600 mt-0.5 leading-relaxed">{activeLab.aim}</p>
              </div>
              <div>
                <div className="font-bold text-slate-900">Guided Activity</div>
                <p className="text-slate-600 mt-0.5 leading-relaxed">{activeLab.guidedActivity}</p>
              </div>
              <Link
                href={`/course/${activeLab.moduleId}/${activeLab.topicSlug}`}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-adani-cyan hover:underline"
              >
                <BookOpen className="w-3.5 h-3.5" /> Open Theory: {activeLab.topicTitle}
              </Link>
            </div>
          </aside>

          {/* Center + Right: Interactive Simulator, Math, Observations, Viva, Completion & Lexi AI */}
          <section className="lg:col-span-8 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5 shadow-xs">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-adani-cyan">
                    Module {activeLab.moduleNumber} • {activeLab.topicTitle}
                  </div>
                  <h1 className="text-xl font-extrabold text-slate-900 mt-1">
                    {activeLab.id}: {activeLab.title}
                  </h1>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleAskLexi("Explain this experiment and current calculated results")}
                    className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-adani-purple border border-purple-200 text-xs font-bold flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> Ask Lexi AI
                  </button>
                  <button
                    onClick={() => toggleTopicCompletion(labCompletionKey)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
                      isCompleted
                        ? "bg-emerald-600 text-white"
                        : "bg-adani-navy hover:bg-slate-800 text-white"
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> {isCompleted ? "Completed" : "Mark Complete"}
                  </button>
                </div>
              </div>

              {/* Dynamic Module Simulator */}
              <div>
                {activeLab.moduleNumber === 1 && <Module1Labs labId={activeLab.id} onStateChange={handleStateChange} />}
                {activeLab.moduleNumber === 2 && <Module2Labs labId={activeLab.id} onStateChange={handleStateChange} />}
                {activeLab.moduleNumber === 3 && <Module3Labs labId={activeLab.id} onStateChange={handleStateChange} />}
                {activeLab.moduleNumber === 4 && <Module4Labs labId={activeLab.id} onStateChange={handleStateChange} />}
                {activeLab.moduleNumber === 5 && <Module5Labs labId={activeLab.id} onStateChange={handleStateChange} />}
                {activeLab.moduleNumber === 6 && <Module6Labs labId={activeLab.id} onStateChange={handleStateChange} />}
              </div>

              {/* Educational Safety Notice */}
              <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{activeLab.clinicalSafetyNote}</span>
              </div>

              {/* Mathematical Foundation & Architecture Diagram */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center pt-2 border-t border-slate-100">
                <div>
                  <div className="text-xs font-bold text-slate-700 mb-1">Mathematical Foundation</div>
                  <EquationCard formula={activeLab.formulaLatex} />
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                  <div className="text-[11px] font-bold text-slate-600 mb-2">Architecture Schematic</div>
                  <img src={activeLab.diagramUrl} alt={activeLab.title} className="max-h-36 mx-auto object-contain" />
                </div>
              </div>

              {/* Tabbed Theory / Observations / Viva & Lexi Prompts */}
              <div className="pt-2 border-t border-slate-100 space-y-3">
                <div className="flex gap-2 text-xs font-bold">
                  {([["overview", "Theory & Pros/Cons"], ["observations", "Observation Table & Notes"], ["viva", `Viva (${activeLab.vivaQuestions.length})`]] as const).map(([id, lbl]) => (
                    <button
                      key={id}
                      onClick={() => setInfoTab(id)}
                      className={`px-3 py-1.5 rounded-lg border ${infoTab === id ? "bg-adani-navy text-white border-adani-navy" : "bg-slate-50 text-slate-700 border-slate-200"}`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>

                {infoTab === "overview" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border space-y-1.5">
                      <div className="font-bold text-slate-900">Theory Summary</div>
                      <p className="text-slate-700 leading-relaxed">{activeLab.theorySummary}</p>
                      <div className="font-bold text-slate-900 pt-1">Apparatus / Software</div>
                      <ul className="list-disc pl-4 text-slate-600">{activeLab.apparatus.map((a) => <li key={a}>{a}</li>)}</ul>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border space-y-1.5">
                      <div className="font-bold text-emerald-800">Advantages</div>
                      <ul className="list-disc pl-4 text-slate-700">{activeLab.advantages.map((a) => <li key={a}>{a}</li>)}</ul>
                      <div className="font-bold text-rose-800 pt-1">Limitations</div>
                      <ul className="list-disc pl-4 text-slate-700">{activeLab.limitations.map((l) => <li key={l}>{l}</li>)}</ul>
                    </div>
                  </div>
                )}

                {infoTab === "observations" && (
                  <div className="space-y-3 text-xs">
                    <div className="p-3 rounded-xl bg-slate-900 text-slate-100 font-mono overflow-x-auto">
                      <div>Captured Parameters: {JSON.stringify(runtimeState.parameters)}</div>
                      <div className="text-sky-300 mt-1">Captured Outputs: {JSON.stringify(runtimeState.results)}</div>
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Record your numerical observations and result interpretation here..."
                      value={observations[activeLab.id] || ""}
                      onChange={(e) => setObservations((prev) => ({ ...prev, [activeLab.id]: e.target.value }))}
                      className="w-full p-3 rounded-xl border border-slate-300 text-xs bg-white"
                    />
                  </div>
                )}

                {infoTab === "viva" && (
                  <div className="space-y-2 text-xs">
                    {activeLab.vivaQuestions.map((vq, idx) => (
                      <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                        <button
                          onClick={() => setOpenVivaIdx(openVivaIdx === idx ? null : idx)}
                          className="w-full text-left font-bold text-slate-900 flex items-center justify-between gap-2"
                        >
                          <span className="flex items-center gap-1.5"><HelpCircle className="w-3.5 h-3.5 text-adani-purple" /> {vq.question}</span>
                          <span className="text-[10px] text-adani-cyan">{openVivaIdx === idx ? "Hide" : "Reveal"}</span>
                        </button>
                        {openVivaIdx === idx && <p className="mt-2 text-slate-700 pl-5">{vq.answer}</p>}
                      </div>
                    ))}
                    <button
                      onClick={() => handleAskLexi("Conduct a short viva examination")}
                      className="px-3 py-1.5 rounded-lg bg-adani-purple text-white font-bold text-xs flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> Practice Live Viva with Lexi AI
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        </main>
      )}
    </div>
  );
}

export default function DeepLearningVirtualLabsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 flex items-center justify-center text-xs text-slate-500">Loading DLMDA Virtual Laboratories...</div>}>
      <DlmdaLabsInner />
    </Suspense>
  );
}
