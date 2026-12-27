# Infraestructura y operaciones — Sanity, Vercel, Cloudflare y deploy

Este documento resume **cómo encajan las piezas** del sitio Contabilizalo v2 (Next.js 14) y **qué hacer** para publicar o volver a desplegar. Las guías más detalladas por tema siguen enlazadas abajo.

---

## 1. Mapa del stack

| Pieza | Rol | Dónde se configura |
|--------|-----|---------------------|
| **Next.js** | Frontend del blog (App Router, SSG + caché en fetch) | Este repo |
| **Vercel** | Build (`npm run build`), hosting, HTTPS, dominio del sitio | [vercel.com](https://vercel.com) → proyecto enlazado a GitHub |
| **GitHub** | Código fuente; cada push a la rama de producción dispara deploy en Vercel | `origin` del repo |
| **Sanity** | CMS: posts, categorías, autores, imágenes en `cdn.sanity.io` | [sanity.io/manage](https://www.sanity.io/manage) |
| **Cloudflare** | DNS del dominio (y opcionalmente proxy CDN delante del sitio) | Zona DNS del dominio |
| **Cloudflare R2** | Almacenamiento de medios estáticos (imágenes/descargas bajo rutas tipo `/media/...`) | Bucket R2 + dominio personalizado (ej. `media.contabilizalo.com`) |
| **Google AdSense / GA4** | Monetización y analítica | Consolas de Google + variables `NEXT_PUBLIC_*` en Vercel |

Flujo habitual: editas en **Sanity** → el HTML ya generado sigue en caché. Después de publicar, refresca solo esas URLs con `node scripts/revalidate-pages.mjs --slug el-slug` (hace falta `REVALIDATE_SECRET` en Vercel y en `.env.local`). Un artículo nuevo también entra al sitemap con ese refresco. Un **deploy** sigue haciendo falta cuando cambia el código.

---

## 2. Índice de documentación del repo

| Documento | Contenido |
|-----------|-----------|
| [deploy-produccion.md](./deploy-produccion.md) | Checklist Vercel + Cloudflare DNS + variables mínimas |
| [guia-publicacion-adsense-vercel.md](./guia-publicacion-adsense-vercel.md) | AdSense paso a paso y variables en Vercel |
| [adsense.md](./adsense.md) | Tabla variable → zona del sitio |
| [architecture.md](./architecture.md) | Diagrama y flujo técnico |
| [local-blog-data.md](./local-blog-data.md) | Modo JSON local (solo dev; **no** producción) |
| [README.md](./README.md) | Visión general del proyecto Jamstack |
| [../.env.local.example](../.env.local.example) | Plantilla de variables para local y referencia para Vercel |

---

## 3. Vercel

### 3.1 Conexión con el repo

- Proyecto importado desde GitHub (`Import` en [vercel.com/new](https://vercel.com/new)).
- **Rama de producción:** en este repo suele ser **`master`** (comprueba en Vercel → **Settings → Git → Production Branch**).

Cada `git push` a esa rama lanza un **deployment de Production** automático.

### 3.2 Comandos de build (por defecto)

- **Install:** `npm install`
- **Build:** `npm run build`
- **Output:** Next.js estándar (sin directorio estático export manual).

### 3.3 Variables de entorno (Production)

Deben existir en **Settings → Environment Variables** con el mismo nombre que en `.env.local.example`. Resumen:

**Obligatorias para el blog con Sanity y medios en CDN**

| Variable | Notas |
|----------|--------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | ID del proyecto en Sanity |
| `NEXT_PUBLIC_SANITY_DATASET` | Ej. `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Ej. `2024-01-01` |
| `NEXT_PUBLIC_SITE_URL` | URL canónica con `https://` y **sin** barra final (ej. `https://contabilizalo.com`) |
| `NEXT_PUBLIC_MEDIA_BASE_URL` | Origen público de `/media/...` (ej. `https://media.contabilizalo.com`) **sin** `/` final |

**Importante:** no definas `NEXT_PUBLIC_BLOG_DATA_SOURCE=local` en Production; si no existe o está vacía, el sitio usa Sanity.

**Opcionales (según lo que uses)**

- Todas las `NEXT_PUBLIC_ADSENSE_*` y `NEXT_PUBLIC_GA_MEASUREMENT_ID` — ver [guia-publicacion-adsense-vercel.md](./guia-publicacion-adsense-vercel.md).
- `SANITY_API_TOKEN`: el front público no lo exige; úsalo solo para scripts/CLI con permisos de escritura. **No** lo subas a Git.

Tras cambiar variables: **Deployments** → menú **⋯** del último deploy → **Redeploy** (marca “Use existing Build Cache” o desmárcalo si quieres build limpio).

### 3.4 Dominio

- **Settings → Domains:** añade apex (`contabilizalo.com`) y `www` si aplica.
- Alinea la URL canónica con `NEXT_PUBLIC_SITE_URL` y redirecciones www ↔ apex en Vercel.

### 3.5 Cómo redesplegar producción

**Opción A — Con código nuevo (recomendado)**  
1. `npm run build` en local para validar.  
2. Commit y push a la rama de producción (`master`).  
3. Vercel construye solo; revisa el deployment en el dashboard.

**Opción B — Sin cambios de código (rebuild)**  
1. Vercel → **Deployments** → último deployment de Production → **⋯** → **Redeploy**.  
2. Sirve para aplicar solo cambios de variables, caché o repetir un build fallido.

**Opción C — Vercel CLI** (opcional)

```bash
npm i -g vercel
cd ruta/al/proyecto
vercel login
vercel link
vercel --prod
```

`vercel link` asocia la carpeta local al proyecto; `vercel --prod` despliega el estado actual del directorio (no sustituye al flujo Git si el proyecto está configurado solo por Git).

### 3.6 Logs y fallos

- **Deployments** → deployment concreto → **Building** / **Runtime Logs**.
- Errores típicos: variable faltante, fallo de fetch a Sanity en build, límite de tiempo si el sitio tiene muchas páginas estáticas.

---

## 4. Cloudflare (DNS y SSL)

### 4.1 DNS hacia Vercel

- En la zona del dominio, crea los registros que **Vercel** indique en **Domains** (CNAME a `cname.vercel-dns.com` o A de apex).
- Detalle y matices de **proxy naranja vs DNS only (gris):** [deploy-produccion.md §5](./deploy-produccion.md#5-dns-en-cloudflare).

### 4.2 Subdominio de medios (R2)

- Suele existir un registro tipo **`media`** → destino que Cloudflare asocia al bucket R2 (R2 **Custom Domains** en el panel de Cloudflare).
- Ese host debe coincidir con `NEXT_PUBLIC_MEDIA_BASE_URL` (sin `/` final).
- `next.config.mjs` incluye `media.contabilizalo.com` y patrones `*.r2.dev` / `*.r2.cloudflarestorage.com` para `next/image`.

### 4.3 Qué no es este proyecto

El blog **no** está desplegado en Cloudflare Pages con este repo tal cual; el camino documentado es **Vercel**. Mover a Pages implicaría otro adaptador (p. ej. OpenNext).

---

## 5. Sanity

### 5.1 Proyecto y dataset

- Gestionas contenido en [Sanity Manage](https://www.sanity.io/manage): proyecto, dataset (`production`), API version.
- Los tipos y consultas GROQ viven en `lib/sanity.ts` (y tipos exportados ahí).

### 5.2 Studio

Si editas con Sanity Studio en otro repo o en `sanity.io`, los cambios se reflejan en la API pública en cuanto publicas documentos; el Next.js en Vercel usa el dataset configurado por las variables `NEXT_PUBLIC_SANITY_*`.

### 5.3 Token

- `SANITY_API_TOKEN` en local: importaciones, scripts, herramientas con permiso de escritura.
- No es necesario para servir el sitio en producción con solo lectura pública del dataset.

---

## 6. Medios — Cloudflare R2 y script de subida

Los archivos bajo `public/media/` pueden subirse a **R2** para servirlos desde `NEXT_PUBLIC_MEDIA_BASE_URL`.

- Script: `scripts/upload_to_r2.mjs`  
- Credenciales: archivo **`scripts/.env`** (no versionado) con variables similares a:

  - `R2_BUCKET`
  - `R2_ENDPOINT` (URL S3-compatible del bucket)
  - `R2_ACCESS_KEY_ID`
  - `R2_SECRET_ACCESS_KEY`

- Uso: desde la raíz del repo, con dependencias instaladas (`@aws-sdk/client-s3` ya está en devDependencies):

  ```bash
  node scripts/upload_to_r2.mjs
  ```

En Cloudflare: bucket público o **Custom Domain** del bucket apuntando al hostname que uses en `NEXT_PUBLIC_MEDIA_BASE_URL`.

---

## 7. Google (AdSense y Analytics)

- Flujo completo: [guia-publicacion-adsense-vercel.md](./guia-publicacion-adsense-vercel.md).
- Tabla de slots: [adsense.md](./adsense.md).
- `public/ads.txt` debe ser coherente con la cuenta de AdSense en producción.

---

## 8. Checklist rápido antes de un deploy importante

1. [ ] `npm run build` local sin errores.  
2. [ ] Variables en Vercel (Production) revisadas respecto a `.env.local.example`.  
3. [ ] `NEXT_PUBLIC_SITE_URL` coincide con el dominio canónico real.  
4. [ ] Sanity dataset correcto; no modo `local` en Production.  
5. [ ] Tras el deploy: home, un artículo, una categoría, `ads.txt`, medios (imagen/descarga).

---

## 9. Estado actual del redeploy desde esta máquina

- Si **no** hay commits locales por delante de `origin/master`, un `git push` **no** crea un deployment nuevo en Vercel (no hay commit nuevo).
- Para **publicar cambios locales** aún no commiteados: haz commit y `git push` a `master`, o usa el flujo de PR que prefieras y fusiona a `master`.
- Para **reconstruir** el mismo commit: usa **Redeploy** en el dashboard de Vercel (§3.5 opción B).
