/**
 * Convertidor UVT ↔ COP — núcleo puro (web + móvil).
 * La UI inyecta la config de años (web: laborIndicators; móvil: JSON embebido / remote config).
 */

export type UvtYearKey = string;

export interface UvtYearOption {
  key: UvtYearKey;
  label: string;
  value: number;
  status: 'vigente' | 'proyectada';
  note?: string;
}

export interface UvtConfig {
  years: readonly UvtYearOption[];
  defaultKey: UvtYearKey;
}

export interface UvtShortcut {
  id: string;
  label: string;
  uvt: number;
  hint: string;
  /** Ruta web opcional; en móvil puede mapearse a deep link. */
  href?: string;
}

export type UvtMode = 'uvt-to-cop' | 'cop-to-uvt';

export interface UvtConvertSuccess {
  ok: true;
  mode: UvtMode;
  input: number;
  uvtValue: number;
  yearKey: UvtYearKey;
  /** Valor convertido (COP si uvt→cop; UVT si cop→uvt). */
  output: number;
}

export interface UvtConvertFailure {
  ok: false;
  error: 'invalid_amount' | 'unknown_year';
  message: string;
}

export type UvtConvertResult = UvtConvertSuccess | UvtConvertFailure;

export function getUvtValue(config: UvtConfig, key: UvtYearKey): number {
  return config.years.find((o) => o.key === key)?.value ?? config.years[0]?.value ?? 0;
}

export function uvtToCop(uvt: number, uvtValue: number): number {
  return uvt * uvtValue;
}

export function copToUvt(cop: number, uvtValue: number): number {
  if (!uvtValue) return 0;
  return cop / uvtValue;
}

/** Parseo amigable es-CO (miles con punto, decimal con coma). */
export function parseUvtAmount(raw: string): number | null {
  let s = raw.trim().replace(/\s/g, '');
  if (!s) return null;
  if (s.includes('.') && s.includes(',')) {
    s = s.replace(/\./g, '').replace(',', '.');
  } else if (s.includes(',')) {
    s = s.replace(',', '.');
  } else if ((s.match(/\./g) || []).length > 1 || /^\d{1,3}(\.\d{3})+$/.test(s)) {
    s = s.replace(/\./g, '');
  }
  const n = Number.parseFloat(s);
  return Number.isFinite(n) ? n : null;
}

export function convertUvt(params: {
  config: UvtConfig;
  yearKey: UvtYearKey;
  mode: UvtMode;
  amountRaw: string;
}): UvtConvertResult {
  const amount = parseUvtAmount(params.amountRaw);
  if (amount == null || amount < 0) {
    return { ok: false, error: 'invalid_amount', message: 'Ingresa un número válido (≥ 0).' };
  }
  const uvtValue = getUvtValue(params.config, params.yearKey);
  if (!uvtValue) {
    return { ok: false, error: 'unknown_year', message: 'Año UVT no configurado.' };
  }
  const output =
    params.mode === 'uvt-to-cop'
      ? uvtToCop(amount, uvtValue)
      : copToUvt(amount, uvtValue);
  return {
    ok: true,
    mode: params.mode,
    input: amount,
    uvtValue,
    yearKey: params.yearKey,
    output,
  };
}

/** Atajos frecuentes (montos en UVT; COP = uvt × valor del año en UI). */
export function defaultUvtShortcuts(): UvtShortcut[] {
  return [
    { id: '1', label: '1 UVT', uvt: 1, hint: 'Unidad básica' },
    {
      id: '10',
      label: 'Sanción mínima (10 UVT)',
      uvt: 10,
      hint: 'Art. 639 ET (aprox.; DIAN redondea)',
    },
    {
      id: '1400',
      label: '1.400 UVT',
      uvt: 1400,
      hint: 'Tope ingresos / compras renta PN',
      href: '/quien-declara-renta-colombia',
    },
    {
      id: '4500',
      label: '4.500 UVT',
      uvt: 4500,
      hint: 'Tope patrimonio bruto renta PN',
      href: '/quien-declara-renta-colombia',
    },
  ];
}
