// src/infrastructure/firebase/config.ts
// Inicialización del SDK de Firebase (cliente)
// Solo se ejecuta en el browser — Astro lo asegura con client:* directives

import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';

const firebaseConfig = {
    apiKey:            import.meta.env.PUBLIC_FIREBASE_API_KEY,
    authDomain:        import.meta.env.PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId:         import.meta.env.PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket:     import.meta.env.PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId:             import.meta.env.PUBLIC_FIREBASE_APP_ID,
};

// Evitar inicializar múltiples veces (hot-reload)
export const firebaseApp: FirebaseApp =
    getApps().length === 0
        ? initializeApp(firebaseConfig)
        : getApps()[0]!;
