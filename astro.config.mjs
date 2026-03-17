// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import node from '@astrojs/node';

export default defineConfig({
  // SSR solo para las rutas del admin que necesitan Firebase Admin SDK
  // El menú público se pre-renderiza como HTML estático (máximo SEO + rendimiento)
  output: 'static',

  adapter: node({
    mode: 'standalone',
  }),

  vite: {
    plugins: [tailwindcss()],
  },

  // SEO: sitemap y canonical base URL
  site: 'https://rubis-burger.netlify.app', // ← cambiá esto cuando tengas dominio

  // Compresión y optimización de imágenes
  image: {
    remotePatterns: [
      { protocol: 'https', hostname: 'firebasestorage.googleapis.com' },
    ],
  },
});
