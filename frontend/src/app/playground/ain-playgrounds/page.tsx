"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Cpu, ChevronLeft, RotateCcw, AlertTriangle, Sliders } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { UserNav } from "@/components/UserNav";
import { AIN_PLAYGROUNDS } from "@/data/ainLabsData";

export default function AinPlaygroundsPage() {
  const [activeId, setActiveId] = useState<string>(AIN_PLAYGROUNDS[0].id);
  const [paramA, setParamA] = useState<number>(0.65);
  const [paramB, setParamB] = useState<number>(0.45);
  const [bias, setBias] = useState<number>(-0.2);
  const [mode, setMode] = useState<string>("relu");

  const activeSpec = useMemo(
    () => AIN_PLAYGROUNDS.find((p) => p.id === activeId) || AIN_PLAYGROUNDS[0],
    [activeId]
  );

  const reset = () => {
    setParamA(0.65);
    setParamB(0.45);
    setBias(-0.2);
    setMode("relu");
  };

  // Real interactive mathematical outputs for each of the 8 playgrounds
  const output = useMemo(() => {
    const z = paramA * 0.8 + paramB * 0.6 + bias;
    const sigmoid = +(1 / (1 + Math.exp(-z))).toFixed(4);
    const relu = +Math.max(0, z).toFixed(4);
    const tanh = +Math.tanh(z).toFixed(4);
    const convOut = Math.floor((6 + 2 * (paramA > 0.5 ? 1 : 0) - 3) / (paramB > 0.5 ? 2 : 1)) + 1;

    // 16-point SVG polyline for EEG / Disease Progression / Activation curves
    const points = Array.from({ length: 16 }, (_, i) => {
      const t = i / 15;
      let yVal = 0.5;
      if (activeId === "eeg-sim") {
        const freq = mode === "ictal" ? 3 : 10;
        yVal = 0.5 + 0.35 * Math.sin(2 * Math.PI * freq * t) * paramA + (paramB - 0.5) * 0.2;
      } else if (activeId === "progression-sim") {
        yVal = Math.max(0.1, Math.min(0.95, 0.2 + t * (0.7 * paramA - 0.3 * paramB)));
      } else {
        yVal = 1 / (1 + Math.exp(-((t - 0.5) * 6 * paramA + bias)));
      }
      const x = 15 + i * 24;
      const y = 110 - Math.max(0.05, Math.min(0.95, yVal)) * 90;
      return `${x},${y.toFixed(1)}`;
    }).join(" ");

    return { z: +z.toFixed(4), sigmoid, relu, tanh, convOut, points };
  }, [activeId, paramA, paramB, bias, mode]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <BrandLogo className="w-8 h-8" size={32} />
            <div>
              <span className="text-sm font-extrabold text-adani-navy block leading-none">
                AI for Neurology Playground
              </span>
              <span className="text-[10px] font-bold text-cyan-700 uppercase tracking-wider">
                CSME 15809.1 • 8 Interactive Simulators
              </span>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/playground"
              className="text-xs font-bold text-slate-600 hover:text-indigo-700 inline-flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Practical Hub
            </Link>
            <Link
              href="/playground/ain-labs"
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
            >
              8 AIN Virtual Labs
            </Link>
            <UserNav />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6 flex-1">
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 flex items-center gap-3 text-xs text-amber-900">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Educational Playground:</strong> All interactive simulators use synthetic mathematical models for concept exploration and are not clinical diagnostic tools.
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <aside className="lg:col-span-4 space-y-2">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 px-1">
              8 Interactive Simulators
            </h2>
            {AIN_PLAYGROUNDS.map((pg) => (
              <button
                key={pg.id}
                type="button"
                onClick={() => {
                  setActiveId(pg.id);
                  reset();
                }}
                className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                  pg.id === activeSpec.id
                    ? "bg-indigo-50 border-indigo-400 shadow-xs"
                    : "bg-white border-slate-200 hover:border-indigo-300"
                }`}
              >
                <span className="text-[10px] font-bold uppercase text-cyan-700 block">
                  {pg.category}
                </span>
                <span className="text-xs font-bold text-slate-900">{pg.title}</span>
              </button>
            ))}
          </aside>

          <section className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase text-indigo-600">
                  {activeSpec.category}
                </span>
                <h1 className="text-xl font-extrabold text-slate-900">{activeSpec.title}</h1>
                <p className="text-xs text-slate-600 mt-1">{activeSpec.description}</p>
              </div>
              <button
                type="button"
                onClick={reset}
                className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 rounded-xl p-4 border border-slate-200 text-xs">
              <label className="space-y-1">
                <span className="font-semibold text-slate-700 flex justify-between">
                  <span>Parameter A (Weight / Gain)</span>
                  <span className="font-mono text-indigo-700">{paramA.toFixed(2)}</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={paramA}
                  onChange={(e) => setParamA(parseFloat(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700 flex justify-between">
                  <span>Parameter B (Signal / Mitig.)</span>
                  <span className="font-mono text-cyan-700">{paramB.toFixed(2)}</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={paramB}
                  onChange={(e) => setParamB(parseFloat(e.target.value))}
                  className="w-full accent-cyan-600"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-slate-700 flex justify-between">
                  <span>Bias / Offset</span>
                  <span className="font-mono text-slate-700">{bias.toFixed(2)}</span>
                </span>
                <input
                  type="range"
                  min={-1}
                  max={1}
                  step={0.1}
                  value={bias}
                  onChange={(e) => setBias(parseFloat(e.target.value))}
                  className="w-full accent-slate-700"
                />
              </label>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              {[
                { id: "relu", label: "ReLU / Standard" },
                { id: "ictal", label: "Ictal / Contrast Boost" },
                { id: "fair", label: "Calibrated Mode" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMode(opt.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold border ${
                    mode === opt.id
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white text-slate-700 border-slate-200"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Live Responsive SVG Chart */}
            <div className="rounded-xl border border-slate-200 bg-slate-950 p-4">
              <div className="flex items-center justify-between text-[11px] text-slate-300 mb-2">
                <span className="font-bold flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                  Live Interactive Response Curve ({activeSpec.title})
                </span>
                <span className="font-mono text-cyan-300">z = {output.z}</span>
              </div>
              <svg viewBox="0 0 400 120" className="w-full h-36">
                <line x1="15" y1="65" x2="385" y2="65" stroke="#334155" strokeDasharray="4 4" />
                <polyline
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                  points={output.points}
                />
              </svg>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-3">
                <span className="text-[10px] font-bold uppercase text-slate-500 block">Sigmoid Output</span>
                <span className="text-sm font-extrabold text-indigo-700">{output.sigmoid}</span>
              </div>
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-3">
                <span className="text-[10px] font-bold uppercase text-slate-500 block">ReLU / Tanh</span>
                <span className="text-sm font-extrabold text-cyan-700">{output.relu} / {output.tanh}</span>
              </div>
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-3">
                <span className="text-[10px] font-bold uppercase text-slate-500 block">CNN Out Dim (6x6)</span>
                <span className="text-sm font-extrabold text-slate-900">{output.convOut} x {output.convOut}</span>
              </div>
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-3">
                <span className="text-[10px] font-bold uppercase text-slate-500 block">Controls</span>
                <span className="text-[11px] font-semibold text-slate-700 flex items-center gap-1 mt-0.5">
                  <Cpu className="w-3.5 h-3.5 text-indigo-600" /> Active
                </span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
