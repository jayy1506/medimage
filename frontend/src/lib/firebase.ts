import { initializeApp, getApps, getApp, FirebaseApp, FirebaseOptions } from "firebase/app";
import {
  getAuth,
  Auth,
  setPersistence,
  browserSessionPersistence,
  connectAuthEmulator,
} from "firebase/auth";

let _app: FirebaseApp | null = null;
let _auth: Auth | null = null;
let _initPromise: Promise<Auth> | null = null;

function buildEnvConfig(): FirebaseOptions | null {
  const apiKey = (process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "").trim();
  const projectId = (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "").trim();
  if (!apiKey || !projectId || apiKey.includes("Dummy")) {
    return null;
  }
  return {
    apiKey,
    authDomain:
      (process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "").trim() ||
      `${projectId}.firebaseapp.com`,
    projectId,
    storageBucket:
      (process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "").trim() ||
      `${projectId}.firebasestorage.app`,
    messagingSenderId: (process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "").trim() || undefined,
    appId: (process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "").trim() || undefined,
    measurementId: (process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "").trim() || undefined,
  };
}

function initWithOptions(config: FirebaseOptions): Auth {
  if (_auth) return _auth;
  _app = getApps().length > 0 ? getApp() : initializeApp(config);
  _auth = getAuth(_app);
  if (
    typeof window !== "undefined" &&
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST
  ) {
    const emulatorHost = process.env.NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST.replace(/^https?:\/\//, "");
    connectAuthEmulator(_auth, `http://${emulatorHost}`, { disableWarnings: true });
  }
  if (typeof window !== "undefined") {
    setPersistence(_auth, browserSessionPersistence).catch(() => {});
  }
  return _auth;
}

export async function ensureFirebaseAuth(): Promise<Auth> {
  if (_auth) return _auth;
  if (_initPromise) return _initPromise;

  _initPromise = (async () => {
    const envConfig = buildEnvConfig();
    if (envConfig) {
      return initWithOptions(envConfig);
    }

    if (typeof window === "undefined") {
      throw new Error("Firebase client Auth cannot be initialized during SSR without public env config.");
    }

    const res = await fetch("/api/v1/auth/firebase-config", { cache: "no-store" });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || `Failed to load Firebase configuration (HTTP ${res.status})`);
    }
    const runtimeConfig = (await res.json()) as FirebaseOptions;
    if (!runtimeConfig?.apiKey || !runtimeConfig?.projectId) {
      throw new Error("Incomplete public Firebase Web configuration returned by server.");
    }
    return initWithOptions(runtimeConfig);
  })().catch((err) => {
    _initPromise = null;
    throw err;
  });

  return _initPromise;
}

export { _app as app, _auth as auth };
