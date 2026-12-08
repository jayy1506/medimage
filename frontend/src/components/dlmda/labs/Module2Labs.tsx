"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Play, Pause, SkipBack, SkipForward, RotateCcw } from "lucide-react";
import type { LabRuntimeState } from "./Module1Labs";

interface LabComponentProps {
  labId: string;
  onStateChange?: (state: LabRuntimeState) => void;
}

/* =========================================================================
   VL05 — CNN Convolution Playground (Prev / Next / Auto / Reset + Filters)
   ========================================================================= */
function VL05ConvolutionPlayground({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const baseMatrix = useMemo(
    () => [
      [10, 10, 10, 80, 80, 80],
      [10, 10, 10, 80, 80, 80],
      [10, 10, 10, 80, 80, 80],
      [10, 10, 10, 80, 80, 80],
      [20, 20, 20, 90, 90, 90],
      [20, 20, 20, 90, 90, 90],
    ],
    []
  );
  const presets: Record<string, number[][]> = {
    edge: [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]],
    sharpen: [[0, -1, 0], [-1, 5, -1], [0, -1, 0]],
    blur: [[1, 1, 1], [1, 1, 1], [1, 1, 1]],
  };

  const [filterName, setFilterName] = useState<"edge" | "sharpen" | "blur" | "custom">("edge");
  const [kernel, setKernel] = useState<number[][]>(presets.edge);
  const [padding, setPadding] = useState(0);
  const [stride, setStride] = useState(1);
  const [stepIdx, setStepIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const padded = useMemo(() => {
    const n = baseMatrix.length;
    const pSize = n + 2 * padding;
    return Array.from({ length: pSize }, (_, r) =>
      Array.from({ length: pSize }, (_, c) => {
        const rr = r - padding;
        const cc = c - padding;
        return rr >= 0 && rr < n && cc >= 0 && cc < n ? baseMatrix[rr][cc] : 0;
      })
    );
  }, [baseMatrix, padding]);

  const outDim = Math.max(1, Math.floor((baseMatrix.length + 2 * padding - 3) / stride) + 1);
  const totalSteps = outDim * outDim;
  const clampedStep = Math.min(stepIdx, totalSteps - 1);
  const curRow = Math.floor(clampedStep / outDim);
  const curCol = clampedStep % outDim;

  const featureMap = useMemo(() => {
    const out: number[][] = [];
    for (let r = 0; r < outDim; r++) {
      const row: number[] = [];
      for (let c = 0; c < outDim; c++) {
        let sum = 0;
        for (let kr = 0; kr < 3; kr++) {
          for (let kc = 0; kc < 3; kc++) {
            sum += padded[r * stride + kr][c * stride + kc] * kernel[kr][kc];
          }
        }
        row.push(filterName === "blur" ? Math.round(sum / 9) : sum);
      }
      out.push(row);
    }
    return out;
  }, [padded, kernel, stride, outDim, filterName]);

  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % totalSteps);
    }, 700);
    return () => clearInterval(id);
  }, [autoPlay, totalSteps]);

  useEffect(() => {
    onStateChange?.({
      parameters: { filterName, padding, stride, step: clampedStep },
      results: { outDim: `${outDim}x${outDim}`, currentOutputCell: featureMap[curRow]?.[curCol] ?? 0 },
    });
  }, [filterName, padding, stride, clampedStep, outDim, featureMap, curRow, curCol, onStateChange]);

  const terms: string[] = [];
  for (let kr = 0; kr < 3; kr++) {
    for (let kc = 0; kc < 3; kc++) {
      const pix = padded[curRow * stride + kr]?.[curCol * stride + kc] ?? 0;
      terms.push(`${pix}×${kernel[kr][kc]}`);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs">
        <div className="flex flex-wrap gap-1.5">
          {(["edge", "sharpen", "blur", "custom"] as const).map((f) => (
            <button
              key={f}
              onClick={() => {
                setFilterName(f);
                if (f !== "custom") setKernel(presets[f]);
                setStepIdx(0);
              }}
              className={`px-2.5 py-1.5 rounded-lg font-bold capitalize border ${filterName === f ? "bg-adani-navy text-white border-adani-navy" : "bg-white border-slate-200"}`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <label className="font-semibold">Pad: <select value={padding} onChange={(e) => { setPadding(Number(e.target.value)); setStepIdx(0); }} className="ml-1 px-2 py-1 rounded border bg-white"><option value={0}>0</option><option value={1}>1</option></select></label>
          <label className="font-semibold">Stride: <select value={stride} onChange={(e) => { setStride(Number(e.target.value)); setStepIdx(0); }} className="ml-1 px-2 py-1 rounded border bg-white"><option value={1}>1</option><option value={2}>2</option></select></label>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
        <div className="p-3 rounded-2xl bg-white border border-slate-200">
          <div className="text-xs font-bold text-slate-700 mb-2">Input Matrix ({padded.length}×{padded.length})</div>
          <div className="grid gap-1 font-mono text-[11px]" style={{ gridTemplateColumns: `repeat(${padded.length}, minmax(0, 1fr))` }}>
            {padded.map((row, r) =>
              row.map((val, c) => {
                const inWindow = r >= curRow * stride && r < curRow * stride + 3 && c >= curCol * stride && c < curCol * stride + 3;
                return (
                  <div key={`${r}-${c}`} className={`p-1.5 text-center rounded border ${inWindow ? "bg-sky-100 border-adani-cyan font-bold text-adani-navy" : "bg-slate-50 border-slate-200 text-slate-600"}`}>
                    {val}
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-white border border-slate-200 space-y-2">
          <div className="text-xs font-bold text-slate-700">3×3 Kernel ({filterName})</div>
          <div className="grid grid-cols-3 gap-1.5">
            {kernel.map((row, r) =>
              row.map((val, c) => (
                <input
                  key={`${r}-${c}`}
                  type="number"
                  value={val}
                  onChange={(e) => {
                    setFilterName("custom");
                    const copy = kernel.map((kr) => [...kr]);
                    copy[r][c] = Number(e.target.value) || 0;
                    setKernel(copy);
                  }}
                  className="p-1.5 text-center font-mono text-xs border rounded-lg bg-slate-50"
                />
              ))
            )}
          </div>
          <div className="flex items-center justify-center gap-2 pt-2">
            <button onClick={() => setStepIdx((s) => Math.max(0, s - 1))} className="p-1.5 rounded-lg border bg-slate-50 hover:bg-slate-100" title="Previous"><SkipBack className="w-3.5 h-3.5" /></button>
            <button onClick={() => setAutoPlay((a) => !a)} className="px-3 py-1.5 rounded-lg bg-adani-cyan text-white text-xs font-bold flex items-center gap-1">{autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />} {autoPlay ? "Pause" : "Auto"}</button>
            <button onClick={() => setStepIdx((s) => (s + 1) % totalSteps)} className="p-1.5 rounded-lg border bg-slate-50 hover:bg-slate-100" title="Next"><SkipForward className="w-3.5 h-3.5" /></button>
            <button onClick={() => { setAutoPlay(false); setStepIdx(0); }} className="p-1.5 rounded-lg border bg-slate-50 hover:bg-slate-100" title="Reset"><RotateCcw className="w-3.5 h-3.5" /></button>
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-white border border-slate-200">
          <div className="text-xs font-bold text-slate-700 mb-2">Feature Map ({outDim}×{outDim})</div>
          <div className="grid gap-1 font-mono text-[11px]" style={{ gridTemplateColumns: `repeat(${outDim}, minmax(0, 1fr))` }}>
            {featureMap.map((row, r) =>
              row.map((val, c) => (
                <div key={`${r}-${c}`} className={`p-1.5 text-center rounded border ${r === curRow && c === curCol ? "bg-purple-100 border-adani-purple font-bold text-adani-purple" : "bg-slate-50 border-slate-200"}`}>
                  {val}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-slate-900 text-slate-100 text-[11px] font-mono">
        Output[{curRow},{curCol}] = {terms.join(" + ")} {filterName === "blur" ? "/ 9 " : ""}= <span className="text-sky-400 font-bold">{featureMap[curRow]?.[curCol]}</span>
      </div>
    </div>
  );
}

/* =========================================================================
   VL06 — Padding, Stride & Pooling
   ========================================================================= */
function VL06PaddingPooling({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [n, setN] = useState(6);
  const [padMode, setPadMode] = useState<"valid" | "same" | "custom">("valid");
  const [customPad, setCustomPad] = useState(1);
  const [k, setK] = useState(3);
  const [stride, setStride] = useState(1);
  const [poolType, setPoolType] = useState<"max" | "avg">("max");

  const effectivePad = padMode === "valid" ? 0 : padMode === "same" ? Math.floor((k - 1) / 2) : customPad;
  const convOut = Math.max(1, Math.floor((n + 2 * effectivePad - k) / stride) + 1);
  const poolOut = Math.max(1, Math.floor((convOut - 2) / 2) + 1);

  const sample4x4 = [[12, 24, 18, 9], [6, 42, 31, 15], [8, 19, 55, 22], [4, 11, 29, 36]];
  const pooled2x2 = [
    [
      poolType === "max" ? Math.max(12, 24, 6, 42) : Math.round((12 + 24 + 6 + 42) / 4),
      poolType === "max" ? Math.max(18, 9, 31, 15) : Math.round((18 + 9 + 31 + 15) / 4),
    ],
    [
      poolType === "max" ? Math.max(8, 19, 4, 11) : Math.round((8 + 19 + 4 + 11) / 4),
      poolType === "max" ? Math.max(55, 22, 29, 36) : Math.round((55 + 22 + 29 + 36) / 4),
    ],
  ];

  useEffect(() => {
    onStateChange?.({ parameters: { n, padMode, effectivePad, k, stride, poolType }, results: { convOut, poolOut } });
  }, [n, padMode, effectivePad, k, stride, poolType, convOut, poolOut, onStateChange]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
        <label className="font-semibold">Input N: <span className="font-mono">{n}</span><input type="range" min={4} max={64} step={2} value={n} onChange={(e) => setN(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <label className="font-semibold">Padding Mode:
          <select value={padMode} onChange={(e) => setPadMode(e.target.value as any)} className="w-full mt-1 p-1.5 rounded border bg-white">
            <option value="valid">Valid (P=0)</option>
            <option value="same">Same (P=floor((K-1)/2))</option>
            <option value="custom">Custom</option>
          </select>
        </label>
        <label className="font-semibold">Stride S: <span className="font-mono">{stride}</span><input type="range" min={1} max={4} step={1} value={stride} onChange={(e) => setStride(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <label className="font-semibold">Kernel K / Custom P:
          <div className="flex gap-1 mt-1">
            <select value={k} onChange={(e) => setK(Number(e.target.value))} className="p-1.5 rounded border bg-white"><option value={3}>K=3</option><option value={5}>K=5</option></select>
            {padMode === "custom" && <input type="number" min={0} max={4} value={customPad} onChange={(e) => setCustomPad(Number(e.target.value))} className="w-16 p-1.5 rounded border bg-white" />}
          </div>
        </label>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="p-3 rounded-xl bg-slate-50 border"><div className="text-[10px] font-bold uppercase text-slate-500">Effective Padding</div><div className="text-lg font-extrabold font-mono">{effectivePad}</div></div>
        <div className="p-3 rounded-xl bg-sky-50 border border-sky-200"><div className="text-[10px] font-bold uppercase text-adani-cyan">Conv Output Size</div><div className="text-lg font-extrabold font-mono text-adani-navy">{convOut} × {convOut}</div></div>
        <div className="p-3 rounded-xl bg-purple-50 border border-purple-200"><div className="text-[10px] font-bold uppercase text-adani-purple">After 2×2 Pool (S=2)</div><div className="text-lg font-extrabold font-mono text-adani-purple">{poolOut} × {poolOut}</div></div>
      </div>

      <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-700">2×2 Pooling Verification on 4×4 Sample Feature Map</span>
          <div className="flex gap-1.5 text-xs">
            {(["max", "avg"] as const).map((pt) => (
              <button key={pt} onClick={() => setPoolType(pt)} className={`px-3 py-1 rounded-lg font-bold uppercase border ${poolType === pt ? "bg-adani-navy text-white" : "bg-slate-50"}`}>{pt} Pool</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 items-center">
          <div className="grid grid-cols-4 gap-1 font-mono text-xs">{sample4x4.flat().map((v, i) => <div key={i} className="p-2 text-center rounded bg-slate-50 border">{v}</div>)}</div>
          <div className="grid grid-cols-2 gap-1.5 font-mono text-xs">{pooled2x2.flat().map((v, i) => <div key={i} className="p-3 text-center rounded bg-emerald-50 border border-emerald-200 font-bold text-emerald-900">{v}</div>)}</div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   VL07 — RNN Sequence Visualization (Unrolled + LSTM/GRU Comparison)
   ========================================================================= */
function VL07RnnVisualizer({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [seqStr, setSeqStr] = useState("0.4, 0.8, 0.2, 0.9");
  const [h0, setH0] = useState(0.0);
  const [wxh, setWxh] = useState(0.8);
  const [whh, setWhh] = useState(0.6);
  const [variant, setVariant] = useState<"rnn" | "lstm" | "gru">("rnn");

  const steps = useMemo(() => {
    const xs = seqStr.split(",").map((s) => parseFloat(s.trim())).filter((v) => !Number.isNaN(v)).slice(0, 6);
    let h = h0;
    return xs.map((x, idx) => {
      const z = whh * h + wxh * x;
      const hNext = variant === "rnn" ? Math.tanh(z) : variant === "gru" ? 0.65 * h + 0.35 * Math.tanh(z) : Math.tanh(0.8 * z + 0.3 * h);
      const step = { t: idx + 1, x, hPrev: h, hNext: +hNext.toFixed(4) };
      h = hNext;
      return step;
    });
  }, [seqStr, h0, wxh, whh, variant]);

  useEffect(() => {
    onStateChange?.({ parameters: { seqStr, h0, wxh, whh, variant }, results: { finalHidden: steps[steps.length - 1]?.hNext ?? h0 } });
  }, [seqStr, h0, wxh, whh, variant, steps, h0, onStateChange]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
        <label className="font-semibold">Sequence x_t:<input value={seqStr} onChange={(e) => setSeqStr(e.target.value)} className="w-full mt-1 p-1.5 rounded border bg-white font-mono" /></label>
        <label className="font-semibold">W_xh: {wxh.toFixed(2)}<input type="range" min={-1.5} max={1.5} step={0.1} value={wxh} onChange={(e) => setWxh(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <label className="font-semibold">W_hh: {whh.toFixed(2)}<input type="range" min={-1.5} max={1.5} step={0.1} value={whh} onChange={(e) => setWhh(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <label className="font-semibold">Cell View:
          <select value={variant} onChange={(e) => setVariant(e.target.value as any)} className="w-full mt-1 p-1.5 rounded border bg-white">
            <option value="rnn">Vanilla RNN (tanh)</option>
            <option value="lstm">LSTM (Cell + Forget/Input/Out)</option>
            <option value="gru">GRU (Update + Reset)</option>
          </select>
        </label>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {steps.map((st) => (
          <div key={st.t} className="p-3 rounded-xl bg-white border border-slate-200 text-xs space-y-1">
            <div className="font-bold text-adani-purple">Time Step t={st.t}</div>
            <div className="font-mono text-slate-600">x_{st.t} = {st.x}</div>
            <div className="font-mono text-slate-600">h_{st.t - 1} = {st.hPrev.toFixed(3)}</div>
            <div className="font-mono font-bold text-adani-navy">h_{st.t} = {st.hNext}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   VL08 — Restricted Boltzmann Machine
   ========================================================================= */
function VL08RbmLab({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [visible, setVisible] = useState<number[]>([1, 1, 0, 0]);
  const [W, setW] = useState<number[][]>([
    [0.9, -0.4, 0.2],
    [0.8, -0.3, 0.1],
    [-0.5, 0.9, 0.4],
    [-0.6, 0.8, 0.3],
  ]);

  const sig = (z: number) => 1 / (1 + Math.exp(-z));
  const pHidden = W[0].map((_, j) => +sig(visible.reduce((acc, v, i) => acc + v * W[i][j], 0)).toFixed(4));
  const hSample = pHidden.map((p) => (p >= 0.5 ? 1 : 0));
  const pRecon = W.map((row) => +sig(row.reduce((acc, w, j) => acc + w * hSample[j], 0)).toFixed(4));
  const energy = -visible.reduce((acc, v, i) => acc + hSample.reduce((s2, h, j) => s2 + v * W[i][j] * h, acc), 0);

  const runCd1Step = () => {
    const lr = 0.2;
    setW((prev) =>
      prev.map((row, i) => row.map((w, j) => +(w + lr * (visible[i] * pHidden[j] - pRecon[i] * pHidden[j])).toFixed(3)))
    );
  };

  useEffect(() => {
    onStateChange?.({ parameters: { visible }, results: { pHidden, pRecon, energy: +energy.toFixed(3) } });
  }, [visible, pHidden, pRecon, energy, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 p-3 rounded-2xl border border-slate-200">
        <div className="flex items-center gap-2">
          <span className="font-bold">Toggle Visible Units v:</span>
          {visible.map((v, i) => (
            <button key={i} onClick={() => setVisible((prev) => prev.map((x, idx) => (idx === i ? 1 - x : x)))} className={`px-3 py-1.5 rounded-lg font-mono font-bold border ${v === 1 ? "bg-adani-navy text-white" : "bg-white text-slate-700"}`}>
              v{i + 1}={v}
            </button>
          ))}
        </div>
        <button onClick={runCd1Step} className="px-3 py-1.5 rounded-lg bg-adani-cyan text-white font-bold">Run CD-1 Weight Update</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-white border"><div className="font-bold mb-1">Hidden P(h=1|v)</div><div className="font-mono">{JSON.stringify(pHidden)}</div></div>
        <div className="p-3 rounded-xl bg-white border"><div className="font-bold mb-1">Reconstructed P(v|h)</div><div className="font-mono">{JSON.stringify(pRecon)}</div></div>
        <div className="p-3 rounded-xl bg-sky-50 border border-sky-200"><div className="font-bold text-adani-navy mb-1">Joint Energy E(v,h)</div><div className="text-lg font-extrabold font-mono text-adani-navy">{energy.toFixed(3)}</div></div>
      </div>
    </div>
  );
}

/* =========================================================================
   VL09 — Deep Belief Network
   ========================================================================= */
function VL09DbnLab({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [stage, setStage] = useState(1);
  const stages = [
    { id: 1, title: "Stage 1: Greedy RBM-1 Pretraining (Undirected)", desc: "RBM-1 learns low-level features h^(1) from raw unlabeled medical data using Contrastive Divergence." },
    { id: 2, title: "Stage 2: Greedy RBM-2 Pretraining (Undirected)", desc: "RBM-1 is frozen; its hidden vector h^(1) becomes the visible input to train RBM-2 -> h^(2)." },
    { id: 3, title: "Stage 3: Final Hybrid DBN Topology", desc: "Lower edges become directed generative links (h^2 -> h^1 -> v), while only the top two layers remain an undirected RBM." },
    { id: 4, title: "Stage 4: Supervised Backprop Fine-Tuning", desc: "Attach a Softmax diagnostic head and fine-tune all initialized layers jointly on labeled patient scans." },
  ];
  const cur = stages[stage - 1];
  useEffect(() => { onStateChange?.({ parameters: { stage }, results: { stageTitle: cur.title } }); }, [stage, cur.title, onStateChange]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        {stages.map((s) => (
          <button key={s.id} onClick={() => setStage(s.id)} className={`p-2.5 rounded-xl font-bold border text-left ${stage === s.id ? "bg-adani-navy text-white border-adani-navy" : "bg-slate-50 border-slate-200"}`}>
            Stage {s.id}
          </button>
        ))}
      </div>
      <div className="p-5 rounded-2xl bg-sky-50 border border-sky-200 space-y-2">
        <div className="text-sm font-bold text-adani-navy">{cur.title}</div>
        <p className="text-xs text-slate-700 leading-relaxed">{cur.desc}</p>
      </div>
    </div>
  );
}

/* =========================================================================
   VL10 — GAN Adversarial Learning (Simulated 1D Minimax Demonstration)
   ========================================================================= */
function VL10GanLab({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [step, setStep] = useState(0);
  const [noiseScale, setNoiseScale] = useState(1.0);
  const genMean = +(2.0 + (5.0 - 2.0) * (1 - Math.exp(-step * 0.25))).toFixed(3);
  const realMean = 5.0;
  const dScoreReal = +(0.95 - 0.45 * (1 - Math.exp(-step * 0.2))).toFixed(3);
  const dScoreFake = +(0.08 + 0.42 * (1 - Math.exp(-step * 0.2))).toFixed(3);
  const dLoss = +(-Math.log(dScoreReal) - Math.log(1 - dScoreFake)).toFixed(4);
  const gLoss = +(-Math.log(dScoreFake)).toFixed(4);

  useEffect(() => {
    onStateChange?.({ parameters: { step, noiseScale }, results: { genMean, realMean, dLoss, gLoss } });
  }, [step, noiseScale, genMean, dLoss, gLoss, onStateChange]);

  return (
    <div className="space-y-4">
      <div className="px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 font-medium">
        Simulated 1D Adversarial Minimax Progression (target distribution μ = 5.0). Synthetic GAN outputs are never clinically valid without radiologist verification.
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs">
        <label className="font-semibold">Latent Noise σ: {noiseScale.toFixed(1)}<input type="range" min={0.2} max={2.0} step={0.2} value={noiseScale} onChange={(e) => setNoiseScale(Number(e.target.value))} className="ml-2 accent-adani-cyan" /></label>
        <div className="flex gap-2">
          <button onClick={() => setStep((s) => s + 1)} className="px-3 py-1.5 rounded-lg bg-adani-cyan text-white font-bold">Step Adversarial Epoch (+1)</button>
          <button onClick={() => setStep(0)} className="px-3 py-1.5 rounded-lg bg-white border font-bold">Reset</button>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div className="p-3 rounded-xl bg-white border"><div className="text-[10px] font-bold uppercase text-slate-500">Epoch</div><div className="text-lg font-extrabold font-mono">{step}</div></div>
        <div className="p-3 rounded-xl bg-white border"><div className="text-[10px] font-bold uppercase text-slate-500">Gen Mean vs Real</div><div className="text-lg font-extrabold font-mono text-adani-cyan">{genMean} / 5.0</div></div>
        <div className="p-3 rounded-xl bg-purple-50 border border-purple-200"><div className="text-[10px] font-bold uppercase text-adani-purple">D Loss</div><div className="text-lg font-extrabold font-mono">{dLoss}</div></div>
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><div className="text-[10px] font-bold uppercase text-emerald-700">G Loss</div><div className="text-lg font-extrabold font-mono">{gLoss}</div></div>
      </div>
    </div>
  );
}

/* =========================================================================
   VL11 — Medical Image Explainability (Grad-CAM / Saliency Demonstration)
   ========================================================================= */
function VL11ExplainabilityLab({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [opacity, setOpacity] = useState(0.65);
  const [targetClass, setTargetClass] = useState<"consolidation" | "cardiomegaly">("consolidation");
  const [method, setMethod] = useState<"gradcam" | "saliency">("gradcam");

  useEffect(() => {
    onStateChange?.({ parameters: { opacity, targetClass, method }, results: { note: "Synthetic Grad-CAM/Saliency visual demonstration" } });
  }, [opacity, targetClass, method, onStateChange]);

  return (
    <div className="space-y-4">
      <div className="px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900 font-semibold">
        Clinical Safety Notice: Highlighted Grad-CAM / Saliency regions are visual explanation aids ONLY and do NOT independently establish a clinical diagnosis.
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs">
        <label className="font-semibold">Target Class:
          <select value={targetClass} onChange={(e) => setTargetClass(e.target.value as any)} className="w-full mt-1 p-1.5 rounded border bg-white">
            <option value="consolidation">Right Lower Consolidation (0.84)</option>
            <option value="cardiomegaly">Cardiomegaly (0.76)</option>
          </select>
        </label>
        <label className="font-semibold">Method:
          <select value={method} onChange={(e) => setMethod(e.target.value as any)} className="w-full mt-1 p-1.5 rounded border bg-white">
            <option value="gradcam">Grad-CAM Heatmap</option>
            <option value="saliency">Input Gradient Saliency</option>
          </select>
        </label>
        <label className="font-semibold">Heatmap Opacity: {Math.round(opacity * 100)}%
          <input type="range" min={0} max={1} step={0.05} value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="w-full accent-adani-cyan" />
        </label>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center text-xs">
        <div className="p-3 rounded-xl bg-white border"><div className="font-bold mb-2">Synthetic Chest Phantom</div><svg viewBox="0 0 120 120" className="w-32 h-32 mx-auto bg-slate-900 rounded-lg"><ellipse cx="42" cy="58" rx="18" ry="34" fill="#334155" /><ellipse cx="78" cy="58" rx="18" ry="34" fill="#334155" /><ellipse cx="60" cy="68" rx="14" ry="18" fill="#64748B" /></svg></div>
        <div className="p-3 rounded-xl bg-white border"><div className="font-bold mb-2">{method === "gradcam" ? "Grad-CAM Map" : "Saliency Map"}</div><svg viewBox="0 0 120 120" className="w-32 h-32 mx-auto bg-slate-900 rounded-lg">{targetClass === "consolidation" ? <circle cx="42" cy="74" r={method === "gradcam" ? 18 : 10} fill="#EF4444" opacity="0.85" /> : <circle cx="60" cy="68" r={method === "gradcam" ? 20 : 12} fill="#F59E0B" opacity="0.85" />}</svg></div>
        <div className="p-3 rounded-xl bg-white border"><div className="font-bold mb-2">Overlay ({Math.round(opacity * 100)}%)</div><svg viewBox="0 0 120 120" className="w-32 h-32 mx-auto bg-slate-900 rounded-lg"><ellipse cx="42" cy="58" rx="18" ry="34" fill="#334155" /><ellipse cx="78" cy="58" rx="18" ry="34" fill="#334155" /><ellipse cx="60" cy="68" rx="14" ry="18" fill="#64748B" />{targetClass === "consolidation" ? <circle cx="42" cy="74" r={method === "gradcam" ? 18 : 10} fill="#EF4444" opacity={opacity} /> : <circle cx="60" cy="68" r={method === "gradcam" ? 20 : 12} fill="#F59E0B" opacity={opacity} />}</svg></div>
      </div>
    </div>
  );
}

export default function Module2Labs({ labId, onStateChange }: LabComponentProps) {
  if (labId === "VL05") return <VL05ConvolutionPlayground onStateChange={onStateChange} />;
  if (labId === "VL06") return <VL06PaddingPooling onStateChange={onStateChange} />;
  if (labId === "VL07") return <VL07RnnVisualizer onStateChange={onStateChange} />;
  if (labId === "VL08") return <VL08RbmLab onStateChange={onStateChange} />;
  if (labId === "VL09") return <VL09DbnLab onStateChange={onStateChange} />;
  if (labId === "VL10") return <VL10GanLab onStateChange={onStateChange} />;
  return <VL11ExplainabilityLab onStateChange={onStateChange} />;
}
