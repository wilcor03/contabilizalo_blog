/**
 * Herramientas de consulta rápida (pocket).
 * La sección /consultas y el menú «Consultas» las listan.
 */

export interface PocketTool {
  href: string;
  title: string;
  description: string;
  badge?: string;
}

export const POCKET_TOOLS: readonly PocketTool[] = [
  {
    href: '/trm-dolar-hoy',
    title: 'TRM Colombia hoy',
    description:
      'TRM oficial (COP/USD) con vigencia, conversiones rápidas y gráfica de tendencia.',
    badge: 'En vivo',
  },
  {
    href: '/salario-minimo-colombia',
    title: 'Salario mínimo y aportes',
    description:
      'SMMLV, auxilio de transporte, salud, pensión, parafiscales y provisiones (2026 → 2027).',
    badge: '2026',
  },
  {
    href: '/valor-uvt-colombia',
    title: 'Valor UVT 2026 Colombia',
    description:
      'UVT oficial $52.374 (Res. DIAN), proyecto 2027, sanción mínima 10 UVT y convertidor.',
    badge: 'UVT',
  },
  {
    href: '/quien-declara-renta-colombia',
    title: 'Quién declara renta 2026 / 2027',
    description:
      'Topes en UVT para personas naturales (AG 2025 y 2026) y nota para empresas.',
    badge: 'Renta',
  },
  {
    href: '/tabla-retencion-en-la-fuente-excel',
    title: 'Tabla de retención en la fuente',
    description: 'Excel con UVT vigente, tarifas y complemento DIAN.',
    badge: 'Excel',
  },
] as const;
