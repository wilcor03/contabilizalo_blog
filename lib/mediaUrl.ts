import { getSiteUrl } from './siteUrl';
import featuredCoverRewrites from './data/featuredCoverRewrites.json';

/**
 * Origen público de archivos migrados (R2 + dominio propio, o mismo sitio en /media).
 * Ejemplos:
 * - https://media.contabilizalo.com  (objetos en R2 como images/…, uploads/…)
 * - http://localhost:3000/media      (Next sirve public/media/)
 */
export function getMediaBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_MEDIA_BASE_URL ?? '').trim().replace(/\/$/, '');
}

const COVER_REWRITES = featuredCoverRewrites as Record<string, string>;

/**
 * Hashes legacy de portadas rojas → `/media/images/covers/topic-*.jpg`.
 * El CDN de media a veces sigue sirviendo el JPG viejo en la URL del hash;
 * las rutas `covers/` ya responden con la portada nueva.
 */
export function rewriteFeaturedCoverPath(href: string): string {
  const raw = String(href || '').trim();
  if (!raw) return raw;
  const noQuery = raw.split('?')[0].split('#')[0];

  let mediaPath = noQuery;
  const abs = noQuery.match(/^https?:\/\/[^/]+(\/images\/[a-f0-9]{32}\.(?:jpe?g|png|webp))$/i);
  if (abs) {
    mediaPath = `/media${abs[1]}`;
  } else if (/^\/images\/[a-f0-9]{32}\.(?:jpe?g|png|webp)$/i.test(noQuery)) {
    mediaPath = `/media${noQuery}`;
  }

  const hit = COVER_REWRITES[mediaPath];
  if (!hit) return raw;
  // Conserva host absoluto si la URL original lo era.
  if (/^https?:\/\//i.test(raw) && hit.startsWith('/media/')) {
    const base = getMediaBaseUrl();
    if (base) return `${base}${hit.slice('/media'.length)}`;
  }
  return hit;
}

/**
 * Convierte rutas legadas `/media/images/…` o `/media/uploads/…` a URL absoluta.
 * Si `NEXT_PUBLIC_MEDIA_BASE_URL` es `https://media.contabilizalo.com`, el resultado es
 * `https://media.contabilizalo.com/images/…` (se quita el segmento `/media` duplicado).
 */
export function resolveMediaUrl(href: string | undefined | null): string {
  if (href == null || href === '') return '';
  const t = rewriteFeaturedCoverPath(String(href).trim());
  if (/^https?:\/\//i.test(t)) return t;
  const base = getMediaBaseUrl();
  if (!base) return t;
  if (t.startsWith('/media/')) {
    return `${base}${t.slice('/media'.length)}`;
  }
  return t;
}

/** URL absoluta para metadatos / JSON-LD (OG, Twitter). */
export function absolutizeAssetUrl(url: string | undefined | null): string | undefined {
  if (url == null || url === '') return undefined;
  const r = resolveMediaUrl(url.trim());
  if (/^https?:\/\//i.test(r)) return r;
  try {
    return new URL(r.startsWith('/') ? r : `/${r}`, getSiteUrl()).href;
  } catch {
    return undefined;
  }
}

/** Reescribe src="/media/…" y href="/media/…" en HTML del legado (Summernote). */
export function rewriteMediaUrlsInHtml(html: string): string {
  if (!html || !getMediaBaseUrl()) return html;
  return html.replace(
    /(\s(?:src|href)=)(["'])(\/media\/[^"'#>?\s]+)\2/gi,
    (_m, prefix: string, quote: string, path: string) =>
      `${prefix}${quote}${resolveMediaUrl(path)}${quote}`
  );
}
