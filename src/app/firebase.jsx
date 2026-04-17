import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, initializeAuth, browserLocalPersistence, inMemoryPersistence } from "firebase/auth";
import { getFirestore, initializeFirestore, memoryLocalCache } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Turbopack injects a broken localStorage on the server (--localstorage-file with no path).
// Firebase detects it and tries to call .getItem(), crashing SSR. Patch it to a safe no-op.
if (typeof window === 'undefined' && typeof localStorage !== 'undefined') {
  const noopStorage = {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
    clear: () => {},
    key: () => null,
    length: 0,
  };
  Object.defineProperty(global, 'localStorage', { value: noopStorage, writable: true });
}

const firebaseConfig = {
  apiKey: "AIzaSyACySoYMGC1PU2iplSU-NJKCaWXc0slbLA",
  authDomain: "nextzeni.firebaseapp.com",
  projectId: "nextzeni",
  storageBucket: "nextzeni.firebasestorage.app",
  messagingSenderId: "890024062859",
  appId: "1:890024062859:web:c99892321e1c59df31c98e",
  measurementId: "G-D5R33CV9SX"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

let auth;
try {
  auth = initializeAuth(app, {
    persistence: typeof window !== 'undefined' ? browserLocalPersistence : inMemoryPersistence,
  });
} catch {
  auth = getAuth(app);
}

let db;
try {
  db = initializeFirestore(app, { localCache: memoryLocalCache() });
} catch {
  db = getFirestore(app);
}

const storage = getStorage(app);

export { auth, db, storage };
