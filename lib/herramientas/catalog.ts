/**
 * Catálogo de apps en /herramientas (SEO + nav).
 * Solo metadatos; la lógica de cada tool vive en su módulo puro.
 */

export interface HerramientaItem {
  id: string;
  href: string;
  title: string;
  description: string;
  badge?: string;
  /** Si false, se lista como “próximamente” en el hub. */
  ready?: boolean;
}

export const HERRAMIENTAS_CATALOG: readonly HerramientaItem[] = [
  {
    id: 'digito-verificacion-nit',
    href: '/herramientas/digito-verificacion-nit',
    title: 'Cómo calcular el DV del NIT (RUT)',
    description:
      'Calculadora del dígito de verificación del NIT / casilla 6 del RUT. Algoritmo DIAN.',
    badge: 'Gratis',
    ready: true,
  },
  {
    id: 'uvt-convertidor',
    href: '/herramientas/convertidor-uvt',
    title: 'Convertidor UVT',
    description:
      'Pasa UVT a pesos y pesos a UVT. Sanción mínima y topes frecuentes del año.',
    badge: '2026',
    ready: true,
  },
  {
    id: 'calculadora-prima-servicios',
    href: '/herramientas/calculadora-prima-servicios',
    title: 'Calculadora de prima de servicios Colombia',
    description:
      'Calcula cuánto te toca de prima (fórmula × días ÷ 360). Plazos junio y diciembre 2026.',
    badge: '2026',
    ready: true,
  },
  {
    id: 'sancion-minima-uvt',
    href: '/herramientas/sancion-minima-uvt',
    title: 'Sanción mínima UVT → pesos',
    description:
      'Calcula 10 UVT u otro monto en pesos con aproximación art. 868. Interactivo.',
    badge: 'UVT',
    ready: true,
  },
  {
    id: 'topes-renta-uvt',
    href: '/herramientas/topes-renta-uvt',
    title: 'Topes renta en UVT',
    description:
      'Compara tus ingresos y patrimonio con 1.400 / 4.500 UVT del año gravable.',
    badge: 'Nuevo',
    ready: true,
  },
  {
    id: 'calendario-tributario',
    href: '/herramientas/calendario-tributario',
    title: 'Calendario tributario DIAN 2026',
    description:
      'Introduce tu NIT y ve retención, IVA y renta. Incluye el cierre de diciembre, con vencimiento en enero 2027.',
    badge: '2026',
    ready: true,
  },
  {
    id: 'retencion-asientos',
    href: '/herramientas/retencion-fuente-asientos',
    title: 'Asientos IVA, retefuente y reteICA',
    description:
      'Sugiere la contabilización de IVA, retefuente, reteIVA e ICA Bogotá (opcional). Exporta CSV.',
    badge: 'Gratis',
    ready: true,
  },
  {
    id: 'puc-online',
    href: '/herramientas/puc',
    title: 'PUC online Colombia',
    description:
      'Consulta el plan único de cuentas: busca por código o nombre, naturaleza y descarga Excel.',
    badge: 'Gratis',
    ready: true,
  },
  {
    id: 'calculadora-soat-moto',
    href: '/herramientas/calculadora-soat-moto',
    title: 'Cuánto debo pagar por el SOAT de moto',
    description:
      'Compara el SOAT 2026 y 2027 de moto, ciclomotor, motocarro, tricimoto o cuadriciclo. Total con prima, ADRES y RUNT.',
    badge: '2026–2027',
    ready: true,
  },
] as const;

export const HERRAMIENTAS_NAV_LINKS = [
  {
    href: '/herramientas',
    title: 'Todas las herramientas',
    description: 'Calculadoras y apps gratuitas.',
  },
  ...HERRAMIENTAS_CATALOG.filter((h) => h.ready !== false).map((h) => ({
    href: h.href,
    title: h.title,
    description: h.description,
  })),
] as const;
