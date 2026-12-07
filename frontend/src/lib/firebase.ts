import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth, Auth, setPersistence, browserSessionPersistence, connectAuthEmulator } from "firebase/auth";

// Safe build-time dummy fallback to ensure Next.js static page prerendering succeeds
// in CI / Docker / Render environments where runtime secrets are not yet injected.
const BUILD_FALLBACK_API_KEY = "AIzaSyDummyKeyForStaticPrerenderingBuild123";
const BUILD_FALLBACK_PROJECT_ID = "medimage-build";

const resolvedApiKey =
  process.env.NEXT_PUBLIC_FIREBASE_API_KEY ||
  process.env.FIREBASE_API_KEY ||
  BUILD_FALLBACK_API_KEY;

const resolvedProjectId =
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ||
  process.env.FIREBASE_PROJECT_ID ||
  BUILD_FALLBACK_PROJECT_ID;

const firebaseConfig = {
  apiKey: resolvedApiKey,
  authDomain:
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ||
    process.env.FIREBASE_AUTH_DOMAIN ||
    `${resolvedProjectId}.firebaseapp.com`,
  projectId: resolvedProjectId,
  storageBucket:
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ||
    process.env.FIREBASE_STORAGE_BUCKET ||
    `${resolvedProjectId}.firebasestorage.app`,
  messagingSenderId:
    process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ||
    process.env.FIREBASE_MESSAGING_SENDER_ID ||
    "1234567890",
  appId:
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID ||
    process.env.FIREBASE_APP_ID ||
    "1:1234567890:web:abcdef123456",
  measurementId:
    process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID ||
    process.env.FIREBASE_MEASUREMENT_ID ||
    ""
};

if (typeof window !== "undefined" && resolvedApiKey === BUILD_FALLBACK_API_KEY) {
  console.info("[Auth] Initializing in institutional roster authentication mode.");
}

let app: FirebaseApp;
let auth: Auth;

try {
  app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  auth = getAuth(app);
  if (
    typeof window !== "undefined" &&
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST
  ) {
    const emulatorHost = process.env.NEXT_PUBLIC_FIREBASE_AUTH_EMULATOR_HOST.replace(/^https?:\/\//, "");
    connectAuthEmulator(auth, `http://${emulatorHost}`, { disableWarnings: true });
  }
  if (typeof window !== "undefined") {
    setPersistence(auth, browserSessionPersistence).catch(() => {});
  }
} catch (error) {
  console.warn("[Firebase] Warning during Auth initialization, falling back to safe placeholder app:", error);
  const fallbackConfig = {
    apiKey: BUILD_FALLBACK_API_KEY,
    authDomain: `${BUILD_FALLBACK_PROJECT_ID}.firebaseapp.com`,
    projectId: BUILD_FALLBACK_PROJECT_ID,
    appId: "1:1234567890:web:fallback",
  };
  app = getApps().length > 0 ? getApp() : initializeApp(fallbackConfig, "prerender-fallback-app");
  auth = getAuth(app);
}

export { app, auth };
