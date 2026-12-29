/**
 * Tabla de control de /descargas.
 * Generada/actualizada por scripts/build-downloads-hub.py
 * Orden = relevancia de búsqueda. versions = modal v2 arriba / v1 abajo.
 *
 * Año SEO: `getFormatYear()` en `lib/formatYear.ts` (CTAs/meta lo añaden solos).
 * No poner el año en `postSlug`.
 */
export { FORMAT_YEAR, getFormatYear } from './formatYear';
export interface DownloadCatalogVersion {
  id: string;
  version: string;
  label: string;
  description: string;
  fileUrl: string;
  fileType?: 'excel' | 'pdf' | 'zip' | 'word' | 'ppt' | 'txt';
  linkTitle?: string;
  recommended?: boolean;
  badge?: string;
}

export interface DownloadCatalogEntry {
  id: string;
  postSlug: string;
  /**
   * Slugs de posts viejos del blog (fuera de `descargas`) que ya rankean
   * el mismo formato. Sirven para año SEO, modal v1/v2 y CTAs sin duplicar guía.
   */
  legacyPostSlugs?: readonly string[];
  fileUrl: string;
  label: string;
  linkTitle: string;
  search?: string;
  articleTitle?: string;
  /** Sección en /descargas (la búsqueda ignora esto y mezcla todo). */
  hubSection?: 'plantillas' | 'macros';
  versions?: readonly DownloadCatalogVersion[];
}

export const DOWNLOADS_CATALOG: readonly DownloadCatalogEntry[] = [
  {
    id: 'admix-inventarios',
    postSlug: 'plantilla-admix-inventarios-excel-gratis',
    legacyPostSlugs: [
      'descarga-gratis-plantilla-excel-avanzada-control-inventario',
    ],
    articleTitle: 'Plantilla ADMIX control de inventarios en Excel (gratis)',
    fileUrl: '/downloads/ConTabilizalo_ADMIX_INVENTARIOS_V2.zip',
    label: 'Plantilla Excel ADMIX control de inventarios',
    linkTitle: 'Descarga gratis plantilla Excel ADMIX control de inventarios',
    search: 'admix inventarios kardex stock macros excel',
    versions: [
      {
        id: 'admix-v2',
        version: '2.0.0',
        label: 'ADMIX FREE v2.0.0 (recomendada)',
        description:
          'Gratis: kardex, stock e informes (promedio). PRO (CxC/CxP) próximamente en /admix.',
        fileUrl: '/downloads/ConTabilizalo_ADMIX_INVENTARIOS_V2.zip',
        fileType: 'zip',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis plantilla Excel ADMIX control de inventarios v2.0.0',
      },
      {
        id: 'admix-inventarios-v1',
        version: '1.0.0',
        label: 'Versión clásica 1.0.0',
        description: 'Paquete histórico original (ADMIX_FREE_V1.0.0 + PDFs del curso).',
        fileUrl: '/media/uploads/files/1/tWvBAFmj5soS3piB2TCDQ8BN2izi065g5PawsbqpB2u5YDtbIY7iuhFwFbjR.zip',
        fileType: 'zip',
        linkTitle: 'Descarga gratis plantilla Excel ADMIX control de inventarios versión 1.0.0',
      },
    ],
  },
  {
    id: 'tabla-retencion-fuente',
    postSlug: 'tabla-retencion-en-la-fuente-excel',
    legacyPostSlugs: ['rete-fuente-a-trabajadores-procedimiento-1'],
    articleTitle: 'Tabla de retención en la fuente 2027 en Excel (descarga actualizada)',
    fileUrl: '/downloads/ConTabilizalo_TABLA_RETENCION_FUENTE_V3_1.xlsx',
    label: 'Tabla de retención en la fuente Excel',
    linkTitle: 'Descargar tabla retención en la fuente Excel 2027 actualizada',
    search:
      'tabla retencion en la fuente 2027 retefuente uvt descargar excel actualizada salarios 383 decreto 572 pesos',
    versions: [
      {
        id: 'tabla-retencion-fuente-v31',
        version: '3.1',
        label: 'Tabla retención 2027 en UVT y pesos',
        description:
          'Pagos de 2027: UVT $55.673, bases del Decreto 572 en pesos, artículo 383 desde 65 UVT y tabla de la Fuerza Pública.',
        fileUrl: '/downloads/ConTabilizalo_TABLA_RETENCION_FUENTE_V3_1.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descargar tabla retención en la fuente Excel 2027 actualizada',
      },
      {
        id: 'tabla-retencion-fuente-v3',
        version: '3.0',
        label: 'Tabla retención 2027 en UVT',
        description:
          'Pagos de 2027 en UVT: conceptos del Decreto 572, artículo 383 desde 65 UVT y tabla de la Fuerza Pública.',
        fileUrl: '/downloads/ConTabilizalo_TABLA_RETENCION_FUENTE_V3.xlsx',
        fileType: 'excel',
        linkTitle: 'Descargar tabla retención 2027 en UVT, versión anterior',
      },
      {
        id: 'tabla-retencion-fuente-v2',
        version: '2.0',
        label: 'Tabla en pesos de los pagos de 2026',
        description:
          'Cierre de pagos de 2026: UVT $52.374, conceptos del Decreto 572 y artículo 383 desde 95 UVT.',
        fileUrl: '/downloads/ConTabilizalo_TABLA_RETENCION_FUENTE_V2.xlsx',
        fileType: 'excel',
        linkTitle: 'Descargar tabla retención pagos de 2026, versión histórica',
      },
      {
        id: 'tabla-retencion-fuente-dian',
        version: 'DIAN',
        label: 'Excel oficial DIAN (comparativo mayo 2026)',
        description:
          'Archivo DIAN del Comunicado 070: tarifas suspendidas vs aplicables tras la medida cautelar del Decreto 572.',
        fileUrl: '/downloads/DIAN_Tabla_comparativa_tarifas_RTF_mayo_2026.xlsx',
        fileType: 'excel',
        badge: 'Complemento',
        linkTitle: 'Descargar Excel DIAN tabla comparativa retención mayo 2026, versión histórica',
      },
    ],
  },
  {
    id: 'tabla-renta-2027',
    postSlug: 'tabla-renta-personas-excel',
    articleTitle: 'Tabla de renta personas naturales 2027 en Excel',
    fileUrl: '/downloads/ConTabilizalo_TABLA_RENTA_2027_V1.xlsx',
    label: 'Tabla de renta 2027 en Excel',
    linkTitle: 'Descarga gratis tabla de renta personas naturales 2027 en Excel',
    search: 'tabla renta 2027 excel personas naturales dividendos uvt',
    hubSection: 'plantillas',
    versions: [
      {
        id: 'tabla-renta-2027-v1',
        version: '1.0',
        label: 'Tabla en UVT y hoja de dividendos',
        description:
          'Tabla del año gravable 2027, tabla que se declara en 2027, un ejemplo y dividendos. No es el formulario 210.',
        fileUrl: '/downloads/ConTabilizalo_TABLA_RENTA_2027_V1.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis tabla de renta personas naturales 2027 en Excel',
      },
    ],
  },
  {
    id: 'iva-licores',
    postSlug: 'formato-iva-licores-excel',
    articleTitle: 'Cálculo del IVA de licores y vinos 2027 en Excel',
    fileUrl: '/downloads/ConTabilizalo_IVA_LICORES_V1.xlsx',
    label: 'Cálculo del IVA de licores 2027',
    linkTitle: 'Descarga gratis cálculo del IVA de licores y vinos 2027 en Excel',
    search: 'calculo iva licores excel factura 5% 19% precio botella vinos',
    hubSection: 'plantillas',
    versions: [
      {
        id: 'iva-licores-v1',
        version: '1.0',
        label: 'Precio, IVA al 5% y al 19%',
        description: 'El comerciante escribe el precio y ve la factura. No incluye el impuesto al consumo.',
        fileUrl: '/downloads/ConTabilizalo_IVA_LICORES_V1.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis cálculo del IVA de licores y vinos 2027 en Excel',
      },
    ],
  },
  {
    id: 'patrimonio-2026',
    postSlug: 'lista-impuesto-patrimonio-excel',
    articleTitle: 'Lista del impuesto al patrimonio 2027 en Excel',
    fileUrl: '/downloads/ConTabilizalo_PATRIMONIO_2026_V1.xlsx',
    label: 'Lista del impuesto al patrimonio 2027',
    linkTitle: 'Descarga gratis lista del impuesto al patrimonio 2027 en Excel',
    search: 'impuesto al patrimonio 2026 2027 lista excel 72000 uvt',
    hubSection: 'plantillas',
    versions: [
      {
        id: 'patrimonio-2026-v1',
        version: '1.0',
        label: 'Qué revisar y qué sigue en 2027',
        description: 'Lista de revisión. No liquida el formulario 420.',
        fileUrl: '/downloads/ConTabilizalo_PATRIMONIO_2026_V1.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis lista del impuesto al patrimonio 2027 en Excel',
      },
    ],
  },
  {
    id: 'contratistas-seguridad',
    postSlug: 'lista-seguridad-social-contratistas-excel',
    articleTitle: 'Lista de seguridad social de contratistas 2027 en Excel',
    fileUrl: '/downloads/ConTabilizalo_CONTRATISTAS_SEGURIDAD_V1.xlsx',
    label: 'Lista de seguridad social de contratistas 2027',
    linkTitle: 'Descarga gratis lista de seguridad social de contratistas 2027 en Excel',
    search: 'seguridad social contratistas 2027 excel lista pago pila',
    hubSection: 'plantillas',
    versions: [
      {
        id: 'contratistas-seguridad-v1',
        version: '1.0',
        label: 'Qué pedir y qué girar antes del pago',
        description: 'Provisional hasta el reglamento de la PILA. No liquida la planilla.',
        fileUrl: '/downloads/ConTabilizalo_CONTRATISTAS_SEGURIDAD_V1.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis lista de seguridad social de contratistas 2027 en Excel',
      },
    ],
  },
  {
    id: 'normalizacion-2027',
    postSlug: 'lista-normalizacion-tributaria-excel',
    articleTitle: 'Lista de normalización tributaria 2027 en Excel',
    fileUrl: '/downloads/ConTabilizalo_NORMALIZACION_V1.xlsx',
    label: 'Lista de normalización tributaria 2027',
    linkTitle: 'Descarga gratis lista de normalización tributaria 2027 en Excel',
    search: 'normalizacion tributaria 2027 lista excel documentos',
    hubSection: 'plantillas',
    versions: [
      {
        id: 'normalizacion-2027-v1',
        version: '1.0',
        label: 'Qué reunir y qué no cubre',
        description: 'Fecha límite 30 de junio de 2027. No calcula el impuesto.',
        fileUrl: '/downloads/ConTabilizalo_NORMALIZACION_V1.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis lista de normalización tributaria 2027 en Excel',
      },
    ],
  },
  {
    id: 'cierre-proceso-dian',
    postSlug: 'lista-cierre-proceso-dian-excel',
    articleTitle: 'Lista para cerrar un proceso DIAN 2027 en Excel',
    fileUrl: '/downloads/ConTabilizalo_CIERRE_PROCESO_DIAN_V1.xlsx',
    label: 'Lista mutuo acuerdo DIAN 2027',
    linkTitle: 'Descarga gratis lista mutuo acuerdo DIAN 2027 en Excel',
    search: 'mutuo acuerdo dian 2027 excel lista facilidad de pago',
    hubSection: 'plantillas',
    versions: [
      {
        id: 'cierre-proceso-dian-v1',
        version: '1.0',
        label: 'Qué pagar, hasta cuándo y qué guardar',
        description: 'Mutuo acuerdo y facilidad de pago. No reemplaza el acuerdo escrito.',
        fileUrl: '/downloads/ConTabilizalo_CIERRE_PROCESO_DIAN_V1.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis lista mutuo acuerdo DIAN 2027 en Excel',
      },
    ],
  },
  {
    id: 'digito-verificacion-nit-excel',
    postSlug: 'plantilla-digito-verificacion-nit-excel',
    articleTitle: 'Plantilla Excel dígito de verificación NIT (RUT)',
    fileUrl: '/downloads/ConTabilizalo_DIGITO_VERIFICACION_NIT_V1.xlsx',
    label: 'Plantilla Excel dígito de verificación NIT',
    linkTitle: 'Descarga gratis plantilla Excel dígito de verificación NIT RUT',
    search:
      'digito verificacion nit excel plantilla calcular dv rut cedula lista nit sin macros',
    versions: [
      {
        id: 'digito-verificacion-nit-excel-v1',
        version: '1.0',
        label: 'Plantilla sin macros (fórmulas protegidas)',
        description:
          'Pega varios NIT o cédulas en la columna A y obtén el DV. Sin macros; fórmulas bloqueadas.',
        fileUrl: '/downloads/ConTabilizalo_DIGITO_VERIFICACION_NIT_V1.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis plantilla Excel dígito de verificación NIT RUT',
      },
    ],
  },
  {
    id: 'documento-soporte-dian',
    postSlug: 'formato-documento-soporte-dian-excel',
    articleTitle: 'Formato documento soporte DIAN en Excel',
    fileUrl: '/downloads/ConTabilizalo_DOCUMENTO_SOPORTE_V1.xlsx',
    label: 'Formato documento soporte DIAN en Excel',
    linkTitle: 'Descarga gratis formato documento soporte DIAN Excel',
    search:
      'documento soporte dian excel formato plantilla no obligados a facturar registro compras cuds fisico',
    versions: [
      {
        id: 'documento-soporte-dian-v1',
        version: '1.0',
        label: 'Registro, plantilla física y nota de ajuste',
        description:
          'Apoyo para compras a no obligados. La hoja física es solo para quien genera en físico. No transmite a la DIAN ni genera CUDS.',
        fileUrl: '/downloads/ConTabilizalo_DOCUMENTO_SOPORTE_V1.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato documento soporte DIAN Excel',
      },
    ],
  },
  {
    id: 'factura-venta',
    postSlug: 'formato-factura-de-venta-excel-gratis-colombia-v2',
    legacyPostSlugs: ['requisitos-de-la-factura-de-venta'],
    articleTitle: 'Formato factura de venta en Excel gratis (Colombia) v2.0',
    fileUrl: '/media/uploads/files/1/LkXLOCF7eqJlBg2yFEgU6bOhzq30xNAtDFw8cmXgPOKjQ83YfLBPjyKpX4mq.xltx',
    label: 'Formato Excel factura de venta',
    linkTitle: 'Descarga gratis formato factura de venta en Excel Colombia',
    search: 'factura venta plantilla formato excel gratis dian requisitos art 617 colombia 2026',
    versions: [
      {
        id: 'factura-venta-v2',
        version: '2.0',
        label: 'Formato factura de venta Excel',
        description:
          'Factura de venta Excel 2026: art. 617 ET, campos alineados a práctica DIAN; no genera CUFE.',
        fileUrl: '/downloads/ConTabilizalo_FACTURA_VENTA_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato factura de venta Excel Colombia 2026',
      },
      {
        id: 'factura-venta-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/LkXLOCF7eqJlBg2yFEgU6bOhzq30xNAtDFw8cmXgPOKjQ83YfLBPjyKpX4mq.xltx',
        fileType: 'excel',
        linkTitle: 'Descarga gratis formato factura de venta en Excel Colombia versión 1.0',
      },
    ],
  },
  {
    id: 'contrato-laboral',
    postSlug: 'formato-contrato-laboral-word',
    articleTitle: 'Formato de contrato laboral en Word',
    fileUrl: '/downloads/ConTabilizalo_CONTRATO_LABORAL_V1.docx',
    label: 'Formato de contrato laboral',
    linkTitle: 'Descarga gratis formato de contrato laboral en Word',
    search:
      'contrato laboral contrato de trabajo termino fijo indefinido obra labor word modelo formato colombia',
    hubSection: 'plantillas',
    versions: [
      {
        id: 'contrato-laboral-v1',
        version: '1.0',
        label: 'Minutas indefinido, fijo y obra o labor',
        description:
          'Word editable con las tres modalidades. Complete los campos y firme dos ejemplares. No es un formato oficial del Ministerio.',
        fileUrl: '/downloads/ConTabilizalo_CONTRATO_LABORAL_V1.docx',
        fileType: 'word',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato de contrato laboral en Word',
      },
    ],
  },
  {
    id: 'contrato-independiente',
    postSlug: 'formato-contrato-trabajador-independiente-word',
    articleTitle: 'Formato de contrato para trabajador independiente en Word',
    fileUrl: '/downloads/ConTabilizalo_CONTRATO_INDEPENDIENTE_V1.docx',
    label: 'Contrato para trabajador independiente',
    linkTitle: 'Descarga gratis contrato de prestación de servicios en Word',
    search:
      'contrato trabajador independiente prestacion de servicios honorarios word modelo formato',
    hubSection: 'plantillas',
    versions: [
      {
        id: 'contrato-independiente-v1',
        version: '1.0',
        label: 'Prestación de servicios para independiente',
        description:
          'Objeto, honorarios, seguridad social y autonomía. No es contrato de trabajo ni minuta estatal.',
        fileUrl: '/downloads/ConTabilizalo_CONTRATO_INDEPENDIENTE_V1.docx',
        fileType: 'word',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis contrato de prestación de servicios en Word',
      },
    ],
  },
  {
    id: 'colilla-pago',
    postSlug: 'formato-colilla-de-pago-nomina-excel',
    articleTitle: 'Formato colilla de pago de nómina en Excel',
    fileUrl: '/downloads/ConTabilizalo_COLILLA_PAGO_V1.xlsx',
    label: 'Formato colilla de pago de nómina',
    linkTitle: 'Descarga gratis formato colilla de pago de nómina en Excel',
    search:
      'colilla de pago nomina excel desprendible recibo comprobante plantilla formato colombia',
    versions: [
      {
        id: 'colilla-pago-v1',
        version: '1.0',
        label: 'Colilla imprimible por trabajador',
        description:
          'Devengado, salud, pensión, neto y aportes del empleador. Hasta 12 trabajadores. No es nómina electrónica.',
        fileUrl: '/downloads/ConTabilizalo_COLILLA_PAGO_V1.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato colilla de pago de nómina en Excel',
      },
    ],
  },
  {
    id: 'nomina',
    postSlug: 'formato-nomina-excel-gratis-colombia',
    articleTitle: 'Formato de nómina en Excel gratis (Colombia)',
    fileUrl: '/media/uploads/files/1/qsrIbk6VWdqZ4ZAcm34XBVxSh4LuF9r1L7CmhU1X9DncQCKh7CTPb50739SB.xlsx',
    label: 'Formato nómina en Excel',
    linkTitle: 'Descarga gratis formato nómina en Excel 2026',
    search: 'nomina contratos trabajo liquidacion 2026 smmlv',
    versions: [
      {
        id: 'nomina-v2',
        version: '2.0',
        label: 'Liquidación PyME Colombia 2026',
        description:
          'Nómina 2026 mes a mes o quincena: SMMLV/auxilio, empleados, IBC, aportes (art. 114-1), ARL, caja y provisiones.',
        fileUrl: '/downloads/ConTabilizalo_NOMINA_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato nómina Excel 2026 Colombia PyME',
      },
      {
        id: 'nomina-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/qsrIbk6VWdqZ4ZAcm34XBVxSh4LuF9r1L7CmhU1X9DncQCKh7CTPb50739SB.xlsx',
        fileType: 'excel',
        linkTitle: 'Descarga gratis formato nómina en Excel versión 1.0',
      },
    ],
  },
  {
    id: 'recibo-caja-ingreso',
    postSlug: 'formato-recibo-de-caja-excel-gratis',
    legacyPostSlugs: ['comprobante-de-ingreso'],
    articleTitle: 'Formato recibo de caja o comprobante de ingreso en Excel',
    fileUrl: '/media/uploads/files/1/BTpIAjBUZM145GL8mc1BcJDYhQB6AKKYugmeD98J9qNlJ04kC2uG04roA0md.xlsx',
    label: 'Formato recibo de caja / comprobante de ingreso',
    linkTitle: 'Descarga gratis formato recibo de caja en Excel 2026',
    search: 'recibo caja ingreso comprobante 2026',
    versions: [
      {
        id: 'recibo-caja-ingreso-v2',
        version: '2.0',
        label: 'Comprobante de ingreso PyME',
        description:
          'Recibo de caja 2026: consecutivo, tercero, formas de pago, valor en letras, registro del periodo y notas Anexo 6 / CTCP.',
        fileUrl: '/downloads/ConTabilizalo_RECIBO_CAJA_INGRESO_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato recibo de caja Excel 2026',
      },
      {
        id: 'recibo-caja-ingreso-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/BTpIAjBUZM145GL8mc1BcJDYhQB6AKKYugmeD98J9qNlJ04kC2uG04roA0md.xlsx',
        fileType: 'excel',
        linkTitle: 'Descarga gratis formato recibo de caja en Excel versión 1.0',
      },
    ],
  },
  {
    id: 'comprobante-egreso',
    postSlug: 'formato-comprobante-de-egreso-excel-gratis',
    legacyPostSlugs: ['el-comprobante-de-egreso'],
    articleTitle: 'Formato comprobante de egreso o pago en Excel',
    fileUrl: '/media/uploads/files/1/snQ40TAa2WMQikBdggLCaRFtKhF3WP14t3u6smpoQNDVREfYDBMsHZVOEbq4.xlsx',
    label: 'Formato comprobante de egreso en Excel',
    linkTitle: 'Descarga gratis formato egreso o comprobante de pago Excel 2026',
    search: 'egreso pago comprobante formato 2026',
    versions: [
      {
        id: 'comprobante-egreso-v2',
        version: '2.0',
        label: 'Pago PyME + retenciones',
        description:
          'Comprobante de egreso 2026: beneficiario, bruto, retenciones opcionales, neto, medios de pago y registro del periodo.',
        fileUrl: '/downloads/ConTabilizalo_COMPROBANTE_EGRESO_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato comprobante de egreso Excel 2026',
      },
      {
        id: 'comprobante-egreso-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/snQ40TAa2WMQikBdggLCaRFtKhF3WP14t3u6smpoQNDVREfYDBMsHZVOEbq4.xlsx',
        fileType: 'excel',
        linkTitle: 'Descarga gratis formato egreso o comprobante de pago Excel versión 1.0',
      },
    ],
  },
  {
    id: 'cotizacion',
    postSlug: 'formato-cotizacion-excel-gratis',
    legacyPostSlugs: ['formato-de-cotizacion'],
    articleTitle: 'Formato de cotización en Excel gratis 2026',
    fileUrl: '/media/uploads/files/1/QHDlOX6KxFeKcClEyf8YwBzFQ0NeufONPxh2Yva14Hy9G6pXtXZB5M10REi6.xlsx',
    label: 'Formato de cotización en Excel',
    linkTitle: 'Descarga gratis formato cotización en Excel 2026',
    search: 'cotizacion presupuesto oferta iva 2026 productos servicios',
    versions: [
      {
        id: 'cotizacion-v2',
        version: '2.0',
        label: 'Oferta comercial Colombia 2026',
        description:
          'Cotización 2026 productos/servicios: emisor PN o empresa, IVA 0/5/19, vigencia, condiciones, registro y UVT de referencia.',
        fileUrl: '/downloads/ConTabilizalo_COTIZACION_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato cotización Excel 2026',
      },
      {
        id: 'cotizacion-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/QHDlOX6KxFeKcClEyf8YwBzFQ0NeufONPxh2Yva14Hy9G6pXtXZB5M10REi6.xlsx',
        fileType: 'excel',
        linkTitle: 'Descarga gratis formato cotización en Excel versión 1.0',
      },
    ],
  },
  {
    id: 'conciliacion-01',
    postSlug: 'formato-conciliacion-bancaria-excel-gratis',
    legacyPostSlugs: ['conciliacion-bancaria'],
    articleTitle: 'Formato de conciliación bancaria en Excel',
    fileUrl: '/media/uploads/files/1/REd5gcw8kmAKbjV3SQsY3Lee46O8AEBBeDg9tE5TInIEPGwuE9394DRIsfTe.xlsx',
    label: 'Formato conciliación bancaria en Excel',
    linkTitle: 'Descarga gratis formato conciliación bancaria Excel',
    search: 'conciliacion banco extracto cheques transito comisiones',
    versions: [
      {
        id: 'conciliacion-01-v2',
        version: '2.0',
        label: 'Método clásico extracto vs libros',
        description:
          'Conciliación bancaria: saldo extracto e libros, depósitos en tránsito, cheques no cobrados, ND/NC y cuadre a cero.',
        fileUrl: '/downloads/ConTabilizalo_CONCILIACION_BANCARIA_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato conciliación bancaria Excel',
      },
      {
        id: 'conciliacion-01-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/REd5gcw8kmAKbjV3SQsY3Lee46O8AEBBeDg9tE5TInIEPGwuE9394DRIsfTe.xlsx',
        fileType: 'excel',
        linkTitle: 'Descarga gratis formato conciliación bancaria Excel versión 1.0',
      },
    ],
  },
  {
    id: 'conciliacion-ejemplo',
    postSlug: 'plantilla-conciliacion-bancaria-ejemplo-excel',
    legacyPostSlugs: ['formato-de-conciliacion-bancaria'],
    articleTitle: 'Plantilla de conciliación bancaria con ejemplo en Excel',
    fileUrl: '/media/uploads/files/1/sT2UI9Ae2adbYjZuNwQWVE2uNfNya9LiJfUVe7pAmmL3rmZOBm9oFSrHbtn6.xlsx',
    label: 'Formato conciliación bancaria (ejemplo)',
    linkTitle: 'Descarga gratis plantilla conciliación bancaria en Excel',
    search: 'conciliacion bancaria formato',
    versions: [
      {
        id: 'conciliacion-ejemplo-v2',
        version: '2.0',
        label: 'Plantilla conciliación con ejemplo Excel',
        description: 'Versión 2.0: más clara, con instrucciones y enfoque Colombia / uso práctico.',
        fileUrl: '/downloads/ConTabilizalo_CONCILIACION_EJEMPLO_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis plantilla conciliación bancaria en Excel v2.0',
      },
      {
        id: 'conciliacion-ejemplo-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/sT2UI9Ae2adbYjZuNwQWVE2uNfNya9LiJfUVe7pAmmL3rmZOBm9oFSrHbtn6.xlsx',
        fileType: 'excel',
        linkTitle: 'Descarga gratis plantilla conciliación bancaria en Excel versión 1.0',
      },
    ],
  },
  {
    id: 'conciliacion-diligenciado',
    postSlug: 'formato-conciliacion-bancaria-diligenciado-excel',
    articleTitle: 'Formato de conciliación bancaria diligenciado en Excel',
    fileUrl: '/media/uploads/files/1/RxHxYkHXDJPF9jli4OYlZ2w8YxgADZU82GK46yAXcgMSD1yw0D4KBtes9cKl.xlsx',
    label: 'Formato conciliación bancaria diligenciado',
    linkTitle: 'Descarga gratis formato conciliación bancaria diligenciado Excel',
    search: 'conciliacion bancaria ejemplo',
    versions: [
      {
        id: 'conciliacion-diligenciado-v2',
        version: '2.0',
        label: 'Formato conciliación diligenciada Excel',
        description: 'Versión 2.0: más clara, con instrucciones y enfoque Colombia / uso práctico.',
        fileUrl: '/downloads/ConTabilizalo_CONCILIACION_DILIGENCIADO_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato conciliación bancaria diligenciado Excel v2.0',
      },
      {
        id: 'conciliacion-diligenciado-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/RxHxYkHXDJPF9jli4OYlZ2w8YxgADZU82GK46yAXcgMSD1yw0D4KBtes9cKl.xlsx',
        fileType: 'excel',
        linkTitle: 'Descarga gratis formato conciliación bancaria diligenciado Excel versión 1.0',
      },
    ],
  },
  {
    id: 'cuentas-pagar-cobrar',
    postSlug: 'plantilla-cuentas-por-pagar-y-cobrar-excel',
    articleTitle: 'Plantilla de cuentas por pagar y por cobrar en Excel',
    fileUrl: '/media/uploads/files/1/Xfn3ub07zouwFM19NjTAqIpmfroWZgxboINWL6chtkmGoXjAzbTd5bjUstZC.xlsx',
    label: 'Plantilla control cuentas por pagar y cobrar',
    linkTitle: 'Descarga gratis plantilla cuentas por pagar y cobrar Excel',
    search: 'cuentas por pagar cobrar vencimientos cartera edades aging',
    versions: [
      {
        id: 'cuentas-pagar-cobrar-v2',
        version: '2.0',
        label: 'Panel + cartera por edades',
        description:
          'CxC y CxP con semáforo Contabilizalo (verde/amarillo/rojo), panel, aging 1-30-60-90, filtros y notas de gestión.',
        fileUrl: '/downloads/ConTabilizalo_CUENTAS_PAGAR_COBRAR_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis plantilla cuentas por pagar y cobrar Excel',
      },
      {
        id: 'cuentas-pagar-cobrar-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/Xfn3ub07zouwFM19NjTAqIpmfroWZgxboINWL6chtkmGoXjAzbTd5bjUstZC.xlsx',
        fileType: 'excel',
        linkTitle: 'Descarga gratis plantilla cuentas por pagar y cobrar Excel versión 1.0',
      },
    ],
  },
  {
    id: 'liquidacion-contrato',
    postSlug: 'plantilla-liquidacion-contrato-trabajo-excel',
    legacyPostSlugs: [
      'como-realizar-una-liquidacion-de-contrato-en-excel-paso-a-paso',
    ],
    articleTitle: 'Plantilla liquidación de contrato de trabajo en Excel',
    fileUrl: '/media/uploads/files/1/vmT1KxT5uV7BtQ0Ugyh5WZbDnoDJmze8y9ANB9hAlTHSkEawZ74QozRJ69Tw.xls',
    label: 'Plantilla liquidación de contrato de trabajo',
    linkTitle: 'Descarga gratis plantilla liquidación de contrato en Excel',
    search: 'liquidacion contrato laboral prestaciones cesantias prima vacaciones',
    versions: [
      {
        id: 'liquidacion-contrato-v2',
        version: '2.0',
        label: 'Prestaciones + indemnización art. 64',
        description:
          'Liquidación laboral: cesantías, intereses, prima, vacaciones e indemnización opcional; SMMLV/auxilio 2026.',
        fileUrl: '/downloads/ConTabilizalo_LIQUIDACION_CONTRATO_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis plantilla liquidación de contrato en Excel',
      },
      {
        id: 'liquidacion-contrato-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/vmT1KxT5uV7BtQ0Ugyh5WZbDnoDJmze8y9ANB9hAlTHSkEawZ74QozRJ69Tw.xls',
        fileType: 'excel',
        linkTitle: 'Descarga gratis plantilla liquidación de contrato en Excel versión 1.0',
      },
    ],
  },
  {
    id: 'vacaciones',
    postSlug: 'plantilla-calculo-vacaciones-excel-gratis',
    articleTitle: 'Plantilla para cálculo de vacaciones en Excel',
    fileUrl: '/media/uploads/files/1/boJyPpYnbyV6IgQCWjER7IQKeTF5o1drFsWIV1yXXVRFcAhVsVh0jZyNhVEL.xlsx',
    label: 'Plantilla cálculo de vacaciones en Excel',
    linkTitle: 'Descarga gratis plantilla cálculo de vacaciones Excel',
    search: 'vacaciones liquidacion laboral calculo disfrute compensacion',
    versions: [
      {
        id: 'vacaciones-v2',
        version: '2.0',
        label: 'Plantilla cálculo de vacaciones Excel',
        description:
          'Vacaciones CST: disfrute o compensación en dinero, días causados, base sin auxilio; asistente de promedio.',
        fileUrl: '/downloads/ConTabilizalo_VACACIONES_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis plantilla cálculo de vacaciones Excel v2.0',
      },
      {
        id: 'vacaciones-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/boJyPpYnbyV6IgQCWjER7IQKeTF5o1drFsWIV1yXXVRFcAhVsVh0jZyNhVEL.xlsx',
        fileType: 'excel',
        linkTitle: 'Descarga gratis plantilla cálculo de vacaciones Excel versión 1.0',
      },
    ],
  },
  {
    id: 'certificado-retencion',
    postSlug: 'formato-certificado-retencion-en-la-fuente-excel',
    articleTitle: 'Formato certificado de retención en la fuente (Excel)',
    fileUrl: '/media/uploads/files/1/DAV9cbIGTkrEvkD8RiuxskaiWldHy9KtnzhwmtUyovfjT4CtFkM1MX4Lf5yK.docx',
    label: 'Formato certificado de retención en la fuente',
    linkTitle: 'Descarga gratis formato certificado retención en la fuente',
    search: 'certificado retefuente retencion',
    versions: [
      {
        id: 'certificado-retencion-v2',
        version: '2.0',
        label: 'Certificado de retención en la fuente Excel',
        description:
          'Certificado art. 381 ET: retenedor, retenido, base, tarifa y valor. No es Formulario 220.',
        fileUrl: '/downloads/ConTabilizalo_CERTIFICADO_RETENCION_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato certificado retención en la fuente v2.0',
      },
      {
        id: 'certificado-retencion-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/DAV9cbIGTkrEvkD8RiuxskaiWldHy9KtnzhwmtUyovfjT4CtFkM1MX4Lf5yK.docx',
        fileType: 'word',
        linkTitle: 'Descarga gratis formato certificado retención en la fuente versión 1.0',
      },
    ],
  },
  {
    id: 'carta-retencion',
    postSlug: 'formato-carta-retencion-empleados-excel',
    articleTitle: 'Formato carta de retención en la fuente a empleados',
    fileUrl: '/media/uploads/files/1/gAMM8GxCNgy1EsQbCYi038xLfZalQhfdjHrmKIkVTIDhA0vmMQcxr5Vy2gLt.doc',
    label: 'Formato carta retención a empleados',
    linkTitle: 'Descarga gratis formato carta retención en la fuente empleados',
    search: 'retencion independientes carta articulo 329 contratista',
    versions: [
      {
        id: 'carta-retencion-v2',
        version: '2.0',
        label: 'Carta de retención a empleados Excel',
        description:
          'Checklist/carta del independiente (art. 329 ET) para tablas 383/392/384. No es resumen de nómina.',
        fileUrl: '/downloads/ConTabilizalo_CARTA_RETENCION_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato carta retención en la fuente empleados v2.0',
      },
      {
        id: 'carta-retencion-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/gAMM8GxCNgy1EsQbCYi038xLfZalQhfdjHrmKIkVTIDhA0vmMQcxr5Vy2gLt.doc',
        fileType: 'word',
        linkTitle: 'Descarga gratis formato carta retención en la fuente empleados versión 1.0',
      },
    ],
  },
  {
    id: 'recibo-caja-menor',
    postSlug: 'formato-recibo-caja-menor-excel-gratis',
    legacyPostSlugs: ['formato-recibo-de-caja-menor'],
    articleTitle: 'Formato recibo de caja menor en Excel',
    fileUrl: '/media/uploads/files/1/fWVvVgLRfqqUyqCxP5nknla7a9FLu9fNuLLpbMibLQMPXD7YS3w7dRnfmv0X.xlsx',
    label: 'Formato recibo de caja menor en Excel',
    linkTitle: 'Descarga gratis formato recibo de caja menor Excel',
    search: 'caja menor recibo formato fondo fijo desembolso',
    versions: [
      {
        id: 'recibo-caja-menor-v2',
        version: '2.0',
        label: 'Recibo de caja menor Excel',
        description:
          'Recibo de desembolso del fondo fijo: consecutivo, concepto, soporte, registro y firmas.',
        fileUrl: '/downloads/ConTabilizalo_RECIBO_CAJA_MENOR_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato recibo de caja menor Excel v2.0',
      },
      {
        id: 'recibo-caja-menor-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/fWVvVgLRfqqUyqCxP5nknla7a9FLu9fNuLLpbMibLQMPXD7YS3w7dRnfmv0X.xlsx',
        fileType: 'excel',
        linkTitle: 'Descarga gratis formato recibo de caja menor Excel versión 1.0',
      },
    ],
  },
  {
    id: 'arqueo-caja',
    postSlug: 'formato-arqueo-caja-menor-excel-gratis',
    articleTitle: 'Formato de arqueo de caja menor en Excel',
    fileUrl: '/media/uploads/files/1/z037l6EU4RLPwK80qmQw3Qea2c4JRV71QtiAfWT9HdG7qb477P61Nu9oOLHz.xls',
    label: 'Formato arqueo de caja menor',
    linkTitle: 'Descarga gratis formato arqueo de caja menor Excel',
    search: 'arqueo caja menor conteo efectivo billetes monedas',
    versions: [
      {
        id: 'arqueo-caja-v2',
        version: '2.0',
        label: 'Arqueo de caja menor Excel',
        description:
          'Arqueo: conteo billetes/monedas y cuadre vs fondo fijo (sobrante o faltante).',
        fileUrl: '/downloads/ConTabilizalo_ARQUEO_CAJA_MENOR_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato arqueo de caja menor Excel v2.0',
      },
      {
        id: 'arqueo-caja-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/z037l6EU4RLPwK80qmQw3Qea2c4JRV71QtiAfWT9HdG7qb477P61Nu9oOLHz.xls',
        fileType: 'excel',
        linkTitle: 'Descarga gratis formato arqueo de caja menor Excel versión 1.0',
      },
    ],
  },
  {
    id: 'arqueo-reembolso',
    postSlug: 'formato-arqueo-reembolso-caja-menor-excel',
    legacyPostSlugs: ['30-reembolso-de-caja-menor-y-su-contabilizacion'],
    articleTitle: 'Formato de arqueo y reembolso de caja menor',
    fileUrl: '/media/uploads/files/1/bS4zERysNAoPHrFTL0Oe3uRSDNr3a7veGvdUpPOSedrNMfdgsQaC6X7iVchd.xls',
    label: 'Formato arqueo y reembolso de caja menor',
    linkTitle: 'Descarga gratis formato arqueo reembolso caja menor Excel',
    search: 'reembolso caja menor arqueo reintegro fondo fijo',
    versions: [
      {
        id: 'arqueo-reembolso-v2',
        version: '2.0',
        label: 'Arqueo y reembolso de caja menor Excel',
        description:
          'Reembolso: lista de gastos (definitivos/provisionales) y total a reintegrar el fondo.',
        fileUrl: '/downloads/ConTabilizalo_ARQUEO_REEMBOLSO_CAJA_MENOR_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato arqueo reembolso caja menor Excel v2.0',
      },
      {
        id: 'arqueo-reembolso-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/bS4zERysNAoPHrFTL0Oe3uRSDNr3a7veGvdUpPOSedrNMfdgsQaC6X7iVchd.xls',
        fileType: 'excel',
        linkTitle: 'Descarga gratis formato arqueo reembolso caja menor Excel versión 1.0',
      },
    ],
  },
  {
    id: 'kardex',
    postSlug: 'formato-kardex-inventarios-excel-gratis',
    legacyPostSlugs: [
      'tarjeta-de-kardex',
      'como-registrar-una-devolucion-en-entrada-en-kardex',
      'ejemplo-metodo-promedio-ponderado-en-inventarios',
    ],
    articleTitle: 'Formato tarjeta kardex de inventarios en Excel',
    fileUrl: '/media/uploads/files/1/HTIY98Gi0ZiGSDtF43WvJpRULjSTuxu994yvxJOi1EzOQt9xVO8bLm7LN1ic.xlsx',
    label: 'Formato tarjeta kardex de inventarios',
    linkTitle: 'Descarga gratis formato kardex inventarios en Excel',
    search: 'kardex inventario tarjeta promedio ponderado peps fifo',
    versions: [
      {
        id: 'kardex-v2',
        version: '2.0',
        label: 'Tarjeta kardex de inventarios Excel',
        description:
          'Kardex por producto: promedio ponderado (VU salida automático) y PEPS con capas/lotes.',
        fileUrl: '/downloads/ConTabilizalo_KARDEX_INVENTARIOS_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato kardex inventarios en Excel v2.0',
      },
      {
        id: 'kardex-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/HTIY98Gi0ZiGSDtF43WvJpRULjSTuxu994yvxJOi1EzOQt9xVO8bLm7LN1ic.xlsx',
        fileType: 'excel',
        linkTitle: 'Descarga gratis formato kardex inventarios en Excel versión 1.0',
      },
    ],
  },
  {
    id: 'documento-equivalente',
    postSlug: 'formato-documento-equivalente-factura-excel',
    legacyPostSlugs: ['documento-equivalente-a-factura'],
    articleTitle: 'Formato de documento equivalente a factura en Excel',
    fileUrl: '/media/uploads/files/1/zOW4sXsb7lLwaoxfgJQPa7qYYho7egKzXWK726d8WdfYOZVq2Up9EuGwwxeu.xlsx',
    label: 'Formato documento equivalente a factura',
    linkTitle: 'Descarga gratis formato documento equivalente a factura Excel',
    search: 'documento equivalente factura pedagogico no documento soporte dian',
    versions: [
      {
        id: 'documento-equivalente-v2',
        version: '2.0',
        label: 'Documento equivalente a factura Excel',
        description:
          'Plantilla pedagógica (IVA teórico/asumido). No es documento soporte electrónico DIAN.',
        fileUrl: '/downloads/ConTabilizalo_DOCUMENTO_EQUIVALENTE_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato documento equivalente a factura Excel v2.0',
      },
      {
        id: 'documento-equivalente-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/zOW4sXsb7lLwaoxfgJQPa7qYYho7egKzXWK726d8WdfYOZVq2Up9EuGwwxeu.xlsx',
        fileType: 'excel',
        linkTitle: 'Descarga gratis formato documento equivalente a factura Excel versión 1.0',
      },
    ],
  },
  {
    id: 'nota-credito-debito',
    postSlug: 'formato-nota-credito-debito-excel-gratis',
    legacyPostSlugs: ['que-es-nota-credito-y-debito'],
    articleTitle: 'Formato nota crédito y nota débito en Excel',
    fileUrl: '/media/uploads/files/1/DdkelVhpHSS1ETJnk58RqENsPf7bMAfFNStwgclElYjTUqJgXO7AEHoTjxDB.xlsx',
    label: 'Formato nota crédito y débito en Excel',
    linkTitle: 'Descarga gratis formato nota crédito y débito Excel',
    search: 'nota credito debito contable devolucion descuento',
    versions: [
      {
        id: 'nota-credito-debito-v2',
        version: '2.0',
        label: 'Nota crédito y débito Excel',
        description:
          'Notas contables NC/ND (clientes, IVA, devoluciones). No sustituye NC/ND electrónicas DIAN.',
        fileUrl: '/downloads/ConTabilizalo_NOTA_CREDITO_DEBITO_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato nota crédito y débito Excel v2.0',
      },
      {
        id: 'nota-credito-debito-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/DdkelVhpHSS1ETJnk58RqENsPf7bMAfFNStwgclElYjTUqJgXO7AEHoTjxDB.xlsx',
        fileType: 'excel',
        linkTitle: 'Descarga gratis formato nota crédito y débito Excel versión 1.0',
      },
    ],
  },
  {
    id: 'puc',
    postSlug: 'plan-unico-de-cuentas-puc-excel-gratis',
    legacyPostSlugs: ['cuentas-contables-de-contabilidad'],
    articleTitle: 'Plan único de cuentas (PUC) en Excel',
    fileUrl: '/media/uploads/files/1/WAW18YIru05gfNGJDe9gxtva22h1lL04nDCC7rTPNEAiKGfpsN2G3DtcPkPl.xlsx',
    label: 'Plan único de cuentas (PUC) en Excel',
    linkTitle: 'Descarga gratis plan único de cuentas PUC Excel',
    search: 'puc plan cuentas contables decreto 2650 niif catalogo',
    versions: [
      {
        id: 'puc-v2',
        version: '2.0',
        label: 'Plan único de cuentas (PUC) Excel',
        description:
          'Catálogo PUC comerciantes (+2.400 cuentas) limpio desde v1; filtro PyME; aviso NIIF.',
        fileUrl: '/downloads/ConTabilizalo_PUC_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis plan único de cuentas PUC Excel v2.0',
      },
      {
        id: 'puc-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/WAW18YIru05gfNGJDe9gxtva22h1lL04nDCC7rTPNEAiKGfpsN2G3DtcPkPl.xlsx',
        fileType: 'excel',
        linkTitle: 'Descarga gratis plan único de cuentas PUC Excel versión 1.0',
      },
    ],
  },
  {
    id: 'libro-diario',
    postSlug: 'formato-libro-diario-excel-gratis',
    articleTitle: 'Formato libro diario en Excel',
    fileUrl: '/downloads/ConTabilizalo_LIBRO_DIARIO_V1.xlsx',
    label: 'Formato libro diario en Excel',
    linkTitle: 'Descarga gratis formato libro diario en Excel',
    search:
      'libro diario excel descargar formato plantilla gratis asiento debito credito partida doble',
    versions: [
      {
        id: 'libro-diario-v1',
        version: '1.0',
        label: 'Libro diario con cuadre por asiento',
        description:
          'Fecha, cuenta, débito y crédito. Avisa si un asiento no cuadra. Plantilla de estudio y práctica.',
        fileUrl: '/downloads/ConTabilizalo_LIBRO_DIARIO_V1.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato libro diario en Excel',
      },
    ],
  },
  {
    id: 'libro-mayor',
    postSlug: 'formato-libro-mayor-excel-gratis',
    articleTitle: 'Formato libro mayor en Excel',
    fileUrl: '/downloads/ConTabilizalo_LIBRO_MAYOR_V1.xlsx',
    label: 'Formato libro mayor en Excel',
    linkTitle: 'Descarga gratis formato libro mayor en Excel',
    search:
      'libro mayor excel descargar formato plantilla gratis saldo cuenta debitos creditos',
    versions: [
      {
        id: 'libro-mayor-v1',
        version: '1.0',
        label: 'Libro mayor con saldo por cuenta',
        description:
          'Movimientos, resumen de saldos y mayor de una cuenta. Plantilla de estudio y práctica.',
        fileUrl: '/downloads/ConTabilizalo_LIBRO_MAYOR_V1.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato libro mayor en Excel',
      },
    ],
  },
  {
    id: 'certificacion-independiente',
    postSlug: 'formato-certificacion-laboral-independiente-excel',
    articleTitle: 'Formato de certificación laboral / independiente',
    fileUrl: '/media/uploads/files/1/ounwc6FFGS3gNKatdqvuk34TgnyQoAK5moJijKsaGs67dkoFUoNuGQJfCVfk.doc',
    label: 'Formato certificación laboral independiente',
    linkTitle: 'Descarga gratis formato certificación independiente Word',
    search: 'certificacion independiente retencion articulo 329',
    versions: [
      {
        id: 'certificacion-independiente-v2',
        version: '2.0',
        label: 'Certificación laboral / independiente',
        description:
          'Certificación del independiente para retención (art. 329). No es certificado de contrato laboral.',
        fileUrl: '/downloads/ConTabilizalo_CERTIFICACION_INDEPENDIENTE_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis formato certificación independiente Excel v2.0',
      },
      {
        id: 'certificacion-independiente-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/ounwc6FFGS3gNKatdqvuk34TgnyQoAK5moJijKsaGs67dkoFUoNuGQJfCVfk.doc',
        fileType: 'word',
        linkTitle: 'Descarga gratis formato certificación independiente Word versión 1.0',
      },
    ],
  },
  {
    id: 'macro-renombrar',
    postSlug: 'macro-excel-renombrar-archivos-imagenes',
    legacyPostSlugs: ['macro-para-renombrar-archivos-e-imagenes-con-excel'],
    articleTitle: 'Macro Excel renombrar archivos e imágenes',
    fileUrl: '/media/uploads/files/1/Pg5uY5t6RPkoGh1Aw2IhOH4MBeZIE78QL0pgBaMszohTQlm4FlkaSSlURZ7c.xlsm',
    label: 'Macro Excel renombrar archivos e imágenes',
    linkTitle: 'Descarga gratis macro Excel renombrar archivos e imágenes',
    search: 'macro renombrar archivos imagenes vba',
    hubSection: 'macros',
    versions: [
      {
        id: 'macro-renombrar-v2',
        version: '2.0',
        label: 'Archivo con macros',
        description:
          'Mismo archivo funcional Contabilizalo (.xlsm/.txt con VBA o código). Active las macros para poder usarlas; trabaja sobre una copia.',
        fileUrl: '/downloads/ConTabilizalo_MACRO_RENOMBRAR_V2.xlsm',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis macro Excel renombrar archivos e imágenes v2.0',
      },
      {
        id: 'macro-renombrar-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/Pg5uY5t6RPkoGh1Aw2IhOH4MBeZIE78QL0pgBaMszohTQlm4FlkaSSlURZ7c.xlsm',
        fileType: 'excel',
        linkTitle: 'Descarga gratis macro Excel renombrar archivos e imágenes versión 1.0',
      },
    ],
  },
  {
    id: 'macro-pdfs',
    postSlug: 'macro-excel-guardar-pdfs-en-lote',
    articleTitle: 'Macro Excel guardar PDFs en bloque',
    fileUrl: '/media/uploads/files/1/K68uRiB688EHnVybjGNfkNGq3ZHBg6rDKed0TE4Pms4xwUeDsvWqCb318bGO.xlsm',
    label: 'Macro Excel guardar PDFs en bloque',
    linkTitle: 'Descarga gratis macro Excel guardar PDFs en lote',
    search: 'macro pdf lote excel vba',
    hubSection: 'macros',
    versions: [
      {
        id: 'macro-pdfs-v2',
        version: '2.0',
        label: 'Archivo con macros',
        description:
          'Mismo archivo funcional Contabilizalo (.xlsm/.txt con VBA o código). Active las macros para poder usarlas; trabaja sobre una copia.',
        fileUrl: '/downloads/ConTabilizalo_MACRO_PDFS_V2.xlsm',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis macro Excel guardar PDFs en lote v2.0',
      },
      {
        id: 'macro-pdfs-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/K68uRiB688EHnVybjGNfkNGq3ZHBg6rDKed0TE4Pms4xwUeDsvWqCb318bGO.xlsm',
        fileType: 'excel',
        linkTitle: 'Descarga gratis macro Excel guardar PDFs en lote versión 1.0',
      },
    ],
  },
  {
    id: 'macro-mayusculas-excel',
    postSlug: 'macro-excel-mayusculas-minusculas',
    articleTitle: 'Macro Excel mayúsculas a minúsculas',
    fileUrl: '/media/uploads/files/1/1N5RSpOHhrFdIf2bJReYO5e5RTrq8IDXnSOJUYZaV2Wx2KK4sd0xzNnU7tzI.xlsm',
    label: 'Macro Excel mayúsculas a minúsculas',
    linkTitle: 'Descarga gratis macro Excel convertir mayúsculas a minúsculas',
    search: 'macro mayusculas minusculas excel',
    hubSection: 'macros',
    versions: [
      {
        id: 'macro-mayusculas-excel-v2',
        version: '2.0',
        label: 'Archivo con macros',
        description:
          'Mismo archivo funcional Contabilizalo (.xlsm/.txt con VBA o código). Active las macros para poder usarlas; trabaja sobre una copia.',
        fileUrl: '/downloads/ConTabilizalo_MACRO_MAYUSCULAS_V2.xlsm',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis macro Excel convertir mayúsculas a minúsculas v2.0',
      },
      {
        id: 'macro-mayusculas-excel-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/1N5RSpOHhrFdIf2bJReYO5e5RTrq8IDXnSOJUYZaV2Wx2KK4sd0xzNnU7tzI.xlsm',
        fileType: 'excel',
        linkTitle: 'Descarga gratis macro Excel convertir mayúsculas a minúsculas versión 1.0',
      },
    ],
  },
  {
    id: 'macro-extraer-numeros',
    postSlug: 'macro-excel-extraer-numeros-de-texto',
    articleTitle: 'Macro Excel extraer números de texto',
    fileUrl: '/media/uploads/files/1/P0kZzPabsX344wq8akCmVlqaHXQpeQYeSz4qqtsatTVzDSaA0XumNqVj8GtA.xlsm',
    label: 'Macro Excel extraer números de texto',
    linkTitle: 'Descarga gratis macro Excel extraer números de celdas',
    search: 'macro extraer numeros texto',
    hubSection: 'macros',
    versions: [
      {
        id: 'macro-extraer-numeros-v2',
        version: '2.0',
        label: 'Archivo con macros',
        description:
          'Mismo archivo funcional Contabilizalo (.xlsm/.txt con VBA o código). Active las macros para poder usarlas; trabaja sobre una copia.',
        fileUrl: '/downloads/ConTabilizalo_MACRO_EXTRAER_NUMEROS_V2.xlsm',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis macro Excel extraer números de celdas v2.0',
      },
      {
        id: 'macro-extraer-numeros-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/P0kZzPabsX344wq8akCmVlqaHXQpeQYeSz4qqtsatTVzDSaA0XumNqVj8GtA.xlsm',
        fileType: 'excel',
        linkTitle: 'Descarga gratis macro Excel extraer números de celdas versión 1.0',
      },
    ],
  },
  {
    id: 'macro-hojas-excel',
    postSlug: 'macro-excel-separar-hojas-en-archivos',
    articleTitle: 'Macro Excel: cada hoja en un archivo',
    fileUrl: '/media/uploads/files/1/WhuM7TZFXJZ3BdIaryrXsGoVSeucRIZIzJgUMFszX3Kxi6dBXvWTNXuZon55.xlsm',
    label: 'Macro Excel: cada hoja en un archivo',
    linkTitle: 'Descarga gratis macro Excel convertir hojas en archivos',
    search: 'macro separar hojas libros',
    hubSection: 'macros',
    versions: [
      {
        id: 'macro-hojas-excel-v2',
        version: '2.0',
        label: 'Archivo con macros',
        description:
          'Mismo archivo funcional Contabilizalo (.xlsm/.txt con VBA o código). Active las macros para poder usarlas; trabaja sobre una copia.',
        fileUrl: '/downloads/ConTabilizalo_MACRO_HOJAS_ARCHIVOS_V2.xlsm',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis macro Excel convertir hojas en archivos v2.0',
      },
      {
        id: 'macro-hojas-excel-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/WhuM7TZFXJZ3BdIaryrXsGoVSeucRIZIzJgUMFszX3Kxi6dBXvWTNXuZon55.xlsm',
        fileType: 'excel',
        linkTitle: 'Descarga gratis macro Excel convertir hojas en archivos versión 1.0',
      },
    ],
  },
  {
    id: 'macro-menu',
    postSlug: 'macro-excel-menu-personalizado-vba',
    legacyPostSlugs: ['menu-personalizado-en-excel-con-vba-ventana-flotante'],
    articleTitle: 'Macro menú personalizado Excel (VBA)',
    fileUrl: '/media/uploads/files/1/3rOEUvA2bJLLaJiWCKUcN0suwC9RwKEeUGq6gkq9vwp26M0rzpKcMtKRUk24.xlsm',
    label: 'Macro menú personalizado Excel (VBA)',
    linkTitle: 'Descarga gratis macro menú personalizado Excel VBA',
    search: 'menu personalizado vba ventana flotante',
    hubSection: 'macros',
    versions: [
      {
        id: 'macro-menu-v2',
        version: '2.0',
        label: 'Archivo con macros',
        description:
          'Mismo archivo funcional Contabilizalo (.xlsm/.txt con VBA o código). Active las macros para poder usarlas; trabaja sobre una copia.',
        fileUrl: '/downloads/ConTabilizalo_MACRO_MENU_VBA_V2.xlsm',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis macro menú personalizado Excel VBA v2.0',
      },
      {
        id: 'macro-menu-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/3rOEUvA2bJLLaJiWCKUcN0suwC9RwKEeUGq6gkq9vwp26M0rzpKcMtKRUk24.xlsm',
        fileType: 'excel',
        linkTitle: 'Descarga gratis macro menú personalizado Excel VBA versión 1.0',
      },
    ],
  },
  {
    id: 'extraer-numeros-sin-macros',
    postSlug: 'excel-extraer-numeros-sin-macros',
    articleTitle: 'Excel: extraer números de textos sin macros',
    fileUrl: '/media/uploads/files/1/0PMuRCIXtVn0lt7nkm6SWyEN0DsWwPjEYtkmrUqUOoKYxBly1ug378d5mo2U.xlsx',
    label: 'Excel: extraer números de textos sin macros',
    linkTitle: 'Descarga gratis Excel extraer números de textos sin macros',
    search: 'extraer numeros textos formulas excel sin macros',
    hubSection: 'plantillas',
    versions: [
      {
        id: 'extraer-numeros-sin-macros-v2',
        version: '2.0',
        label: 'Archivo funcional',
        description: 'Plantilla Contabilizalo v2.0 lista para usar.',
        fileUrl: '/downloads/ConTabilizalo_EXTRAER_NUMEROS_SIN_MACROS_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis Excel extraer números de textos sin macros v2.0',
      },
      {
        id: 'extraer-numeros-sin-macros-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/0PMuRCIXtVn0lt7nkm6SWyEN0DsWwPjEYtkmrUqUOoKYxBly1ug378d5mo2U.xlsx',
        fileType: 'excel',
        linkTitle: 'Descarga gratis Excel extraer números de textos sin macros versión 1.0',
      },
    ],
  },
  {
    id: 'palabras-aleatorias',
    postSlug: 'excel-generar-palabras-aleatorias-sin-macros',
    articleTitle: 'Excel: generar palabras aleatorias',
    fileUrl: '/media/uploads/files/1/3QsQC4PUIJbQmcEg2OqYuGmTpVPejYEEGsa2hS60nATi7AC7s1nKhdTJEC49.xlsx',
    label: 'Excel: generar palabras aleatorias',
    linkTitle: 'Descarga gratis Excel generar palabras aleatorias sin macros',
    search: 'palabras aleatorias random excel',
    hubSection: 'plantillas',
    versions: [
      {
        id: 'palabras-aleatorias-v2',
        version: '2.0',
        label: 'Archivo funcional',
        description: 'Plantilla Contabilizalo v2.0 lista para usar.',
        fileUrl: '/downloads/ConTabilizalo_PALABRAS_ALEATORIAS_V2.xlsx',
        fileType: 'excel',
        recommended: true,
        badge: 'Recomendada',
        linkTitle: 'Descarga gratis Excel generar palabras aleatorias sin macros v2.0',
      },
      {
        id: 'palabras-aleatorias-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'Archivo histórico original de Contabilizalo.',
        fileUrl: '/media/uploads/files/1/3QsQC4PUIJbQmcEg2OqYuGmTpVPejYEEGsa2hS60nATi7AC7s1nKhdTJEC49.xlsx',
        fileType: 'excel',
        linkTitle: 'Descarga gratis Excel generar palabras aleatorias sin macros versión 1.0',
      },
    ],
  },
  {
    id: 'formulario-rues',
    postSlug: 'formulario-rues-editable-pdf',
    articleTitle: 'Formulario RUES editable PDF (paso a paso) 2026',
    fileUrl: '/media/uploads/files/1/MGQsytSDYg2wFIhmBf3INa8ei2yiROhVXkECOvRbQxI67loRC80M6ZGAq1fr.pdf',
    label: 'Formulario RUES editable',
    linkTitle: 'Descargar formulario RUES editable PDF gratis',
    search: 'formulario rues editable pdf registro mercantil confecamaras matricula word',
    hubSection: 'plantillas',
    versions: [
      {
        id: 'formulario-rues-word',
        version: '2.2',
        label: 'Word editable Contabilizalo (borrador)',
        description:
          'Plantilla Word para llenar en el PC (sin logo de cámara). Prepara los datos y pásalos al PDF oficial de tu cámara.',
        fileUrl: '/downloads/ConTabilizalo_FORMULARIO_RUES_BORRADOR_V2.docx',
        fileType: 'word',
        recommended: true,
        badge: 'Editable',
        linkTitle: 'Descargar formulario RUES editable Word borrador',
      },
      {
        id: 'formulario-rues-medellin',
        version: '2.1',
        label: 'PDF Medellín (rellenable)',
        description:
          'PDF oficial con campos AcroForm. Lleva logo de la Cámara de Medellín; el contenido es el RUES unificado.',
        fileUrl: '/downloads/ConTabilizalo_FORMULARIO_RUES_MEDELLIN_RELLENABLE_V2.pdf',
        fileType: 'pdf',
        badge: 'PDF rellenable',
        linkTitle: 'Descargar formulario RUES editable Medellín PDF',
      },
      {
        id: 'formulario-rues-soacha',
        version: '2.0',
        label: 'PDF Soacha 2025 (imprimible)',
        description:
          'PDF oficial vigente abr. 2025 (logo Cámara de Soacha). No trae campos para editar en el PC: ábrelo para imprimir o usa el Word / PDF Medellín.',
        fileUrl: '/downloads/ConTabilizalo_FORMULARIO_RUES_V2.pdf',
        fileType: 'pdf',
        linkTitle: 'Descargar formulario RUES PDF Soacha 2025',
      },
      {
        id: 'formulario-rues-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'PDF histórico Contabilizalo.',
        fileUrl: '/media/uploads/files/1/MGQsytSDYg2wFIhmBf3INa8ei2yiROhVXkECOvRbQxI67loRC80M6ZGAq1fr.pdf',
        fileType: 'pdf',
        linkTitle: 'Descargar formulario RUES editable PDF gratis versión 1.0',
      },
    ],
  },
  {
    id: 'anexo-rues-establecimiento',
    postSlug: 'anexo-rues-establecimiento-comercio-editable',
    articleTitle: 'Anexo RUES establecimiento de comercio editable 2026',
    fileUrl: '/media/uploads/files/1/pf4te52bcqQ0YxU4xOH4GdJBgNztAjQC2bZ8cmtCiWy388UMEBCiWMZo9yBz.pdf',
    label: 'Anexo RUES establecimiento editable',
    linkTitle: 'Descargar anexo RUES establecimiento de comercio editable',
    search:
      'anexo rues establecimiento comercio sucursal agencia editable pdf word dane divipola municipios',
    hubSection: 'plantillas',
    versions: [
      {
        id: 'anexo-rues-establecimiento-word',
        version: '2.2',
        label: 'Word editable Contabilizalo (borrador)',
        description:
          'Plantilla Word para preparar datos del establecimiento / sucursal / agencia en el PC. Pásalos al PDF oficial de tu cámara antes de radicar.',
        fileUrl: '/downloads/ConTabilizalo_ANEXO_RUES_ESTABLECIMIENTO_BORRADOR_V2.docx',
        fileType: 'word',
        recommended: true,
        badge: 'Editable',
        linkTitle: 'Descargar anexo RUES establecimiento Word editable',
      },
      {
        id: 'anexo-rues-establecimiento-v2',
        version: '2.0',
        label: 'Anexo 1 PDF rellenable (logo Medellín)',
        description:
          'Anexo 1 del RUES para establecimiento, sucursal o agencia. Contenido unificado; este archivo lo publica la Cámara de Medellín y trae su logo, con campos rellenables. Confirma en tu cámara si aceptan este PDF.',
        fileUrl: '/downloads/ConTabilizalo_ANEXO_RUES_ESTABLECIMIENTO_V2.pdf',
        fileType: 'pdf',
        badge: 'Rellenable',
        linkTitle: 'Descargar anexo RUES establecimiento de comercio editable v2.0',
      },
      {
        id: 'anexo-rues-establecimiento-dane',
        version: '2.0',
        label: 'Códigos DANE / DIVIPOLA (municipios)',
        description:
          'Listado de referencia de códigos de municipio para el registro mercantil. Valida siempre contra DIVIPOLA vigente del DANE antes de radicar.',
        fileUrl: '/downloads/ConTabilizalo_CODIGOS_DANE_MUNICIPIOS_RUES_V2.pdf',
        fileType: 'pdf',
        badge: 'Complemento',
        linkTitle: 'Descargar códigos DANE municipios para RUES',
      },
      {
        id: 'anexo-rues-establecimiento-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'PDF histórico Contabilizalo. Preferir Word o PDF v2.0.',
        fileUrl: '/media/uploads/files/1/pf4te52bcqQ0YxU4xOH4GdJBgNztAjQC2bZ8cmtCiWy388UMEBCiWMZo9yBz.pdf',
        fileType: 'pdf',
        linkTitle: 'Descargar anexo RUES establecimiento de comercio editable versión 1.0',
      },
    ],
  },
  {
    id: 'anexo-otras-entidades',
    postSlug: 'anexo-otras-entidades-rues-editable',
    articleTitle: 'Anexo otras entidades RUES editable por ciudad',
    fileUrl: '/media/uploads/files/1/2QjcseLPKsI26AkIogjQ4rx18W4EGww84MPsUVNIWWOSoBNOj3dUsKoSVqbW.pdf',
    label: 'Anexo otras entidades RUES editable (por ciudad)',
    linkTitle: 'Descargar anexo otras entidades RUES editable Bogotá Medellín Cali',
    search:
      'anexo otras entidades rues bogota medellin cali bucaramanga camara de comercio rut ica editable word',
    hubSection: 'plantillas',
    versions: [
      {
        id: 'anexo-otras-entidades-bogota-word',
        version: '2.5',
        label: 'Bogotá — Word editable',
        description:
          'Borrador Word Contabilizalo para jurisdicción CCB (RIT / otras entidades). Editable en el PC.',
        fileUrl: '/downloads/ConTabilizalo_ANEXO_OTRAS_ENTIDADES_BOGOTA_V2.docx',
        fileType: 'word',
        recommended: true,
        badge: 'Bogotá',
        linkTitle: 'Descargar anexo otras entidades Bogotá Word editable',
      },
      {
        id: 'anexo-otras-entidades-medellin',
        version: '2.4',
        label: 'Medellín — PDF rellenable',
        description:
          'PDF oficial CC Medellín con campos para llenar en el computador (lleva logo Medellín).',
        fileUrl: '/downloads/ConTabilizalo_ANEXO_OTRAS_ENTIDADES_MEDELLIN_V2.pdf',
        fileType: 'pdf',
        badge: 'PDF rellenable',
        linkTitle: 'Descargar anexo otras entidades Medellín PDF',
      },
      {
        id: 'anexo-otras-entidades-cali-word',
        version: '2.3',
        label: 'Cali — Word editable',
        description: 'Borrador Word Contabilizalo para Cámara de Comercio de Cali.',
        fileUrl: '/downloads/ConTabilizalo_ANEXO_OTRAS_ENTIDADES_CALI_V2.docx',
        fileType: 'word',
        linkTitle: 'Descargar anexo otras entidades Cali Word editable',
      },
      {
        id: 'anexo-otras-entidades-bucaramanga-word',
        version: '2.2',
        label: 'Bucaramanga — Word editable',
        description: 'Borrador Word Contabilizalo para Cámara de Comercio de Bucaramanga.',
        fileUrl: '/downloads/ConTabilizalo_ANEXO_OTRAS_ENTIDADES_BUCARAMANGA_V2.docx',
        fileType: 'word',
        linkTitle: 'Descargar anexo otras entidades Bucaramanga Word editable',
      },
      {
        id: 'anexo-otras-entidades-otras-word',
        version: '2.1',
        label: 'Otras cámaras — Word editable',
        description: 'Borrador Word genérico si tu ciudad no está en la lista.',
        fileUrl: '/downloads/ConTabilizalo_ANEXO_OTRAS_ENTIDADES_OTRAS_CAMARAS_V2.docx',
        fileType: 'word',
        linkTitle: 'Descargar anexo otras entidades otras cámaras Word',
      },
      {
        id: 'anexo-otras-entidades-bogota-pdf',
        version: '2.0',
        label: 'Bogotá — PDF oficial (imprimible)',
        description: 'PDF CAE/adicional CCB. Sin campos AcroForm: úsalo para imprimir o junto al Word.',
        fileUrl: '/downloads/ConTabilizalo_ANEXO_OTRAS_ENTIDADES_BOGOTA_V2.pdf',
        fileType: 'pdf',
        linkTitle: 'Descargar anexo otras entidades Bogotá PDF',
      },
      {
        id: 'anexo-otras-entidades-v1',
        version: '1.0',
        label: 'Versión clásica',
        description: 'PDF histórico Contabilizalo.',
        fileUrl: '/media/uploads/files/1/2QjcseLPKsI26AkIogjQ4rx18W4EGww84MPsUVNIWWOSoBNOj3dUsKoSVqbW.pdf',
        fileType: 'pdf',
        linkTitle: 'Descargar anexo otras entidades RUES versión 1.0',
      },
    ],
  },
] as const;

const BY_FILE_URL = (() => {
  const map = new Map<string, DownloadCatalogEntry>();
  for (const entry of DOWNLOADS_CATALOG) {
    map.set(entry.fileUrl.replace(/\/+$/, ''), entry);
    for (const version of entry.versions ?? []) {
      // Complementos (p. ej. DANE) se eligen en el modal del formato; no capturan otros botones.
      if (version.badge === 'Complemento') continue;
      map.set(version.fileUrl.replace(/\/+$/, ''), entry);
    }
  }
  return map;
})();

export function findCatalogEntryByFileUrl(
  fileUrl: string | undefined | null
): DownloadCatalogEntry | undefined {
  if (!fileUrl) return undefined;
  const key = fileUrl.trim().replace(/\/+$/, '');
  return BY_FILE_URL.get(key);
}

export function findCatalogEntryByPostSlug(
  slug: string | undefined | null
): DownloadCatalogEntry | undefined {
  if (!slug) return undefined;
  return DOWNLOADS_CATALOG.find(
    (e) =>
      e.postSlug === slug ||
      Boolean(e.legacyPostSlugs?.includes(slug))
  );
}

/** Solo posts viejos: el artículo del hub ya es el destino y no debe autoenlazarse. */
export function findCatalogEntryByLegacySlug(
  slug: string | undefined | null
): DownloadCatalogEntry | undefined {
  if (!slug) return undefined;
  return DOWNLOADS_CATALOG.find((e) => Boolean(e.legacyPostSlugs?.includes(slug)));
}

export function catalogFileUrlSet(): Set<string> {
  return new Set(DOWNLOADS_CATALOG.map((e) => e.fileUrl.replace(/\/+$/, '')));
}

/** Catálogo completo de formatos. El artículo muestra solo los cercanos. */
export function downloadsNavItems(): { slug: string; title: string; id: string }[] {
  return DOWNLOADS_CATALOG.map((e) => ({
    id: e.id,
    slug: e.postSlug,
    title: e.articleTitle || e.label,
  }));
}
