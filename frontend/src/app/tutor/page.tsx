"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function TutorRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/lexi");
  }, [router]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-slate-600">
      <Loader2 className="w-7 h-7 animate-spin text-adani-navy mb-2" />
      <p className="text-xs font-semibold">Opening Lexi AI...</p>
    </div>
  );
}
