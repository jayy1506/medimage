"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ShieldAlert, Lock } from "lucide-react";
import { useAuth, UserRole } from "@/context/AuthContext";

interface RouteGuardProps {
  allowedRoles: UserRole[];
  children: React.ReactNode;
}

export function RouteGuard({ allowedRoles, children }: RouteGuardProps) {
  const { user, profile, role, isLoading } = useAuth();
  const router = useRouter();

  const isAuthenticated = Boolean(profile && user);
  const mustChangePassword = Boolean(profile?.force_password_change);
  const resolvedRole: UserRole | null = role || profile?.role || null;
  const isAuthorized = Boolean(
    isAuthenticated && !mustChangePassword && resolvedRole && allowedRoles.includes(resolvedRole)
  );

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) {
      router.replace("/login");
      if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        window.location.replace("/login");
      }
      return;
    }
    if (mustChangePassword) {
      router.replace("/login?change_password=1");
      if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        window.location.replace("/login?change_password=1");
      }
      return;
    }
    if (!isAuthorized) {
      const target =
        resolvedRole === "faculty"
          ? "/faculty"
          : resolvedRole === "student"
          ? "/dashboard"
          : "/login";
      router.replace(target);
      if (typeof window !== "undefined" && window.location.pathname !== target) {
        window.location.replace(target);
      }
    }
  }, [isLoading, isAuthenticated, mustChangePassword, isAuthorized, resolvedRole, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <div className="w-9 h-9 border-4 border-adani-cyan border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-semibold text-slate-500">
            Verifying institutional session &amp; permissions...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-sm w-full bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-3 shadow-sm">
          <Lock className="w-8 h-8 text-adani-navy mx-auto" />
          <h2 className="text-base font-bold text-slate-900">Authentication Required</h2>
          <p className="text-xs text-slate-500">
            Redirecting to the invite-only sign-in portal...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-sm w-full bg-white border border-red-200 rounded-2xl p-6 text-center space-y-3 shadow-sm">
          <ShieldAlert className="w-8 h-8 text-red-600 mx-auto" />
          <h2 className="text-base font-bold text-slate-900">Access Restricted (403)</h2>
          <p className="text-xs text-slate-600">
            Your account role does not have permission to access this workstation.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
