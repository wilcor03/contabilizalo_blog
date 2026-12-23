import { getSiteUrl } from '@/lib/siteUrl';

export type ShareNetwork =
  | 'whatsapp'
  | 'facebook'
  | 'copy'
  | 'email'
  | 'native'
  | 'telegram'
  | 'linkedin'
  | 'x';

/** URL canónica para compartir: sin query ni hash. */
export function canonicalShareUrl(pathOrUrl?: string): string {
  const base = getSiteUrl();
  if (pathOrUrl) {
    try {
      const absolute = /^https?:\/\//i.test(pathOrUrl)
        ? pathOrUrl
        : `${base}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
      const parsed = new URL(absolute);
      return `${parsed.origin}${parsed.pathname}`;
    } catch {
      return base;
    }
  }
  if (typeof window === 'undefined') return base;
  return `${base}${window.location.pathname}`;
}

export function shareMessage(title: string, text?: string): string {
  const custom = text?.trim();
  return custom || title.trim();
}

type SharePayload = {
  method: ShareNetwork;
  path: string;
};

/** Evento GA4 `share`. Si gtag aún no cargó, deja el evento en dataLayer. */
export function trackShare({ method, path }: SharePayload): void {
  if (typeof window === 'undefined') return;
  const payload = {
    method,
    content_type: 'page',
    item_id: path,
  };
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag === 'function') {
    gtag('event', 'share', payload);
    return;
  }
  const dataLayer = ((window as Window & { dataLayer?: unknown[] }).dataLayer ??= []);
  dataLayer.push(['event', 'share', payload]);
}
