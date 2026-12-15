# Contabilizalo.com — Nuevo Frontend Jamstack

Migración del blog Contabilizalo.com desde Laravel 5.8/MySQL hacia una arquitectura Jamstack moderna basada en Next.js 14, Sanity.io y Vercel.

## Por qué migramos

El sitio actual usa Laravel monolítico con renderizado SSR tradicional. Para maximizar velocidad, Core Web Vitals y posicionamiento SEO se migra a:

- **Generación estática (SSG/ISR):** las páginas de artículos se pre-renderizan en build time. TTFB < 100ms desde el CDN de Vercel.
- **CMS separado del código:** los editores publican en Sanity Studio sin tocar código.
- **Imágenes optimizadas automáticamente** por `next/image` (WebP, AVIF, lazy-load, blur placeholder).
- **AdSense asíncrono** con `strategy="lazyOnload"` — no bloquea LCP ni FID.

## Stack

| Capa | Tecnología |
|------|-----------|
| Frontend | Next.js 14 (App Router, TypeScript) |
| Estilos | Tailwind CSS |
| CMS / contenido v2 | **Sanity.io** (Content Lake — fuente de verdad en producción) |
| Hosting | Vercel |
| ETL | Python 3.10+ |
| Legado (solo migración) | MySQL/MariaDB `admin_conta_blog` — lectura puntual para `migrate.py` |

## Estructura del proyecto

```
main_project/
├── app/                    # App Router de Next.js
│   ├── layout.tsx          # RootLayout + metadata global
│   ├── page.tsx            # Home — posts recientes
│   ├── [slug]/page.tsx     # Post individual (SSG)
│   ├── categoria/[slug]/   # Posts por categoría
│   └── sitemap.ts          # Sitemap automático
├── components/             # Componentes React reutilizables
│   ├── OptimizedImage.tsx  # next/image con blur placeholder
│   ├── AdSense.tsx         # Google AdSense (lazyOnload)
│   ├── PostBody.tsx        # Renderizador de contenido HTML/PortableText
│   └── CategoryNav.tsx     # Navegación por categorías
├── lib/
│   ├── sanity.ts           # Cliente Sanity + queries GROQ
│   └── seo.ts              # Helper generateMetadata()
├── scripts/
│   ├── migrate.py          # ETL: legado MySQL → NDJSON (import Sanity)
│   ├── requirements.txt    # Dependencias Python del ETL
│   └── output/             # NDJSON + manifests generados por el ETL
├── doc/                    # Esta carpeta — documentación del proyecto
│   ├── README.md           # Este archivo
│   ├── checklist-cambio-de-ano.md  # UVT / SMMLV / calendario al cambiar de año
│   ├── plan-maestro-crecimiento.md # SEO, AdSense, contenido, YouTube, redes
│   ├── ops/                # Rituales GSC / medición
│   ├── formatos/           # Bitácora de plantillas /descargas (para agentes)
│   ├── herramientas/       # Backlog apps SEO (/herramientas) — ver BACKLOG.md
│   ├── data-model.md       # Modelo de datos origen vs destino
│   ├── migration-guide.md  # Guía paso a paso de la migración ETL
│   ├── architecture.md   # Diagrama del sistema completo
│   └── local-blog-data.md  # Preview local con JSON (opcional, no prod)
├── next.config.mjs         # Configuración Next.js (imágenes, headers)
├── .env.local.example      # Variables de entorno requeridas
└── package.json
```

## Crecimiento SEO / AdSense / marca

Plan maestro por etapas (tráfico de calidad, contenido, YouTube, redes):

→ [`plan-maestro-crecimiento.md`](./plan-maestro-crecimiento.md)

Metrics Hub: [`ops/metrics-hub.md`](./ops/metrics-hub.md) · GSC/GA4 API: [`ops/gsc-ga4-api.md`](./ops/gsc-ga4-api.md)

## Operación anual (cifras)

Cuando publiquen UVT, SMMLV o el calendario DIAN del año nuevo, seguir:

→ [`checklist-cambio-de-ano.md`](./checklist-cambio-de-ano.md)

## Inicio rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Copiar variables de entorno
cp .env.local.example .env.local
# Editar .env.local con tus credenciales de Sanity

# 3. Correr en desarrollo
npm run dev

# 4. Build de producción
npm run build
```

## Variables de entorno requeridas

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=tu_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SITE_URL=https://contabilizalo.com
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
SANITY_API_TOKEN=tu_token_secreto
```

## Documentación adicional

- [**Formatos descargables (bitácora para agentes)**](./formatos/README.md) — changelog, fichas factura/nómina, pendientes v3
- [**Infraestructura y deploy (Sanity, Vercel, Cloudflare, R2)**](./infra-sanity-vercel-cloudflare.md) — mapa del stack, variables, DNS y cómo redesplegar
- [Deploy a producción](./deploy-produccion.md) — checklist Vercel + Cloudflare DNS
- [Modelo de datos](./data-model.md) — comparativa legado MySQL ↔ Sanity
- [Guía de migración ETL](./migration-guide.md) — cómo correr el script hacia Sanity
- [Arquitectura](./architecture.md) — diagrama del sistema completo
- [AdSense + Vercel](./guia-publicacion-adsense-vercel.md) — publicación y variables
- [Preview local sin Sanity](./local-blog-data.md) — opcional, solo desarrollo
