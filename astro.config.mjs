// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Fase 1: salida estática. En la fase 3 se agrega el adaptador de Cloudflare
// (Pages Functions + Hono) para las rutas dinámicas.
export default defineConfig({
  site: 'https://asosalitre.com',
  trailingSlash: 'never',
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/admin') && !page.includes('/propuestas'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
