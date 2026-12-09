// src/pages/og-image.svg.ts
// Genera una imagen OG dinámica para previews de WhatsApp, Facebook, etc.
// No requiere canvas ni librerías externas — SVG puro

export const prerender = false;

import type { APIRoute } from 'astro';
import { adminDb }        from '@infra/firebase/admin';
import { Brand, DEFAULT_BRAND } from '@core/entities/Brand';

export const GET: APIRoute = async () => {
    // Obtener datos del negocio
    let brandName  = DEFAULT_BRAND.name;
    let brandSub   = DEFAULT_BRAND.subName;
    let brandSlogan = DEFAULT_BRAND.slogan;

    try {
        const snap = await adminDb.doc('config/brand').get();
        if (snap.exists) {
            const b   = Brand.fromFirestore(snap.data() as Record<string, unknown>);
            brandName  = b.name;
            brandSub   = b.subName;
            brandSlogan = b.slogan;
        }
    } catch { /* usa defaults */ }

    const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <radialGradient id="bg" cx="50%" cy="0%" r="70%">
            <stop offset="0%" stop-color="#1B3A2D"/>
            <stop offset="100%" stop-color="#102419"/>
        </radialGradient>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#D4A017" stop-opacity="0.15"/>
            <stop offset="100%" stop-color="#D4A017" stop-opacity="0"/>
        </radialGradient>
    </defs>

    <!-- Background -->
    <rect width="1200" height="630" fill="url(#bg)"/>
    <ellipse cx="600" cy="0" rx="600" ry="300" fill="url(#glow)"/>

    <!-- Decorative ring -->
    <circle cx="600" cy="315" r="280" fill="none" stroke="#D4A017" stroke-width="1" stroke-opacity="0.1"/>
    <circle cx="600" cy="315" r="220" fill="none" stroke="#F5E6C0" stroke-width="1" stroke-opacity="0.05"/>

    <!-- Brand name -->
    <text
        x="600" y="240"
        font-family="Georgia, serif"
        font-weight="900"
        font-size="140"
        fill="#FDF6E7"
        text-anchor="middle"
        letter-spacing="8"
    >${brandName}</text>

    <!-- Separator line -->
    <line x1="420" y1="275" x2="780" y2="275" stroke="#D4A017" stroke-width="2" stroke-opacity="0.5"/>

    <!-- Stars -->
    <text x="540" y="320" font-size="32" fill="#D4A017" text-anchor="middle">★</text>
    <text x="600" y="320" font-size="32" fill="#D4A017" text-anchor="middle">★</text>
    <text x="660" y="320" font-size="32" fill="#D4A017" text-anchor="middle">★</text>

    <!-- Sub name -->
    <text
        x="600" y="375"
        font-family="Georgia, serif"
        font-weight="400"
        font-size="36"
        fill="#D4A017"
        text-anchor="middle"
        letter-spacing="14"
    >${brandSub.toUpperCase()}</text>

    <!-- Slogan -->
    <text
        x="600" y="430"
        font-family="Georgia, serif"
        font-size="22"
        fill="#F5E6C0"
        fill-opacity="0.55"
        text-anchor="middle"
        letter-spacing="4"
    >${brandSlogan}</text>

    <!-- Bottom badge -->
    <rect x="440" y="490" width="320" height="48" rx="24" fill="#D4A017" fill-opacity="0.15"/>
    <rect x="440" y="490" width="320" height="48" rx="24" fill="none" stroke="#D4A017" stroke-width="1.5" stroke-opacity="0.4"/>
    <text
        x="600" y="521"
        font-family="Georgia, serif"
        font-weight="700"
        font-size="18"
        fill="#F0C040"
        text-anchor="middle"
        letter-spacing="5"
    >100% CASERO</text>
</svg>`.trim();

    return new Response(svg, {
        status:  200,
        headers: {
            'Content-Type':  'image/svg+xml',
            'Cache-Control': 'public, max-age=3600',
        },
    });
};
