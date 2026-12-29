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

const LABORAL_CONSULTA_PATHS = new Set([
  '/salario-minimo-2027',
  '/auxilio-transporte-2027',
  '/prima-servicios-diciembre-2026',
  '/costo-empleado-salario-minimo-2027',
  '/salario-minimo-2027-neto',
  '/intereses-cesantias-2027',
  '/cesantias-2026-consignacion',
  '/salario-minimo-colombia',
  '/nomina-electronica-plazos',
  '/formulario-220-certificado-ingresos-retenciones',
  '/aportes-salud-trabajador',
  '/exoneracion-parafiscales',
  '/seguridad-social-contratistas',
]);

/** Mapa público que ahora lista esta consulta. */
export function consultaParent(path: string): { href: string; label: string } {
  if (LABORAL_CONSULTA_PATHS.has(path)) {
    return {
      href: '/categoria/curso-nomina-y-laboral-gratis-en-video-online',
      label: 'Laboral',
    };
  }
  return {
    href: '/guias/contabilidad-excel-tributaria',
    label: 'Contabilidad, Excel y Tributaria',
  };
}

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
    title: 'Quién declara renta en 2027',
    description: 'En 2027 se declarará el año 2026. El tope de 1.040 UVT es del año gravable 2027.',
  },
  {
    href: '/nuevos-obligados-declarar-renta',
    title: 'Nuevos obligados a declarar renta en 2027',
    description: 'Quién declara por primera vez. El grupo nuevo de la reforma declara en 2028.',
  },
  {
    href: '/tabla-retencion-en-la-fuente-excel',
    title: 'Tabla de retención en Excel',
    description: 'Tabla de 2027 en UVT y pesos, para salarios y demás conceptos.',
  },
  {
    href: '/valor-uvt-colombia',
    title: 'Valor UVT Colombia',
    description: 'UVT 2026 de $52.374 y UVT 2027 de $55.673.',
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
    description: 'Ley 2646 de 2026: qué cambia y desde cuándo.',
  },
  {
    href: '/reforma-tributaria-2027',
    title: 'Reforma tributaria 2027',
    description: 'Calendario de la Ley 2646: fechas de 2027 y qué se declara en 2028.',
  },
  {
    href: '/tabla-retencion-laboral',
    title: 'Retención en la fuente a trabajadores 2027',
    description: 'Salarios de 2027: desde 65 UVT. Los pagos de 2026 siguen desde 95 UVT.',
  },
  {
    href: '/alivio-sanciones-dian-2027',
    title: 'Alivio de sanciones DIAN 2027',
    description: 'Sanción al 5% e intereses al 5%, hasta el 30 de junio de 2027.',
  },
  {
    href: '/aportes-salud-trabajador',
    title: 'Aportes a salud 2027',
    description: 'Trabajador del 4% al 6,5%. Independiente del 12,5% al 14%.',
  },
  {
    href: '/exoneracion-parafiscales',
    title: 'Exoneración de parafiscales 2027',
    description: 'Exoneración hasta 3 SMMLV y aporte sobre el exceso.',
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
  {
    href: '/iva-licores',
    title: 'IVA de licores y vinos 2027',
    description: '5% ahora y 19% después de cuatro meses. La cerveza no entra.',
  },
  {
    href: '/iva-celulares-computadores',
    title: '¿Los celulares pagan IVA en Colombia?',
    description: 'En 2026, hasta 22 UVT pueden salir sin IVA. Desde 2027 pagan 19%.',
  },
  {
    href: '/impuesto-al-patrimonio',
    title: '¿Se elimina el impuesto al patrimonio?',
    description: 'Desde el 1 de enero de 2027, sí. En 2026 se revisan 72.000 UVT.',
  },
  {
    href: '/4x1000-cuentas-propias',
    title: '4x1000 entre cuentas propias y bancos',
    description: 'El traslado del mismo titular queda exento, también entre bancos.',
  },
  {
    href: '/tabla-renta-personas',
    title: 'Tabla de renta 2027',
    description: 'Personas naturales: 9% entre 720 y 1.090 UVT. Se declara en 2028.',
  },
  {
    href: '/dividendos-personas-naturales',
    title: 'Impuesto a los dividendos 2027',
    description: '0% hasta 300 UVT y 10% sobre el exceso.',
  },
  {
    href: '/sobretasa-renta-empresas',
    title: 'Sobretasa de renta de empresas 2027',
    description: '35% de tarifa general. 5 puntos más desde 38.000 UVT.',
  },
  {
    href: '/seguridad-social-contratistas',
    title: 'Seguridad social de contratistas 2027',
    description: 'Desde el 1 de abril de 2027 el contratante retiene y gira.',
  },
  {
    href: '/normalizacion-tributaria-2027',
    title: 'Impuesto de normalización tributaria 2027',
    description: 'Qué es, tarifa del 15% y plazo hasta el 30 de junio. Criptoactivos, 5%.',
  },
  {
    href: '/mutuo-acuerdo-dian-2027',
    title: 'Mutuo acuerdo DIAN 2027',
    description: 'Cerrar un proceso pagando el 5% de la sanción, hasta junio.',
  },
] as const;
