# Publicar Contabilizalo.com en producción (Vercel + Cloudflare DNS)

Esta guía asume **Next.js 14** en este repo, dominio **contabilizalo.com** en **Cloudflare**, y contenido en **Sanity** en producción (no el modo `local` con JSON).

---

## Qué harás tú (resumen)

| Paso | Dónde | Una vez |
|------|--------|---------|
| 1 | GitHub | Subir el código a un repositorio (si aún no está). |
| 2 | [vercel.com](https://vercel.com) | Iniciar sesión con GitHub e **importar el repo**. |
| 3 | Vercel → Settings → Environment Variables | Pegar variables de entorno (lista abajo). |
| 4 | Vercel → Domains | Añadir `contabilizalo.com` y `www.contabilizalo.com`. Canónica **apex** (`https://contabilizalo.com`); `next.config` redirige `www` → apex. |
| 5 | Cloudflare → DNS | Copiar en Cloudflare **exactamente** los registros que Vercel te muestre. |

Vercel construye y despliega solo en cada `git push` a la rama de producción configurada en el proyecto (en este repo suele ser **`master`**; en otros suele ser `main`). Comprueba **Vercel → Settings → Git → Production Branch**. No necesitas GitHub Actions para eso.

---

## 1. Código en GitHub

Si el proyecto solo está en tu PC:

```bash
git remote -v
```

Si no hay `origin` apuntando a GitHub, crea un repo vacío en GitHub y:

```bash
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin master
```

---

## 2. Importar el proyecto en Vercel

1. Entra en [vercel.com/new](https://vercel.com/new).
2. **Import** tu repositorio de GitHub.
3. **Framework Preset**: Next.js (debe detectarse solo).
4. **Build Command**: `npm run build` (por defecto).
5. **Output**: dejar vacío (Next.js estándar).
6. **Install Command**: `npm install` (por defecto).
7. **Root Directory**: `./` si el `package.json` está en la raíz del repo.

Pulsa **Deploy**. El primer deploy puede fallar si faltan variables de entorno; no pasa nada: las añades en el paso 3 y vuelves a desplegar (**Redeploy** en el último deployment).

---

## 3. Variables de entorno en Vercel

En el proyecto: **Settings → Environment Variables**.  
Marca al menos **Production** (y Preview si quieres previews con datos reales).

### Obligatorias para producción con Sanity

| Nombre | Valor (ejemplo / notas) |
|--------|-------------------------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Tu Project ID real de Sanity (no el placeholder). |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` (o el dataset que uses). |
| `NEXT_PUBLIC_SANITY_API_VERSION` | `2024-01-01` (o la que uses en Sanity). |
| `NEXT_PUBLIC_SITE_URL` | **`https://contabilizalo.com`** (apex, sin `www`). `next.config` redirige `www` → apex. |
| `NEXT_PUBLIC_MEDIA_BASE_URL` | `https://media.contabilizalo.com` (R2 + dominio público; sin `/` final) |

### Importante: no usar JSON local en producción

- **No** definas `NEXT_PUBLIC_BLOG_DATA_SOURCE=local` en Production, o bórrala en ese entorno.  
- Si la variable **no existe** o está vacía, el código usa **Sanity** (ver `lib/sanity.ts`).

### Opcionales (si ya las usas)

| Nombre | Uso |
|--------|-----|
| `NEXT_PUBLIC_ADSENSE_CLIENT` | AdSense |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 |
| `REVALIDATE_SECRET` | Secreto del refresco puntual. Tras publicar en Sanity: `node scripts/revalidate-pages.mjs --slug el-slug`. Sin esta variable, `/api/revalidate` responde 503. |

`SANITY_API_TOKEN` no se usa en el código actual del blog público; solo haría falta si más adelante añades importaciones server-side con permisos privados.

Tras guardar variables: **Deployments → … en el último → Redeploy** (sin usar caché de build si quieres forzar todo limpio).

---

## 4. Dominio en Vercel

1. **Project → Settings → Domains**.
2. Añade:
   - `contabilizalo.com`
   - `www.contabilizalo.com`
3. Vercel te dirá qué registros DNS crear. **Copia esos valores** (suelen ser CNAME hacia `cname.vercel-dns.com` o registros A específicos para el apex).

Canónica del proyecto: **apex** (`contabilizalo.com`). Añade ambos hosts; el **middleware** de Next hace 301 permanente `www.contabilizalo.com` → `https://contabilizalo.com`. Opcional: redirect también en Vercel/Cloudflare como respaldo. `NEXT_PUBLIC_SITE_URL` debe ser exactamente `https://contabilizalo.com`.

---

## 5. DNS en Cloudflare

1. **Cloudflare** → tu zona **contabilizalo.com** → **DNS** → **Records**.
2. Crea o edita los registros **exactamente** como indica Vercel (nombre/host, tipo, destino).
3. **Proxy status** (nube naranja / gris):
   - Lo más simple con Vercel: muchos equipos usan **DNS only** (nube **gris**) en los registros que apuntan a Vercel para evitar doble proxy y rarezas de SSL.
   - Si dejas **Proxied** (naranja), en **SSL/TLS** de Cloudflare usa modo **Full** o **Full (strict)** (no **Flexible**).

Espera propagación (minutos a pocas horas). Vercel marcará el dominio como verificado cuando resuelva bien.

---

## 6. Contenido e imágenes

- **Posts / categorías**: deben existir en **Sanity** con el mismo shape que espera el front (tipos `post`, `category`, etc.).
- **Imágenes en `/media`**: en `next.config.mjs` ya hay `contabilizalo.com` para `/media/**`. Esas rutas deben existir en el mismo host (archivos en `public/media` desplegados con el sitio, u otro origen que sirvas con esa URL).

---

## 7. Comprobar después del deploy

- Abre `https://contabilizalo.com` y varias rutas: `/`, un `/{slug-de-post}`, `/categoria/{slug}`.
- Revisa **Vercel → Deployment → Logs** si algo falla en build o en runtime.
- Opcional en local: `npm run build` debe pasar antes de confiar en el deploy.

---

## Atajos con Vercel CLI (opcional)

Si prefieres terminal después de tener cuenta:

```bash
npm i -g vercel
cd ruta/al/proyecto
vercel login
vercel link
vercel env pull   # opcional: traer .env.local de preview
vercel --prod
```

El dominio y DNS igual se configuran en el dashboard la primera vez.

---

## Resumen de decisión técnica

| Pieza | Elección |
|--------|----------|
| Hosting | **Vercel** (óptimo para Next.js 14 de este repo; alineado con `doc/architecture.md`). |
| DNS | **Cloudflare** solo como DNS (y opcional CDN delante; ver nube gris vs naranja arriba). |
| CMS prod | **Sanity** (no `NEXT_PUBLIC_BLOG_DATA_SOURCE=local`). |

Si en el futuro quisieras **solo Cloudflare** (Pages + Workers), haría falta otro adaptador (p. ej. OpenNext); no es el camino documentado en este proyecto.
