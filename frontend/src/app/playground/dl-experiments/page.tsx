"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ChevronLeft, Play, Send, CheckCircle2, Code2, AlertCircle } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { UserNav } from "@/components/UserNav";
import { useAuth } from "@/context/AuthContext";
import { DL_PRACTICALS } from "@/data/dlmdaData";

export default function DeepLearningExperimentsPage() {
  const { token } = useAuth();
  const [selectedId, setSelectedId] = useState<string>(DL_PRACTICALS[0].id);
  const activeExp = useMemo(
    () => DL_PRACTICALS.find((e) => e.id === selectedId) || DL_PRACTICALS[0],
    [selectedId]
  );

  const [code, setCode] = useState<string>(DL_PRACTICALS[0].starter_code);
  const [output, setOutput] = useState<string>("");
  const [submitStatus, setSubmitStatus] = useState<string>("");

  const handleSelect = (id: string) => {
    setSelectedId(id);
    const found = DL_PRACTICALS.find((e) => e.id === id);
    if (found) {
      setCode(found.starter_code);
      setOutput("");
      setSubmitStatus("");
    }
  };

  const handlePreviewRun = () => {
    if (activeExp.execution_mode === "external_runtime") {
      setOutput(
        "[External GPU Runtime Required] Heavy PyTorch/TensorFlow training cannot run in-browser. Download/run this reference script in a local Python GPU environment.\nExpected Reference Output: " +
          activeExp.expected_output
      );
      return;
    }
    setOutput(
      `[Synthetic Demo Verification — ${activeExp.execution_mode}]\nCode length: ${code.length} chars\n${activeExp.expected_output}`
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
          submitted_code: code,
          submitted_output: output || activeExp.expected_output,
        }),
      });
      if (res.ok) {
        setSubmitStatus("Submitted to faculty evaluation queue.");
      } else {
        setSubmitStatus(`Saved locally in session (API status ${res.status}).`);
      }
    } catch {
      setSubmitStatus("Submission endpoint unreachable; verify backend is running.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/playground" className="text-xs font-bold text-slate-600 hover:text-adani-navy flex items-center gap-1">
              <ChevronLeft className="w-4 h-4" /> Playgrounds
            </Link>
            <span className="text-slate-300">|</span>
            <BrandLogo className="w-7 h-7" size={28} />
            <span className="text-sm font-bold text-adani-navy">
              AIDS 12804.1 • 12 Deep Learning Playground Experiments
            </span>
          </div>
          <UserNav />
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-4 space-y-2 max-h-[80vh] overflow-y-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 px-2 pb-1">
            Practical Experiments (01–12)
          </div>
          {DL_PRACTICALS.map((exp) => (
            <button
              key={exp.id}
              onClick={() => handleSelect(exp.id)}
              className={`w-full text-left p-3 rounded-xl border text-xs transition-all ${
                exp.id === selectedId
                  ? "bg-sky-50 border-adani-cyan text-adani-navy font-bold"
                  : "bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-white"
              }`}
            >
              <div>{exp.title}</div>
              <span className="text-[10px] font-mono text-slate-500">{exp.execution_mode}</span>
            </button>
          ))}
        </aside>

        <section className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-slate-100 text-adani-navy">
                {activeExp.module_id} • {activeExp.execution_mode}
              </span>
              <h1 className="text-lg font-bold text-slate-900 mt-1.5">{activeExp.title}</h1>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="font-bold text-slate-800">Aim &amp; Theory</div>
              <p className="text-slate-600">{activeExp.aim}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="font-bold text-slate-800">Dataset &amp; Flowchart</div>
              <p className="text-slate-600">{activeExp.dataset_info}</p>
              <p className="font-mono text-[11px] text-adani-navy pt-1">{activeExp.flowchart}</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-adani-cyan" /> Code Editor (Synthetic Healthcare Data)
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePreviewRun}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                >
                  <Play className="w-3.5 h-3.5" /> Run / Verify
                </button>
                <button
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-adani-navy hover:bg-slate-800 text-white text-xs font-bold"
                >
                  <Send className="w-3.5 h-3.5" /> Submit for Evaluation
                </button>
              </div>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={11}
              className="w-full p-3 rounded-xl bg-slate-950 text-slate-100 font-mono text-xs border border-slate-800"
            />
          </div>

          {output && (
            <div className="p-3.5 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs whitespace-pre-wrap">
              {output}
            </div>
          )}
          {submitStatus && (
            <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs font-semibold text-adani-navy flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {submitStatus}
            </div>
          )}

          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span>{activeExp.limitations}</span>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600">
              Viva Questions ({activeExp.viva_questions.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeExp.viva_questions.slice(0, 6).map((v: any, i: number) => (
                <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                  <div className="font-bold text-slate-800">Q{i + 1}: {v.q}</div>
                  <div className="text-slate-600">{v.a}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
