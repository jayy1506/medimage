"use client";

import React, { useState, useMemo, useEffect } from "react";
import type { LabRuntimeState } from "./Module1Labs";

interface LabComponentProps {
  labId: string;
  onStateChange?: (state: LabRuntimeState) => void;
}

/* =========================================================================
   VL16 — MRI Sequence Explorer (T1, T2, FLAIR, T1c Synthetic Phantom)
   ========================================================================= */
function VL16MriExplorer({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const sequences = {
    T1w: { csf: "#0F172A", wm: "#94A3B8", edema: "#334155", rim: "#475569", note: "CSF dark; gray/white matter anatomy crisp." },
    T2w: { csf: "#F8FAFC", wm: "#64748B", edema: "#E2E8F0", rim: "#CBD5E1", note: "Both CSF ventricles and tumor edema appear bright." },
    FLAIR: { csf: "#0F172A", wm: "#64748B", edema: "#F8FAFC", rim: "#CBD5E1", note: "CSF suppressed (dark) while peritumoral edema stays bright!" },
    T1c: { csf: "#0F172A", wm: "#94A3B8", edema: "#334155", rim: "#F8FAFC", note: "Gadolinium brightens the active blood-brain barrier tumor rim." },
  };
  const [seq, setSeq] = useState<keyof typeof sequences>("FLAIR");
  const cur = sequences[seq];
  useEffect(() => { onStateChange?.({ parameters: { sequence: seq }, results: { contrastNote: cur.note } }); }, [seq, cur.note, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(sequences) as (keyof typeof sequences)[]).map((s) => (
          <button key={s} onClick={() => setSeq(s)} className={`px-3.5 py-1.5 rounded-xl font-bold border ${seq === s ? "bg-adani-navy text-white border-adani-navy" : "bg-slate-50 border-slate-200"}`}>{s}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="p-4 rounded-2xl bg-white border text-center">
          <svg viewBox="0 0 140 140" className="w-44 h-44 mx-auto rounded-full bg-slate-950 border-4 border-slate-700">
            <ellipse cx="70" cy="70" rx="54" ry="60" fill={cur.wm} />
            <ellipse cx="58" cy="64" rx="8" ry="16" fill={cur.csf} /><ellipse cx="82" cy="64" rx="8" ry="16" fill={cur.csf} />
            <circle cx="92" cy="84" r="18" fill={cur.edema} /><circle cx="92" cy="84" r="10" fill={cur.rim} stroke="#E11D48" strokeWidth="1" />
          </svg>
        </div>
        <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 space-y-2">
          <div className="font-bold text-sm text-adani-navy">{seq} Contrast Behavior (Synthetic Phantom)</div>
          <p className="text-slate-700 leading-relaxed">{cur.note}</p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   VL17 — DenseNet Architecture Visualizer (FC-DenseNet Encoder-Decoder)
   ========================================================================= */
function VL17DenseNetVisualizer({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [inCh, setInCh] = useState(4);
  const [k, setK] = useState(12);
  const [layersPerBlock, setLayersPerBlock] = useState(4);
  const [blocks, setBlocks] = useState(3);

  const trace = useMemo(() => {
    let ch = 24;
    let res = 128;
    const rows: { stage: string; shape: string; note: string }[] = [{ stage: "Stem Conv (4 MRI seq)", shape: `(B, ${ch}, ${res}, ${res})`, note: `Reads ${inCh} input MRI channels` }];
    for (let b = 1; b <= blocks; b++) {
      ch = ch + layersPerBlock * k;
      rows.push({ stage: `Encoder DenseBlock ${b}`, shape: `(B, ${ch}, ${res}, ${res})`, note: `Concatenates +${layersPerBlock * k} channels (k=${k})` });
      ch = Math.floor(ch * 0.5);
      res = Math.max(8, Math.floor(res / 2));
      rows.push({ stage: `Transition ${b} (1×1 + Pool)`, shape: `(B, ${ch}, ${res}, ${res})`, note: "Compresses channels 50% & halves H,W" });
    }
    rows.push({ stage: "Segmentation Decoder + Skip", shape: `(B, 4, 128, 128)`, note: "Upsamples back to pixel-level mask (4 tumor classes)" });
    return rows;
  }, [inCh, k, layersPerBlock, blocks]);

  useEffect(() => { onStateChange?.({ parameters: { inCh, k, layersPerBlock, blocks }, results: { stages: trace.length } }); }, [inCh, k, layersPerBlock, blocks, trace.length, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
        <label className="font-semibold">MRI Input Ch: {inCh}<input type="range" min={1} max={4} step={1} value={inCh} onChange={(e) => setInCh(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <label className="font-semibold">Growth Rate k: {k}<input type="range" min={8} max={24} step={4} value={k} onChange={(e) => setK(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <label className="font-semibold">Layers/Block L: {layersPerBlock}<input type="range" min={2} max={6} step={1} value={layersPerBlock} onChange={(e) => setLayersPerBlock(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <label className="font-semibold">Dense Blocks: {blocks}<input type="range" min={2} max={4} step={1} value={blocks} onChange={(e) => setBlocks(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
      </div>
      <div className="overflow-x-auto rounded-2xl border bg-white">
        <table className="min-w-full text-left text-xs">
          <thead className="bg-slate-100 font-bold"><tr><th className="px-3 py-2">Stage</th><th className="px-3 py-2">Tensor Shape</th><th className="px-3 py-2">Operation</th></tr></thead>
          <tbody className="divide-y">{trace.map((r, i) => <tr key={i}><td className="px-3 py-2 font-semibold">{r.stage}</td><td className="px-3 py-2 font-mono text-adani-navy">{r.shape}</td><td className="px-3 py-2 text-slate-600">{r.note}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

/* =========================================================================
   VL18 — Brain Tumor Segmentation (Threshold + Opacity + Live Dice/IoU)
   ========================================================================= */
function VL18TumorSegmentation({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [thresh, setThresh] = useState(0.5);
  const [opacity, setOpacity] = useState(0.65);

  const { gt, probs } = useMemo(() => {
    const g: number[][] = [];
    const p: number[][] = [];
    for (let r = 0; r < 8; r++) {
      const gr: number[] = [];
      const pr: number[] = [];
      for (let c = 0; c < 8; c++) {
        const dist = Math.hypot(r - 3.5, c - 3.5);
        gr.push(dist <= 2.1 ? 1 : 0);
        pr.push(+Math.max(0.05, Math.min(0.98, 1.0 - dist * 0.28)).toFixed(2));
      }
      g.push(gr);
      p.push(pr);
    }
    return { gt: g, probs: p };
  }, []);

  const stats = useMemo(() => {
    let tp = 0, fp = 0, fn = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const pred = probs[r][c] >= thresh ? 1 : 0;
        if (pred === 1 && gt[r][c] === 1) tp++;
        else if (pred === 1 && gt[r][c] === 0) fp++;
        else if (pred === 0 && gt[r][c] === 1) fn++;
      }
    }
    const dice = (2 * tp) / Math.max(1, 2 * tp + fp + fn);
    const iou = tp / Math.max(1, tp + fp + fn);
    return { tp, fp, fn, dice: +dice.toFixed(4), iou: +iou.toFixed(4) };
  }, [gt, probs, thresh]);

  useEffect(() => { onStateChange?.({ parameters: { thresh, opacity }, results: stats }); }, [thresh, opacity, stats, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
        <label className="font-semibold">Prediction Threshold: {thresh.toFixed(2)}<input type="range" min={0.15} max={0.9} step={0.05} value={thresh} onChange={(e) => setThresh(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <label className="font-semibold">Overlay Opacity: {Math.round(opacity * 100)}%<input type="range" min={0.1} max={1} step={0.05} value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-3 rounded-2xl bg-white border"><div className="font-bold mb-2">Ground Truth Mask (8×8)</div><div className="grid grid-cols-8 gap-1">{gt.flat().map((v, i) => <div key={i} className={`h-6 rounded ${v ? "bg-emerald-500" : "bg-slate-800"}`} />)}</div></div>
        <div className="p-3 rounded-2xl bg-white border"><div className="font-bold mb-2">Predicted Overlay (TP=Green, FP=Amber, FN=Rose)</div><div className="grid grid-cols-8 gap-1">{probs.flat().map((pv, i) => { const g = gt.flat()[i]; const pr = pv >= thresh ? 1 : 0; const bg = pr && g ? "bg-emerald-500" : pr && !g ? "bg-amber-400" : !pr && g ? "bg-rose-500" : "bg-slate-800"; return <div key={i} className={`h-6 rounded ${bg}`} style={{ opacity: pr || g ? opacity : 1 }} />; })}</div></div>
      </div>
      <div className="grid grid-cols-4 gap-3 text-center">
        <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-200 font-bold text-adani-navy">Dice: {stats.dice}</div>
        <div className="p-2.5 rounded-xl bg-purple-50 border border-purple-200 font-bold text-adani-purple">IoU: {stats.iou}</div>
        <div className="p-2.5 rounded-xl bg-white border font-mono">TP:{stats.tp} FP:{stats.fp}</div>
        <div className="p-2.5 rounded-xl bg-white border font-mono">FN:{stats.fn}</div>
      </div>
    </div>
  );
}

/* =========================================================================
   VL19 — Segmentation Model Evaluation (Interactive Pixel Grid)
   ========================================================================= */
function VL19SegmentationMetrics({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const gtGrid = useMemo(() => Array.from({ length: 36 }, (_, i) => ([7, 8, 9, 13, 14, 15, 19, 20, 21].includes(i) ? 1 : 0)), []);
  const [predGrid, setPredGrid] = useState<number[]>(() => Array.from({ length: 36 }, (_, i) => ([7, 8, 13, 14, 15, 20, 21, 22].includes(i) ? 1 : 0)));

  let tp = 0, fp = 0, fn = 0, tn = 0;
  predGrid.forEach((p, i) => {
    const g = gtGrid[i];
    if (p === 1 && g === 1) tp++;
    else if (p === 1 && g === 0) fp++;
    else if (p === 0 && g === 1) fn++;
    else tn++;
  });
  const dice = (2 * tp) / Math.max(1, 2 * tp + fp + fn);
  const iou = tp / Math.max(1, tp + fp + fn);
  const pixAcc = (tp + tn) / 36;

  useEffect(() => { onStateChange?.({ parameters: { predActivePixels: tp + fp }, results: { tp, fp, fn, dice: +dice.toFixed(4), iou: +iou.toFixed(4), pixAcc: +pixAcc.toFixed(4) } }); }, [tp, fp, fn, dice, iou, pixAcc, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <div className="text-slate-600">Click any cell in the 6×6 grid below to toggle predicted tumor pixels against the ground truth square:</div>
      <div className="grid grid-cols-6 gap-1.5 max-w-xs mx-auto">
        {predGrid.map((p, i) => {
          const g = gtGrid[i];
          const cls = p && g ? "bg-emerald-500 text-white" : p && !g ? "bg-amber-400 text-slate-900" : !p && g ? "bg-rose-500 text-white" : "bg-slate-100 text-slate-500";
          const tag = p && g ? "TP" : p && !g ? "FP" : !p && g ? "FN" : "TN";
          return (
            <button key={i} onClick={() => setPredGrid((prev) => prev.map((v, idx) => (idx === i ? 1 - v : v)))} className={`h-10 rounded-lg font-mono font-bold border ${cls}`}>{tag}</button>
          );
        })}
      </div>
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 font-bold">Dice: {dice.toFixed(4)}</div>
        <div className="p-3 rounded-xl bg-purple-50 border border-purple-200 font-bold">IoU: {iou.toFixed(4)}</div>
        <div className="p-3 rounded-xl bg-slate-50 border font-bold">Pixel Acc: {(pixAcc * 100).toFixed(1)}%</div>
      </div>
    </div>
  );
}

/* =========================================================================
   VL20 — High-Grade Glioma Classification (Illustrative + WHO Caveat)
   ========================================================================= */
function VL20HggClassification({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [enhRatio, setEnhRatio] = useState(0.65);
  const [edemaVol, setEdemaVol] = useState(35);
  const logit = 4.2 * enhRatio + 0.04 * edemaVol - 3.2;
  const pHgg = +(1 / (1 + Math.exp(-logit))).toFixed(4);
  const pLgg = +(1 - pHgg).toFixed(4);
  const entropy = +(-(pHgg * Math.log2(pHgg + 1e-8) + pLgg * Math.log2(pLgg + 1e-8))).toFixed(4);

  useEffect(() => { onStateChange?.({ parameters: { enhRatio, edemaVol }, results: { pHgg, pLgg, entropy } }); }, [enhRatio, edemaVol, pHgg, pLgg, entropy, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <div className="px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 font-semibold">
        WHO CNS5 Clinical Boundary: Historical BraTS HGG/LGG labels do NOT replace pathology or molecular markers (e.g., IDH mutation). MRI alone cannot establish tumor grade.
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-3 rounded-2xl border">
        <label className="font-semibold">ROI Enhancing Rim Ratio: {enhRatio.toFixed(2)}<input type="range" min={0} max={1} step={0.05} value={enhRatio} onChange={(e) => setEnhRatio(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <label className="font-semibold">Edema Volume (cm³): {edemaVol}<input type="range" min={5} max={80} step={5} value={edemaVol} onChange={(e) => setEdemaVol(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
      </div>
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="p-3 rounded-xl bg-white border"><div className="text-[10px] font-bold uppercase text-slate-500">Illustrative P(HGG)</div><div className="text-lg font-extrabold font-mono text-rose-700">{(pHgg * 100).toFixed(1)}%</div></div>
        <div className="p-3 rounded-xl bg-white border"><div className="text-[10px] font-bold uppercase text-slate-500">Illustrative P(LGG)</div><div className="text-lg font-extrabold font-mono text-emerald-700">{(pLgg * 100).toFixed(1)}%</div></div>
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200"><div className="text-[10px] font-bold uppercase text-amber-800">Shannon Uncertainty</div><div className="text-lg font-extrabold font-mono text-amber-900">{entropy} bits</div></div>
      </div>
    </div>
  );
}

export default function Module4Labs({ labId, onStateChange }: LabComponentProps) {
  if (labId === "VL16") return <VL16MriExplorer onStateChange={onStateChange} />;
  if (labId === "VL17") return <VL17DenseNetVisualizer onStateChange={onStateChange} />;
  if (labId === "VL18") return <VL18TumorSegmentation onStateChange={onStateChange} />;
  if (labId === "VL19") return <VL19SegmentationMetrics onStateChange={onStateChange} />;
  return <VL20HggClassification onStateChange={onStateChange} />;
}
