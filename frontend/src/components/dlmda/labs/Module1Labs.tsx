"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Play, RotateCcw, Plus, Activity } from "lucide-react";

export interface LabRuntimeState {
  parameters: Record<string, unknown>;
  results: Record<string, unknown>;
}

interface LabComponentProps {
  labId: string;
  onStateChange?: (state: LabRuntimeState) => void;
}

/* =========================================================================
   VL01 — Interactive Artificial Neuron
   ========================================================================= */
function VL01ArtificialNeuron({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [x1, setX1] = useState(0.8);
  const [x2, setX2] = useState(0.4);
  const [x3, setX3] = useState(0.9);
  const [w1, setW1] = useState(0.5);
  const [w2, setW2] = useState(-0.3);
  const [w3, setW3] = useState(0.7);
  const [bias, setBias] = useState(0.1);
  const [activation, setActivation] = useState<"relu" | "sigmoid" | "tanh" | "linear">("sigmoid");

  const p1 = x1 * w1;
  const p2 = x2 * w2;
  const p3 = x3 * w3;
  const weightedSum = p1 + p2 + p3;
  const z = weightedSum + bias;

  const activate = (val: number, fn: typeof activation) => {
    if (fn === "relu") return Math.max(0, val);
    if (fn === "sigmoid") return 1 / (1 + Math.exp(-val));
    if (fn === "tanh") return Math.tanh(val);
    return val;
  };
  const output = activate(z, activation);

  useEffect(() => {
    onStateChange?.({
      parameters: { x: [x1, x2, x3], w: [w1, w2, w3], bias, activation },
      results: { weightedSum: +weightedSum.toFixed(4), z: +z.toFixed(4), output: +output.toFixed(4) },
    });
  }, [x1, x2, x3, w1, w2, w3, bias, activation, weightedSum, z, output, onStateChange]);

  // SVG Activation curve points for z in [-4, 4]
  const curvePoints = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const zv = -4 + (i / 40) * 8;
      const yv = activate(zv, activation);
      const sx = 24 + (i / 40) * 232;
      const clampedY = Math.max(-2, Math.min(2, yv));
      const sy = activation === "sigmoid" ? 130 - clampedY * 100 : 80 - clampedY * 32;
      pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
    }
    return pts.join(" ");
  }, [activation]);

  const markerX = 24 + ((Math.max(-4, Math.min(4, z)) + 4) / 8) * 232;
  const clampedOut = Math.max(-2, Math.min(2, output));
  const markerY = activation === "sigmoid" ? 130 - clampedOut * 100 : 80 - clampedOut * 32;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      {/* Controls */}
      <div className="xl:col-span-5 space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">Inputs &amp; Weights</span>
          <button
            onClick={() => { setX1(0.8); setX2(0.4); setX3(0.9); setW1(0.5); setW2(-0.3); setW3(0.7); setBias(0.1); setActivation("sigmoid"); }}
            className="text-[11px] font-bold text-adani-cyan flex items-center gap-1 hover:underline"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>
        {[
          { label: "x₁ (Temp norm)", val: x1, set: setX1, min: 0, max: 1, step: 0.05 },
          { label: "w₁", val: w1, set: setW1, min: -2, max: 2, step: 0.1 },
          { label: "x₂ (HR norm)", val: x2, set: setX2, min: 0, max: 1, step: 0.05 },
          { label: "w₂", val: w2, set: setW2, min: -2, max: 2, step: 0.1 },
          { label: "x₃ (RR norm)", val: x3, set: setX3, min: 0, max: 1, step: 0.05 },
          { label: "w₃", val: w3, set: setW3, min: -2, max: 2, step: 0.1 },
          { label: "Bias (b)", val: bias, set: setBias, min: -3, max: 3, step: 0.1 },
        ].map((ctrl) => (
          <div key={ctrl.label} className="text-xs">
            <div className="flex justify-between font-semibold text-slate-700">
              <span>{ctrl.label}</span>
              <span className="font-mono text-adani-navy">{ctrl.val.toFixed(2)}</span>
            </div>
            <input type="range" min={ctrl.min} max={ctrl.max} step={ctrl.step} value={ctrl.val} onChange={(e) => ctrl.set(parseFloat(e.target.value))} className="w-full accent-adani-cyan" />
          </div>
        ))}
        <div className="pt-1">
          <div className="text-xs font-bold text-slate-700 mb-1.5">Activation Function</div>
          <div className="grid grid-cols-4 gap-1.5">
            {(["relu", "sigmoid", "tanh", "linear"] as const).map((fn) => (
              <button
                key={fn}
                onClick={() => setActivation(fn)}
                className={`py-1.5 rounded-lg text-[11px] font-bold uppercase border ${activation === fn ? "bg-adani-navy text-white border-adani-navy" : "bg-white text-slate-700 border-slate-200"}`}
              >
                {fn}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Visualization & Live Math */}
      <div className="xl:col-span-7 space-y-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200">
          <div className="text-xs font-bold text-slate-700 mb-2">Activation Response Curve f(z)</div>
          <svg viewBox="0 0 280 155" className="w-full h-44 bg-slate-50 rounded-xl border border-slate-200">
            <line x1="24" y1="80" x2="256" y2="80" stroke="#CBD5E1" strokeWidth="1" />
            <line x1="140" y1="15" x2="140" y2="140" stroke="#CBD5E1" strokeWidth="1" />
            <polyline fill="none" stroke="#0077B6" strokeWidth="2.5" points={curvePoints} />
            <circle cx={markerX} cy={markerY} r="5.5" fill="#E11D48" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x="14" y="148" className="text-[9px] fill-slate-500">z = -4</text>
            <text x="132" y="148" className="text-[9px] fill-slate-500">0</text>
            <text x="236" y="148" className="text-[9px] fill-slate-500">z = +4</text>
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[10px] font-bold uppercase text-slate-500">Weighted Sum</div>
            <div className="text-lg font-extrabold font-mono text-slate-900">{weightedSum.toFixed(4)}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[10px] font-bold uppercase text-slate-500">Logit z = sum + b</div>
            <div className="text-lg font-extrabold font-mono text-adani-navy">{z.toFixed(4)}</div>
          </div>
          <div className="p-3 rounded-xl bg-sky-50 border border-sky-200">
            <div className="text-[10px] font-bold uppercase text-adani-cyan">Output ({activation})</div>
            <div className="text-lg font-extrabold font-mono text-adani-navy">{output.toFixed(4)}</div>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono space-y-1">
          <div>1. w₁x₁ + w₂x₂ + w₃x₃ = ({p1.toFixed(3)}) + ({p2.toFixed(3)}) + ({p3.toFixed(3)}) = {weightedSum.toFixed(4)}</div>
          <div>2. z = {weightedSum.toFixed(4)} + ({bias.toFixed(2)}) = {z.toFixed(4)}</div>
          <div>3. ŷ = {activation}({z.toFixed(4)}) = {output.toFixed(4)}</div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   VL02 — Neural Network Learning (Live 2-Layer MLP Gradient Trainer)
   ========================================================================= */
function VL02NeuralNetworkLearning({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [hiddenLayers, setHiddenLayers] = useState(1);
  const [neurons, setNeurons] = useState(4);
  const [lr, setLr] = useState(0.25);
  const [actFn, setActFn] = useState<"sigmoid" | "tanh">("sigmoid");
  const [epochs, setEpochs] = useState(40);
  const [lossHistory, setLossHistory] = useState<number[]>([]);
  const [finalAcc, setFinalAcc] = useState<number>(0);

  // Synthetic 8-patient 2D risk cohort (non-linear XOR-like separation)
  const dataset = useMemo(
    () => [
      { x: [0.1, 0.2], y: 0 }, { x: [0.2, 0.1], y: 0 },
      { x: [0.8, 0.9], y: 0 }, { x: [0.9, 0.8], y: 0 },
      { x: [0.15, 0.85], y: 1 }, { x: [0.25, 0.75], y: 1 },
      { x: [0.85, 0.15], y: 1 }, { x: [0.75, 0.25], y: 1 },
    ],
    []
  );

  const runTraining = () => {
    // Deterministic seeded PRNG so training is repeatable and valid
    let seed = 42 + neurons + hiddenLayers * 7;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return (seed / 4294967296 - 0.5) * 2;
    };

    const W1 = Array.from({ length: neurons }, () => [rand(), rand()]);
    const b1 = Array.from({ length: neurons }, () => 0);
    const W2 = Array.from({ length: neurons }, () => rand());
    let b2 = 0;

    const sig = (v: number) => 1 / (1 + Math.exp(-Math.max(-20, Math.min(20, v))));
    const act = (v: number) => (actFn === "sigmoid" ? sig(v) : Math.tanh(v));
    const dact = (a: number) => (actFn === "sigmoid" ? a * (1 - a) : 1 - a * a);

    const history: number[] = [];
    for (let ep = 0; ep < epochs; ep++) {
      let totalLoss = 0;
      for (const sample of dataset) {
        const h = W1.map((row, j) => act(row[0] * sample.x[0] + row[1] * sample.x[1] + b1[j]));
        const outLogit = h.reduce((acc, hj, j) => acc + hj * W2[j], b2);
        const yHat = sig(outLogit);
        const eps = 1e-7;
        totalLoss += -(sample.y * Math.log(yHat + eps) + (1 - sample.y) * Math.log(1 - yHat + eps));

        const dz2 = yHat - sample.y;
        for (let j = 0; j < neurons; j++) {
          const dw2 = dz2 * h[j];
          const dh = dz2 * W2[j] * dact(h[j]);
          W2[j] -= lr * dw2;
          W1[j][0] -= lr * dh * sample.x[0];
          W1[j][1] -= lr * dh * sample.x[1];
          b1[j] -= lr * dh;
        }
        b2 -= lr * dz2;
      }
      history.push(+(totalLoss / dataset.length).toFixed(4));
    }

    let correct = 0;
    for (const sample of dataset) {
      const h = W1.map((row, j) => act(row[0] * sample.x[0] + row[1] * sample.x[1] + b1[j]));
      const yHat = sig(h.reduce((acc, hj, j) => acc + hj * W2[j], b2));
      if ((yHat >= 0.5 ? 1 : 0) === sample.y) correct++;
    }
    setLossHistory(history);
    setFinalAcc(+(correct / dataset.length).toFixed(2));
  };

  useEffect(() => {
    runTraining();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    onStateChange?.({
      parameters: { hiddenLayers, neurons, lr, actFn, epochs },
      results: { finalLoss: lossHistory[lossHistory.length - 1] ?? null, trainAccuracy: finalAcc },
    });
  }, [hiddenLayers, neurons, lr, actFn, epochs, lossHistory, finalAcc, onStateChange]);

  const maxLoss = Math.max(1.0, ...lossHistory);
  const poly = lossHistory
    .map((l, i) => `${20 + (i / Math.max(1, lossHistory.length - 1)) * 240},${130 - (l / maxLoss) * 105}`)
    .join(" ");

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      <div className="xl:col-span-5 space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
        <div className="font-bold uppercase tracking-wider text-slate-600">Hyperparameters</div>
        <div>
          <div className="flex justify-between font-semibold"><span>Hidden Layers (Display Depth)</span><span className="font-mono">{hiddenLayers}</span></div>
          <input type="range" min={1} max={3} step={1} value={hiddenLayers} onChange={(e) => setHiddenLayers(parseInt(e.target.value, 10))} className="w-full accent-adani-cyan" />
        </div>
        <div>
          <div className="flex justify-between font-semibold"><span>Neurons / Layer</span><span className="font-mono">{neurons}</span></div>
          <input type="range" min={2} max={8} step={1} value={neurons} onChange={(e) => setNeurons(parseInt(e.target.value, 10))} className="w-full accent-adani-cyan" />
        </div>
        <div>
          <div className="flex justify-between font-semibold"><span>Learning Rate (η)</span><span className="font-mono">{lr.toFixed(2)}</span></div>
          <input type="range" min={0.05} max={1.2} step={0.05} value={lr} onChange={(e) => setLr(parseFloat(e.target.value))} className="w-full accent-adani-cyan" />
        </div>
        <div>
          <div className="flex justify-between font-semibold"><span>Training Iterations</span><span className="font-mono">{epochs}</span></div>
          <input type="range" min={10} max={120} step={10} value={epochs} onChange={(e) => setEpochs(parseInt(e.target.value, 10))} className="w-full accent-adani-cyan" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {(["sigmoid", "tanh"] as const).map((fn) => (
            <button key={fn} onClick={() => setActFn(fn)} className={`py-1.5 rounded-lg font-bold uppercase border ${actFn === fn ? "bg-adani-navy text-white border-adani-navy" : "bg-white border-slate-200"}`}>{fn}</button>
          ))}
        </div>
        <button onClick={runTraining} className="w-full py-2.5 rounded-xl bg-adani-cyan hover:bg-sky-700 text-white font-bold flex items-center justify-center gap-1.5">
          <Play className="w-3.5 h-3.5" /> Train Real Gradient Descent
        </button>
      </div>

      <div className="xl:col-span-7 space-y-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700">Live Binary Cross-Entropy Loss Curve</span>
            <span className="text-[11px] font-mono text-emerald-700 font-bold">
              Topology: 2 → {Array.from({ length: hiddenLayers }, () => neurons).join(" → ")} → 1
            </span>
          </div>
          <svg viewBox="0 0 280 150" className="w-full h-44 bg-slate-50 rounded-xl border border-slate-200">
            <line x1="20" y1="130" x2="260" y2="130" stroke="#CBD5E1" strokeWidth="1" />
            <line x1="20" y1="20" x2="20" y2="130" stroke="#CBD5E1" strokeWidth="1" />
            {poly && <polyline fill="none" stroke="#662D91" strokeWidth="2.5" points={poly} />}
            <text x="24" y="144" className="text-[9px] fill-slate-500">Epoch 1</text>
            <text x="224" y="144" className="text-[9px] fill-slate-500">Epoch {epochs}</text>
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[10px] font-bold uppercase text-slate-500">Initial Loss</div>
            <div className="text-base font-extrabold font-mono">{(lossHistory[0] ?? 0).toFixed(4)}</div>
          </div>
          <div className="p-3 rounded-xl bg-sky-50 border border-sky-200">
            <div className="text-[10px] font-bold uppercase text-adani-cyan">Final Loss</div>
            <div className="text-base font-extrabold font-mono text-adani-navy">{(lossHistory[lossHistory.length - 1] ?? 0).toFixed(4)}</div>
          </div>
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
            <div className="text-[10px] font-bold uppercase text-emerald-700">Synthetic Acc</div>
            <div className="text-base font-extrabold font-mono text-emerald-900">{(finalAcc * 100).toFixed(0)}%</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   VL03 — Healthcare ML Classification (Synthetic Cohort + KNN / LogReg)
   ========================================================================= */
function VL03HealthcareML({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [algo, setAlgo] = useState<"logreg" | "knn" | "stump">("logreg");
  const [splitPct, setSplitPct] = useState(75);
  const [kVal, setKVal] = useState(3);

  const syntheticCohort = useMemo(() => {
    const pts: { f1: number; f2: number; y: number }[] = [];
    for (let i = 0; i < 40; i++) {
      const f1 = ((i * 37) % 100) / 100;
      const f2 = ((i * 53 + 19) % 100) / 100;
      const risk = 0.9 * f1 + 0.8 * f2 > 0.92 ? 1 : 0;
      pts.push({ f1, f2, y: risk });
    }
    return pts;
  }, []);

  const splitIdx = Math.round((splitPct / 100) * syntheticCohort.length);
  const train = syntheticCohort.slice(0, splitIdx);
  const test = syntheticCohort.slice(splitIdx);

  const metrics = useMemo(() => {
    let tp = 0, fp = 0, fn = 0, tn = 0;
    const predict = (f1: number, f2: number) => {
      if (algo === "logreg") return 0.9 * f1 + 0.8 * f2 > 0.9 ? 1 : 0;
      if (algo === "stump") return f1 > 0.52 ? 1 : 0;
      const sorted = [...train]
        .map((p) => ({ d: (p.f1 - f1) ** 2 + (p.f2 - f2) ** 2, y: p.y }))
        .sort((a, b) => a.d - b.d)
        .slice(0, kVal);
      const votes = sorted.reduce((acc, s) => acc + s.y, 0);
      return votes >= Math.ceil(kVal / 2) ? 1 : 0;
    };

    for (const p of test) {
      const pred = predict(p.f1, p.f2);
      if (pred === 1 && p.y === 1) tp++;
      else if (pred === 1 && p.y === 0) fp++;
      else if (pred === 0 && p.y === 1) fn++;
      else tn++;
    }
    const acc = (tp + tn) / Math.max(1, test.length);
    const prec = tp + fp > 0 ? tp / (tp + fp) : 0;
    const rec = tp + fn > 0 ? tp / (tp + fn) : 0;
    const f1 = prec + rec > 0 ? (2 * prec * rec) / (prec + rec) : 0;
    return { tp, fp, fn, tn, acc, prec, rec, f1 };
  }, [algo, train, test, kVal]);

  useEffect(() => {
    onStateChange?.({
      parameters: { algo, splitPct, kVal, dataset: "synthetic_40_patients" },
      results: metrics,
    });
  }, [algo, splitPct, kVal, metrics, onStateChange]);

  return (
    <div className="space-y-4">
      <div className="px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 font-medium">
        Synthetic Healthcare Cohort (40 simulated patients: normalized Age &amp; Biomarker vs Positive/Negative risk).
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
        <div>
          <div className="font-bold mb-1.5">Classifier</div>
          <div className="flex gap-1.5">
            {([["logreg", "LogReg"], ["knn", "KNN"], ["stump", "Tree Stump"]] as const).map(([id, lbl]) => (
              <button key={id} onClick={() => setAlgo(id)} className={`px-2.5 py-1.5 rounded-lg font-bold border ${algo === id ? "bg-adani-navy text-white border-adani-navy" : "bg-white border-slate-200"}`}>{lbl}</button>
            ))}
          </div>
        </div>
        <div>
          <div className="flex justify-between font-bold mb-1"><span>Train Split</span><span className="font-mono">{splitPct}% / {100 - splitPct}%</span></div>
          <input type="range" min={50} max={85} step={5} value={splitPct} onChange={(e) => setSplitPct(parseInt(e.target.value, 10))} className="w-full accent-adani-cyan" />
        </div>
        <div>
          <div className="flex justify-between font-bold mb-1"><span>KNN Neighbors (k)</span><span className="font-mono">{kVal}</span></div>
          <input type="range" min={1} max={7} step={2} disabled={algo !== "knn"} value={kVal} onChange={(e) => setKVal(parseInt(e.target.value, 10))} className="w-full accent-adani-cyan disabled:opacity-40" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-slate-200">
          <div className="text-xs font-bold text-slate-700 mb-2">2D Test Cohort Scatter &amp; Separation</div>
          <svg viewBox="0 0 220 170" className="w-full h-44 bg-slate-50 rounded-xl border border-slate-200">
            {algo === "logreg" && <line x1="20" y1="150" x2="195" y2="20" stroke="#0077B6" strokeWidth="2" strokeDasharray="4 3" />}
            {algo === "stump" && <line x1="114" y1="15" x2="114" y2="155" stroke="#662D91" strokeWidth="2" strokeDasharray="4 3" />}
            {test.map((p, idx) => (
              <circle key={idx} cx={20 + p.f1 * 180} cy={155 - p.f2 * 135} r="4.5" fill={p.y === 1 ? "#E11D48" : "#0D9488"} opacity="0.85" />
            ))}
          </svg>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
          <div className="text-xs font-bold text-slate-700">Held-Out Test Confusion Matrix (n={test.length})</div>
          <div className="grid grid-cols-2 gap-2 text-center text-xs">
            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 font-bold text-emerald-900">TP: {metrics.tp}</div>
            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 font-bold text-amber-900">FP: {metrics.fp}</div>
            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 font-bold text-rose-900">FN: {metrics.fn}</div>
            <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-200 font-bold text-sky-900">TN: {metrics.tn}</div>
          </div>
          <div className="grid grid-cols-4 gap-2 text-center text-[11px] font-mono">
            <div className="p-2 rounded-lg bg-slate-50 border">Acc {(metrics.acc * 100).toFixed(0)}%</div>
            <div className="p-2 rounded-lg bg-slate-50 border">Prec {(metrics.prec * 100).toFixed(0)}%</div>
            <div className="p-2 rounded-lg bg-slate-50 border">Rec {(metrics.rec * 100).toFixed(0)}%</div>
            <div className="p-2 rounded-lg bg-slate-50 border">F1 {(metrics.f1 * 100).toFixed(0)}%</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   VL04 — Clinical NLP & Entity Extraction (Rule-Based Demo)
   ========================================================================= */
function VL04ClinicalNLP({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [note, setNote] = useState(
    "62yo presents with dry cough and fever 38.6C. Denies chest pain. Prescribed Azithromycin 500 mg PO daily. CXR shows no pneumothorax."
  );

  const parsed = useMemo(() => {
    const normalized = note.toLowerCase().replace(/[^\w\s.%]/g, " ");
    const tokens = normalized.split(/\s+/).filter(Boolean);
    const lexicon = [
      { term: "dry cough", type: "Symptom" },
      { term: "cough", type: "Symptom" },
      { term: "fever", type: "Symptom" },
      { term: "chest pain", type: "Symptom" },
      { term: "dyspnea", type: "Symptom" },
      { term: "azithromycin", type: "Medication" },
      { term: "metformin", type: "Medication" },
      { term: "furosemide", type: "Medication" },
      { term: "pneumothorax", type: "Diagnosis" },
      { term: "pneumonia", type: "Diagnosis" },
      { term: "hypertension", type: "Diagnosis" },
    ];
    const negCues = ["no", "denies", "without", "negative", "ruled out"];
    const entities = lexicon
      .filter((item) => normalized.includes(item.term))
      .map((item) => {
        const idx = normalized.indexOf(item.term);
        const prefix = normalized.slice(Math.max(0, idx - 22), idx);
        const negated = negCues.some((cue) => new RegExp(`\\b${cue}\\b`).test(prefix));
        return { ...item, assertion: negated ? "NEGATED" : "PRESENT" };
      });
    return { tokens, entities };
  }, [note]);

  useEffect(() => {
    onStateChange?.({
      parameters: { noteLength: note.length },
      results: { tokenCount: parsed.tokens.length, entities: parsed.entities },
    });
  }, [note, parsed, onStateChange]);

  return (
    <div className="space-y-4">
      <div className="px-3 py-2 rounded-xl bg-sky-50 border border-sky-200 text-xs text-adani-navy font-medium">
        Rule-Based Lexicon + NegEx Window Demonstration (explicitly distinct from contextual trained transformers like BioBERT).
      </div>
      <textarea
        rows={3}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="w-full p-3 rounded-xl border border-slate-300 text-xs font-mono bg-white focus:outline-none focus:ring-2 focus:ring-adani-cyan"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="text-xs font-bold text-slate-700 mb-2">Tokens ({parsed.tokens.length})</div>
          <div className="flex flex-wrap gap-1.5">
            {parsed.tokens.slice(0, 32).map((t, i) => (
              <span key={i} className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[11px] font-mono text-slate-700">{t}</span>
            ))}
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-slate-200">
          <div className="text-xs font-bold text-slate-700 mb-2">Extracted Entities &amp; Negation</div>
          <div className="space-y-1.5">
            {parsed.entities.map((e, i) => (
              <div key={i} className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-50 border border-slate-200">
                <span className="font-semibold text-slate-900">{e.term} <span className="text-[10px] text-slate-500">({e.type})</span></span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${e.assertion === "NEGATED" ? "bg-rose-100 text-rose-800" : "bg-emerald-100 text-emerald-800"}`}>
                  {e.assertion}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Module1Labs({ labId, onStateChange }: LabComponentProps) {
  if (labId === "VL01") return <VL01ArtificialNeuron onStateChange={onStateChange} />;
  if (labId === "VL02") return <VL02NeuralNetworkLearning onStateChange={onStateChange} />;
  if (labId === "VL03") return <VL03HealthcareML onStateChange={onStateChange} />;
  return <VL04ClinicalNLP onStateChange={onStateChange} />;
}
