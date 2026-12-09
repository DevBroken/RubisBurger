// scripts/seed.mjs
// Carga los datos iniciales de Rubis Hamburguesas en Firestore
// Uso: node scripts/seed.mjs
// Es idempotente: podés correrlo las veces que quieras sin duplicar datos.

import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore }        from 'firebase-admin/firestore';
import { readFileSync }        from 'fs';
import { resolve, dirname }    from 'path';
import { fileURLToPath }       from 'url';

// ── Cargar .env sin necesitar dotenv ──────────────────────────────────
const __dir   = dirname(fileURLToPath(import.meta.url));
const envPath = resolve(__dir, '../.env');

try {
    const lines = readFileSync(envPath, 'utf-8').split('\n');
    for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eq  = trimmed.indexOf('=');
        if (eq === -1) continue;
        const key = trimmed.slice(0, eq).trim();
        const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
        if (key && !process.env[key]) process.env[key] = val;
    }
    console.log('✅ Variables de entorno cargadas desde .env\n');
} catch {
    console.warn('⚠️  No se encontró .env — asegurate de tener las variables en el entorno\n');
}

// ── Validar que el Admin SDK apunte al MISMO proyecto que el cliente ──
const adminProject  = process.env.FIREBASE_ADMIN_PROJECT_ID;
const publicProject = process.env.PUBLIC_FIREBASE_PROJECT_ID;

if (adminProject && publicProject && adminProject !== publicProject) {
    console.error('❌ Los proyectos no coinciden:');
    console.error(`   Cliente (PUBLIC_FIREBASE_PROJECT_ID): ${publicProject}`);
    console.error(`   Admin   (FIREBASE_ADMIN_PROJECT_ID): ${adminProject}`);
    console.error('\nGenerá una clave de cuenta de servicio en el proyecto ' + publicProject +
                                ' y actualizá FIREBASE_ADMIN_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL y ' +
                                'FIREBASE_ADMIN_PRIVATE_KEY en .env.\n');
    process.exit(1);
}

// ── Inicializar Firebase Admin SDK ────────────────────────────────────
initializeApp({
    credential: cert({
        projectId:   adminProject,
        clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
        // Netlify/Vercel almacenan la private key con \n literal — hay que reemplazarlos
        privateKey:  process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    }),
});

const db = getFirestore();

// ── Datos iniciales del menú ──────────────────────────────────────────
// `id` define el documento (así el seed no duplica items al repetirlo).
const menuItems = [
    {
        id: 'clasica',
        name: 'Clásica',
        description: 'Medallón de carne 120g · cheddar · lechuga · tomate + papas',
        price: '',
        category: 'Hamburguesas',
        tag: '',
        featured: false,
        available: true,
        imageUrl: '',
        order: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        id: 'fugaz',
        name: 'Fugaz',
        description: 'Medallón de carne 120g · cebolla caramelizada · cheddar + papas',
        price: '',
        category: 'Hamburguesas',
        tag: '',
        featured: false,
        available: true,
        imageUrl: '',
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        id: 'bocona',
        name: 'Bocona',
        description: 'Medallón de carne 120g · bacon · cheddar + papas',
        price: '',
        category: 'Hamburguesas',
        tag: '',
        featured: false,
        available: true,
        imageUrl: '',
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        id: 'rubis',
        name: 'Rubis',
        description: 'Doble medallón de carne 120g · cheddar · bacon · cebolla caramelizada · pepino · salsa Rubis + papas',
        price: '',
        category: 'Hamburguesas',
        tag: 'La firma',
        featured: true,
        available: true,
        imageUrl: '',
        order: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        id: 'papas',
        name: 'Bandeja de papas',
        description: 'Papas fritas caseras',
        price: '',
        category: 'Extras',
        tag: '',
        featured: false,
        available: true,
        imageUrl: '',
        order: 4,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
];

const brandData = {
    name: 'RUBIS',
    subName: 'Hamburguesas',
    slogan: 'Smash Burgers · 100% Casero',
    address: 'Av. Siempre Viva 123, Buenos Aires',
    instagram: 'rubis.burger',
    whatsappNumber: '5491112345678',
    whatsappMessage: 'Hola! Quiero hacer un pedido 🍔',
    logoUrl: '/images/rubis.webp',
    categories: ['Hamburguesas', 'Extras'],
    updatedAt: new Date(),
};

// Coinciden con MEDIA_DEFAULTS de src/core/entities/Media.ts
const mediaData = {
    logo:       { url: '/images/rubis.webp',       alt: 'Logo de Rubis Hamburguesas',            active: true  },
    social:     { url: '/images/Social-512.webp',  alt: 'Rubis Hamburguesas - Smash Burgers 100% Casero', active: true },
    decorative: { url: '/images/watermark.webp',   alt: 'Rubis Hamburguesas',                    active: false },
};

// ── Seed ──────────────────────────────────────────────────────────────
async function seed() {
    console.log(`🍔 Iniciando seed de Rubis Hamburguesas en "${adminProject}"...\n`);

    // config/brand
    await db.doc('config/brand').set(brandData, { merge: true });
    console.log('✅ Colección config → documento brand');

    // menu_items + media en un solo batch
    const batch = db.batch();

    for (const { id, ...item } of menuItems) {
        batch.set(db.collection('menu_items').doc(id), item, { merge: true });
    }
    console.log(`✅ Colección menu_items → ${menuItems.length} items`);

    for (const [key, media] of Object.entries(mediaData)) {
        batch.set(db.collection('media').doc(key), { ...media, updatedAt: new Date() }, { merge: true });
    }
    console.log(`✅ Colección media → ${Object.keys(mediaData).length} imágenes`);

    await batch.commit();

    console.log('\n🎉 Seed completado. Verificá con: pnpm build');
    process.exit(0);
}

seed().catch(err => {
    console.error('❌ Error en el seed:', err);
    process.exit(1);
});
