"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Sparkles, ArrowLeft } from "lucide-react";
import { useLexiChat } from "@/context/LexiChatContext";

export default function LexiStandalonePage() {
  const { openChat, isOpen } = useLexiChat();

  useEffect(() => {
    const timer = setTimeout(() => {
      openChat("full");
    }, 0);
    return () => clearTimeout(timer);
  }, [openChat]);

  return (
    <div className="flex-1 flex items-center justify-center min-h-[80vh] bg-slate-50 text-slate-800 p-6">
      <div className="text-center space-y-4 max-w-sm">
        <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-200 text-adani-purple flex items-center justify-center mx-auto">
          <Sparkles className="w-6 h-6" />
        </div>
        <h1 className="text-base font-bold text-slate-900">Lexi Academic Workspace</h1>
        <p className="text-xs text-slate-500">
          {isOpen ? "Lexi AI is open." : "Click below to open Lexi AI or return to your dashboard."}
        </p>
        <div className="flex items-center justify-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => openChat("full")}
            className="px-4 py-2 rounded-xl bg-adani-navy hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Open Lexi AI
          </button>
          <Link
            href="/dashboard"
            className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
