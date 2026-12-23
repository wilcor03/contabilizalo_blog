/**
 * Enlaces del menú «Consultas» / Información útil (pocket + guías).
 * Independiente del CMS para que funcione en el deploy aunque Sanity aún no tenga la categoría.
 */

export interface ConsultasNavLink {
  href: string;
  title: string;
  description: string;
}

/** Slug de la categoría CMS/local para artículos de esta sección. */
export const INFORMACION_UTIL_CATEGORY_SLUG = 'informacion-util';

export const CONSULTAS_NAV_LINKS: readonly ConsultasNavLink[] = [
  {
    href: '/consultas',
    title: 'Todas las consultas',
    description: 'Índice de herramientas e indicadores.',
  },
  {
    href: '/trm-dolar-hoy',
    title: 'TRM Colombia hoy',
    description: 'Tasa oficial COP/USD y tendencia.',
  },
  {
    href: '/salario-minimo-2027',
    title: 'Cuánto es el salario mínimo 2027',
    description: '$1.927.746 (+10,1%). Pendiente decreto.',
  },
  {
    href: '/auxilio-transporte-2027',
    title: 'Cuánto es el auxilio de transporte 2027',
    description: '$294.254 anunciado; tope 2 SMMLV.',
  },
  {
    href: '/prima-servicios-diciembre-2026',
    title: 'Prima de servicios diciembre 2026',
    description: 'Fórmula, plazo 20 dic y ejemplo al mínimo.',
  },
  {
    href: '/costo-empleado-salario-minimo-2027',
    title: 'Costo empleado salario mínimo 2027',
    description: 'Sueldo + aportes + provisiones (vista empleador).',
  },
  {
    href: '/salario-minimo-2027-neto',
    title: 'Salario mínimo 2027 bruto vs neto',
    description: 'Qué llega a bolsillo tras salud y pensión.',
  },
  {
    href: '/intereses-cesantias-2027',
    title: 'Intereses cesantías 2026 (plazo ene 2027)',
    description: '12% anual; pago al trabajador ≤ 31 ene.',
  },
  {
    href: '/cesantias-2026-consignacion',
    title: 'Cesantías 2026: consignación al fondo',
    description: 'Liquidación 31 dic; consignar ≤ 15 feb 2027.',
  },
  {
    href: '/salario-minimo-colombia',
    title: 'Salario mínimo Colombia 2026 y aportes',
    description: 'SMMLV vigente, auxilio, salud, pensión y provisiones.',
  },
  {
    href: '/quien-declara-renta-colombia',
    title: 'Quién declara renta 2026 / 2027',
    description: 'Topes en UVT para personas naturales y empresas.',
  },
  {
    href: '/tabla-retencion-en-la-fuente-excel',
    title: 'Tabla de retención en la fuente',
    description: 'Descarga Excel actualizada (UVT y tarifas).',
  },
  {
    href: '/valor-uvt-colombia',
    title: 'Valor UVT Colombia',
    description: 'UVT 2026 oficial y proyecto 2027.',
  },
  {
    href: '/vencimientos-dian-enero-2027',
    title: 'Vencimientos DIAN enero 2027',
    description: 'Fechas por último dígito del NIT.',
  },
  {
    href: '/nomina-electronica-plazos',
    title: 'Plazos de nómina electrónica',
    description: 'Transmisión de la nómina de diciembre 2026.',
  },
  {
    href: '/reforma-tributaria-colombia',
    title: 'Reforma tributaria 2026',
    description: 'Aprobada por el Congreso; pendiente de sanción.',
  },
  {
    href: '/iva-compras-shein-temu-colombia',
    title: 'IVA Shein y Temu',
    description: 'Si Shein o Temu te cobran IVA y cuándo no hay arancel.',
  },
  {
    href: '/documento-soporte-dian',
    title: 'Documento soporte DIAN',
    description: 'Compras a no obligados a facturar.',
  },
  {
    href: '/formulario-220-certificado-ingresos-retenciones',
    title: 'Formulario 220',
    description: 'Certificado de ingresos y retenciones laborales.',
  },
] as const;
