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
    href: '/salario-minimo-2027',
    title: 'Cuánto es el salario mínimo 2027',
    description:
      '$1.927.746 (+10,1%). Auxilio $294.254. Concertación; pendiente decreto.',
    badge: 'Nuevo',
  },
  {
    href: '/auxilio-transporte-2027',
    title: 'Cuánto es el auxilio de transporte 2027',
    description:
      '$294.254 (+18,13%). Tope 2 SMMLV · mínimo + auxilio $2.222.000.',
    badge: 'Auxilio',
  },
  {
    href: '/salario-minimo-colombia',
    title: 'Salario mínimo Colombia 2026 y aportes',
    description:
      'SMMLV $1.750.905 vigente, auxilio, salud, pensión y provisiones. 2027 anunciado.',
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
