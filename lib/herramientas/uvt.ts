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

/**
 * Aproximación de valores en pesos según art. 868 del Estatuto Tributario
 * (cuando se expresan cifras en UVT y se llevan a COP).
 * - Hasta $100: al peso más cercano
 * - Hasta $10.000: al múltiplo de $100 más cercano
 * - Más de $10.000: al múltiplo de $1.000 más cercano
 */
export function roundEt868(amountCop: number): number {
  if (!Number.isFinite(amountCop) || amountCop < 0) return 0;
  if (amountCop <= 100) return Math.round(amountCop);
  if (amountCop <= 10_000) return Math.round(amountCop / 100) * 100;
  return Math.round(amountCop / 1_000) * 1_000;
}

/** UVT × valor anual, luego aproximación art. 868. */
export function uvtToCopRounded(uvt: number, uvtValue: number): number {
  return roundEt868(uvtToCop(uvt, uvtValue));
}

export interface UvtEquivalenceRow {
  id: string;
  label: string;
  uvt: number;
  pesos: number;
  note?: string;
  href?: string;
}

/** Equivalencias frecuentes para landings SEO (usar UVT del año vigente). */
export function uvtEquivalences2026(uvtValue: number): UvtEquivalenceRow[] {
  const rows: Omit<UvtEquivalenceRow, 'pesos'>[] = [
    {
      id: 'sancion-10',
      label: 'Sanción mínima',
      uvt: 10,
      note: 'Referencia frecuente (art. 639 ET); confirma el caso concreto.',
    },
    {
      id: 'rete-serv-4',
      label: 'Base mínima retención en servicios',
      uvt: 4,
      note: 'Umbral orientativo en UVT para practicar retención en varios servicios.',
    },
    {
      id: 'rete-comp-27',
      label: 'Base mínima retención en compras',
      uvt: 27,
      note: 'Umbral orientativo en UVT para compras de bienes.',
    },
    {
      id: 'renta-1400',
      label: 'Tope ingresos / compras declarar renta (PN)',
      uvt: 1_400,
      note: 'Año gravable según calendario DIAN; ver guía de quién declara.',
      href: '/quien-declara-renta-colombia',
    },
    {
      id: 'iva-3500',
      label: 'Tope ingresos no responsable de IVA (referencia)',
      uvt: 3_500,
      note: 'Referencia habitual en UVT; verifica el régimen y el año gravable que te aplique.',
    },
    {
      id: 'renta-4500',
      label: 'Tope patrimonio bruto declarar renta (PN)',
      uvt: 4_500,
      note: 'Patrimonio bruto a 31 de diciembre del año gravable.',
      href: '/quien-declara-renta-colombia',
    },
  ];
  return rows.map((r) => ({
    ...r,
    pesos: uvtToCopRounded(r.uvt, uvtValue),
  }));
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
export function defaultUvtShortcuts(yearKey: UvtYearKey = '2026'): UvtShortcut[] {
  const base: UvtShortcut[] = [
    { id: '1', label: '1 UVT', uvt: 1, hint: 'Unidad básica' },
    {
      id: '10',
      label: 'Sanción mínima (10 UVT)',
      uvt: 10,
      hint: 'Art. 639 ET (aprox.; DIAN redondea)',
    },
  ];

  if (yearKey === '2027') {
    return [
      ...base,
      {
        id: '100',
        label: '100 UVT',
        uvt: 100,
        hint: 'Conversión de ejemplo con la UVT 2027',
      },
    ];
  }

  return [
    ...base,
    {
      id: '1400',
      label: '1.400 UVT',
      uvt: 1400,
      hint: 'Tope de ingresos de la declaración que se presenta en 2027',
      href: '/quien-declara-renta-colombia',
    },
    {
      id: '4500',
      label: '4.500 UVT',
      uvt: 4500,
      hint: 'Tope de patrimonio de la declaración que se presenta en 2027',
      href: '/quien-declara-renta-colombia',
    },
  ];
}
