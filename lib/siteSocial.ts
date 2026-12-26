/** Perfiles públicos para seguir. Solo cuentas verificadas del sitio. */
export const SITE_SOCIAL_LINKS = [
  {
    id: 'youtube',
    href: 'https://www.youtube.com/@contabilizalo',
    label: 'YouTube de Contabilizalo',
  },
  {
    id: 'instagram',
    href: 'https://www.instagram.com/contabilizaloacademy/',
    label: 'Instagram de Contabilizalo',
  },
  {
    id: 'facebook',
    href: 'https://www.facebook.com/ConTabilizaloCom/',
    label: 'Facebook de Contabilizalo',
  },
] as const;

export type SiteSocialId = (typeof SITE_SOCIAL_LINKS)[number]['id'];
