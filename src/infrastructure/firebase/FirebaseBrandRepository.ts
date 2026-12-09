// src/infrastructure/firebase/FirebaseBrandRepository.ts

import {
    getFirestore,
    doc,
    getDoc,
    setDoc,
    serverTimestamp,
} from 'firebase/firestore';
import type { IBrandRepository } from '@core/interfaces/IBrandRepository';
import { Brand, DEFAULT_BRAND }   from '@core/entities/Brand';
import { firebaseApp }            from './config';

const DOC_PATH = 'config/brand';

export class FirebaseBrandRepository implements IBrandRepository {
    private readonly db = getFirestore(firebaseApp);

    async get(): Promise<Brand> {
        const snap = await getDoc(doc(this.db, DOC_PATH));
        if (!snap.exists()) {
            // Primera vez: retornar valores por defecto
            return Brand.create(DEFAULT_BRAND);
        }
        return Brand.fromFirestore(snap.data());
    }

    async save(brand: Brand): Promise<void> {
        await setDoc(doc(this.db, DOC_PATH), {
            ...brand.toFirestore(),
            updatedAt: serverTimestamp(),
        });
    }
}

// ─────────────────────────────────────────────────────────────────
// src/infrastructure/firebase/FirebaseStorageService.ts

import {
    getStorage,
    ref,
    uploadBytes,
    getDownloadURL,
    deleteObject,
} from 'firebase/storage';
import type { IStorageService } from '@core/interfaces/IBrandRepository';

export class FirebaseStorageService implements IStorageService {
    private readonly storage = getStorage(firebaseApp);

    async uploadLogo(file: File): Promise<string> {
        // Siempre el mismo nombre para sobreescribir el logo anterior
        const logoRef = ref(this.storage, `brand/logo.${file.name.split('.').pop()}`);
        const snapshot = await uploadBytes(logoRef, file);
        return getDownloadURL(snapshot.ref);
    }

    async deleteLogo(url: string): Promise<void> {
        try {
            const logoRef = ref(this.storage, url);
            await deleteObject(logoRef);
        } catch {
            // Si el archivo no existe, no es un error crítico
        }
    }
}
