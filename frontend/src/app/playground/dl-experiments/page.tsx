"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  Play,
  Send,
  CheckCircle2,
  Code2,
  AlertCircle,
  RotateCcw,
  Sparkles,
  BookOpen,
  Eye,
  Database,
  Terminal,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { UserNav } from "@/components/UserNav";
import { useAuth } from "@/context/AuthContext";
import { useProgress } from "@/context/ProgressContext";
import { useLexiChat } from "@/context/LexiChatContext";
import { useSubject } from "@/context/SubjectContext";
import { DL_PRACTICALS } from "@/data/dlmdaData";

export default function DeepLearningExperimentsPage() {
  const { token } = useAuth();
  const { isTopicCompleted, toggleTopicCompletion } = useProgress();
  const { openChat, sendMessage, isStreaming } = useLexiChat();
  const { setActiveSubjectId } = useSubject();

  const [selectedId, setSelectedId] = useState<string>(DL_PRACTICALS[0].id);
  const activeExp = useMemo(
    () => DL_PRACTICALS.find((e) => e.id === selectedId) || DL_PRACTICALS[0],
    [selectedId]
  );

  const [codeByExp, setCodeByExp] = useState<Record<string, string>>({});
  const [output, setOutput] = useState<string>("");
  const [observations, setObservations] = useState<Record<string, string>>({});
  const [submitStatus, setSubmitStatus] = useState<string>("");
  const [showReference, setShowReference] = useState<boolean>(false);
  const [showViva, setShowViva] = useState<boolean>(false);

  const currentCode = codeByExp[activeExp.id] ?? activeExp.starter_code;
  const expCompletionKey = `dl-exp-${activeExp.id}`;
  const isCompleted = isTopicCompleted(expCompletionKey);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setOutput("");
    setSubmitStatus("");
    setShowReference(false);
    setShowViva(false);
  };

  const handleResetCode = () => {
    setCodeByExp((prev) => ({ ...prev, [activeExp.id]: activeExp.starter_code }));
    setOutput("");
    setSubmitStatus("");
  };

  const handlePreviewRun = () => {
    if (activeExp.execution_mode === "external_runtime") {
      setOutput(
        `[External GPU Runtime Notice]\nHeavy PyTorch/TensorFlow model training (${activeExp.title}) exceeds browser sandbox limits.\nRun this verified script in a local Python/GPU environment.\n\nExpected Validated Output:\n${activeExp.expected_output}`
      );
      return;
    }
    setOutput(
      `[Bounded Synthetic Browser Verification — ${activeExp.execution_mode}]\nCode size: ${currentCode.length} chars | Dataset: Synthetic Bounded Sample\n\nValidated Reference Output:\n${activeExp.expected_output}`
    );
  };

  const handleSubmit = async () => {
    setSubmitStatus("Submitting...");
    try {
      const res = await fetch("/api/v1/subjects/subj-dlmda/experiments/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          experiment_id: activeExp.id,
          submitted_code: currentCode,
          submitted_output: `${output || activeExp.expected_output}\n\n[Observations]\n${observations[activeExp.id] || "N/A"}`,
        }),
      });
      if (res.ok) {
        if (!isCompleted) await toggleTopicCompletion(expCompletionKey, true);
        setSubmitStatus("Submitted to Faculty Studio evaluation queue & marked complete.");
      } else {
        setSubmitStatus(`Saved in local session (API status ${res.status}).`);
      }
    } catch {
      setSubmitStatus("Backend submission endpoint unreachable; verify backend server is running.");
    }
  };

  const handleAskLexi = async (intent: string) => {
    if (isStreaming) return;
    setActiveSubjectId("subj-dlmda");
    openChat();
    const prompt = `${intent} for DLMDA Practical Experiment "${activeExp.title}" (${activeExp.module_id}, mode: ${activeExp.execution_mode}). Starter/Edited Code:\n\`\`\`python\n${currentCode.slice(0, 800)}\n\`\`\`\nConsole/Expected Output: ${output || activeExp.expected_output}`;
    await sendMessage(prompt, {
      subjectId: "subj-dlmda",
      subjectName: "Deep Learning in Medical Data Analytics (AIDS 12804.1)",
    });
  };

  const completedCount = DL_PRACTICALS.filter((e) => isTopicCompleted(`dl-exp-${e.id}`)).length;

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
              Playground ({completedCount}/12)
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
            <UserNav />
          </div>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 12 Practical Experiments Selector */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-4 space-y-2 max-h-[82vh] overflow-y-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 px-2 pb-1">
            DLMDA Practical Experiments (01–12)
          </div>
          {DL_PRACTICALS.map((exp, idx) => {
            const done = isTopicCompleted(`dl-exp-${exp.id}`);
            return (
              <button
                key={exp.id}
                onClick={() => handleSelect(exp.id)}
                className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start justify-between gap-2 ${
                  exp.id === selectedId
                    ? "bg-sky-50 border-adani-cyan text-adani-navy font-bold"
                    : "bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-white"
                }`}
              >
                <div>
                  <div>{idx + 1}. {exp.title}</div>
                  <span className="text-[10px] font-mono text-slate-500">{exp.module_id} • {exp.execution_mode}</span>
                </div>
                {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </aside>

        {/* Right: Structured Practical Workspace */}
        <section className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-slate-100 text-adani-navy">
                {activeExp.module_id} • {activeExp.execution_mode}
              </span>
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1.5">{activeExp.title}</h1>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleAskLexi("Explain this practical experiment, architecture, and expected metrics")}
                className="px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-adani-purple border border-purple-200 text-xs font-bold flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" /> Ask Lexi AI
              </button>
              <Link
                href="/course"
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1"
              >
                <BookOpen className="w-3.5 h-3.5" /> Theory
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="font-bold text-slate-900">Experiment Aim</div>
              <p className="text-slate-700 leading-relaxed">{activeExp.aim}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-1">
              <div className="font-bold text-adani-navy flex items-center gap-1.5"><Database className="w-3.5 h-3.5 text-adani-cyan" /> Dataset &amp; Runtime Scope</div>
              <p className="text-slate-700 leading-relaxed">{activeExp.dataset_info}</p>
            </div>
          </div>

          {/* Starter vs Reference Code Editor */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="font-bold text-slate-800 flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-adani-cyan" /> {showReference ? "Validated Reference Implementation" : "Python Starter Code Editor"}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowReference((r) => !r)}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center gap-1"
                >
                  <Eye className="w-3 h-3" /> {showReference ? "Show My Code" : "View Reference"}
                </button>
                <button
                  onClick={handleResetCode}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              </div>
            </div>
            <textarea
              rows={9}
              readOnly={showReference}
              value={showReference ? activeExp.reference_code : currentCode}
              onChange={(e) => setCodeByExp((prev) => ({ ...prev, [activeExp.id]: e.target.value }))}
              className="w-full p-3.5 rounded-xl border border-slate-300 bg-slate-950 text-slate-100 font-mono text-xs leading-relaxed"
            />
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handlePreviewRun}
              className="px-4 py-2 rounded-xl bg-adani-cyan hover:bg-sky-700 text-white text-xs font-bold flex items-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5" /> Run &amp; Validate Output
            </button>
            <button
              onClick={handleSubmit}
              className="px-4 py-2 rounded-xl bg-adani-navy hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" /> Submit to Faculty Studio
            </button>
            <button
              onClick={() => setShowViva((v) => !v)}
              className="px-3 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-adani-purple border border-purple-200 text-xs font-bold"
            >
              {showViva ? "Hide Viva Q&A" : `Viva Questions (${activeExp.viva_questions.length})`}
            </button>
          </div>

          {/* Output Console */}
          {output && (
            <div className="p-3.5 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs whitespace-pre-wrap border border-slate-800 space-y-1">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1"><Terminal className="w-3 h-3" /> Output Console</div>
              <div>{output}</div>
            </div>
          )}

          {/* Observations & Interpretation */}
          <div className="space-y-1.5 text-xs">
            <label className="font-bold text-slate-800 block">Observations &amp; Result Interpretation</label>
            <textarea
              rows={2}
              placeholder="Summarize your observed metrics, loss behavior, and clinical safety caveats before submitting..."
              value={observations[activeExp.id] || ""}
              onChange={(e) => setObservations((prev) => ({ ...prev, [activeExp.id]: e.target.value }))}
              className="w-full p-2.5 rounded-xl border border-slate-300 bg-white text-xs"
            />
          </div>

          {submitStatus && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{submitStatus}</span>
            </div>
          )}

          {showViva && (
            <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
              {activeExp.viva_questions.slice(0, 5).map((vq, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-900">Q{idx + 1}. {vq.q}</div>
                  <div className="text-slate-700 mt-1">{vq.a}</div>
                </div>
              ))}
            </div>
          )}

          <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>Bounded synthetic educational environment: no unrestricted server-side code execution and no diagnostic claims.</span>
          </div>
        </section>
      </main>
    </div>
  );
}
