// src/infrastructure/firebase/FirebaseMediaRepository.ts
// O — Extiende la infraestructura sin tocar el core

import {
    getFirestore,
    doc,
    getDoc,
    setDoc,
    getDocs,
    collection,
    serverTimestamp,
} from 'firebase/firestore';

import type { IMediaRepository }    from '@core/interfaces/IMediaRepository';
import { MediaItem, MEDIA_DEFAULTS, type MediaKey } from '@core/entities/Media';
import { firebaseApp }               from './config';

const COLLECTION = 'media';

export class FirebaseMediaRepository implements IMediaRepository {
    private readonly db = getFirestore(firebaseApp);

    async getAll(): Promise<MediaItem[]> {
        const snap  = await getDocs(collection(this.db, COLLECTION));
        const items = snap.docs.map(d =>
            MediaItem.fromFirestore({ key: d.id, ...d.data() })
        );

        // Si no hay docs aún, retornar defaults
        if (items.length === 0) {
            return Object.values(MEDIA_DEFAULTS).map(d => MediaItem.create(d));
        }

        return items;
    }

    async getByKey(key: MediaKey): Promise<MediaItem | null> {
        const snap = await getDoc(doc(this.db, COLLECTION, key));
        if (!snap.exists()) {
            // Retornar default si no existe aún en Firestore
            const def = MEDIA_DEFAULTS[key];
            return def ? MediaItem.create(def) : null;
        }
        return MediaItem.fromFirestore({ key: snap.id, ...snap.data() });
    }

    async save(item: MediaItem): Promise<void> {
        await setDoc(
            doc(this.db, COLLECTION, item.key),
            { ...item.toFirestore(), updatedAt: serverTimestamp() },
            { merge: true }
        );
    }
}
