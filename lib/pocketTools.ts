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
      'UVT 2026 de $52.374, UVT 2027 de $55.673, sanción mínima 10 UVT y convertidor.',
    badge: 'UVT',
  },
  {
    href: '/quien-declara-renta-colombia',
    title: 'Quién declara renta en 2027',
    description:
      'En 2027 se declarará el año 2026 con 1.400 UVT. El tope de 1.040 UVT es del año gravable 2027.',
    badge: 'Renta',
  },
  {
    href: '/nuevos-obligados-declarar-renta',
    title: 'Nuevos obligados a declarar renta en 2027',
    description:
      'Quién declara por primera vez en 2027. El grupo nuevo de la reforma declara en 2028.',
    badge: 'Renta',
  },
  {
    href: '/tabla-retencion-en-la-fuente-excel',
    title: 'Tabla de retención en Excel',
    description: 'Tabla de 2027 en UVT y pesos: salarios desde 65 UVT y bases del Decreto 572.',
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
    description: 'Ley 2646 de 2026: qué cambia y desde qué fecha.',
    badge: 'Ley',
  },
  {
    href: '/reforma-tributaria-2027',
    title: 'Reforma tributaria 2027',
    description: 'Calendario de la Ley 2646: fechas de 2027 y qué se declara en 2028.',
    badge: '2027',
  },
  {
    href: '/tabla-retencion-laboral',
    title: 'Retención en la fuente a trabajadores 2027',
    description: 'Salarios de 2027: la retención empieza en 65 UVT. Tabla en UVT y pesos.',
    badge: 'Retención',
  },
  {
    href: '/alivio-sanciones-dian-2027',
    title: 'Alivio de sanciones DIAN 2027',
    description: 'Pagar el 5% de la sanción, hasta el 30 de junio de 2027.',
    badge: 'DIAN',
  },
  {
    href: '/aportes-salud-trabajador',
    title: 'Aportes a salud 2027',
    description: 'Del 4% al 6,5% según el salario. Independientes, del 12,5% al 14%.',
    badge: 'Salud',
  },
  {
    href: '/exoneracion-parafiscales',
    title: 'Exoneración de parafiscales 2027',
    description: 'La exoneración cubre hasta 3 SMMLV. Por encima, se aporta sobre el exceso.',
    badge: 'Nómina',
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
  {
    href: '/iva-licores',
    title: 'IVA de licores y vinos 2027',
    description: '5% durante cuatro meses y después 19%. La cerveza no entra.',
    badge: 'IVA',
  },
  {
    href: '/iva-celulares-computadores',
    title: '¿Los celulares pagan IVA en Colombia?',
    description: 'En 2026, hasta 22 UVT pueden salir sin IVA. Desde 2027 pagan 19%.',
    badge: 'IVA',
  },
  {
    href: '/impuesto-al-patrimonio',
    title: '¿Se elimina el impuesto al patrimonio?',
    description: 'Desde el 1 de enero de 2027, sí. En 2026 se revisan 72.000 UVT.',
    badge: 'Patrimonio',
  },
  {
    href: '/4x1000-cuentas-propias',
    title: '4x1000 entre cuentas propias y bancos',
    description: 'Traslado del mismo titular, exento también entre bancos.',
    badge: '4x1000',
  },
  {
    href: '/tabla-renta-personas',
    title: 'Tabla de renta 2027',
    description: 'Personas naturales: 9% entre 720 y 1.090 UVT. Se declara en 2028.',
    badge: 'Renta',
  },
  {
    href: '/dividendos-personas-naturales',
    title: 'Impuesto a los dividendos 2027',
    description: '0% hasta 300 UVT y 10% sobre el exceso.',
    badge: 'Renta',
  },
  {
    href: '/sobretasa-renta-empresas',
    title: 'Sobretasa de renta de empresas 2027',
    description: '5 puntos más desde 38.000 UVT. Tarifa general 35%.',
    badge: 'Empresas',
  },
  {
    href: '/seguridad-social-contratistas',
    title: 'Seguridad social de contratistas 2027',
    description: 'Desde el 1 de abril de 2027 el contratante retiene y gira.',
    badge: 'Laboral',
  },
  {
    href: '/normalizacion-tributaria-2027',
    title: 'Impuesto de normalización tributaria 2027',
    description: 'Qué es, tarifa del 15% y plazo hasta el 30 de junio. Criptoactivos, 5%.',
    badge: 'DIAN',
  },
  {
    href: '/mutuo-acuerdo-dian-2027',
    title: 'Mutuo acuerdo DIAN 2027',
    description: 'Cerrar un proceso pagando el 5% de la sanción, hasta junio.',
    badge: 'DIAN',
  },
] as const;
