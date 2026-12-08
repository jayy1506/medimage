"use client";

import React, { useState, useMemo, useEffect } from "react";
import type { LabRuntimeState } from "./Module1Labs";

interface LabComponentProps {
  labId: string;
  onStateChange?: (state: LabRuntimeState) => void;
}

/* =========================================================================
   VL21 — Electronic Health Record Explorer (Fictional Patient + Preprocessing)
   ========================================================================= */
function VL21EhrExplorer({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [cleanMode, setCleanMode] = useState(false);

  const visits = [
    { date: "2025-09-10", hr: 84, tempRaw: "37.1 C", tempClean: "37.1 C", lactate: null, note: "Routine follow-up; stable BP 128/80." },
    { date: "2025-12-03", hr: 114, tempRaw: "101.3 F", tempClean: "38.5 C", lactate: 2.8, note: "ED visit for fever & cough; started Azithromycin." },
    { date: "2026-01-18", hr: 78, tempRaw: "36.8 C", tempClean: "36.8 C", lactate: null, note: "Resolved infection; no acute distress." },
  ];

  useEffect(() => {
    onStateChange?.({ parameters: { cleanMode }, results: { visitCount: visits.length, missingLactateCount: 2 } });
  }, [cleanMode, visits.length, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-sky-50 p-3 rounded-2xl border border-sky-200">
        <div>
          <span className="font-bold text-adani-navy">Fictional Patient: SYN-88412</span> (58F • ICD-10: I10 Hypertension • Zero Real PHI)
        </div>
        <button onClick={() => setCleanMode((m) => !m)} className={`px-3 py-1.5 rounded-lg font-bold ${cleanMode ? "bg-emerald-600 text-white" : "bg-adani-navy text-white"}`}>
          {cleanMode ? "Showing Cleaned + Missing Flags" : "Apply Unit Harmonization & Imputation"}
        </button>
      </div>
      <div className="overflow-x-auto rounded-2xl border bg-white">
        <table className="min-w-full text-left text-xs">
          <thead className="bg-slate-100 font-bold">
            <tr><th className="px-3 py-2">Date</th><th className="px-3 py-2">HR (bpm)</th><th className="px-3 py-2">Temperature</th><th className="px-3 py-2">Lactate (mmol/L)</th>{cleanMode && <th className="px-3 py-2">Missing Flag</th>}<th className="px-3 py-2">Clinical Note</th></tr>
          </thead>
          <tbody className="divide-y font-mono">
            {visits.map((v) => (
              <tr key={v.date}>
                <td className="px-3 py-2">{v.date}</td>
                <td className="px-3 py-2">{v.hr}</td>
                <td className="px-3 py-2">{cleanMode ? v.tempClean : v.tempRaw}</td>
                <td className="px-3 py-2">{v.lactate !== null ? v.lactate : cleanMode ? "1.1 (imputed)" : "NULL"}</td>
                {cleanMode && <td className="px-3 py-2 font-bold text-adani-purple">{v.lactate === null ? "1 (missing)" : "0"}</td>}
                <td className="px-3 py-2 font-sans text-slate-700">{v.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* =========================================================================
   VL22 — Clinical Information Extraction (JSON + Relations)
   ========================================================================= */
function VL22ClinicalExtraction({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [text, setText] = useState(
    "2026-02-10: 54M admitted with worsening dyspnea. Serum creatinine 2.1 mg/dL. Started Furosemide 40 mg IV daily. Denies orthopnea."
  );

  const jsonOutput = useMemo(() => {
    const medMatches = [...text.matchAll(/\b(Furosemide|Metformin|Azithromycin)\s+(\d+\s*mg)\s*(IV|PO|IM)?/gi)].map((m) => ({
      drug: m[1], dose: m[2], route: m[3] || "unspecified", status: "ACTIVE",
    }));
    const labMatches = [...text.matchAll(/\b(creatinine|lactate|hba1c|glucose)\s+(\d+(?:\.\d+)?\s*(?:mg\/dL|mmol\/L|%))/gi)].map((m) => ({
      test: m[1], value: m[2],
    }));
    const negated = [...text.matchAll(/(?:denies|no)\s+([a-z]+)/gi)].map((m) => m[1]);
    return { medications: medMatches, labs: labMatches, negated_symptoms: negated };
  }, [text]);

  useEffect(() => {
    onStateChange?.({ parameters: { textLength: text.length }, results: jsonOutput });
  }, [text, jsonOutput, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} className="w-full p-3 rounded-xl border border-slate-300 font-mono bg-white" />
      <div className="p-4 rounded-2xl bg-slate-900 text-slate-100 font-mono overflow-x-auto">
        <div className="text-sky-400 font-bold mb-1">Structured Extraction JSON</div>
        <pre>{JSON.stringify(jsonOutput, null, 2)}</pre>
      </div>
    </div>
  );
}

/* =========================================================================
   VL23 — EHR Encoding and Embeddings
   ========================================================================= */
function VL23EhrEncoding({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const codes = ["HTN (I10)", "Diabetes (E11)", "Asthma (J45)", "CKD (N18)"];
  const embeddings: Record<string, number[]> = {
    "HTN (I10)": [0.8, 0.2, -0.4, 0.5],
    "Diabetes (E11)": [0.7, 0.4, -0.3, 0.6],
    "Asthma (J45)": [-0.2, 0.9, 0.7, -0.1],
    "CKD (N18)": [0.6, 0.1, -0.5, 0.9],
  };
  const [selected, setSelected] = useState<string[]>(["HTN (I10)", "CKD (N18)"]);
  const [age, setAge] = useState(65);

  const multiHot = codes.map((c) => (selected.includes(c) ? 1 : 0));
  const zAge = +((age - 50) / 10).toFixed(2);
  const pooledEmb = [0, 1, 2, 3].map((dim) =>
    selected.length === 0 ? 0 : +(selected.reduce((acc, c) => acc + embeddings[c][dim], 0) / selected.length).toFixed(3)
  );

  useEffect(() => {
    onStateChange?.({ parameters: { selected, age }, results: { multiHot, zAge, pooledEmb } });
  }, [selected, age, multiHot, zAge, pooledEmb, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3 rounded-2xl border">
        <div className="flex flex-wrap gap-2">
          {codes.map((c) => (
            <button key={c} onClick={() => setSelected((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]))} className={`px-2.5 py-1.5 rounded-lg font-bold border ${selected.includes(c) ? "bg-adani-navy text-white" : "bg-white"}`}>{c}</button>
          ))}
        </div>
        <label className="font-semibold">Age (μ=50, σ=10): {age}<input type="range" min={20} max={90} value={age} onChange={(e) => setAge(Number(e.target.value))} className="ml-2 accent-adani-cyan" /></label>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono">
        <div className="p-3 rounded-xl bg-white border"><div className="font-sans font-bold mb-1">Multi-Hot Vector</div>{JSON.stringify(multiHot)}</div>
        <div className="p-3 rounded-xl bg-white border"><div className="font-sans font-bold mb-1">Z-Scored Age</div>{zAge}</div>
        <div className="p-3 rounded-xl bg-sky-50 border border-sky-200"><div className="font-sans font-bold text-adani-navy mb-1">4D Pooled Embedding</div>{JSON.stringify(pooledEmb)}</div>
      </div>
    </div>
  );
}

/* =========================================================================
   VL24 — EHR Representation Evaluation
   ========================================================================= */
function VL24EhrEvaluation({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [u1, setU1] = useState(3);
  const [u2, setU2] = useState(4);
  const [v1, setV1] = useState(6);
  const [v2, setV2] = useState(8);
  const [reconErr, setReconErr] = useState(0.025);

  const dot = u1 * v1 + u2 * v2;
  const normU = Math.hypot(u1, u2);
  const normV = Math.hypot(v1, v2);
  const cosine = normU * normV > 0 ? +(dot / (normU * normV)).toFixed(4) : 0;
  const euc = +Math.hypot(u1 - v1, u2 - v2).toFixed(4);

  useEffect(() => {
    onStateChange?.({ parameters: { u: [u1, u2], v: [v1, v2] }, results: { cosine, euc, reconMSE: reconErr } });
  }, [u1, u2, v1, v2, reconErr, cosine, euc, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 bg-slate-50 p-3 rounded-2xl border">
        <label className="font-semibold">u₁: <input type="number" value={u1} onChange={(e) => setU1(Number(e.target.value))} className="w-full mt-1 p-1.5 rounded border bg-white font-mono" /></label>
        <label className="font-semibold">u₂: <input type="number" value={u2} onChange={(e) => setU2(Number(e.target.value))} className="w-full mt-1 p-1.5 rounded border bg-white font-mono" /></label>
        <label className="font-semibold">v₁: <input type="number" value={v1} onChange={(e) => setV1(Number(e.target.value))} className="w-full mt-1 p-1.5 rounded border bg-white font-mono" /></label>
        <label className="font-semibold">v₂: <input type="number" value={v2} onChange={(e) => setV2(Number(e.target.value))} className="w-full mt-1 p-1.5 rounded border bg-white font-mono" /></label>
        <label className="font-semibold">Recon MSE: <input type="number" step="0.005" value={reconErr} onChange={(e) => setReconErr(Number(e.target.value))} className="w-full mt-1 p-1.5 rounded border bg-white font-mono" /></label>
      </div>
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="p-3 rounded-xl bg-sky-50 border border-sky-200"><div className="text-[10px] font-bold uppercase text-adani-cyan">Cosine Similarity</div><div className="text-lg font-extrabold font-mono text-adani-navy">{cosine}</div></div>
        <div className="p-3 rounded-xl bg-purple-50 border border-purple-200"><div className="text-[10px] font-bold uppercase text-adani-purple">Euclidean Distance</div><div className="text-lg font-extrabold font-mono text-adani-purple">{euc}</div></div>
        <div className="p-3 rounded-xl bg-white border"><div className="text-[10px] font-bold uppercase text-slate-500">Downstream AUROC (Ref)</div><div className="text-lg font-extrabold font-mono">0.874</div></div>
      </div>
    </div>
  );
}

export default function Module5Labs({ labId, onStateChange }: LabComponentProps) {
  if (labId === "VL21") return <VL21EhrExplorer onStateChange={onStateChange} />;
  if (labId === "VL22") return <VL22ClinicalExtraction onStateChange={onStateChange} />;
  if (labId === "VL23") return <VL23EhrEncoding onStateChange={onStateChange} />;
  return <VL24EhrEvaluation onStateChange={onStateChange} />;
}
