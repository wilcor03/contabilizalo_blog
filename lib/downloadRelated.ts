import {
  DOWNLOADS_CATALOG,
  findCatalogEntryByPostSlug,
  type DownloadCatalogEntry,
} from '@/lib/downloadsCatalog';

/** Formatos cercanos. El catálogo completo sigue en /descargas. */
const RELATED_FORMAT_GROUPS: readonly (readonly string[])[] = [
  [
    'contrato-laboral',
    'contrato-independiente',
    'colilla-pago',
    'nomina',
    'liquidacion-contrato',
    'vacaciones',
    'certificacion-independiente',
  ],
  ['libro-diario', 'libro-mayor', 'puc'],
  ['recibo-caja-ingreso', 'comprobante-egreso', 'recibo-caja-menor', 'arqueo-caja', 'arqueo-reembolso'],
  ['factura-venta', 'cotizacion', 'documento-equivalente', 'documento-soporte-dian', 'nota-credito-debito'],
  ['kardex', 'admix-inventarios'],
  ['conciliacion-01', 'conciliacion-ejemplo', 'conciliacion-diligenciado', 'cuentas-pagar-cobrar'],
  ['tabla-retencion-fuente', 'certificado-retencion', 'carta-retencion', 'digito-verificacion-nit-excel'],
  [
    'tabla-renta-2027',
    'iva-licores',
    'patrimonio-2026',
    'contratistas-seguridad',
    'normalizacion-2027',
    'cierre-proceso-dian',
  ],
  [
    'macro-renombrar',
    'macro-pdfs',
    'macro-mayusculas-excel',
    'macro-extraer-numeros',
    'macro-hojas-excel',
    'macro-menu',
    'extraer-numeros-sin-macros',
    'palabras-aleatorias',
  ],
  ['formulario-rues', 'anexo-rues-establecimiento', 'anexo-otras-entidades'],
];

const BY_ID = new Map(DOWNLOADS_CATALOG.map((entry) => [entry.id, entry]));

export interface RelatedDownloadFormat {
  id: string;
  slug: string;
  title: string;
}

function toRelated(entry: DownloadCatalogEntry): RelatedDownloadFormat {
  return {
    id: entry.id,
    slug: entry.postSlug,
    title: entry.articleTitle || entry.label,
  };
}

export function relatedDownloadFormats(
  slug: string,
  limit = 4
): RelatedDownloadFormat[] {
  const current = findCatalogEntryByPostSlug(slug);
  if (!current) return [];

  const group = RELATED_FORMAT_GROUPS.find((ids) => ids.includes(current.id));
  const ids = group
    ? group.filter((id) => id !== current.id)
    : DOWNLOADS_CATALOG.filter((entry) => entry.id !== current.id)
        .slice(0, limit)
        .map((entry) => entry.id);

  return ids
    .map((id) => BY_ID.get(id))
    .filter((entry): entry is DownloadCatalogEntry => Boolean(entry))
    .slice(0, limit)
    .map(toRelated);
}
