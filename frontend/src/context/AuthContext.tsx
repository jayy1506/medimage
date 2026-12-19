"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  User as FirebaseUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as fbSignOut,
  sendPasswordResetEmail,
  getIdToken,
  setPersistence,
  browserSessionPersistence,
} from "firebase/auth";
import { ensureFirebaseAuth } from "@/lib/firebase";

export type UserRole = "student" | "faculty" | "admin";
export type UserStatus = "active" | "disabled" | "pending_first_login" | "pending_password_change";

export interface UserProfile {
  id: string;
  firebase_uid: string;
  email: string;
  full_name: string;
  username?: string;
  role: UserRole;
  status: UserStatus;
  force_password_change: boolean;
  must_change_password?: boolean;
  password_changed_at?: string | null;
  password_reset_at?: string | null;
  last_login_at?: string | null;
  auth_sync_status?: string;
}

interface AuthContextType {
  user: FirebaseUser | null;
  profile: UserProfile | null;
  role: UserRole | null;
  isLoading: boolean;
  token: string | null;
  signIn: (email: string, pass: string, username?: string) => Promise<UserProfile | null>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<string>;
  updateUserPassword: (email: string, newPass: string, confirmPass?: string, currentPass?: string) => Promise<boolean>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  role: null,
  isLoading: true,
  token: null,
  signIn: async () => null,
  signOut: async () => {},
  resetPassword: async () => "",
  updateUserPassword: async () => false,
  refreshProfile: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const API_BASE =
    typeof window !== "undefined"
      ? "/api/v1"
      : process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

  const fetchBackendProfile = async (
    idToken: string
  ): Promise<{ profile: UserProfile | null; errorDetail?: string; status?: number }> => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort("Authentication server timed out."), 30000);
    try {
      const res = await fetch(`${API_BASE}/auth/session`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${idToken}`,
          "Content-Type": "application/json",
        },
        signal: controller.signal,
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.user) {
        setProfile(data.user);
        setRole(data.user.role);
        return { profile: data.user, status: res.status };
      }
      return {
        profile: null,
        status: res.status,
        errorDetail: data.detail || `Session validation failed (HTTP ${res.status})`,
      };
    } catch (err: any) {
      return {
        profile: null,
        errorDetail: "Unable to sign in. Please try again.",
      };
    } finally {
      clearTimeout(timer);
    }
  };

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    let active = true;

    ensureFirebaseAuth()
      .then((fbAuth) => {
        if (!active) return;
        unsubscribe = onAuthStateChanged(fbAuth, async (firebaseUser) => {
          setUser(firebaseUser);
          if (firebaseUser) {
            try {
              const idToken = await getIdToken(firebaseUser);
              setToken(idToken);
              const { profile: backendProf } = await fetchBackendProfile(idToken);
              if (!backendProf) {
                setProfile(null);
                setRole(null);
                setToken(null);
              }
            } catch {
              setProfile(null);
              setRole(null);
              setToken(null);
            }
          } else {
            setProfile(null);
            setRole(null);
            setToken(null);
          }
          setIsLoading(false);
        });
      })
      .catch(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
      if (unsubscribe) unsubscribe();
    };
  }, [API_BASE]);

  const signIn = async (email: string, pass: string, _username?: string): Promise<UserProfile | null> => {
    setIsLoading(true);
    const normalizedEmail = email.trim().toLowerCase();
    try {
      const fbAuth = await ensureFirebaseAuth();
      await setPersistence(fbAuth, browserSessionPersistence).catch(() => {});
      const cred = await signInWithEmailAndPassword(fbAuth, normalizedEmail, pass);
      const idToken = await getIdToken(cred.user, true);

      const { profile: userProf, errorDetail } = await fetchBackendProfile(idToken);
      if (!userProf) {
        await fbSignOut(fbAuth).catch(() => {});
        setUser(null);
        setToken(null);
        setProfile(null);
        setRole(null);
        throw new Error(
          errorDetail || "Account is not authorized in the platform database. Contact your administrator."
        );
      }

      setUser(cred.user);
      setToken(idToken);
      setProfile(userProf);
      setRole(userProf.role);
      return userProf;
    } catch (err: any) {
      if (err.code === "auth/invalid-credential" || err.code === "auth/wrong-password") {
        throw new Error("Invalid email or password.");
      }
      if (err.code === "auth/user-disabled") {
        throw new Error("Your account has been disabled. Please contact your administrator.");
      }
      if (err.code === "auth/user-not-found") {
        throw new Error("No account exists for this email. Contact your course administrator for an invite.");
      }
      if (err.code === "auth/too-many-requests") {
        throw new Error("Access temporarily locked due to multiple failed attempts. Please try again later.");
      }
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const updateUserPassword = async (
    _email: string,
    newPass: string,
    confirmPass?: string,
    currentPass?: string
  ): Promise<boolean> => {
    const fbAuth = await ensureFirebaseAuth();
    const activeToken = fbAuth.currentUser ? await getIdToken(fbAuth.currentUser, true) : token;
    if (!activeToken) {
      throw new Error("No active authentication session. Please sign in again.");
    }

    const res = await fetch(`${API_BASE}/auth/change-password`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${activeToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        current_password: currentPass || undefined,
        new_password: newPass,
        confirm_password: confirmPass ?? newPass,
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.detail || `Password update failed (HTTP ${res.status})`);
    }

    // Force fresh token & profile refresh after Firebase revoke_refresh_tokens
    if (user) {
      try {
        const freshToken = await getIdToken(user, true);
        setToken(freshToken);
        await fetchBackendProfile(freshToken);
      } catch {
        // Token may require fresh login after revocation; caller handles re-login or redirect
      }
    }
    return true;
  };

  const signOut = async () => {
    try {
      const fbAuth = await ensureFirebaseAuth();
      await fbSignOut(fbAuth);
    } catch {}
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("gyaanlab_username");
      sessionStorage.removeItem("gyaanlab_admin_session");
      sessionStorage.removeItem("gyaanlab_auth_session");
      localStorage.removeItem("gyaanlab_admin_session");
      localStorage.removeItem("gyaanlab_auth_session");
      localStorage.removeItem("medimage_permanent_roster_cache_v3");
    }
    setUser(null);
    setProfile(null);
    setRole(null);
    setToken(null);
    if (typeof window !== "undefined" && window.location.pathname !== "/login") {
      window.location.href = "/login";
    }
  };

  const resetPassword = async (email: string): Promise<string> => {
    const res = await fetch(`${API_BASE}/auth/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim().toLowerCase() }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.detail || `Password reset request failed (HTTP ${res.status})`);
    }
    return data.message || "If an active account exists for this email, a password reset request has been submitted to your administrator.";
  };

  const refreshProfile = async () => {
    if (user) {
      const idToken = await getIdToken(user, true);
      setToken(idToken);
      await fetchBackendProfile(idToken);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        role,
        isLoading,
        token,
        signIn,
        signOut,
        resetPassword,
        updateUserPassword,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
