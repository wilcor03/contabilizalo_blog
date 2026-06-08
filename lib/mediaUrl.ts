import { getSiteUrl } from './siteUrl';

/**
 * Origen público de archivos migrados (R2 + dominio propio, o mismo sitio en /media).
 * Ejemplos:
 * - https://media.contabilizalo.com  (objetos en R2 como images/…, uploads/…)
 * - http://localhost:3000/media      (Next sirve public/media/)
 */
export function getMediaBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_MEDIA_BASE_URL ?? '').trim().replace(/\/$/, '');
}

/**
 * Convierte rutas legadas `/media/images/…` o `/media/uploads/…` a URL absoluta.
 * Si `NEXT_PUBLIC_MEDIA_BASE_URL` es `https://media.contabilizalo.com`, el resultado es
 * `https://media.contabilizalo.com/images/…` (se quita el segmento `/media` duplicado).
 */
export function resolveMediaUrl(href: string | undefined | null): string {
  if (href == null || href === '') return '';
  const t = String(href).trim();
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
