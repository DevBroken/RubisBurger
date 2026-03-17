// scripts/seed.mjs
// Carga los datos iniciales de Rubis Hamburguesas en Firestore
// Uso: node scripts/seed.mjs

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

// ── Inicializar Firebase Admin SDK ────────────────────────────────────
initializeApp({
  credential: cert({
    projectId:   process.env.FIREBASE_ADMIN_PROJECT_ID,
    clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
    privateKey:  process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  }),
});

const db = getFirestore();

// ── Datos iniciales del menú ──────────────────────────────────────────
const menuItems = [
  {
    name: 'Clásica',
    description: 'Medallón de carne 120g · cheddar · lechuga · tomate + papas',
    price: '', category: 'Hamburguesas', tag: '',
    featured: false, available: true, imageUrl: '', order: 0,
    createdAt: new Date(), updatedAt: new Date(),
  },
  {
    name: 'Fugaz',
    description: 'Medallón de carne 120g · cebolla caramelizada · cheddar + papas',
    price: '', category: 'Hamburguesas', tag: '',
    featured: false, available: true, imageUrl: '', order: 1,
    createdAt: new Date(), updatedAt: new Date(),
  },
  {
    name: 'Bocona',
    description: 'Medallón de carne 120g · bacon · cheddar + papas',
    price: '', category: 'Hamburguesas', tag: '',
    featured: false, available: true, imageUrl: '', order: 2,
    createdAt: new Date(), updatedAt: new Date(),
  },
  {
    name: 'Rubis',
    description: 'Doble medallón de carne 120g · cheddar · bacon · cebolla caramelizada · pepino · salsa Rubis + papas',
    price: '', category: 'Hamburguesas', tag: 'La firma',
    featured: true, available: true, imageUrl: '', order: 3,
    createdAt: new Date(), updatedAt: new Date(),
  },
  {
    name: 'Bandeja de papas',
    description: 'Papas fritas caseras',
    price: '', category: 'Extras', tag: '',
    featured: false, available: true, imageUrl: '', order: 4,
    createdAt: new Date(), updatedAt: new Date(),
  },
];

const brandData = {
  name: 'RUBIS', subName: 'Hamburguesas',
  slogan: 'Smash Burgers · 100% Casero',
  address: 'Paso de Uspallata 2405, Grand Bourg',
  instagram: 'rubis.burger',
  whatsappNumber: '5491154797171',
  whatsappMessage: 'Hola! Quiero hacer un pedido 🍔',
  logoUrl: '/images/rubis.jpg', categories: ['Hamburguesas', 'Extras'],
  updatedAt: new Date(),
};

// ── Seed ──────────────────────────────────────────────────────────────
async function seed() {
  console.log('🍔 Iniciando seed de Rubis Hamburguesas...\n');

  await db.doc('config/brand').set(brandData, { merge: true });
  console.log('✅ Brand guardada');

  const batch = db.batch();
  for (const item of menuItems) {
    batch.set(db.collection('menu_items').doc(), item);
  }
  await batch.commit();
  console.log(`✅ ${menuItems.length} items del menú guardados`);

  console.log('\n🎉 Seed completado. Abrí http://localhost:4321 para ver el menú.');
  process.exit(0);
}

seed().catch(err => {
  console.error('❌ Error en el seed:', err);
  process.exit(1);
});
