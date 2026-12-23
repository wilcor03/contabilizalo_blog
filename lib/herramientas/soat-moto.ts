/**
 * Núcleo puro — SOAT de motos, ciclomotores y motocarros (Colombia).
 * Tabla 1 Superfinanciera. El total a pagar = prima + ADRES + tasa RUNT.
 * Sin React, sin window, sin fetch.
 */

import { formatPesos } from '@/lib/laborIndicators';

export const SOAT_TOOL_HREF = '/herramientas/calculadora-soat-moto';
export const SOAT_REVIEWED_AT = '23 de diciembre de 2026';
export const SOAT_RUNT_2026 = 2400;
export const SOAT_ADRES_RATE = 0.52;
export const SOAT_DEFAULT_YEAR: SoatYearKey = '2026';
export const SOAT_DEFAULT_KIND: SoatVehicleKind = 'moto';
export const SOAT_DEFAULT_CILINDRAJE = 150;

export const SOAT_SIMULATOR_URL =
  'https://www.superfinanciera.gov.co/InformacionMercadoValores/reporteSOAT/index.xhtml';

export const SOAT_SOURCE_2026 =
  'Circular Externa 022 de 2025 de la Superfinanciera, tarifa comercial 2026';
export const SOAT_SOURCE_2027 =
  'Proyecto de Circular Externa 22 de 2026 de la Superfinanciera';
export const SOAT_SOURCE_RUNT =
  'Resolución 20253040051705 de 2025 del Ministerio de Transporte, tasa RUNT $2.400';

export type SoatYearKey = '2026' | '2027';
export type SoatYearStatus = 'vigente' | 'proyecto';
export type SoatVehicleKind = 'moto' | 'ciclomotor' | 'motocarro';
export type SoatCategoryId =
  | 'ciclomotor'
  | 'moto-menos-100'
  | 'moto-100-200'
  | 'moto-mas-200'
  | 'motocarro'
  | 'motocarro-5';

export interface SoatTariff {
  categoryId: SoatCategoryId;
  label: string;
  shortLabel: string;
  prima: number;
  adres: number;
  runt: number;
  total: number;
}

export interface SoatYearTable {
  year: SoatYearKey;
  status: SoatYearStatus;
  label: string;
  runt: number;
  runtConfirmed: boolean;
  source: string;
  rows: readonly SoatTariff[];
}

export interface SoatMotoInput {
  kind: SoatVehicleKind;
  cilindrajeRaw?: string;
  year?: SoatYearKey;
}

export interface SoatMotoOk {
  ok: true;
  year: SoatYearKey;
  status: SoatYearStatus;
  kind: SoatVehicleKind;
  categoryId: SoatCategoryId;
  categoryLabel: string;
  cilindraje: number | null;
  prima: number;
  adres: number;
  runt: number;
  total: number;
  officialTotal: boolean;
  note: string;
}

export interface SoatMotoErr {
  ok: false;
  error: 'cilindraje' | 'kind';
  message: string;
}

export type SoatMotoResult = SoatMotoOk | SoatMotoErr;

/** Contribución ADRES: 52% de la prima, bajada a la centena, como en la tabla comercial. */
export function adresFromPrima(prima: number): number {
  return Math.floor((prima * SOAT_ADRES_RATE) / 100) * 100;
}

function tariff(
  categoryId: SoatCategoryId,
  label: string,
  shortLabel: string,
  prima: number,
  adres: number,
  runt: number,
): SoatTariff {
  return {
    categoryId,
    label,
    shortLabel,
    prima,
    adres,
    runt,
    total: prima + adres + runt,
  };
}

function projectTariff(
  categoryId: SoatCategoryId,
  label: string,
  shortLabel: string,
  prima: number,
  runt: number,
): SoatTariff {
  return tariff(categoryId, label, shortLabel, prima, adresFromPrima(prima), runt);
}

const ROWS_2026: readonly SoatTariff[] = [
  tariff('ciclomotor', 'Ciclomotor (hasta 50 cc o 4 kW)', 'Ciclomotor', 80100, 41600, SOAT_RUNT_2026),
  tariff('moto-menos-100', 'Moto de menos de 100 cc', 'Menos de 100 cc', 167000, 86800, SOAT_RUNT_2026),
  tariff('moto-100-200', 'Moto de 100 a 200 cc', '100 a 200 cc', 224300, 116600, SOAT_RUNT_2026),
  tariff('moto-mas-200', 'Moto de más de 200 cc', 'Más de 200 cc', 499400, 259600, SOAT_RUNT_2026),
  tariff(
    'motocarro',
    'Motocarro, tricimoto o cuadriciclo',
    'Motocarro',
    253000,
    131500,
    SOAT_RUNT_2026,
  ),
  tariff('motocarro-5', 'Motocarro de 5 pasajeros', 'Motocarro 5 pasajeros', 253000, 131500, SOAT_RUNT_2026),
];

const RUNT_2027_ESTIMADO = SOAT_RUNT_2026;

const ROWS_2027: readonly SoatTariff[] = [
  projectTariff('ciclomotor', 'Ciclomotor (hasta 50 cc o 4 kW)', 'Ciclomotor', 85100, RUNT_2027_ESTIMADO),
  projectTariff('moto-menos-100', 'Moto de menos de 100 cc', 'Menos de 100 cc', 177500, RUNT_2027_ESTIMADO),
  projectTariff('moto-100-200', 'Moto de 100 a 200 cc', '100 a 200 cc', 238400, RUNT_2027_ESTIMADO),
  projectTariff('moto-mas-200', 'Moto de más de 200 cc', 'Más de 200 cc', 516600, RUNT_2027_ESTIMADO),
  projectTariff(
    'motocarro',
    'Motocarro, tricimoto o cuadriciclo',
    'Motocarro',
    268900,
    RUNT_2027_ESTIMADO,
  ),
  projectTariff(
    'motocarro-5',
    'Motocarro de 5 pasajeros',
    'Motocarro 5 pasajeros',
    268900,
    RUNT_2027_ESTIMADO,
  ),
];

export const SOAT_YEARS: readonly SoatYearTable[] = [
  {
    year: '2026',
    status: 'vigente',
    label: '2026, tarifa vigente',
    runt: SOAT_RUNT_2026,
    runtConfirmed: true,
    source: SOAT_SOURCE_2026,
    rows: ROWS_2026,
  },
  {
    year: '2027',
    status: 'proyecto',
    label: '2027, proyecto',
    runt: RUNT_2027_ESTIMADO,
    runtConfirmed: false,
    source: SOAT_SOURCE_2027,
    rows: ROWS_2027,
  },
];

export function getSoatYear(year: SoatYearKey = SOAT_DEFAULT_YEAR): SoatYearTable {
  return SOAT_YEARS.find((item) => item.year === year) ?? SOAT_YEARS[0];
}

export function getSoatTariff(
  categoryId: SoatCategoryId,
  year: SoatYearKey = SOAT_DEFAULT_YEAR,
): SoatTariff {
  const table = getSoatYear(year);
  const row = table.rows.find((item) => item.categoryId === categoryId);
  if (!row) {
    throw new Error(`Categoría SOAT desconocida: ${categoryId}`);
  }
  return row;
}

/** Acepta 149, 149,5, 149.5 o 149 cc. Null si no sirve. */
export function parseCilindraje(raw: string): number | null {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/c\.?\s*c\.?/g, '')
    .replace(/\s/g, '')
    .replace(',', '.');
  if (!cleaned) return null;
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return null;
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value <= 0 || value > 3000) return null;
  return value;
}

export function categoryFromCilindraje(cc: number): SoatCategoryId {
  if (cc < 100) return 'moto-menos-100';
  if (cc <= 200) return 'moto-100-200';
  return 'moto-mas-200';
}

function categoryForKind(
  kind: SoatVehicleKind,
  cilindraje: number | null,
): SoatCategoryId | null {
  if (kind === 'ciclomotor') return 'ciclomotor';
  if (kind === 'motocarro') return 'motocarro';
  if (kind === 'moto' && cilindraje != null) return categoryFromCilindraje(cilindraje);
  return null;
}

function noteFor(result: {
  year: SoatYearKey;
  kind: SoatVehicleKind;
  cilindraje: number | null;
}): string {
  if (result.year === '2027') {
    return 'Estimación con la prima del proyecto 2027, el 52% de ADRES y la tasa RUNT de 2026. Todavía no es el precio oficial.';
  }
  if (result.kind === 'ciclomotor') {
    return 'Vale si el ciclomotor no pasa de 50 cc ni de 4 kW. Si es más potente, se cobra como moto.';
  }
  if (result.kind === 'motocarro') {
    return 'Motocarro, tricimoto, cuadriciclo y motocarro de 5 pasajeros pagan esta misma tarifa.';
  }
  if (result.cilindraje != null && result.cilindraje <= 50) {
    return 'Si en la tarjeta dice ciclomotor, elige Ciclomotor. Una moto de este cilindraje queda en menos de 100 cc.';
  }
  return 'El cilindraje que cuenta es el de la tarjeta de propiedad.';
}

export function calculateSoatMoto(input: SoatMotoInput): SoatMotoResult {
  const year = input.year ?? SOAT_DEFAULT_YEAR;
  const kind = input.kind;
  if (kind !== 'moto' && kind !== 'ciclomotor' && kind !== 'motocarro') {
    return { ok: false, error: 'kind', message: 'Elige moto, ciclomotor o motocarro.' };
  }

  let cilindraje: number | null = null;
  if (kind === 'moto') {
    cilindraje = parseCilindraje(input.cilindrajeRaw ?? '');
    if (cilindraje == null) {
      return {
        ok: false,
        error: 'cilindraje',
        message: 'Escribe el cilindraje que aparece en la tarjeta de propiedad.',
      };
    }
  }

  const categoryId = categoryForKind(kind, cilindraje);
  if (!categoryId) {
    return {
      ok: false,
      error: 'cilindraje',
      message: 'Escribe el cilindraje que aparece en la tarjeta de propiedad.',
    };
  }

  const table = getSoatYear(year);
  const row = getSoatTariff(categoryId, year);

  return {
    ok: true,
    year,
    status: table.status,
    kind,
    categoryId,
    categoryLabel: row.label,
    cilindraje,
    prima: row.prima,
    adres: row.adres,
    runt: row.runt,
    total: row.total,
    officialTotal: table.status === 'vigente',
    note: noteFor({ year, kind, cilindraje }),
  };
}

export function formatSoatBreakdown(result: SoatMotoOk): string {
  return `Prima ${formatPesos(result.prima)} + ADRES ${formatPesos(result.adres)} + RUNT ${formatPesos(result.runt)}`;
}

export { formatPesos };
