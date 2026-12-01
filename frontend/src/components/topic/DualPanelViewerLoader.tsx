"use client";

import dynamic from "next/dynamic";
import type { TopicPayload } from "./DualPanelViewer";

const DualPanelViewer = dynamic(
  () => import("./DualPanelViewer"),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-4 border-adani-cyan border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-semibold text-slate-600">Initializing Dual-Panel Clinical Study Suite...</p>
        </div>
      </div>
    ),
  }
);

export default function DualPanelViewerLoader({ topic }: { topic: TopicPayload }) {
  return <DualPanelViewer topic={topic} />;
}
