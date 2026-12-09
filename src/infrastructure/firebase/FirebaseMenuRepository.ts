// src/infrastructure/firebase/FirebaseMenuRepository.ts
// O — Extiende comportamiento sin modificar el core
// L — Implementa IMenuRepository, intercambiable con cualquier otra implementación

import {
    getFirestore,
    collection,
    doc,
    getDocs,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where,
    writeBatch,
    serverTimestamp,
    type Firestore,
} from 'firebase/firestore';

import type { IMenuRepository } from '@core/interfaces/IMenuRepository';
import { MenuItem }              from '@core/entities/MenuItem';
import { firebaseApp }           from './config';

const COLLECTION = 'menu_items';

export class FirebaseMenuRepository implements IMenuRepository {
    private readonly db: Firestore;

    constructor() {
        this.db = getFirestore(firebaseApp);
    }

    async getAll(): Promise<MenuItem[]> {
        const snap = await getDocs(collection(this.db, COLLECTION));
        return snap.docs.map(d => MenuItem.fromFirestore(d.id, d.data()));
    }

    async getAvailable(): Promise<MenuItem[]> {
        const q = query(
            collection(this.db, COLLECTION),
            where('available', '==', true)
        );
        const snap = await getDocs(q);
        return snap.docs.map(d => MenuItem.fromFirestore(d.id, d.data()));
    }

    async getByCategory(category: string): Promise<MenuItem[]> {
        const q = query(
            collection(this.db, COLLECTION),
            where('category',  '==', category),
            where('available', '==', true)
        );
        const snap = await getDocs(q);
        return snap.docs.map(d => MenuItem.fromFirestore(d.id, d.data()));
    }

    async getById(id: string): Promise<MenuItem | null> {
        const snap = await getDoc(doc(this.db, COLLECTION, id));
        if (!snap.exists()) return null;
        return MenuItem.fromFirestore(snap.id, snap.data());
    }

    async save(item: MenuItem): Promise<string> {
        const data = {
            ...item.toFirestore(),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        };
        const ref = await addDoc(collection(this.db, COLLECTION), data);
        return ref.id;
    }

    async update(id: string, partial: Partial<MenuItem>): Promise<void> {
        await updateDoc(doc(this.db, COLLECTION, id), {
            ...partial,
            updatedAt: serverTimestamp(),
        });
    }

    async delete(id: string): Promise<void> {
        await deleteDoc(doc(this.db, COLLECTION, id));
    }

    async updateOrder(items: Array<{ id: string; order: number }>): Promise<void> {
        // Batch write — máximo 500 operaciones, suficiente para un menú
        const batch = writeBatch(this.db);
        for (const { id, order } of items) {
            batch.update(doc(this.db, COLLECTION, id), { order, updatedAt: serverTimestamp() });
        }
        await batch.commit();
    }
}
