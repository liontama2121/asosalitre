# CLAUDE.md · Sitio web ASOSALITRE

Sitio oficial de **ASOSALITRE** (Asociación de Copropiedades y Entes Jurídicos de Ciudad Salitre Occidental, Bogotá). Sitio público + panel administrativo. Dominio final `asosalitre.com` (`asosalitre.org` redirige cuando lo recuperen). Aprueba: **David Cajicá Rincón, Gerente**.

Sensación: cercana, de comunidad, moderna, elegante, **sencilla para adultos mayores**. Trato de **«tú»**.

## Skills obligatorias
- `taste-skill` (dirección visual, composición, detalle) e `impeccable` (calidad: jerarquía, estados, a11y, responsive, pulido). Al cerrar cada fase: revisión/auditoría con `impeccable` y corregir.
- Detector: `C:/Users/Admin/.claude/skills/impeccable/scripts/impeccable.cmd detect --json src`

## Stack
| Pieza | Herramienta |
|---|---|
| Sitio | Astro 7 + Tailwind CSS v4 (`@tailwindcss/vite`) + TypeScript |
| Interactividad | Islas React solo donde haga falta. A+ y modo oscuro van en script vanilla (más liviano, sin React en todas las páginas) |
| Animación | **anime.js v5** (`animejs`), motor en `src/scripts/movimiento.ts` |
| Íconos | `@lucide/astro` / `lucide-react`. Redes y WhatsApp con `simple-icons` (Lucide v1 ya no trae logos de marcas) |
| Fuentes | Poppins 600/700 + DM Sans 400/500/700, self-hosted con `@fontsource` (subset latin) |
| Hosting | Cloudflare Pages (deploy desde GitHub) |
| API | Pages Functions + Hono (fase 3) |
| Datos | D1 (`DB`), R2 (`FILES`), Turnstile (`TURNSTILE_SECRET`), declarados en `wrangler.toml` |

## Comandos
```bash
npm install
npm run dev                      # Astro dev (http://localhost:4321)
npm run build                    # salida en dist/
npx astro preview                # sirve dist/
npx wrangler pages dev ./dist    # con bindings D1/R2 locales (fase 3)
npx wrangler d1 migrations apply asosalitre-db --local   # fase 3
```

## Tokens de diseño (`src/styles/global.css`)
- Paleta aprobada: `--verde-salitre #CFE08A` (marca) · `--verde-medio #A9C25A` · `--verde-hoja #7E9A2A` · `--verde-profundo #4D6410` (botones/enlaces) · `--verde-texto #1E2A0B` (todo el texto) · `--gris-oliva #4A5440` · `--verde-niebla #EEF4D6` · `--blanco-hueso #FBFCF5` · estados `--exito #2E7D32`, `--atencion #B26A00`, `--error #B3261E` (siempre con ícono + texto).
- Roles semánticos → utilidades Tailwind: `bg-fondo`, `bg-superficie`, `bg-superficie-2`, `text-texto`, `text-texto-2`, `bg-accion`/`text-sobre-accion`, `border-linea`. Fijos de marca: `bg-salitre`, `bg-tinta`, `text-niebla`, etc.
- Modo oscuro: atributo `data-theme="dark"` en `<html>` (fondo `#141A0A`, superficie `#1F2810`, texto `#EEF4D6`, secundario `#B8C49A`, acento `#CFE08A` con texto `#1E2A0B`). En oscuro el foco usa `#CFE08A` (el `#4D6410` no contrasta).
- Letra base 18 px (`html { font-size: calc(1.125rem * var(--escala)) }`). **A+** pone `data-letra="grande"` → `--escala: 1.25`. Se guarda en `localStorage` (`asosalitre-letra`, `asosalitre-tema`).
- Contenedor `.contenedor` máx. 1200 px, gutter 16 px móvil / 32 px desde 768. Quiebres 768 / 1024 / 1280.
- Botones `.btn .btn-primario | .btn-secundario | .btn-marca`, alto mínimo 48 px. Radios: tarjetas 16 px, controles 12 px, botones píldora.
- Plano real: `<MapaSalitre tono="papel|portada" />` con datos de OpenStreetMap en `src/content/mapa-salitre.json` (bbox 4.640,-74.126 a 4.668,-74.096; 418 vías, 674 calles, 76 parques). **Siempre** mostrar el crédito «© colaboradores de OpenStreetMap» con enlace a openstreetmap.org/copyright (licencia ODbL). Pesa ~70 kB por instancia: en producción definirlo una vez como `<symbol>` y reutilizarlo con `<use>`.
- Motivo: `<Skyline />` (silueta propia en dos capas, techo a dos aguas y domo tipo Maloka). Props `ventanas`, `tono="marca|sobre-marca"`, `ajuste="cubrir|estirar"` (estirar para franjas delgadas).

## Movimiento (anime.js)
- Contenido **visible sin JS**; el JS solo anima. Con `prefers-reduced-motion` no se anima nada.
- Atributos: `data-revelar` (+ `data-revelar-hijo`), `data-contador="1291"` (`data-sin-formato` para años), `data-titular` (`="ya"` para animar al cargar), `data-magnetico` (CTA con imán, solo puntero fino).
- `levantarSilueta(el, { retraso, ritmo })`: cada `.edificio` crece desde el suelo (scaleY, desde el centro), primero la capa de atrás y luego la de adelante con rebote; el domo y el techo a dos aguas se asientan y se encienden las ventanas.
- Plano vivo (Periódico 3): tráfico sobre avenidas reales (`mapa-salitre.json → rutas`), profundidad con scroll y seguimiento del puntero. El tráfico es continuo, así que **siempre** va con botón «Pausar movimiento del plano» (WCAG 2.2.2), se detiene fuera de pantalla y no corre con movimiento reducido. Nada en bucle infinito. Sin carruseles automáticos.
- Capturas de QA: usar Chrome headless con `--force-prefers-reduced-motion`, y `/_qa/movil.html?p=<propuesta>` para ver 360 px reales (Chrome headless no baja de ~500 px de ventana).

## Guía Ciudad Salitre (bot)
- `src/components/GuiaSalitre.astro` + `src/lib/guia.ts`. Sin IA: busca palabras clave y responde con textos oficiales. Botón fijo abajo a la izquierda en todas las páginas (WhatsApp va a la derecha).
- Al agregar respuestas: solo datos entregados por la asociación. Si no sabe, ofrece Contacto/WhatsApp.
- Enlaces que asume: `/programas/pesa`, `/programas/atentos` (crear con esos slugs en la fase 2).
- QA: `public/_qa/guia.html` lo abre y le hace preguntas de prueba.

## Reglas de contenido
- Textos de la asociación **tal cual** (solo corregir ortografía evidente). Lo que falte: `TODO` en el JSON y estado vacío elegante. **Nunca inventar** cifras, fechas, nombres, testimonios ni noticias.
- Contenido fijo en `src/content/*.json|md`. Dinámico (noticias, eventos, encuestas, inscritos) en D1.
- Sin fotos de stock con personas. Contenedores de imagen con proporción fija (16:9 noticias, 4:3 tarjetas, 1:1 junta). Sin foto → `<IlustracionNota>` o avatar de iniciales.
- Aliados solo como texto (sin logos). Sin «Pauta», sin «Comercio», sin boletín por correo, sin «ejemplares».
- Junta: `publicado: false` por persona (solo cargo + avatar). David Cajicá y María Cristina Riveros en `true`.
- Cuota de afiliación oculta (`mostrarCuota: false`). Visión oculta hasta que llegue. Presupuesto nunca se publica.
- Ley 1581: casilla de autorización **sin marcar** con enlace a `/privacidad`; guardar fecha y versión aceptada.
- Sin em-dash (—) en textos visibles. Sin eyebrows sobre títulos.

## Estructura
```
src/
  assets/logo-asosalitre.png   ← logo actual (PNG con transparencia; Astro lo sirve en WebP ~5 kB)
  components/                  ← Header, Footer, Skyline, BarraAviso, WhatsAppFlotante, Cifras, IlustracionNota…
  content/asociacion.json      ← datos, horario, redes, cifras, aviso
  layouts/BaseLayout.astro     ← SEO, JSON-LD Organization, tema sin parpadeo, saltar al contenido
  lib/navegacion.ts            ← menú y pie
  lib/periodico.ts             ← secciones del periódico (+ muestra SOLO para propuestas)
  pages/propuestas/            ← propuestas de diseño fase 1 (noindex, fuera del sitemap)
  scripts/movimiento.ts        ← anime.js
public/_qa/movil.html          ← arnés de capturas a 360 px (borrar antes de producción)
migrations/                    ← D1 (fase 3)
```

## Fases
1. ✅ **Base** (hecha, esperando elección): Astro + Tailwind + Wrangler, tokens, tipografía, layout, encabezado con menú amplio y buscador, pie, WhatsApp flotante, A+, modo oscuro, barra de avisos. Propuestas: 2 heroes + 3 periódicos en `/propuestas`.
2. ✅ **Sitio público estático** (hecho, en revisión): la portada `/` arranca con el periódico (P3) y sigue con accesos, cifras, programas, encuesta/eventos (vacíos), afiliación y WhatsApp. Páginas: /periodico, /nosotros, /nosotros/gestion, /nosotros/junta, /conjuntos, /programas, /programas/[slug], /transparencia, /afiliate, /contacto, /preguntas, /privacidad, /terminos, /eventos, 404. Las de la fase 4 (/reporta, /whatsapp, /salitre-emprende, /encuestas, /cuenta, /buscar, /periodico/ediciones) muestran «En preparación» con WhatsApp y Contacto. Formularios: solo interfaz (`data-sin-servidor`), se conectan en la fase 3.
3. Backend: D1 + migraciones + semillas, Hono, R2, Turnstile, auth (PBKDF2/argon2id, sesiones HttpOnly).
4. Dinámico: Periódico + comentarios moderados, Eventos + QR, Encuestas, Reporta, Salitre Emprende, WhatsApp, Cuenta.
5. 🟡 **Panel administrativo** (`/admin`, React `client:only`) en MODO DEMOSTRACIÓN: ingreso por rol sin contraseña, todo en localStorage (`src/components/admin/almacen.ts`). Listos: Tablero, Contenido del sitio (edita cada texto de los JSON, buscador de palabras, descargar JSON), Noticias (crear/editar, estado, destacada), Presupuesto y movimientos (ingresos/gastos por programa, presupuesto y ejecución, filtros, exportar CSV para Excel; solo Gerencia y Tesorería), Bitácora. Los demás módulos dicen «Se activa con el servidor». En la fase 3: reemplazar `almacen` por la API (Hono + D1), auth real y permisos en el servidor; soportes a R2.
6. Pulido y entrega (Lighthouse ≥ 90, SEO, pruebas, README de despliegue, pendientes finales).

## Pendientes técnicos
- **Periódico elegido: propuesta 3** («La edición como objeto») + fondo de papel de diario + plano real de Ciudad Salitre detrás de la portada. Seguir ajustando sobre `src/pages/propuestas/periodico-3.astro`.
- Decidido: la portada (`/`) explica qué es ASOSALITRE (`HeroAsosalitre`: plano vivo + ciudad + ficha «En una mirada»), luego «Así trabajamos», accesos, cifras, el periódico (notas de ejemplo), programas, encuesta/eventos, afiliación y WhatsApp. El diseño del periódico es la propuesta 3 (`/periodico`). La lógica del plano vivo está en `src/scripts/plano.ts`.
- Notas de ejemplo con página propia: `/periodico/[seccion]/[slug]` (NewsArticle, comentarios moderados, compartir) y `/periodico/[seccion]` (listado o estado vacío). Datos puros en `src/lib/periodico-datos.ts` (sin íconos, usable en React).
- Las notas del periódico son de muestra (AvisoMuestra visible en / y /periodico) hasta que lleguen las reales (fase 4, D1).
- Contenido en JSON: nosotros.json, junta.json, conjuntos.json, programas.json, sitio.json (preguntas, transparencia, afiliación, contacto, eventos). Se usó JSON en vez de MD para programas: más fácil de editar desde el panel.
- `/buscar` aún no existe (el formulario del menú apunta ahí; se construye en fase 4).
- Imagen OG `/og/predeterminada.png` por generar (fase 6, con la silueta).
- Adaptador de Cloudflare se agrega en fase 3 (hoy salida estática).
- Borrar `public/_qa/` y `src/pages/propuestas/` antes de producción.
- Ver `PENDIENTES.md` para lo que debe enviar la asociación.
