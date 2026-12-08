"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ChevronLeft, RotateCcw, Sliders, Activity, AlertTriangle, CheckCircle2 } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { UserNav } from "@/components/UserNav";
import { DL_SIMULATIONS } from "@/data/dlmdaData";

export default function DeepLearningVirtualLabsPage() {
  const [selectedId, setSelectedId] = useState<string>(DL_SIMULATIONS[0].id);
  const [paramA, setParamA] = useState<number>(0.75);
  const [paramB, setParamB] = useState<number>(0.60);
  const [paramC, setParamC] = useState<number>(0.10);
  const [tp, setTp] = useState<number>(420);
  const [fp, setFp] = useState<number>(80);
  const [fn, setFn] = useState<number>(60);
  const [tn, setTn] = useState<number>(90);
  const [convN, setConvN] = useState<number>(32);
  const [convK, setConvK] = useState<number>(3);
  const [convP, setConvP] = useState<number>(1);
  const [convS, setConvS] = useState<number>(1);
  const [nlpText, setNlpText] = useState<string>("Chest X-ray shows no evidence of pneumonia; mild cardiomegaly noted.");
  const [tempC, setTempC] = useState<number>(37.2);
  const [spo2, setSpo2] = useState<number>(97);

  const activeSim = useMemo(
    () => DL_SIMULATIONS.find((s) => s.id === selectedId) || DL_SIMULATIONS[0],
    [selectedId]
  );

  const handleReset = () => {
    setParamA(0.75);
    setParamB(0.60);
    setParamC(0.10);
    setTp(420);
    setFp(80);
    setFn(60);
    setTn(90);
    setConvN(32);
    setConvK(3);
    setConvP(1);
    setConvS(1);
    setNlpText("Chest X-ray shows no evidence of pneumonia; mild cardiomegaly noted.");
    setTempC(37.2);
    setSpo2(97);
  };

  // Real mathematical computations per simulator category
  const z = paramA * 0.8 + paramB * 0.5 + paramC;
  const sigmoid = 1 / (1 + Math.exp(-z));
  const relu = Math.max(0, z);
  const tanhVal = Math.tanh(z);
  const convOut = Math.floor((convN + 2 * convP - convK) / Math.max(1, convS)) + 1;
  const dice = (2 * tp) / Math.max(1, 2 * tp + fp + fn);
  const iou = tp / Math.max(1, tp + fp + fn);
  const precision = tp / Math.max(1, tp + fp);
  const recall = tp / Math.max(1, tp + fn);
  const f1 = (2 * precision * recall) / Math.max(0.0001, precision + recall);
  const accuracy = (tp + tn) / Math.max(1, tp + tn + fp + fn);

  const nlpNegated = /\b(no|denies|without|negative for)\b/i.test(nlpText);
  const sensorAlert = tempC >= 38.0 || spo2 < 92 ? "CRITICAL ALERT (Synthetic)" : tempC >= 37.6 || spo2 < 94 ? "WARNING (Synthetic)" : "NORMAL (Synthetic)";

  const isConv = selectedId === "dl-sim-04" || selectedId === "dl-sim-05" || selectedId === "dl-sim-12";
  const isSeg = selectedId === "dl-sim-09" || selectedId === "dl-sim-10" || selectedId === "dl-sim-11";
  const isNlp = selectedId === "dl-sim-03" || selectedId === "dl-sim-14";
  const isSensor = selectedId === "dl-sim-16" || selectedId === "dl-sim-17" || selectedId === "dl-sim-18";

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
              AIDS 12804.1 • 18 Deep Learning Virtual Labs
            </span>
          </div>
          <UserNav />
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 18 Simulators Selector */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-4 space-y-2 max-h-[78vh] overflow-y-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 px-2 pb-1">
            Select Lab Simulation (1–18)
          </div>
          {DL_SIMULATIONS.map((sim, idx) => (
            <button
              key={sim.id}
              onClick={() => setSelectedId(sim.id)}
              className={`w-full text-left p-3 rounded-xl border text-xs transition-all ${
                sim.id === selectedId
                  ? "bg-sky-50 border-adani-cyan text-adani-navy font-bold"
                  : "bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-white"
              }`}
            >
              <span className="text-[10px] font-mono text-slate-400 mr-1.5">#{idx + 1}</span>
              {sim.title}
            </button>
          ))}
        </aside>

        {/* Right: Interactive Calculation Workspace */}
        <section className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 space-y-6 shadow-xs">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800">
                {activeSim.module_id} • Interactive Lab
              </span>
              <h1 className="text-xl font-bold text-slate-900 mt-2">{activeSim.title}</h1>
              <p className="text-xs text-slate-600 mt-1">{activeSim.learning_objective}</p>
            </div>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>

          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span>{activeSim.synthetic_disclaimer}</span>
          </div>

          {/* Interactive Controls */}
          {isConv ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                ["Input N", convN, setConvN, 8, 128],
                ["Kernel K", convK, setConvK, 1, 7],
                ["Padding P", convP, setConvP, 0, 4],
                ["Stride S", convS, setConvS, 1, 4],
              ].map(([label, val, setter, min, max]: any) => (
                <label key={label} className="block p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <span className="font-bold text-slate-700 block mb-1">{label}: {val}</span>
                  <input type="range" min={min} max={max} value={val} onChange={(e) => setter(Number(e.target.value))} className="w-full" />
                </label>
              ))}
            </div>
          ) : isSeg ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                ["TP", tp, setTp, 1, 1000],
                ["FP", fp, setFp, 0, 500],
                ["FN", fn, setFn, 0, 500],
                ["TN", tn, setTn, 0, 1000],
              ].map(([label, val, setter, min, max]: any) => (
                <label key={label} className="block p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <span className="font-bold text-slate-700 block mb-1">{label}: {val}</span>
                  <input type="range" min={min} max={max} value={val} onChange={(e) => setter(Number(e.target.value))} className="w-full" />
                </label>
              ))}
            </div>
          ) : isNlp ? (
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">Clinical Note Input (Synthetic)</label>
              <textarea
                value={nlpText}
                onChange={(e) => setNlpText(e.target.value)}
                rows={3}
                className="w-full p-3 rounded-xl border border-slate-200 text-xs font-mono"
              />
            </div>
          ) : isSensor ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <span className="font-bold text-slate-700 block mb-1">Temperature (°C): {tempC.toFixed(1)}</span>
                <input type="range" min={34.5} max={41.0} step={0.1} value={tempC} onChange={(e) => setTempC(Number(e.target.value))} className="w-full" />
              </label>
              <label className="block p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <span className="font-bold text-slate-700 block mb-1">SpO2 (%): {spo2}%</span>
                <input type="range" min={80} max={100} step={1} value={spo2} onChange={(e) => setSpo2(Number(e.target.value))} className="w-full" />
              </label>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                ["Input / Weight A", paramA, setParamA],
                ["Input / Weight B", paramB, setParamB],
                ["Bias / Offset C", paramC, setParamC],
              ].map(([label, val, setter]: any) => (
                <label key={label} className="block p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <span className="font-bold text-slate-700 block mb-1">{label}: {val.toFixed(2)}</span>
                  <input type="range" min={-2} max={2} step={0.05} value={val} onChange={(e) => setter(Number(e.target.value))} className="w-full" />
                </label>
              ))}
            </div>
          )}

          {/* Calculated Outputs */}
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-2">
            <div className="text-sky-400 font-bold flex items-center gap-1.5">
              <Activity className="w-4 h-4" /> Computed Simulation Output
            </div>
            {isConv ? (
              <div>Output Spatial Dimension O = floor(({convN} + 2*{convP} - {convK}) / {convS}) + 1 = <strong className="text-emerald-400">{convOut} × {convOut}</strong></div>
            ) : isSeg ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <div>Dice: <strong className="text-emerald-400">{dice.toFixed(4)}</strong></div>
                <div>IoU: <strong className="text-emerald-400">{iou.toFixed(4)}</strong></div>
                <div>Precision: <strong>{precision.toFixed(4)}</strong></div>
                <div>Recall/Sens: <strong>{recall.toFixed(4)}</strong></div>
                <div>F1: <strong>{f1.toFixed(4)}</strong></div>
                <div>Accuracy: <strong>{accuracy.toFixed(4)}</strong></div>
              </div>
            ) : isNlp ? (
              <div>Assertion Status: <strong className="text-emerald-400">{nlpNegated ? "NEGATED FINDING DETECTED" : "AFFIRMATIVE / PRESENT"}</strong></div>
            ) : isSensor ? (
              <div>Telemetry Status: <strong className="text-emerald-400">{sensorAlert}</strong> (Temp={tempC.toFixed(1)}°C, SpO2={spo2}%)</div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div>z = {z.toFixed(4)}</div>
                <div>ReLU(z) = {relu.toFixed(4)}</div>
                <div>Sigmoid(z) = {sigmoid.toFixed(4)}</div>
                <div>Tanh(z) = {tanhVal.toFixed(4)}</div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="font-bold text-slate-800 flex items-center gap-1.5"><Sliders className="w-3.5 h-3.5 text-adani-cyan" /> Guided Activity</div>
              <p className="text-slate-600">{activeSim.guided_activity}</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="font-bold text-slate-800 flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Concept Check</div>
              <p className="text-slate-600">{activeSim.assessment_question}</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
