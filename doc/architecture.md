# Arquitectura del Sistema — Contabilizalo.com Jamstack

## Fuente de verdad del contenido (v2)

En **producción** el blog no usa MySQL: la base de contenido acordada en el plan es **Sanity Content Lake** (documentos + GROQ en build/ISR). MySQL / `admin_conta_blog` aparece **solo en el subgrafo de migración**: una copia legible del dump v1 alimenta el ETL (`migrate.py`) y de ahí se importa a Sanity (`sanity dataset import`). No es la arquitectura operativa del sitio nuevo.

Opcional en desarrollo: JSON en `public/data/` + `NEXT_PUBLIC_BLOG_DATA_SOURCE=local` para previsualizar sin proyecto Sanity; sigue siendo contenido **exportado** hacia el mismo shape que consumirá Sanity/Next, no una segunda “BD oficial”.

## Diagrama de arquitectura general

```mermaid
flowchart TB
    subgraph editors [Equipo editorial]
        Editor["Editor / Admin"]
    end

    subgraph cms [CMS — Sanity.io Cloud]
        SanityStudio["Sanity Studio\n(editor visual)"]
        SanityAPI["Content Lake API\n(GROQ / REST)"]
        SanityAssets["Asset CDN\n(imágenes optimizadas)"]
    end

    subgraph build [Build & Deploy — Vercel]
        WebhookTrigger["Webhook trigger\n(on publish)"]
        NextBuild["Next.js 14 Build\n(SSG + ISR)"]
        VercelCDN["Vercel Edge CDN\n(~100 PoPs global)"]
    end

    subgraph frontend [Frontend — Next.js 14]
        HomePage["/ Home\n(posts recientes)"]
        PostPage["/[slug]\nPost individual"]
        CategoryPage["/categoria/[slug]\nPosts por categoría"]
        Sitemap["/sitemap.xml\nautomático"]
    end

    subgraph external [Servicios externos]
        AdSense["Google AdSense\n(lazyOnload)"]
        Analytics["Google Analytics 4\n(script diferido)"]
        Facebook["Facebook\nComments / Share"]
    end

    subgraph etl [ETL — solo en migración]
        MySQL["MySQL\nadmin_conta_blog"]
        PythonScript["scripts/migrate.py\n(Python 3.10+)"]
        JSONOutput["output/*.ndjson\n(posts, categories, authors)"]
        SanityCLI["sanity dataset import\n(CLI)"]
    end

    Editor -->|"Edita artículos"| SanityStudio
    SanityStudio -->|"Publica"| SanityAPI
    SanityAPI -->|"GROQ queries\nen build time"| NextBuild
    SanityAssets -->|"URLs optimizadas"| NextBuild
    SanityAPI -->|"Webhook"| WebhookTrigger
    WebhookTrigger -->|"Dispara re-build"| NextBuild
    NextBuild -->|"Despliega"| VercelCDN
    VercelCDN -->|"Sirve HTML estático"| HomePage
    VercelCDN -->|"Sirve HTML estático"| PostPage
    VercelCDN -->|"Sirve HTML estático"| CategoryPage

    PostPage -->|"Script lazyOnload"| AdSense
    PostPage -->|"Script afterInteractive"| Analytics
    PostPage -->|"Plugin Facebook"| Facebook

    MySQL -->|"mysql-connector"| PythonScript
    PythonScript -->|"Genera"| JSONOutput
    JSONOutput -->|"Una vez"| SanityCLI
    SanityCLI -->|"Importa contenido"| SanityAPI
```

---

## Flujo de publicación de un nuevo artículo

```mermaid
sequenceDiagram
    actor Editor
    participant Studio as Sanity Studio
    participant API as Sanity API
    participant Vercel
    participant CDN as Vercel Edge CDN
    actor Lector

    Editor->>Studio: Crea/edita artículo
    Editor->>Studio: Click "Publicar"
    Studio->>API: Guarda documento
    API->>Vercel: Refresco puntual → revalidate /[slug]
    Vercel->>API: Fetch GROQ query (nuevo post)
    Vercel->>CDN: Despliega página ISR regenerada
    Lector->>CDN: GET /mi-articulo-nuevo
    CDN-->>Lector: HTML pre-renderizado (< 50ms TTFB)
```

---

## Flujo de migración ETL (única vez)

```mermaid
flowchart LR
    subgraph origen [Origen — MySQL]
        posts["posts\n~2,570 rows"]
        categories["categories\n13 rows"]
        users_t["users\nn rows"]
        images_t["images\n(polimórfica)"]
        videos_t["videos + videoables"]
        files_t["files + fileables"]
    end

    subgraph etl_proc [ETL — migrate.py]
        Extract["1. Extract\nchunks 100 posts"]
        Transform["2. Transform\n• HTML clean (bleach)\n• keywords CSV → array\n• image URL mapping\n• relations join"]
        Validate["3. Validate\n• slugs únicos\n• refs válidas\n• log errores"]
        Load["4. Load\n• JSON NDJSON format\n• compatible Sanity CLI"]
    end

    subgraph destino [Destino — Sanity]
        SanityImport["sanity dataset import\nndjson"]
        ContentLake["Content Lake"]
    end

    posts --> Extract
    categories --> Extract
    users_t --> Extract
    images_t --> Extract
    videos_t --> Extract
    files_t --> Extract
    Extract --> Transform
    Transform --> Validate
    Validate --> Load
    Load --> SanityImport
    SanityImport --> ContentLake
```

---

## Estrategia de rendering por tipo de página

| Página | Estrategia | Razón |
|--------|-----------|-------|
| `/` Home | SSG + ISR (60s) | Cambia poco, necesita rapidez |
| `/[slug]` Post | SSG + `generateStaticParams` | ~2,570 páginas pre-renderizadas |
| `/categoria/[slug]` | SSG + ISR (300s) | Cambia al publicar nuevos posts |
| `/sitemap.xml` | Generado en build | Next.js 14 nativo |
| `/robots.txt` | Generado en build | [`app/robots.ts`](../../app/robots.ts) (MetadataRoute) |

---

## Core Web Vitals — estrategia de mejora

| Métrica | Problema actual | Solución nueva |
|---------|----------------|----------------|
| **LCP** | SSR desde PHP/MySQL → ~1.5-3s | HTML estático desde CDN → ~200ms |
| **FID / INP** | Bootstrap JS + jQuery + AdSense bloqueante | AdSense `lazyOnload`, sin jQuery |
| **CLS** | Imágenes sin dimensiones explícitas | `next/image` con `width`/`height` obligatorios |
| **TTFB** | Servidor único (hosting compartido) | Vercel Edge CDN (~100 PoPs) |

---

## Estructura de URLs (sin cambios — SEO crítico)

```
Actual (Laravel)          →  Nuevo (Next.js)
/                         →  /                      (home)
/{post-slug}              →  /[slug]                (sin cambiar — 0 redirects necesarios)
/{category-slug}/c        →  /categoria/[slug]      (redirect 301 si se cambia)
/sitemap/xml              →  /sitemap.xml           (redirect 301 en next.config.ts)
/file-download/{id}       →  URL directa al CDN/storage
```

> **IMPORTANTE:** Mantener el patrón `/{slug}` exacto para los posts es crítico. Cualquier cambio en la URL de un artículo con ranking en Google debe ir acompañado de un redirect 301 permanente.
