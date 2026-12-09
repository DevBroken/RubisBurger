// src/pages/api/menu/index.ts
// S — Endpoint solo para listar y crear items
// SSR — Solo se ejecuta en el servidor con Firebase Admin SDK
// Verifica el token de Firebase Auth antes de permitir escritura

export const prerender = false;

import type { APIRoute } from 'astro';
import { adminDb }        from '@infra/firebase/admin';
import { MenuItem }       from '@core/entities/MenuItem';
import { getAuth }        from 'firebase-admin/auth';

// GET /api/menu — listar todos los items (público)
export const GET: APIRoute = async () => {
    try {
        const snap  = await adminDb.collection('menu_items').orderBy('order').get();
        const items = snap.docs.map(d => ({
            id: d.id,
            ...d.data(),
            // Convertir Timestamps de Firestore a ISO string para JSON
            createdAt: d.data()['createdAt']?.toDate?.()?.toISOString() ?? null,
            updatedAt: d.data()['updatedAt']?.toDate?.()?.toISOString() ?? null,
        }));

        return new Response(JSON.stringify({ ok: true, items }), {
            status:  200,
            headers: { 'Content-Type': 'application/json' },
        });
    } catch (err) {
        return errorResponse(500, 'Error al obtener el menú');
    }
};

// POST /api/menu — crear item nuevo (requiere auth)
export const POST: APIRoute = async ({ request }) => {
    const authError = await verifyAuth(request);
    if (authError) return authError;

    try {
        const body = await request.json();
        const item = MenuItem.create({
            id:          '',
            name:        body.name,
            description: body.description ?? '',
            price:       body.price       ?? '',
            category:    body.category    ?? 'General',
            tag:         body.tag         ?? '',
            featured:    body.featured    ?? false,
            available:   body.available   ?? true,
            imageUrl:    body.imageUrl    ?? '',
            order:       body.order       ?? 999,
        });

        const ref = await adminDb.collection('menu_items').add({
            ...item.toFirestore(),
            createdAt: new Date(),
            updatedAt: new Date(),
        });

        return new Response(JSON.stringify({ ok: true, id: ref.id }), {
            status:  201,
            headers: { 'Content-Type': 'application/json' },
        });
    } catch (err: any) {
        return errorResponse(400, err.message ?? 'Error al crear el item');
    }
};

// Helpers

async function verifyAuth(request: Request): Promise<Response | null> {
    const token = request.headers.get('Authorization')?.replace('Bearer ', '');
    if (!token) return errorResponse(401, 'No autorizado');

    try {
        await getAuth().verifyIdToken(token);
        return null; // OK
    } catch {
        return errorResponse(401, 'Token inválido o expirado');
    }
}

function errorResponse(status: number, message: string): Response {
    return new Response(JSON.stringify({ ok: false, error: message }), {
        status,
        headers: { 'Content-Type': 'application/json' },
    });
}
