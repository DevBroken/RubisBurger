// src/pages/api/menu/[id].ts
// S — Endpoint solo para actualizar y eliminar un item específico

export const prerender = false;

import type { APIRoute } from 'astro';
import { adminDb }        from '@infra/firebase/admin';
import { getAuth }        from 'firebase-admin/auth';

// PUT /api/menu/:id — actualizar item
export const PUT: APIRoute = async ({ request, params }) => {
    const authError = await verifyAuth(request);
    if (authError) return authError;

    const { id } = params;
    if (!id) return errorResponse(400, 'ID requerido');

    try {
        const body = await request.json();
        // Nunca sobreescribir campos de sistema
        const { id: _id, createdAt: _c, ...updateData } = body;

        await adminDb.collection('menu_items').doc(id).update({
            ...updateData,
            updatedAt: new Date(),
        });

        return new Response(JSON.stringify({ ok: true }), {
            status:  200,
            headers: { 'Content-Type': 'application/json' },
        });
    } catch (err: any) {
        return errorResponse(400, err.message ?? 'Error al actualizar');
    }
};

// DELETE /api/menu/:id — eliminar item
export const DELETE: APIRoute = async ({ request, params }) => {
    const authError = await verifyAuth(request);
    if (authError) return authError;

    const { id } = params;
    if (!id) return errorResponse(400, 'ID requerido');

    try {
        await adminDb.collection('menu_items').doc(id).delete();
        return new Response(JSON.stringify({ ok: true }), {
            status:  200,
            headers: { 'Content-Type': 'application/json' },
        });
    } catch (err: any) {
        return errorResponse(400, err.message ?? 'Error al eliminar');
    }
};

async function verifyAuth(request: Request): Promise<Response | null> {
    const token = request.headers.get('Authorization')?.replace('Bearer ', '');
    if (!token) return errorResponse(401, 'No autorizado');
    try {
        await getAuth().verifyIdToken(token);
        return null;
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
