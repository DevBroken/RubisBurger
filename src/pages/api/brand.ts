// src/pages/api/brand.ts
// S — Endpoint solo para leer y actualizar la configuración de marca

export const prerender = false;

import type { APIRoute } from 'astro';
import { adminDb }        from '@infra/firebase/admin';
import { Brand, DEFAULT_BRAND } from '@core/entities/Brand';
import { getAuth }        from 'firebase-admin/auth';

// GET /api/brand — público
export const GET: APIRoute = async () => {
    try {
        const snap  = await adminDb.doc('config/brand').get();
        const brand = snap.exists
            ? Brand.fromFirestore(snap.data() as Record<string, unknown>)
            : Brand.create(DEFAULT_BRAND);

        return new Response(JSON.stringify({ ok: true, brand: brand.toFirestore() }), {
            status:  200,
            headers: { 'Content-Type': 'application/json' },
        });
    } catch {
        return errorResponse(500, 'Error al obtener la configuración de marca');
    }
};

// PUT /api/brand — requiere auth
export const PUT: APIRoute = async ({ request }) => {
    const authError = await verifyAuth(request);
    if (authError) return authError;

    try {
        const body = await request.json();
        // Validar con la entidad Brand
        const current = await adminDb.doc('config/brand').get();
        const existing = current.exists
            ? Brand.fromFirestore(current.data() as Record<string, unknown>)
            : Brand.create(DEFAULT_BRAND);

        const updated = Brand.create({ ...existing, ...body });
        await adminDb.doc('config/brand').set(
            { ...updated.toFirestore(), updatedAt: new Date() },
            { merge: true }
        );

        return new Response(JSON.stringify({ ok: true }), {
            status:  200,
            headers: { 'Content-Type': 'application/json' },
        });
    } catch (err: any) {
        return errorResponse(400, err.message ?? 'Error al actualizar la marca');
    }
};

async function verifyAuth(request: Request): Promise<Response | null> {
    const token = request.headers.get('Authorization')?.replace('Bearer ', '');
    if (!token) return errorResponse(401, 'No autorizado');
    try {
        await getAuth().verifyIdToken(token);
        return null;
    } catch {
        return errorResponse(401, 'Token inválido');
    }
}

function errorResponse(status: number, message: string): Response {
    return new Response(JSON.stringify({ ok: false, error: message }), {
        status,
        headers: { 'Content-Type': 'application/json' },
    });
}
