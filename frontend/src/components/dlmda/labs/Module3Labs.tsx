"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Plus, Trash2, RotateCcw } from "lucide-react";
import type { LabRuntimeState } from "./Module1Labs";

interface LabComponentProps {
  labId: string;
  onStateChange?: (state: LabRuntimeState) => void;
}

/* =========================================================================
   VL12 — DNN Architecture Builder (Param & Shape Calculator)
   ========================================================================= */
function VL12DnnBuilder({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [inDim, setInDim] = useState(20);
  const [hiddenWidths, setHiddenWidths] = useState<number[]>([64, 32]);
  const [outDim, setOutDim] = useState(1);
  const [act, setAct] = useState("ReLU");

  const layerSummary = useMemo(() => {
    const dims = [inDim, ...hiddenWidths, outDim];
    let totalParams = 0;
    const layers = dims.slice(1).map((dOut, idx) => {
      const dIn = dims[idx];
      const wParams = dIn * dOut;
      const bParams = dOut;
      const total = wParams + bParams;
      totalParams += total;
      return {
        name: idx === dims.length - 2 ? "Output Layer" : `Hidden ${idx + 1} (${act})`,
        weightShape: `(${dIn}, ${dOut})`,
        biasShape: `(${dOut},)`,
        outputShape: `(Batch, ${dOut})`,
        params: total,
      };
    });
    return { layers, totalParams };
  }, [inDim, hiddenWidths, outDim, act]);

  useEffect(() => {
    onStateChange?.({ parameters: { inDim, hiddenWidths, outDim, act }, results: { totalParams: layerSummary.totalParams } });
  }, [inDim, hiddenWidths, outDim, act, layerSummary.totalParams, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
        <label className="font-semibold">Input Dim:<input type="number" min={1} max={512} value={inDim} onChange={(e) => setInDim(Math.max(1, Number(e.target.value)))} className="w-full mt-1 p-1.5 rounded border bg-white font-mono" /></label>
        <label className="font-semibold">Output Dim:<input type="number" min={1} max={20} value={outDim} onChange={(e) => setOutDim(Math.max(1, Number(e.target.value)))} className="w-full mt-1 p-1.5 rounded border bg-white font-mono" /></label>
        <label className="font-semibold">Hidden Activation:<select value={act} onChange={(e) => setAct(e.target.value)} className="w-full mt-1 p-1.5 rounded border bg-white"><option>ReLU</option><option>Sigmoid</option><option>Tanh</option></select></label>
        <div className="flex items-end gap-2">
          <button onClick={() => setHiddenWidths((w) => (w.length < 5 ? [...w, 16] : w))} className="px-3 py-1.5 rounded-lg bg-adani-cyan text-white font-bold flex items-center gap-1"><Plus className="w-3.5 h-3.5" /> Add Layer</button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {hiddenWidths.map((w, idx) => (
          <div key={idx} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200">
            <span className="font-bold">H{idx + 1}:</span>
            <input type="number" min={2} max={512} value={w} onChange={(e) => setHiddenWidths((prev) => prev.map((v, i) => (i === idx ? Math.max(2, Number(e.target.value)) : v)))} className="w-16 p-1 rounded border font-mono text-center" />
            {hiddenWidths.length > 1 && <button onClick={() => setHiddenWidths((prev) => prev.filter((_, i) => i !== idx))} className="text-rose-600"><Trash2 className="w-3.5 h-3.5" /></button>}
          </div>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="min-w-full text-left text-xs">
          <thead className="bg-slate-100 text-slate-700 font-bold">
            <tr><th className="px-3 py-2">Layer</th><th className="px-3 py-2">Weight Shape</th><th className="px-3 py-2">Bias Shape</th><th className="px-3 py-2">Output Shape</th><th className="px-3 py-2">Trainable Params</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono">
            {layerSummary.layers.map((l, i) => (
              <tr key={i}><td className="px-3 py-2 font-sans font-semibold">{l.name}</td><td className="px-3 py-2">{l.weightShape}</td><td className="px-3 py-2">{l.biasShape}</td><td className="px-3 py-2">{l.outputShape}</td><td className="px-3 py-2 font-bold text-adani-navy">{l.params.toLocaleString()}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 font-bold text-adani-navy flex justify-between">
        <span>Total Trainable Parameters</span>
        <span className="font-mono text-base">{layerSummary.totalParams.toLocaleString()}</span>
      </div>
    </div>
  );
}

/* =========================================================================
   VL13 — Forward and Backpropagation Step-by-Step Simulator
   ========================================================================= */
function VL13BackpropLab({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [x, setX] = useState(1.5);
  const [yTrue, setYTrue] = useState(1.0);
  const [w1, setW1] = useState(0.5);
  const [b1, setB1] = useState(0.1);
  const [w2, setW2] = useState(0.8);
  const [b2, setB2] = useState(-0.2);
  const [lr, setLr] = useState(0.1);
  const [stepPhase, setStepPhase] = useState(5);

  const z1 = w1 * x + b1;
  const a1 = Math.max(0, z1);
  const z2 = w2 * a1 + b2;
  const yHat = 1 / (1 + Math.exp(-z2));
  const loss = -(yTrue * Math.log(yHat + 1e-8) + (1 - yTrue) * Math.log(1 - yHat + 1e-8));
  const dz2 = yHat - yTrue;
  const dw2 = dz2 * a1;
  const da1 = dz2 * w2;
  const dz1 = z1 > 0 ? da1 : 0;
  const dw1 = dz1 * x;

  const w1New = w1 - lr * dw1;
  const w2New = w2 - lr * dw2;
  const z1New = w1New * x + b1;
  const a1New = Math.max(0, z1New);
  const yHatNew = 1 / (1 + Math.exp(-(w2New * a1New + b2)));

  useEffect(() => {
    onStateChange?.({ parameters: { x, yTrue, w1, w2, lr }, results: { yHat: +yHat.toFixed(4), loss: +loss.toFixed(4), yHatNew: +yHatNew.toFixed(4) } });
  }, [x, yTrue, w1, w2, lr, yHat, loss, yHatNew, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
        <label className="font-semibold">Input x: {x}<input type="range" min={-2} max={3} step={0.1} value={x} onChange={(e) => setX(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <label className="font-semibold">w₁: {w1}<input type="range" min={-1.5} max={1.5} step={0.1} value={w1} onChange={(e) => setW1(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <label className="font-semibold">w₂: {w2}<input type="range" min={-1.5} max={1.5} step={0.1} value={w2} onChange={(e) => setW2(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <label className="font-semibold">LR η: {lr}<input type="range" min={0.05} max={0.5} step={0.05} value={lr} onChange={(e) => setLr(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {[["1. Forward", 1], ["2. BCE Loss", 2], ["3. Gradients", 3], ["4. Weight Update", 4], ["5. Updated Pred", 5]].map(([lbl, num]) => (
          <button key={String(num)} onClick={() => setStepPhase(Number(num))} className={`px-3 py-1.5 rounded-lg font-bold border ${stepPhase >= Number(num) ? "bg-adani-navy text-white border-adani-navy" : "bg-white"}`}>{lbl}</button>
        ))}
      </div>
      <div className="p-4 rounded-2xl bg-slate-900 text-slate-100 font-mono space-y-1.5">
        {stepPhase >= 1 && <div>[Forward] z₁={z1.toFixed(4)} → a₁=ReLU(z₁)={a1.toFixed(4)} → z₂={z2.toFixed(4)} → ŷ={yHat.toFixed(4)}</div>}
        {stepPhase >= 2 && <div className="text-amber-300">[Loss] Target y={yTrue} → BCE Loss = {loss.toFixed(4)}</div>}
        {stepPhase >= 3 && <div className="text-purple-300">[Gradients] ∂L/∂z₂={dz2.toFixed(4)} | ∂L/∂w₂={dw2.toFixed(4)} | ∂L/∂w₁={dw1.toFixed(4)}</div>}
        {stepPhase >= 4 && <div className="text-sky-300">[Update] w₁_new={w1New.toFixed(4)}, w₂_new={w2New.toFixed(4)}</div>}
        {stepPhase >= 5 && <div className="text-emerald-400 font-bold">[Updated Forward] ŷ_new = {yHatNew.toFixed(4)} (closer to y={yTrue})</div>}
      </div>
    </div>
  );
}

/* =========================================================================
   VL14 — X-ray Classification (Educational Synthetic Demo)
   ========================================================================= */
function VL14XrayClassification({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const cases = [
    { id: "normal", name: "Synthetic Normal Chest X-Ray", probs: { Normal: 0.91, Consolidation: 0.05, Effusion: 0.04 } },
    { id: "consolidation", name: "Synthetic Right Lower Consolidation", probs: { Normal: 0.11, Consolidation: 0.82, Effusion: 0.07 } },
    { id: "effusion", name: "Synthetic Pleural Effusion", probs: { Normal: 0.09, Consolidation: 0.14, Effusion: 0.77 } },
  ];
  const [caseId, setCaseId] = useState("consolidation");
  const [normOn, setNormOn] = useState(true);
  const [gradCamOn, setGradCamOn] = useState(true);
  const active = cases.find((c) => c.id === caseId) || cases[0];

  useEffect(() => {
    onStateChange?.({ parameters: { caseId, normOn, gradCamOn }, results: active.probs });
  }, [caseId, normOn, gradCamOn, active.probs, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <div className="px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 font-semibold">
        Educational Demonstration Only: Uses synthetic chest phantoms and illustrative DenseNet-121 outputs. Never interpret as a clinical diagnosis.
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
        <select value={caseId} onChange={(e) => setCaseId(e.target.value)} className="p-2 rounded-lg border bg-white font-bold">
          {cases.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <div className="flex gap-3">
          <label className="flex items-center gap-1.5 font-semibold"><input type="checkbox" checked={normOn} onChange={(e) => setNormOn(e.target.checked)} /> Intensity Norm (224×224)</label>
          <label className="flex items-center gap-1.5 font-semibold"><input type="checkbox" checked={gradCamOn} onChange={(e) => setGradCamOn(e.target.checked)} /> Grad-CAM Overlay</label>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="p-4 rounded-2xl bg-white border text-center">
          <svg viewBox="0 0 140 140" className="w-40 h-40 mx-auto rounded-xl" style={{ background: normOn ? "#0F172A" : "#334155" }}>
            <ellipse cx="48" cy="68" rx="22" ry="40" fill="#475569" /><ellipse cx="92" cy="68" rx="22" ry="40" fill="#475569" />
            {caseId === "consolidation" && <circle cx="48" cy="86" r="14" fill="#94A3B8" />}
            {caseId === "effusion" && <rect x="70" y="92" width="42" height="18" rx="6" fill="#CBD5E1" />}
            {gradCamOn && caseId !== "normal" && <circle cx={caseId === "consolidation" ? 48 : 92} cy={caseId === "consolidation" ? 86 : 98} r="18" fill="#EF4444" opacity="0.55" />}
          </svg>
        </div>
        <div className="p-4 rounded-2xl bg-white border space-y-2.5">
          <div className="font-bold text-slate-800">Illustrative Class Probabilities</div>
          {Object.entries(active.probs).map(([cls, p]) => (
            <div key={cls}>
              <div className="flex justify-between font-mono mb-1"><span>{cls}</span><span className="font-bold">{(p * 100).toFixed(0)}%</span></div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden"><div className="h-full bg-adani-cyan" style={{ width: `${p * 100}%` }} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   VL15 — Medical Model Evaluation (Confusion Matrix + Zero-Div + ROC)
   ========================================================================= */
function VL15ModelEvaluation({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [tp, setTp] = useState(45);
  const [fp, setFp] = useState(15);
  const [fn, setFn] = useState(5);
  const [tn, setTn] = useState(135);
  const [thresh, setThresh] = useState(0.5);

  const safeDiv = (num: number, den: number) => (den > 0 ? num / den : 0);
  const total = tp + fp + fn + tn;
  const accuracy = safeDiv(tp + tn, total);
  const precision = safeDiv(tp, tp + fp);
  const recall = safeDiv(tp, tp + fn);
  const specificity = safeDiv(tn, tn + fp);
  const f1 = safeDiv(2 * precision * recall, precision + recall);

  useEffect(() => {
    onStateChange?.({
      parameters: { tp, fp, fn, tn, thresh },
      results: { accuracy: +accuracy.toFixed(4), precision: +precision.toFixed(4), recall: +recall.toFixed(4), specificity: +specificity.toFixed(4), f1: +f1.toFixed(4) },
    });
  }, [tp, fp, fn, tn, thresh, accuracy, precision, recall, specificity, f1, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
        <label className="font-semibold">TP: <input type="number" min={0} value={tp} onChange={(e) => setTp(Math.max(0, Number(e.target.value)))} className="w-full mt-1 p-1.5 rounded border bg-white font-mono" /></label>
        <label className="font-semibold">FP: <input type="number" min={0} value={fp} onChange={(e) => setFp(Math.max(0, Number(e.target.value)))} className="w-full mt-1 p-1.5 rounded border bg-white font-mono" /></label>
        <label className="font-semibold">FN: <input type="number" min={0} value={fn} onChange={(e) => setFn(Math.max(0, Number(e.target.value)))} className="w-full mt-1 p-1.5 rounded border bg-white font-mono" /></label>
        <label className="font-semibold">TN: <input type="number" min={0} value={tn} onChange={(e) => setTn(Math.max(0, Number(e.target.value)))} className="w-full mt-1 p-1.5 rounded border bg-white font-mono" /></label>
        <label className="font-semibold">Threshold: {thresh.toFixed(2)}<input type="range" min={0.1} max={0.9} step={0.05} value={thresh} onChange={(e) => setThresh(Number(e.target.value))} className="w-full mt-2 accent-adani-cyan" /></label>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
        {[["Accuracy", accuracy], ["Precision", precision], ["Recall / Sens", recall], ["Specificity", specificity], ["F1-Score", f1]].map(([lbl, val]) => (
          <div key={String(lbl)} className="p-3 rounded-xl bg-white border border-slate-200">
            <div className="text-[10px] font-bold uppercase text-slate-500">{lbl}</div>
            <div className="text-base font-extrabold font-mono text-adani-navy">{(Number(val) * 100).toFixed(2)}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Module3Labs({ labId, onStateChange }: LabComponentProps) {
  if (labId === "VL12") return <VL12DnnBuilder onStateChange={onStateChange} />;
  if (labId === "VL13") return <VL13BackpropLab onStateChange={onStateChange} />;
  if (labId === "VL14") return <VL14XrayClassification onStateChange={onStateChange} />;
  return <VL15ModelEvaluation onStateChange={onStateChange} />;
}
