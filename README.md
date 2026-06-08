# Contabilizalo.com — v2 (Next.js)

Este repositorio era el blog **Laravel 5.8** (v1). El código legacy queda referenciado por el tag Git **`v1.0.0`**.

## Versiones

| Versión | Tag      | Stack                          |
|---------|----------|--------------------------------|
| 1.x     | `v1.0.0` | Laravel 5.8, PHP 7.1, MySQL    |
| 2.x     | `master` (actual) | Next.js 14, TypeScript, Sanity |

Para ver el árbol v1:

```bash
git checkout v1.0.0
```

Para volver al desarrollo v2:

```bash
git checkout master
```

## Arranque local

```bash
npm install
copy .env.local.example .env.local
npm run dev
```

### Datos y migración (según el plan)

- **Producción / plan:** el contenido vive en **Sanity**. Flujo: ETL desde el legado → NDJSON → `sanity dataset import` → Next lee con GROQ. Detalle en [doc/architecture.md](doc/architecture.md) y [doc/migration-guide.md](doc/migration-guide.md).
- **Legado v1:** tablas MySQL `admin_conta_blog` (modelo en [doc/data-model.md](doc/data-model.md)). Solo sirven como **origen de la migración**, no como base del blog v2.
- **Opcional (solo desarrollo):** previsualizar sin Sanity con JSON en `public/data/` — ver [doc/local-blog-data.md](doc/local-blog-data.md) (no sustituye el plan de Sanity).

Dump de referencia (volcado v1, para alimentar el ETL si restauras una copia temporal en MySQL): [doc/legacy/admin_conta_blog.sql](doc/legacy/admin_conta_blog.sql).

## Infraestructura y producción

- Guía central: [doc/infra-sanity-vercel-cloudflare.md](doc/infra-sanity-vercel-cloudflare.md) (Vercel, Cloudflare DNS/R2, Sanity, AdSense, checklist de deploy).
- Checklist corto Vercel + DNS: [doc/deploy-produccion.md](doc/deploy-produccion.md).
