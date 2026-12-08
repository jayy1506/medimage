"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Play, Pause, RotateCcw, Wifi, WifiOff, Download, Send } from "lucide-react";
import type { LabRuntimeState } from "./Module1Labs";

interface LabComponentProps {
  labId: string;
  onStateChange?: (state: LabRuntimeState) => void;
}

/* =========================================================================
   VL25 — Temperature Sensor (Thermistor + Moving Avg Filter)
   ========================================================================= */
function VL25TemperatureSensor({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [baseTemp, setBaseTemp] = useState(37.2);
  const [offset, setOffset] = useState(0.0);
  const [noise, setNoise] = useState(0.3);

  const readings = useMemo(() => {
    const raw = [0.1, -0.2, 0.4, 1.2, -0.1, 0.2, -0.3, 0.1].map((n, i) => +(baseTemp + offset + n * noise + (i === 3 ? noise * 1.5 : 0)).toFixed(2));
    const filtered = raw.map((_, i) => {
      const slice = raw.slice(Math.max(0, i - 2), i + 1);
      return +(slice.reduce((a, b) => a + b, 0) / slice.length).toFixed(2);
    });
    return { raw, filtered };
  }, [baseTemp, offset, noise]);

  const latestC = readings.filtered[readings.filtered.length - 1];
  const latestF = +((latestC * 9) / 5 + 32).toFixed(2);
  const latestK = +(latestC + 273.15).toFixed(2);

  useEffect(() => {
    onStateChange?.({ parameters: { baseTemp, offset, noise }, results: { latestC, latestF, latestK, feverAlert: latestC > 38.0 } });
  }, [baseTemp, offset, noise, latestC, latestF, latestK, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-3 rounded-2xl border">
        <label className="font-semibold">True Temp (°C): {baseTemp.toFixed(1)}<input type="range" min={35.0} max={40.5} step={0.1} value={baseTemp} onChange={(e) => setBaseTemp(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <label className="font-semibold">Cal Offset (°C): {offset.toFixed(1)}<input type="range" min={-1.0} max={1.0} step={0.1} value={offset} onChange={(e) => setOffset(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <label className="font-semibold">Noise Amp: {noise.toFixed(1)}<input type="range" min={0} max={1.2} step={0.1} value={noise} onChange={(e) => setNoise(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
      </div>
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 font-mono font-bold text-adani-navy">{latestC} °C</div>
        <div className="p-3 rounded-xl bg-white border font-mono font-bold">{latestF} °F</div>
        <div className={`p-3 rounded-xl border font-bold ${latestC > 38.0 ? "bg-rose-50 border-rose-200 text-rose-800" : "bg-emerald-50 border-emerald-200 text-emerald-800"}`}>
          {latestC > 38.0 ? "FEVER ALERT (>38.0°C)" : "NORMAL RANGE"}
        </div>
      </div>
      <div className="p-3 rounded-xl bg-slate-900 text-slate-100 font-mono space-y-1">
        <div>Raw ADC Samples: {JSON.stringify(readings.raw)}</div>
        <div className="text-sky-300">3-Pt Moving Avg: {JSON.stringify(readings.filtered)}</div>
      </div>
    </div>
  );
}

/* =========================================================================
   VL26 — Weight Sensor & Load Cell (Wheatstone + HX711)
   ========================================================================= */
function VL26WeightSensor({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [appliedKg, setAppliedKg] = useState(65.0);
  const [tareOffset, setTareOffset] = useState(102400);
  const [calFactor, setCalFactor] = useState(21000);
  const [noiseCounts, setNoiseCounts] = useState(400);

  const rawAdc = Math.round(tareOffset + appliedKg * calFactor + noiseCounts);
  const measuredKg = +((rawAdc - tareOffset) / Math.max(1, calFactor)).toFixed(3);

  useEffect(() => {
    onStateChange?.({ parameters: { appliedKg, tareOffset, calFactor, noiseCounts }, results: { rawAdc, measuredKg } });
  }, [appliedKg, tareOffset, calFactor, noiseCounts, rawAdc, measuredKg, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-2xl border">
        <label className="font-semibold">Applied Load (kg): {appliedKg}<input type="range" min={0} max={120} step={0.5} value={appliedKg} onChange={(e) => setAppliedKg(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <label className="font-semibold">Cal Factor (cnt/kg): {calFactor}<input type="range" min={15000} max={26000} step={500} value={calFactor} onChange={(e) => setCalFactor(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <label className="font-semibold">Bridge Noise (cnt): {noiseCounts}<input type="range" min={-2000} max={2000} step={200} value={noiseCounts} onChange={(e) => setNoiseCounts(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <div className="flex items-end"><button onClick={() => setTareOffset(rawAdc)} className="w-full py-2 rounded-lg bg-adani-navy text-white font-bold">Zero / Tare Scale</button></div>
      </div>
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="p-3 rounded-xl bg-white border"><div className="text-[10px] uppercase font-bold text-slate-500">HX711 24-Bit ADC</div><div className="text-base font-extrabold font-mono">{rawAdc.toLocaleString()}</div></div>
        <div className="p-3 rounded-xl bg-white border"><div className="text-[10px] uppercase font-bold text-slate-500">Tare Offset</div><div className="text-base font-extrabold font-mono">{tareOffset.toLocaleString()}</div></div>
        <div className="p-3 rounded-xl bg-sky-50 border border-sky-200"><div className="text-[10px] uppercase font-bold text-adani-cyan">Calculated Mass</div><div className="text-lg font-extrabold font-mono text-adani-navy">{measuredKg} kg</div></div>
      </div>
    </div>
  );
}

/* =========================================================================
   VL27 — Oxygen Level Monitoring (PPG + Empirical Warning)
   ========================================================================= */
function VL27OxygenSensor({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [motionNoise, setMotionNoise] = useState(0.1);
  const [redAc, setRedAc] = useState(14);
  const irAc = 28;
  const rRatio = +(((redAc + motionNoise * 12) / 1000) / ((irAc + motionNoise * 6) / 1200)).toFixed(4);
  const illustrativeSpo2 = Math.max(70, Math.min(100, Math.round(110 - 22 * rRatio)));

  const redWave = useMemo(() => Array.from({ length: 40 }, (_, i) => `${10 + i * 6.5},${45 - Math.sin(i * 0.5) * 18 - (i % 3) * motionNoise * 8}`).join(" "), [motionNoise]);

  useEffect(() => {
    onStateChange?.({ parameters: { motionNoise, redAc }, results: { ratioR: rRatio, illustrativeSpo2 } });
  }, [motionNoise, redAc, rRatio, illustrativeSpo2, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <div className="px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 font-semibold">
        Illustrative Calibration Warning: Commercial pulse oximeters require empirical device-specific curves. Do NOT use this educational simulator as a clinical SpO₂ device.
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-3 rounded-2xl border">
        <label className="font-semibold">Red (660nm) AC Amplitude: {redAc}<input type="range" min={6} max={36} step={1} value={redAc} onChange={(e) => setRedAc(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
        <label className="font-semibold">Motion Artifact Level: {motionNoise.toFixed(1)}<input type="range" min={0} max={1.5} step={0.1} value={motionNoise} onChange={(e) => setMotionNoise(Number(e.target.value))} className="w-full accent-adani-cyan" /></label>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 270 90" className="w-full h-28 bg-slate-950 rounded-xl border border-slate-800">
          <polyline fill="none" stroke="#FB7185" strokeWidth="2" points={redWave} />
        </svg>
        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="p-3 rounded-xl bg-white border"><div className="text-[10px] font-bold uppercase text-slate-500">Ratio-of-Ratios R</div><div className="text-lg font-extrabold font-mono">{rRatio}</div></div>
          <div className="p-3 rounded-xl bg-sky-50 border border-sky-200"><div className="text-[10px] font-bold uppercase text-adani-cyan">Illustrative SpO₂</div><div className="text-lg font-extrabold font-mono text-adani-navy">{illustrativeSpo2}%</div></div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   VL28 — Real-Time Patient Monitoring Dashboard
   ========================================================================= */
function VL28MonitoringDashboard({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [running, setRunning] = useState(false);
  const [scenario, setScenario] = useState<"normal" | "febrile_hypoxia" | "fluid_gain">("normal");
  const [disconnected, setDisconnected] = useState(false);
  const [history, setHistory] = useState<{ t: number; temp: number; weight: number; spo2: number }[]>([
    { t: 1, temp: 36.8, weight: 65.0, spo2: 98 },
    { t: 2, temp: 36.9, weight: 65.1, spo2: 98 },
  ]);

  useEffect(() => {
    if (!running || disconnected) return;
    const id = setInterval(() => {
      setHistory((prev) => {
        const t = (prev[prev.length - 1]?.t ?? 0) + 1;
        const temp = scenario === "febrile_hypoxia" ? +(38.4 + Math.sin(t) * 0.3).toFixed(1) : +(36.8 + Math.sin(t) * 0.2).toFixed(1);
        const weight = scenario === "fluid_gain" ? +(65.0 + t * 0.3).toFixed(1) : 65.1;
        const spo2 = scenario === "febrile_hypoxia" ? Math.round(90 + Math.cos(t) * 1.5) : Math.round(97 + Math.cos(t));
        return [...prev.slice(-11), { t, temp, weight, spo2 }];
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, disconnected, scenario]);

  const latest = history[history.length - 1];
  const anomaly = !disconnected && (latest.temp > 38.0 || latest.spo2 < 92 || latest.weight - history[0].weight > 1.5);

  useEffect(() => {
    onStateChange?.({ parameters: { running, scenario, disconnected }, results: { latest, simulatedAlert: anomaly } });
  }, [running, scenario, disconnected, latest, anomaly, onStateChange]);

  const exportCsv = () => {
    const csv = ["t,temp_c,weight_kg,spo2_pct", ...history.map((r) => `${r.t},${r.temp},${r.weight},${r.spo2}`)].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "synthetic_patient_telemetry.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-medium">
        Simulated Synthetic Telemetry Dashboard — educational alerts do not constitute clinical recommendations.
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 p-3 rounded-2xl border">
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setRunning((r) => !r)} className="px-3 py-1.5 rounded-lg bg-adani-cyan text-white font-bold flex items-center gap-1">{running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />} {running ? "Pause" : "Start Sim"}</button>
          <button onClick={() => { setRunning(false); setDisconnected(false); setHistory([{ t: 1, temp: 36.8, weight: 65.0, spo2: 98 }]); }} className="px-3 py-1.5 rounded-lg bg-white border font-bold flex items-center gap-1"><RotateCcw className="w-3.5 h-3.5" /> Reset</button>
          <button onClick={() => setDisconnected((d) => !d)} className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1 border ${disconnected ? "bg-rose-600 text-white" : "bg-white"}`}>{disconnected ? <WifiOff className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5" />} {disconnected ? "Reconnect Sensors" : "Inject Disconnect"}</button>
        </div>
        <div className="flex gap-2">
          <select value={scenario} onChange={(e) => setScenario(e.target.value as any)} className="p-1.5 rounded-lg border bg-white font-semibold">
            <option value="normal">Normal Baseline</option>
            <option value="febrile_hypoxia">Febrile Hypoxia</option>
            <option value="fluid_gain">Rapid Fluid Weight Gain</option>
          </select>
          <button onClick={exportCsv} className="px-3 py-1.5 rounded-lg bg-adani-navy text-white font-bold flex items-center gap-1"><Download className="w-3.5 h-3.5" /> CSV</button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div className="p-3 rounded-xl bg-white border"><div className="text-[10px] font-bold uppercase text-slate-500">Temp</div><div className="text-lg font-extrabold font-mono">{disconnected ? "--" : `${latest.temp}°C`}</div></div>
        <div className="p-3 rounded-xl bg-white border"><div className="text-[10px] font-bold uppercase text-slate-500">Weight</div><div className="text-lg font-extrabold font-mono">{disconnected ? "--" : `${latest.weight} kg`}</div></div>
        <div className="p-3 rounded-xl bg-white border"><div className="text-[10px] font-bold uppercase text-slate-500">SpO₂</div><div className="text-lg font-extrabold font-mono">{disconnected ? "--" : `${latest.spo2}%`}</div></div>
        <div className={`p-3 rounded-xl border font-bold ${disconnected ? "bg-slate-100 text-slate-700" : anomaly ? "bg-rose-50 border-rose-200 text-rose-800" : "bg-emerald-50 border-emerald-200 text-emerald-800"}`}>
          <div className="text-[10px] uppercase">Status</div>
          <div>{disconnected ? "SENSOR OFFLINE" : anomaly ? "SIMULATED ALERT" : "STABLE"}</div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   VL29 — Industrial IoT Healthcare Integration (MQTT Buffer + Retry)
   ========================================================================= */
function VL29IiotIntegration({ onStateChange }: { onStateChange?: (s: LabRuntimeState) => void }) {
  const [online, setOnline] = useState(true);
  const [buffer, setBuffer] = useState<string[]>([]);
  const [delivered, setDelivered] = useState<string[]>(["pkt-01: T=36.8C SpO2=98%"]);
  const [seq, setSeq] = useState(2);

  const publishPacket = () => {
    const pkt = `pkt-0${seq}: T=37.${seq % 9}C SpO2=${97 - (seq % 3)}%`;
    setSeq((s) => s + 1);
    if (online) setDelivered((d) => [...d.slice(-5), pkt]);
    else setBuffer((b) => [...b, pkt]);
  };

  const reconnectAndFlush = () => {
    setOnline(true);
    setDelivered((d) => [...d, ...buffer].slice(-6));
    setBuffer([]);
  };

  useEffect(() => {
    onStateChange?.({ parameters: { online, bufferedCount: buffer.length }, results: { deliveredCount: delivered.length } });
  }, [online, buffer.length, delivered.length, onStateChange]);

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-2 bg-slate-50 p-3 rounded-2xl border">
        <button onClick={publishPacket} className="px-3 py-1.5 rounded-lg bg-adani-cyan text-white font-bold flex items-center gap-1"><Send className="w-3.5 h-3.5" /> Publish Sensor Packet</button>
        <button onClick={() => setOnline((o) => !o)} className={`px-3 py-1.5 rounded-lg font-bold border ${online ? "bg-white text-rose-700 border-rose-200" : "bg-rose-600 text-white"}`}>
          {online ? "Simulate Network Drop" : "Network Offline (Buffering)"}
        </button>
        {buffer.length > 0 && (
          <button onClick={reconnectAndFlush} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold">Reconnect &amp; Flush Buffer ({buffer.length})</button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono">
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
          <div className="font-sans font-bold text-amber-900 mb-1">Edge Gateway Store-and-Forward Buffer ({buffer.length})</div>
          {buffer.length === 0 ? <div className="text-slate-500">Queue empty</div> : buffer.map((p, i) => <div key={i}>{p}</div>)}
        </div>
        <div className="p-3 rounded-xl bg-slate-900 text-emerald-300">
          <div className="font-sans font-bold text-white mb-1">Cloud DB / Dashboard Delivered ({delivered.length})</div>
          {delivered.map((p, i) => <div key={i}>{p}</div>)}
        </div>
      </div>
    </div>
  );
}

export default function Module6Labs({ labId, onStateChange }: LabComponentProps) {
  if (labId === "VL25") return <VL25TemperatureSensor onStateChange={onStateChange} />;
  if (labId === "VL26") return <VL26WeightSensor onStateChange={onStateChange} />;
  if (labId === "VL27") return <VL27OxygenSensor onStateChange={onStateChange} />;
  if (labId === "VL28") return <VL28MonitoringDashboard onStateChange={onStateChange} />;
  return <VL29IiotIntegration onStateChange={onStateChange} />;
}
