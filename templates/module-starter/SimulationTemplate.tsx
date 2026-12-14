"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, Sliders, RotateCcw } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { UserNav } from "@/components/UserNav";

/**
 * Reusable GyaanLab Interactive Simulation Template.
 * Copy to frontend/src/app/playground/<your-sim-slug>/page.tsx.
 * Protected automatically by AppShell RBAC.
 */
export default function SimulationTemplatePage() {
  const [mu, setMu] = useState<number>(0.25);
  const [thickness, setThickness] = useState<number>(4.0);

  const transmittedPct = Math.round(Math.exp(-mu * thickness) * 1000) / 10;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/playground"
              className="p-2 rounded-lg text-slate-500 hover:text-adani-navy hover:bg-slate-100 transition-colors"
              title="Back to Playgrounds"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <BrandLogo className="w-8 h-8" size={32} />
            <div>
              <h1 className="text-sm font-bold text-adani-navy">
                Interactive Simulation Template
              </h1>
              <p className="text-[11px] text-slate-500">
                GyaanLab Virtual Imaging Lab
              </p>
            </div>
          </div>
          <UserNav />
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-adani-cyan" />
              Simulation Parameters
            </h2>
            <button
              type="button"
              onClick={() => {
                setMu(0.25);
                setThickness(4.0);
              }}
              className="text-xs font-semibold text-slate-500 hover:text-adani-navy inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span>Attenuation Coefficient (&mu;)</span>
              <span className="font-mono text-adani-cyan">{mu.toFixed(2)} cm&sup1;</span>
            </div>
            <input
              type="range"
              min={0.05}
              max={1.0}
              step={0.05}
              value={mu}
              onChange={(e) => setMu(Number(e.target.value))}
              className="w-full accent-adani-cyan"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span>Tissue Thickness (x)</span>
              <span className="font-mono text-adani-purple">{thickness.toFixed(1)} cm</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={10.0}
              step={0.5}
              value={thickness}
              onChange={(e) => setThickness(Number(e.target.value))}
              className="w-full accent-adani-purple"
            />
          </div>
        </section>

        <section className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-center items-center text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Transmitted Beam Intensity
          </span>
          <div className="text-4xl font-black text-adani-navy font-mono">
            {transmittedPct}%
          </div>
          <div className="w-full max-w-md h-4 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <div
              className="h-full bg-gradient-to-r from-adani-cyan to-adani-purple transition-all duration-200"
              style={{ width: `${transmittedPct}%` }}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
