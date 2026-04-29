import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

// ⚠️  PHASE 2: Uncomment and add your Firebase project config.
// All data is currently served from /src/data/*.json mock files.
// Replace mock imports in /src/services/firebaseService.js once connected.

const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_FIREBASE_APP_ID,
};

// const app = initializeApp(firebaseConfig);
// export const db      = getFirestore(app);
// export const auth    = getAuth(app);
// export const storage = getStorage(app);

export const db = null;      // placeholder until Phase 2
export const auth = null;
export const storage = null;
