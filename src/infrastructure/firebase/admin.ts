// src/infrastructure/firebase/admin.ts
// Firebase Admin SDK — solo se usa en endpoints SSR del servidor
// NUNCA se importa en componentes del cliente

import { initializeApp, getApps, cert, type App } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

function getAdminApp(): App {
    if (getApps().length > 0) return getApps()[0]!;

    return initializeApp({
        credential: cert({
            projectId:   import.meta.env.FIREBASE_ADMIN_PROJECT_ID,
            clientEmail: import.meta.env.FIREBASE_ADMIN_CLIENT_EMAIL,
            // Netlify/Vercel almacenan la private key con \n literal — hay que reemplazarlos
            privateKey:  import.meta.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n'),
        }),
    });
}

export const adminDb = getFirestore(getAdminApp());

/** Colecciones de Firestore */
export const COLLECTIONS = {
    MENU:  'menu_items',
    BRAND: 'brand',
} as const;
