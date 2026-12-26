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
    title: 'Dígito de verificación del NIT',
    description:
      'Calcula el dígito de verificación del NIT o de la cédula. Casilla 5 y casilla 6 del RUT.',
    badge: 'Gratis',
    ready: true,
  },
  {
    id: 'uvt-convertidor',
    href: '/herramientas/convertidor-uvt',
    title: 'Convertir UVT a pesos',
    description:
      'Pasa UVT a pesos. La UVT 2026 es la oficial para la declaración de 2027. La UVT 2027 se muestra como proyecto.',
    badge: '2027',
    ready: true,
  },
  {
    id: 'calculadora-4x1000',
    href: '/herramientas/calculadora-4x1000',
    title: 'Calculadora del 4x1000 2027',
    description:
      'Calcula el 4x1000 de un monto, la exención de 350 UVT y el tope de 65 UVT del depósito de bajo monto.',
    badge: '2027',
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
    title: 'Topes para declarar renta en UVT',
    description:
      'Compara ingresos, patrimonio, tarjeta, compras y consignaciones con los topes de 2025 o 2026.',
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
    title: 'Contabilización de la retención en la fuente',
    description:
      'Arma el asiento de una compra o venta con IVA y retención en la fuente. Incluye reteIVA y reteICA de Bogotá.',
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
  {
    id: 'impuesto-vehicular',
    href: '/herramientas/impuesto-vehicular',
    title: 'Impuesto vehicular: dónde pagar',
    description:
      'Busca la ciudad de matrícula y abre el portal oficial del departamento o de Bogotá. Fechas y alivios solo si la fuente ya los publicó.',
    badge: '2027',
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
