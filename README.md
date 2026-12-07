# asosalitre-web

Sitio oficial de ASOSALITRE, Asociación de Copropiedades y Entes Jurídicos de Ciudad Salitre Occidental (Bogotá).

Astro + Tailwind CSS v4 + anime.js, desplegado en Cloudflare Pages con D1, R2 y Turnstile.

## Desarrollo

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # genera dist/
npx astro preview    # sirve dist/
```

Propuestas de diseño de la fase 1: `http://localhost:4321/propuestas`.

Con bindings de Cloudflare en local (desde la fase 3):

```bash
cp .dev.vars.example .dev.vars   # TURNSTILE_SECRET de prueba
npx wrangler d1 migrations apply asosalitre-db --local
npx wrangler pages dev ./dist
```

## Despliegue

Se completa en la fase 6 (Cloudflare Pages conectado a GitHub, D1, R2, secretos y redirección de `asosalitre.org`).
