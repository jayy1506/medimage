"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Brain,
  CheckCircle2,
  Circle,
  ChevronLeft,
  AlertTriangle,
  FlaskConical,
  RotateCcw,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { UserNav } from "@/components/UserNav";
import { AIN_VIRTUAL_LABS, type AinVirtualLabSpec } from "@/data/ainLabsData";
import { useProgress } from "@/context/ProgressContext";

export default function AinVirtualLabsPage() {
  const { isTopicCompleted, toggleTopicCompletion } = useProgress();
  const [selectedLabId, setSelectedLabId] = useState<string>(AIN_VIRTUAL_LABS[0].id);

  // Interactive parameters shared across the 8 labs
  const [threshold, setThreshold] = useState<number>(0.5);
  const [secondaryParam, setSecondaryParam] = useState<number>(60);
  const [casePreset, setCasePreset] = useState<"case_a" | "case_b">("case_a");
  const [filterEnabled, setFilterEnabled] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);

  const activeLab: AinVirtualLabSpec = useMemo(
    () => AIN_VIRTUAL_LABS.find((l) => l.id === selectedLabId) || AIN_VIRTUAL_LABS[0],
    [selectedLabId]
  );

  const labKey = `ain-lab-${activeLab.id}`;
  const isCompleted = isTopicCompleted(labKey);

  const resetControls = () => {
    setThreshold(0.5);
    setSecondaryParam(60);
    setCasePreset("case_a");
    setFilterEnabled(true);
  };

  // Compute live educational metrics per lab
  const simMetrics = useMemo(() => {
    switch (activeLab.id) {
      case "AIN-L01": {
        const coreVol = casePreset === "case_a" ? 24 : 58;
        const penumbraVol = Math.round(coreVol * (1.2 + threshold * 2.1));
        const mismatch = +(penumbraVol / coreVol).toFixed(2);
        const triage = secondaryParam > 70 ? "Possible Hemorrhage (Hyperdense CT) — Urgent Review" : "Suspected Ischemic Core — Perfusion Mismatch";
        return [
          { label: "Core Volume (mL)", value: `${coreVol} mL` },
          { label: "Penumbra Volume (mL)", value: `${penumbraVol} mL` },
          { label: "Mismatch Ratio", value: `${mismatch}x` },
          { label: "Triage Output", value: triage },
        ];
      }
      case "AIN-L02": {
        const hippo = 2.0 + threshold * 3.0;
        const mmse = Math.round(12 + (secondaryParam / 100) * 18);
        const adRisk = Math.min(96, Math.max(5, Math.round(100 - (hippo - 2) * 18 - (mmse - 12) * 2.2)));
        return [
          { label: "Normalized Hippocampus", value: `${hippo.toFixed(2)}% ICV` },
          { label: "MMSE Score", value: `${mmse} / 30` },
          { label: "Simulated AD Risk", value: `${adRisk}%` },
          { label: "Uncertainty Band", value: adRisk > 35 && adRisk < 65 ? "High (Borderline)" : "Moderate" },
        ];
      }
      case "AIN-L03": {
        const freq = +(3.5 + threshold * 3.5).toFixed(1);
        const leftStride = 1.05;
        const rightStride = +(0.75 + (secondaryParam / 100) * 0.35).toFixed(2);
        const symmetry = +(1 - Math.abs(leftStride - rightStride) / Math.max(leftStride, rightStride)).toFixed(3);
        return [
          { label: "Dominant Tremor Freq", value: `${freq} Hz` },
          { label: "In Parkinsonian 4-6 Hz Band?", value: freq >= 4.0 && freq <= 6.0 ? "Yes" : "Outside Band" },
          { label: "Gait Symmetry Index", value: `${(symmetry * 100).toFixed(1)}%` },
          { label: "Motor State", value: symmetry > 0.9 ? "Mild Asymmetry" : "Marked Asymmetry" },
        ];
      }
      case "AIN-L04": {
        const sens = Math.min(99, Math.round(100 - threshold * 28));
        const fpr = +(Math.max(0.05, (1 - threshold) * (filterEnabled ? 0.6 : 2.8))).toFixed(2);
        return [
          { label: "Ictal Pattern", value: casePreset === "case_a" ? "3 Hz Spike-and-Wave" : "Background Alpha + Blink" },
          { label: "Artifact Filter", value: filterEnabled ? "Active (0.5–45 Hz)" : "Bypassed" },
          { label: "Simulated Sensitivity", value: `${sens}%` },
          { label: "False Positive Rate", value: `${fpr} / hr` },
        ];
      }
      case "AIN-L05": {
        const tp = Math.round(620 - Math.max(0, threshold - 0.5) * 320);
        const fp = Math.round(Math.max(20, (1 - threshold) * 260));
        const fn = Math.round(Math.max(15, threshold * 180));
        const dice = +((2 * tp) / (2 * tp + fp + fn)).toFixed(3);
        const iou = +(tp / (tp + fp + fn)).toFixed(3);
        return [
          { label: "True Positive (TP)", value: `${tp} px` },
          { label: "FP / FN", value: `${fp} / ${fn} px` },
          { label: "Dice Coefficient", value: `${dice}` },
          { label: "IoU (Jaccard)", value: `${iou}` },
        ];
      }
      case "AIN-L06": {
        const baseVol = 4.2;
        const newLesions = Math.max(0, Math.round((1 - threshold) * 5));
        const followVol = +(baseVol + newLesions * 0.45).toFixed(2);
        return [
          { label: "Baseline FLAIR Volume", value: `${baseVol} mL` },
          { label: "Follow-up Volume", value: `${followVol} mL` },
          { label: "Delta Volume", value: `+${(followVol - baseVol).toFixed(2)} mL` },
          { label: "New Candidate Plaques", value: `${newLesions}` },
        ];
      }
      case "AIN-L07": {
        const focus = casePreset === "case_a" ? "Lesion Rim (Valid Clinical Signal)" : "Scanner Corner Tag (Spurious Shortcut!)";
        return [
          { label: "Model Mode", value: casePreset === "case_a" ? "Clinically Regularized" : "Unchecked Shortcut" },
          { label: "Grad-CAM Peak Region", value: focus },
          { label: "Overlay Opacity", value: `${Math.round(threshold * 100)}%` },
          { label: "Audit Verdict", value: casePreset === "case_a" ? "Pass Sanity Check" : "Reject & Clean Dataset" },
        ];
      }
      default: {
        const tprA = Math.min(96, Math.round(100 - threshold * 35));
        const tprB = Math.min(96, Math.round(100 - (secondaryParam / 100) * 42));
        const gap = Math.abs(tprA - tprB);
        return [
          { label: "Subgroup A TPR", value: `${tprA}%` },
          { label: "Subgroup B TPR", value: `${tprB}%` },
          { label: "Equalized Odds Gap", value: `${gap}%` },
          { label: "Fairness Status", value: gap <= 5 ? "Within 5% Parity" : "Disparity Detected" },
        ];
      }
    }
  }, [activeLab.id, threshold, secondaryParam, casePreset, filterEnabled]);

  const handleToggleComplete = async () => {
    setSaving(true);
    try {
      await toggleTopicCompletion(labKey);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="flex items-center gap-2.5">
              <BrandLogo className="w-8 h-8" size={32} />
              <div>
                <span className="text-sm font-extrabold text-adani-navy block leading-none">
                  AI for Neurology Labs
                </span>
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
                  CSME 15809.1 • 8 Virtual Laboratories
                </span>
              </div>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/playground"
              className="text-xs font-bold text-slate-600 hover:text-indigo-700 inline-flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Practical Hub
            </Link>
            <Link
              href="/playground/ain-playgrounds"
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
            >
              8 AIN Playgrounds
            </Link>
            <UserNav />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6 flex-1">
        {/* Educational Non-Diagnostic Disclaimer */}
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 flex items-center gap-3 text-xs text-amber-900">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Educational Simulation Notice:</strong> {activeLab.clinicalSafetyNote}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Lab Directory */}
          <aside className="lg:col-span-4 space-y-2">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 px-1">
              Select Laboratory ({AIN_VIRTUAL_LABS.length})
            </h2>
            {AIN_VIRTUAL_LABS.map((lab) => {
              const done = isTopicCompleted(`ain-lab-${lab.id}`);
              const active = lab.id === activeLab.id;
              return (
                <button
                  key={lab.id}
                  type="button"
                  onClick={() => {
                    setSelectedLabId(lab.id);
                    resetControls();
                  }}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start justify-between gap-2 ${
                    active
                      ? "bg-indigo-50 border-indigo-400 shadow-xs"
                      : "bg-white border-slate-200 hover:border-indigo-300"
                  }`}
                >
                  <div>
                    <span className="text-[10px] font-mono font-bold text-indigo-700 block">
                      {lab.id} • Module {lab.moduleNumber} • {lab.difficulty}
                    </span>
                    <span className="text-xs font-bold text-slate-900">{lab.title}</span>
                  </div>
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </aside>

          {/* Main Interactive Lab Workspace */}
          <section className="lg:col-span-8 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-mono font-bold text-indigo-600">
                    {activeLab.id} • {activeLab.durationMinutes} min
                  </span>
                  <h1 className="text-xl font-extrabold text-slate-900 mt-0.5">{activeLab.title}</h1>
                  <p className="text-xs text-slate-600 mt-1">{activeLab.aim}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/course/${activeLab.moduleId}/${activeLab.topicSlug}`}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-cyan-600" />
                    Read Topic
                  </Link>
                  <button
                    type="button"
                    onClick={handleToggleComplete}
                    disabled={saving}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 ${
                      isCompleted
                        ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                        : "bg-indigo-600 hover:bg-indigo-700 text-white"
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isCompleted ? "Completed" : "Mark Lab Complete"}
                  </button>
                </div>
              </div>

              {/* Interactive Controls */}
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <FlaskConical className="w-4 h-4 text-indigo-600" />
                    Interactive Simulation Controls
                  </span>
                  <button
                    type="button"
                    onClick={resetControls}
                    className="text-[11px] font-bold text-slate-500 hover:text-indigo-700 inline-flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" /> Reset
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <label className="space-y-1">
                    <span className="font-semibold text-slate-700 flex justify-between">
                      <span>Primary Model / Threshold Parameter</span>
                      <span className="font-mono text-indigo-700">{threshold.toFixed(2)}</span>
                    </span>
                    <input
                      type="range"
                      min={0.1}
                      max={0.95}
                      step={0.05}
                      value={threshold}
                      onChange={(e) => setThreshold(parseFloat(e.target.value))}
                      className="w-full accent-indigo-600"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-semibold text-slate-700 flex justify-between">
                      <span>Cohort / Signal Intensity Parameter</span>
                      <span className="font-mono text-cyan-700">{secondaryParam}</span>
                    </span>
                    <input
                      type="range"
                      min={10}
                      max={95}
                      step={5}
                      value={secondaryParam}
                      onChange={(e) => setSecondaryParam(parseInt(e.target.value, 10))}
                      className="w-full accent-cyan-600"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setCasePreset("case_a")}
                    className={`px-3 py-1 rounded-lg font-semibold border ${
                      casePreset === "case_a"
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white text-slate-700 border-slate-300"
                    }`}
                  >
                    Synthetic Case A
                  </button>
                  <button
                    type="button"
                    onClick={() => setCasePreset("case_b")}
                    className={`px-3 py-1 rounded-lg font-semibold border ${
                      casePreset === "case_b"
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white text-slate-700 border-slate-300"
                    }`}
                  >
                    Synthetic Case B
                  </button>
                  <label className="inline-flex items-center gap-1.5 ml-auto font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      checked={filterEnabled}
                      onChange={(e) => setFilterEnabled(e.target.checked)}
                      className="accent-indigo-600"
                    />
                    Preprocessing / Artifact Filter Active
                  </label>
                </div>

                {/* Live Observation Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  {simMetrics.map((m) => (
                    <div key={m.label} className="bg-white rounded-xl border border-slate-200 p-3">
                      <span className="text-[10px] font-bold uppercase text-slate-500 block">
                        {m.label}
                      </span>
                      <span className="text-xs font-extrabold text-slate-900 mt-1 block">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Educational Diagram */}
              <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50 p-2">
                <img
                  src={activeLab.diagramUrl}
                  alt={activeLab.title}
                  className="w-full h-auto rounded-lg"
                />
              </div>

              {/* Theory, Instruments, Procedure & Viva */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-2">
                  <h3 className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Brain className="w-4 h-4 text-indigo-600" />
                    Theory &amp; Virtual Instruments
                  </h3>
                  <p className="text-slate-600 leading-relaxed">{activeLab.theory}</p>
                  <ul className="list-disc pl-4 text-slate-700 space-y-0.5">
                    {activeLab.virtualInstruments.map((inst) => (
                      <li key={inst}>{inst}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-cyan-600" />
                    Step-by-Step Procedure
                  </h3>
                  <ol className="list-decimal pl-4 text-slate-700 space-y-1">
                    {activeLab.procedure.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                <h3 className="font-bold text-slate-900">Viva Questions</h3>
                {activeLab.vivaQuestions.map((vq, idx) => (
                  <div key={idx} className="bg-slate-50 rounded-xl p-3 border border-slate-200">
                    <p className="font-bold text-slate-900">Q{idx + 1}: {vq.question}</p>
                    <p className="text-slate-600 mt-1">{vq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
