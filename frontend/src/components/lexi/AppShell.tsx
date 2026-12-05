"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ShieldAlert, Loader2 } from "lucide-react";
import { useAuth, UserRole } from "@/context/AuthContext";
import { useLexiChat } from "@/context/LexiChatContext";
import { LexiChat } from "./LexiChat";

const PUBLIC_EXACT_PATHS = ["/", "/login"];

function getRequiredRoles(pathname: string): UserRole[] {
  if (pathname.startsWith("/admin")) {
    return ["admin"];
  }
  if (pathname.startsWith("/faculty")) {
    return ["faculty", "admin"];
  }
  return ["student", "faculty", "admin"];
}

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const { user, profile, role, isLoading } = useAuth();
  const { isOpen, mode } = useLexiChat();

  const isPublicRoute =
    PUBLIC_EXACT_PATHS.includes(pathname) || pathname.startsWith("/login/");
  const isAuthenticated = Boolean(profile || user) && profile?.status !== "disabled";
  const effectiveRole: UserRole | null = role ?? profile?.role ?? null;
  const requiredRoles = getRequiredRoles(pathname);
  const isAuthorized =
    isAuthenticated && effectiveRole !== null && requiredRoles.includes(effectiveRole);

  useEffect(() => {
    if (isPublicRoute || isLoading) return;

    if (!isAuthenticated) {
      router.replace("/login");
      if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        window.location.replace("/login");
      }
      return;
    }

    if (effectiveRole && !requiredRoles.includes(effectiveRole)) {
      const target =
        effectiveRole === "faculty"
          ? "/faculty"
          : effectiveRole === "student"
          ? "/dashboard"
          : "/login";
      router.replace(target);
      if (typeof window !== "undefined" && window.location.pathname !== target) {
        window.location.replace(target);
      }
    }
  }, [isPublicRoute, isLoading, isAuthenticated, effectiveRole, requiredRoles, router]);

  if (isPublicRoute) {
    const showLexiOnLanding = pathname === "/" && isAuthenticated;
    const isHalfModeDocked = showLexiOnLanding && isOpen && mode === "half";
    return (
      <div className="min-h-screen flex flex-col w-full overflow-x-hidden">
        <div
          className={`flex-1 flex flex-col w-full lexi-transition ${
            isHalfModeDocked ? "pr-0 sm:pr-[40vw] lg:pr-[50vw]" : ""
          }`}
        >
          {children}
        </div>
        {showLexiOnLanding && <LexiChat />}
      </div>
    );
  }

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-slate-600">
        <Loader2 className="w-8 h-8 animate-spin text-adani-navy mb-3" />
        <p className="text-sm font-semibold">
          {isLoading ? "Verifying institutional access..." : "Redirecting to Sign In..."}
        </p>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="text-lg font-bold text-slate-900 mb-2">Access Restricted (403)</h1>
          <p className="text-sm text-slate-600 mb-6">
            You do not have permission to view this section. Redirecting to your portal...
          </p>
        </div>
      </div>
    );
  }

  const isHalfModeDocked = isOpen && mode === "half";

  return (
    <div className="min-h-screen flex flex-col w-full overflow-x-hidden">
      <div
        className={`flex-1 flex flex-col w-full lexi-transition ${
          isHalfModeDocked ? "pr-0 sm:pr-[40vw] lg:pr-[50vw]" : ""
        }`}
      >
        {children}
      </div>
      <LexiChat />
    </div>
  );
};
