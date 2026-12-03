"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, ArrowRight, ShieldAlert, CheckCircle2, Eye, EyeOff, RotateCcw, User, KeyRound } from "lucide-react";
import { useAuth, UserProfile } from "@/context/AuthContext";
import { INITIAL_ROSTER_USERS } from "@/data/initialRoster";
import { BrandLogo } from "@/components/BrandLogo";

export default function LoginPage() {
  const router = useRouter();
  const { signIn, resetPassword, signOut, updateUserPassword } = useAuth();

  // Visiting /login clears any prior tab auth session so re-authentication is required
  useEffect(() => {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("gyaanlab_admin_session");
      sessionStorage.removeItem("gyaanlab_auth_session");
      localStorage.removeItem("gyaanlab_admin_session");
      localStorage.removeItem("gyaanlab_auth_session");
    }
  }, []);

  const [username, setUsername] = useState(() => (typeof window !== "undefined" ? sessionStorage.getItem("gyaanlab_username") || "" : ""));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isResetMode, setIsResetMode] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [isAutoFilled, setIsAutoFilled] = useState(false);

  // Auto-fetch username when email is entered
  const lookupUsername = async (inputEmail: string) => {
    let norm = inputEmail.trim().toLowerCase();
    if (norm === "admin" || norm === "administrator") {
      setUsername("Jay Thakre");
      setIsAutoFilled(true);
      return;
    }
    if (!norm || !norm.includes("@")) return;

    // 1. Instant local storage lookup
    if (typeof window !== "undefined") {
      const cached = localStorage.getItem(`gyaanlab_username_${norm}`);
      if (cached && cached.trim()) {
        setUsername(cached.trim());
        setIsAutoFilled(true);
        return;
      }
    }

    // 2. Instant admin-cached & built-in cohort roster lookup (< 1ms)
    let localRoster = INITIAL_ROSTER_USERS;
    if (typeof window !== "undefined") {
      try {
        const cachedRoster = localStorage.getItem("medimage_permanent_roster_cache_v3");
        if (cachedRoster) {
          const parsed = JSON.parse(cachedRoster);
          if (Array.isArray(parsed) && parsed.length > 0) {
            localRoster = [...parsed, ...INITIAL_ROSTER_USERS];
          }
        }
      } catch {}
    }
    const rosterMatch = localRoster.find(
      (u) => u.email && u.email.toLowerCase() === norm
    );
    if (rosterMatch) {
      const name = rosterMatch.username || rosterMatch.full_name;
      if (name && name.trim()) {
        setUsername(name.trim());
        setIsAutoFilled(true);
      }
    }

    // 3. Lookup in database via roster API (fast timeout, overrides if updated in DB)
    const apiBase = typeof window !== "undefined" ? "/api/v1" : (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2000);
    try {
      const res = await fetch(`${apiBase}/admin/roster/lookup-username?email=${encodeURIComponent(norm)}`, {
        signal: controller.signal
      });
      if (res.ok) {
        const data = await res.json();
        if (data.username && data.username.trim()) {
          setUsername(data.username.trim());
          setIsAutoFilled(true);
          if (typeof window !== "undefined") {
            localStorage.setItem(`gyaanlab_username_${norm}`, data.username.trim());
          }
        }
      }
    } catch (e) {
      // Non-blocking username lookup
    } finally {
      clearTimeout(timer);
    }
  };

  // Debounced auto-fetch as user types valid email
  useEffect(() => {
    const norm = email.trim().toLowerCase();
    if (norm === "admin" || norm === "administrator" || (norm.includes("@") && norm.includes("."))) {
      const timer = setTimeout(() => {
        lookupUsername(norm);
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [email]);

  // First-time password change state
  const [pendingFirstLoginUser, setPendingFirstLoginUser] = useState<UserProfile | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  // First-time email activation state
  const [showCheckEmail, setShowCheckEmail] = useState(false);
  const [checkEmailAddress, setCheckEmailAddress] = useState("");
  const [isResending, setIsResending] = useState(false);
  const [resendStatus, setResendStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    let norm = email.trim().toLowerCase();
    if (norm === "admin" || norm === "administrator") {
      norm = "jthakre62@gmail.com";
    }
    const trimmedUsername = username.trim() || (norm.includes("jthakre") || norm === "admin" ? "Jay Thakre" : (norm.includes("@") ? norm.split("@")[0] : norm));

    // On login, username is strictly required for first-time / initial profile storage (except admin)
    if (!isResetMode && !trimmedUsername && norm !== "jthakre62@gmail.com") {
      setErrorMessage("Please enter your username to continue.");
      setIsLoading(false);
      return;
    }

    try {
      if (isResetMode) {
        await resetPassword(email);
        setResetSent(true);
      } else {
        const userProf = await signIn(email, password, trimmedUsername);

        // Store username locally and in database
        if (typeof window !== "undefined") {
          sessionStorage.setItem("gyaanlab_username", trimmedUsername);
          localStorage.setItem(`gyaanlab_username_${norm}`, trimmedUsername);
        }

        // Persist username to backend database asynchronously
        try {
          const API_BASE = typeof window !== "undefined" ? "/api/v1" : (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1");
          fetch(`${API_BASE}/admin/roster/update-username`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: norm, username: trimmedUsername })
          }).catch(() => {});
        } catch (e) {}

        // Root Super-Admin routes directly without password change prompt
        if (norm === "jthakre62@gmail.com" || norm === "jthakr62@gmail.com") {
          setIsLoading(false);
          router.push("/admin");
          return;
        }

        // If user logged in for the first time with default password or has force_password_change flag
        if (userProf?.force_password_change) {
          setPendingFirstLoginUser(userProf);
          setNewPassword("");
          setConfirmNewPassword("");
          setErrorMessage("");
          setIsLoading(false);
          return;
        }

        // Regular login destination
        setIsLoading(false);
        if (userProf?.role === "admin") {
          router.push("/admin");
        } else if (userProf?.role === "faculty") {
          router.push("/faculty");
        } else {
          router.push("/dashboard");
        }
      }
    } catch (err: any) {
      if (err.code === "auth/invalid-credential" || err.code === "auth/wrong-password") {
        setErrorMessage("Invalid institutional email or password. Default initial password is Feat@123.");
      } else if (err.code === "auth/user-not-found") {
        setErrorMessage("No account exists for this email. Contact your course administrator for an invite.");
      } else if (err.code === "auth/too-many-requests") {
        setErrorMessage("Access temporarily locked due to multiple failed attempts. Please reset your password or try again later.");
      } else {
        setErrorMessage(err.message || "Failed to authenticate.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleFirstLoginPasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingFirstLoginUser) return;
    setErrorMessage("");

    if (newPassword.length < 6) {
      setErrorMessage("Your new password must be at least 6 characters long.");
      return;
    }
    if (newPassword.trim().toLowerCase() === "feat@123") {
      setErrorMessage("Please choose a personal password different from the default Feat@123.");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setErrorMessage("New password and confirm password do not match.");
      return;
    }

    setIsUpdatingPassword(true);
    try {
      await updateUserPassword(pendingFirstLoginUser.email, newPassword);
      // Grant immediate first-time access to their portal after changing password
      if (pendingFirstLoginUser.role === "admin") {
        router.push("/admin");
      } else if (pendingFirstLoginUser.role === "faculty") {
        router.push("/faculty");
      } else {
        router.push("/dashboard");
      }
    } catch (err: any) {
      setErrorMessage(err?.message || "Failed to update password. Please try again.");
      setIsUpdatingPassword(false);
    }
  };

  const handleResendLink = async () => {
    setIsResending(true);
    setResendStatus(null);
    try {
      await resetPassword(checkEmailAddress || email);
      setResendStatus("Password setup link has been resent! Please check your inbox.");
    } catch (e: any) {
      setResendStatus("Failed to resend. Please check your connection or contact administrator.");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="inline-flex items-center justify-center gap-2 mb-4">
          <BrandLogo className="w-16 h-16" size={64} />
        </div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-adani-cyan">
          Faculty of Engineering and Technology
        </h2>
        <h1 className="mt-1 text-2xl font-black text-slate-900 tracking-tight">
          GyaanLab
        </h1>
        <p className="mt-1 text-xs text-slate-500 font-mono">Academic Workstation</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 shadow-xl rounded-2xl border border-slate-200 sm:px-10">
          {/* Strict Invite-Only Notice */}
          <div className="mb-6 p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start space-x-3 text-xs text-slate-600">
            <ShieldAlert className="w-4 h-4 text-adani-purple flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900">Invite-Only Access: </span>
              Registration is provisioned exclusively by course administrators. Default initial password is <code className="text-adani-purple font-bold">Feat@123</code>.
            </div>
          </div>

          {errorMessage && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
              {errorMessage}
            </div>
          )}

          {pendingFirstLoginUser ? (
            <form onSubmit={handleFirstLoginPasswordChange} className="space-y-4 animate-in fade-in zoom-in-95 duration-200">
              <div className="text-center space-y-2 pb-2">
                <div className="w-14 h-14 rounded-2xl bg-purple-50 text-adani-purple flex items-center justify-center mx-auto border border-purple-200 shadow-sm">
                  <KeyRound className="w-7 h-7" />
                </div>
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200">
                  First-Time Login Security
                </span>
                <h3 className="font-extrabold text-slate-900 text-lg">
                  Change Your Password
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Welcome, <span className="font-bold text-slate-900">{pendingFirstLoginUser.full_name}</span>. Please set a new personal password for <span className="font-mono font-semibold text-adani-cyan">{pendingFirstLoginUser.email}</span> to access the platform. Next time, you will only be able to sign in with this new password.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  New Personal Password
                </label>
                <div className="relative rounded-lg shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showNewPassword ? "text" : "password"}
                    required
                    minLength={6}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="block w-full pl-10 pr-10 py-2.5 sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-adani-cyan focus:border-adani-cyan bg-white text-slate-900 placeholder-slate-400 font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                    title={showNewPassword ? "Hide password" : "Show password"}
                  >
                    {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Confirm New Password
                </label>
                <div className="relative rounded-lg shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showNewPassword ? "text" : "password"}
                    required
                    minLength={6}
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    placeholder="Re-enter your new password"
                    className="block w-full pl-10 pr-3 py-2.5 sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-adani-cyan focus:border-adani-cyan bg-white text-slate-900 placeholder-slate-400 font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isUpdatingPassword}
                className="w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-adani-navy hover:bg-adani-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-adani-cyan transition-colors disabled:opacity-50"
              >
                {isUpdatingPassword ? (
                  "Saving Password & Signing In..."
                ) : (
                  <>
                    Save Password & Access Platform
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setPendingFirstLoginUser(null);
                  setPassword("");
                  setErrorMessage("");
                  signOut().catch(() => {});
                }}
                className="w-full text-center text-xs font-semibold text-slate-500 hover:text-slate-700 pt-1"
              >
                Cancel and return to sign in
              </button>
            </form>
          ) : showCheckEmail ? (
            <div className="text-center space-y-4 py-2 animate-in fade-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-2xl bg-sky-50 text-adani-cyan flex items-center justify-center mx-auto border border-sky-200 shadow-sm">
                <Mail className="w-8 h-8 text-adani-cyan" />
              </div>

              <div className="space-y-1">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-50 text-adani-purple border border-purple-200">
                  First-Time Login
                </span>
                <h3 className="font-extrabold text-slate-900 text-lg">
                  Check Your Email
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We have dispatched an official password activation link to:
                </p>
                <div className="font-mono font-bold text-xs text-adani-cyan bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg inline-block break-all">
                  {checkEmailAddress || email}
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-left text-xs text-slate-600 space-y-2">
                <p className="font-bold text-slate-800 flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Next Steps
                </p>
                <ol className="list-decimal list-inside space-y-1.5 text-xs text-slate-600 leading-relaxed pl-1">
                  <li>Check your inbox (and spam or junk folder).</li>
                  <li>Click the official password reset / setup link from Firebase.</li>
                  <li>Set your private, secure password.</li>
                  <li>Return here and sign in with your newly chosen password.</li>
                </ol>
              </div>

              {resendStatus && (
                <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                  {resendStatus}
                </div>
              )}

              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  disabled={isResending}
                  onClick={handleResendLink}
                  className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all border border-slate-300 flex items-center justify-center gap-2"
                >
                  <RotateCcw className={`w-3.5 h-3.5 ${isResending ? "animate-spin" : ""}`} />
                  {isResending ? "Dispatching New Link..." : "Resend Email Link"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowCheckEmail(false);
                    setPassword("");
                    setErrorMessage("");
                    setResendStatus(null);
                  }}
                  className="w-full py-2.5 px-4 bg-adani-cyan hover:bg-sky-600 text-white text-xs font-bold rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                  Return to Sign In
                </button>
              </div>
            </div>
          ) : resetSent ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <h3 className="font-bold text-emerald-900 text-sm">Activation / Reset Link Sent</h3>
              <p className="text-xs text-emerald-700">
                If an active account exists for <span className="font-semibold">{email}</span>, a secure password setup link has been dispatched to your inbox.
              </p>
              <button
                type="button"
                onClick={() => {
                  setResetSent(false);
                  setIsResetMode(false);
                }}
                className="text-xs font-bold text-adani-cyan hover:underline block mx-auto pt-2"
              >
                Return to Login
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* 1. Institutional Email or Username (First Position) */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Institutional Email or Username
                </label>
                <div className="relative rounded-lg shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (isAutoFilled) {
                        setUsername("");
                      }
                      setIsAutoFilled(false);
                    }}
                    onBlur={(e) => lookupUsername(e.target.value)}
                    placeholder="admin or user@adani.edu.in"
                    className="block w-full pl-10 pr-3 py-2.5 sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-adani-cyan focus:border-adani-cyan bg-white text-slate-900 placeholder-slate-400"
                  />
                </div>
              </div>

              {/* 2. Username (Second Position) */}
              {!isResetMode && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Username
                    </label>
                    {isAutoFilled ? (
                      <span className="text-[10px] font-semibold text-emerald-600 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Auto-filled from profile
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400">
                        Required on first login
                      </span>
                    )}
                  </div>
                  <div className="relative rounded-lg shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => {
                        setUsername(e.target.value);
                        setIsAutoFilled(false);
                      }}
                      placeholder="Auto-filled from your profile"
                      className="block w-full pl-10 pr-3 py-2.5 sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-adani-cyan focus:border-adani-cyan bg-white text-slate-900 placeholder-slate-400"
                    />
                  </div>
                </div>
              )}

              {/* 3. Password (Third Position) */}
              {!isResetMode && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsResetMode(true)}
                      className="text-xs font-semibold text-adani-cyan hover:text-adani-purple transition-colors"
                    >
                      First time / Forgot password?
                    </button>
                  </div>
                  <div className="relative rounded-lg shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="block w-full pl-10 pr-10 py-2.5 sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-adani-cyan focus:border-adani-cyan bg-white text-slate-900 placeholder-slate-400 font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                      title={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-adani-navy hover:bg-adani-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-adani-cyan transition-colors disabled:opacity-50"
              >
                {isLoading ? (
                  "Authenticating..."
                ) : isResetMode ? (
                  "Send Password Setup Link"
                ) : (
                  <>
                    Sign In to Workstation
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </>
                )}
              </button>

              {isResetMode && (
                <button
                  type="button"
                  onClick={() => setIsResetMode(false)}
                  className="w-full text-center text-xs font-semibold text-slate-500 hover:text-slate-700"
                >
                  Cancel and return to sign in
                </button>
              )}

              {/* DPDP Act 2023 Statutory Privacy & Age Confirmation */}
              <div className="pt-3 border-t border-slate-100 text-[10px] text-slate-500 text-center leading-relaxed">
                By accessing this portal, you affirm you are 18+ or enrolled with verified institutional guardian consent under the <strong>DPDP Act, 2023 (Sec 9)</strong>. Telemetry is processed solely for academic grading with zero keystroke recording or commercial tracking.
              </div>
            </form>
          )}
        </div>

        <div className="mt-6 text-center space-y-1 text-xs text-slate-500">
          <p>
            Enrolled student or faculty without access?{" "}
            <span className="font-semibold text-slate-700">Contact Course Faculty or Dept Admin</span>
          </p>
          <p className="text-[10px] text-slate-400">
            Adani University (AIHER) • Accredited Academic Workstation
          </p>
        </div>
      </div>
    </div>
  );
}
