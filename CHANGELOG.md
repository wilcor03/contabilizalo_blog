# Changelog

Registro de cambios del sitio Contabilizalo (Next.js). Formatos Excel detallados: `doc/formatos/CHANGELOG.md`.

## [2.1.4] — 2026-12-10

### Fix
- Portadas: el CDN de `media` seguía sirviendo JPG rojos legacy en hashes aunque R2 ya tenía las nuevas. Rewrite de hashes → `/images/covers/topic-*.jpg` en `resolveMediaUrl`.

## [2.1.3] — 2026-12-10

### Fix
- `/admix` y hub `/descargas`: si Sanity no trae `downloadableFiles`, usar fallback del catálogo para archivos en `/downloads/` (evita placeholder «disponible en breve»).

## [2.1.2] — 2026-12-10

### Fix
- Waitlists: tras `await`, `e.currentTarget` queda `null` y `reset()` rompía el éxito (mensaje de error aunque Web3Forms sí recibía el lead).

## [2.1.1] — 2026-12-10

### Fix
- Waitlists (ADMIX PRO + calendario): Web3Forms se envía **desde el navegador**. El plan free bloquea POST server-side desde Vercel (403). Variable: `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`.

## [2.1.0] — 2026-12-10

Release de producto sobre la plataforma Next.js (`v2.0.0`): hub de descargas, ADMIX FREE 2.0.0, herramientas web y embudo de membresía.

> Nota: el tag git `v2.0.0` ya marcó el cutover Laravel → Next.js. Este release de producto/funciones es `v2.1.0`.

### ADMIX

- Landing `/admix`: planes FREE (descarga) vs PRO (próximamente) + lista de espera.
- Modal «Cómo utilizar» con los videos oficiales de la plantilla (+ enlace al curso).
- Destacado en `/descargas`, CTAs en categoría/artículos de inventarios.
- Enlaces permanentes: menú (desktop/móvil), footer y CTA en el home.
- Redirects 301 desde URLs legacy de YouTube/plantilla hacia `/admix`.
- Plantilla FREE 2.0.0 en `/public/downloads` (VBA bloqueable en publish vía `ADMIX_VBA_PASSWORD`).

### Descargas y formatos

- Hub `/descargas` con catálogo, modal de versiones y nombres `ConTabilizalo_*`.
- Artículos SEO del hub + rail lateral; año SEO dinámico (`getFormatYear`).
- Bitácora de formatos en `doc/formatos/`.

### Herramientas

- Hub `/herramientas`: NIT (DV), convertidor UVT, calendario tributario DIAN 2026, PUC online, asientos IVA/retefuente/reteICA.
- Listas de espera (ADMIX PRO y alertas calendario) vía Web3Forms (`WEB3FORMS_ACCESS_KEY`).

### Consultas / pocket

- `/consultas`, TRM del día, salario mínimo Colombia, quién declara renta.

### Sitio / SEO / AdSense

- Navegación actualizada, sitemap con rutas nuevas, slots AdSense y documentación.

### Seguridad / ops

- Secretos solo por entorno (`.env.local` / Vercel); sin keys reales en el repo.
- `tmp/`, `.cursor/` y leads locales ignorados por git.

### Migración

- Requiere en Vercel: `WEB3FORMS_ACCESS_KEY` (y el resto de env ya usados: Sanity, AdSense, media, etc.).
