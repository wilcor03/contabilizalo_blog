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
    href: '/prima-servicios-diciembre-2026',
    title: 'Prima de servicios diciembre 2026',
    description:
      'Plazo 20 dic. Ejemplo mínimo + auxilio semestre: $1.000.000.',
    badge: 'Plazo',
  },
  {
    href: '/costo-empleado-salario-minimo-2027',
    title: 'Costo empleado salario mínimo 2027',
    description:
      'Del SMMLV al costo real con aportes y provisiones (pyme 114-1).',
    badge: 'Empleador',
  },
  {
    href: '/salario-minimo-2027-neto',
    title: 'Salario mínimo 2027 bruto vs neto',
    description: 'Desprendible: qué queda tras salud y pensión (8% IBC).',
    badge: 'Neto',
  },
  {
    href: '/intereses-cesantias-2027',
    title: 'Intereses cesantías 2026',
    description: '12% anual. Pago al trabajador a más tardar 31 ene 2027.',
    badge: 'Ene',
  },
  {
    href: '/cesantias-2026-consignacion',
    title: 'Cesantías 2026 consignación',
    description: 'Liquidación al 31 dic; consignar al fondo ≤ 15 feb 2027.',
    badge: 'Feb',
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
  {
    href: '/vencimientos-dian-enero-2027',
    title: 'Vencimientos DIAN enero 2027',
    description: 'Retención, IVA y SIMPLE del 13 al 26 de enero, según el NIT.',
    badge: 'Enero',
  },
  {
    href: '/nomina-electronica-plazos',
    title: 'Plazos de nómina electrónica',
    description: 'Diciembre 2026 se transmite hasta el 18 de enero de 2027.',
    badge: 'Nómina',
  },
  {
    href: '/reforma-tributaria-colombia',
    title: 'Reforma tributaria 2026',
    description: 'Qué aprobó el Congreso y qué todavía no es ley.',
    badge: 'Estado',
  },
  {
    href: '/iva-compras-shein-temu-colombia',
    title: 'IVA en compras de Shein y Temu',
    description: 'Shein y Temu desde China: el tope de USD 200 no quita el IVA.',
    badge: 'IVA',
  },
  {
    href: '/documento-soporte-dian',
    title: 'Documento soporte DIAN',
    description: 'Cuándo se genera en compras a no obligados a facturar.',
    badge: 'DIAN',
  },
  {
    href: '/formulario-220-certificado-ingresos-retenciones',
    title: 'Formulario 220',
    description: 'Certificado de ingresos y retenciones. Plazo: 31 de marzo de 2027.',
    badge: '220',
  },
] as const;
