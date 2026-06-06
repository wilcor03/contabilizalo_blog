/**
 * URL base del sitio (metadata, OG, canonical).
 * Si `NEXT_PUBLIC_SITE_URL` es inválido, no rompe el arranque de Next (`metadataBase`).
 */
export function getSiteUrl(): string {
  const fallback = 'https://contabilizalo.com';
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return fallback;
  try {
    let href = raw;
    if (!/^https?:\/\//i.test(href)) {
      const isLocal =
        /^localhost\b/i.test(href) ||
        /^127\.0\.0\.1\b/.test(href) ||
        /^0\.0\.0\.0\b/.test(href);
      href = `${isLocal ? 'http' : 'https'}://${href}`;
    }
    const u = new URL(href);
    return `${u.protocol}//${u.host}`;
  } catch {
    return fallback;
  }
}
