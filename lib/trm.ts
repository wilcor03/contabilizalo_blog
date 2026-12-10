/**
 * TRM (Tasa Representativa del Mercado) — Superintendencia Financiera
 * vía datos abiertos datos.gov.co (SODA, sin API key).
 */

export interface TrmRecord {
  valor: number;
  unidad: string;
  vigenciaDesde: string;
  vigenciaHasta: string;
}

export interface TrmSnapshot {
  current: TrmRecord | null;
  recent: TrmRecord[];
  fetchedAt: string;
  sourceUrl: string;
  error?: string;
}

const TRM_DATASET =
  'https://www.datos.gov.co/resource/32sa-8pi3.json';

function parseDay(iso: string): string {
  return (iso || '').slice(0, 10);
}

function mapRow(row: Record<string, string>): TrmRecord | null {
  const valor = Number.parseFloat(String(row.valor ?? '').replace(',', '.'));
  if (!Number.isFinite(valor) || valor <= 0) return null;
  return {
    valor,
    unidad: row.unidad || 'COP',
    vigenciaDesde: parseDay(row.vigenciadesde || ''),
    vigenciaHasta: parseDay(row.vigenciahasta || ''),
  };
}

/** TRM vigente + últimas filas (histórico corto). Cache ISR en el fetch. */
export async function fetchTrmSnapshot(limit = 10): Promise<TrmSnapshot> {
  const sourceUrl = `${TRM_DATASET}?$limit=${limit}&$order=vigenciadesde DESC`;
  const fetchedAt = new Date().toISOString();
  try {
    const res = await fetch(sourceUrl, {
      next: { revalidate: 3600 },
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      return {
        current: null,
        recent: [],
        fetchedAt,
        sourceUrl,
        error: `No se pudo consultar la TRM (${res.status}).`,
      };
    }
    const rows = (await res.json()) as Record<string, string>[];
    const recent = rows
      .map(mapRow)
      .filter((r): r is TrmRecord => Boolean(r));
    return {
      current: recent[0] ?? null,
      recent,
      fetchedAt,
      sourceUrl,
    };
  } catch {
    return {
      current: null,
      recent: [],
      fetchedAt,
      sourceUrl,
      error: 'Error de red al consultar datos.gov.co.',
    };
  }
}

export function formatCop(n: number, digits = 2): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n);
}

export function formatTrmRate(n: number): string {
  return new Intl.NumberFormat('es-CO', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}
