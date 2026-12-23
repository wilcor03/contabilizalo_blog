/** Dominio público único del sitio. */
export const CANONICAL_HOST = 'contabilizalo.com';

export function hostnameOf(hostHeader: string | null | undefined): string {
  return (hostHeader ?? '').split(',')[0].trim().toLowerCase().split(':')[0];
}

export function isLocalHost(hostname: string): boolean {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname.endsWith('.localhost');
}

/** El sitio público y los anuncios viven solo en contabilizalo.com. Localhost queda para desarrollo. */
export function isAllowedSiteHost(hostname: string): boolean {
  return hostname === CANONICAL_HOST || isLocalHost(hostname);
}
