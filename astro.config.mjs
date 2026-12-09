// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

export default defineConfig({
    // SSR solo para las rutas del admin que necesitan Firebase Admin SDK
    // El menú público se pre-renderiza como HTML estático (máximo SEO + rendimiento)
    output: 'server',

    adapter: vercel(),

    vite: {
        plugins: [tailwindcss()],
    },

    // SEO: sitemap y canonical base URL
    site: 'https://rubisburger.vercel.app', // ← cambiá esto cuando tengas dominio

    // Compresión y optimización de imágenes
    image: {
        remotePatterns: [
            { protocol: 'https', hostname: 'firebasestorage.googleapis.com' },
        ],
    },
});
