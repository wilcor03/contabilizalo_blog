/**
 * Indicadores laborales / parafiscales de consulta (pocket).
 * Cifras curadas a mano — revisar al cambiar de año o por decreto.
 * Fuente de verdad alineada a plantilla nómina v2 (scripts/build-nomina-v2.py).
 */

export type IndicatorStatus = 'vigente' | 'anunciado' | 'proyectado' | 'pendiente';

export interface MoneyIndicator {
  id: string;
  label: string;
  year: number;
  amount: number | null;
  unit: 'COP' | 'UVT';
  status: IndicatorStatus;
  note?: string;
  source?: string;
}

export interface RateIndicator {
  id: string;
  label: string;
  rate: number;
  base: string;
  who: 'trabajador' | 'empleador' | 'ambos';
  note?: string;
}

export interface ProvisionRate {
  id: string;
  label: string;
  rate: number;
  baseNote: string;
}

/** Revisión documental de estas cifras. */
export const LABOR_REVIEWED_AT = '2026-12-15';

/** SMMLV y auxilio 2025 (referencia comparativa). */
export const SMMLV_2025 = 1_423_500;
export const AUXILIO_2025 = 200_000;

/** SMMLV 2026 — Decretos 1469/2025 y 0159/2026 (transitorio hasta sentencia). */
export const SMMLV_2026 = 1_750_905;
export const AUXILIO_2026 = 249_095;

/**
 * SMMLV 2027 — acuerdo de concertación anunciado el 15-dic-2026
 * (Ministra del Trabajo Natalia López Fuentes). Pendiente decreto en Diario Oficial.
 */
export const SMMLV_2027 = 1_927_746;
export const AUXILIO_2027 = 294_254;
/** Variación nominal anunciada vs. 2026. */
export const SMMLV_2027_PCT = 0.101;
export const AUXILIO_2027_PCT = 0.1813;
/** SMMLV + auxilio cuando el trabajador tiene derecho al auxilio. */
export const SMMLV_2027_CON_AUXILIO = SMMLV_2027 + AUXILIO_2027;

/** UVT 2026 vigente (Res. DIAN 000238/2025). */
export const UVT_2026 = 52_374;

/**
 * UVT 2027 — proyecto DIAN 25-nov-2026 ($55.673, IPC clase media +6,30%).
 * Consulta pública cerró 4-dic-2026. Al 15-dic-2026 NO hay resolución definitiva
 * en Diario Oficial (DIAN aún debe expedirla antes del 1-ene-2027).
 */
export const UVT_2027_PROYECTADA = 55_673;
export const UVT_2027_STATUS: IndicatorStatus = 'proyectado';
export const UVT_2027_SOURCE =
  'Proyecto resolución DIAN 25-nov-2026 — no definitiva al 2026-12-15';

export function formatPesos(n: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

export function formatPct(rate: number): string {
  const pct = rate * 100;
  const digits = Number.isInteger(pct) ? 0 : 2;
  return `${pct.toLocaleString('es-CO', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}%`;
}

export function moneyIndicators(): MoneyIndicator[] {
  return [
    {
      id: 'smmlv-2026',
      label: 'Salario mínimo (SMMLV)',
      year: 2026,
      amount: SMMLV_2026,
      unit: 'COP',
      status: 'vigente',
      note: 'Incremento 23% frente a 2025. Decreto 0159/2026 lo reiteró de forma transitoria mientras avanza un proceso judicial.',
      source: 'Decretos 1469 de 2025 y 0159 de 2026',
    },
    {
      id: 'auxilio-2026',
      label: 'Auxilio de transporte',
      year: 2026,
      amount: AUXILIO_2026,
      unit: 'COP',
      status: 'vigente',
      note: 'Aplica si el salario es ≤ 2 SMMLV. No es salarial para varios efectos, pero sí entra en base de prima/cesantías.',
      source: 'Decreto 1470 de 2025',
    },
    {
      id: 'smmlv-2025',
      label: 'Salario mínimo (SMMLV)',
      year: 2025,
      amount: SMMLV_2025,
      unit: 'COP',
      status: 'vigente',
      note: 'Referencia del año anterior.',
      source: 'Decreto 1572 de 2024',
    },
    {
      id: 'auxilio-2025',
      label: 'Auxilio de transporte',
      year: 2025,
      amount: AUXILIO_2025,
      unit: 'COP',
      status: 'vigente',
      source: 'Decreto 1573 de 2024',
    },
    {
      id: 'smmlv-2027',
      label: 'Salario mínimo (SMMLV)',
      year: 2027,
      amount: SMMLV_2027,
      unit: 'COP',
      status: 'anunciado',
      note: `+${(SMMLV_2027_PCT * 100).toLocaleString('es-CO', { maximumFractionDigits: 1 })}% vs. 2026. Acuerdo de concertación 15-dic-2026; pendiente decreto en Diario Oficial (vigencia 1-ene-2027).`,
      source: 'Anuncio MinTrabajo / mesa de concertación (15-dic-2026)',
    },
    {
      id: 'auxilio-2027',
      label: 'Auxilio de transporte',
      year: 2027,
      amount: AUXILIO_2027,
      unit: 'COP',
      status: 'anunciado',
      note: `+${(AUXILIO_2027_PCT * 100).toLocaleString('es-CO', { maximumFractionDigits: 2 })}%. Mismo aviso de concertación; formalización por decreto pendiente.`,
      source: 'Anuncio MinTrabajo / mesa de concertación (15-dic-2026)',
    },
    {
      id: 'uvt-2026',
      label: 'UVT',
      year: 2026,
      amount: UVT_2026,
      unit: 'UVT',
      status: 'vigente',
      source: 'Res. DIAN 000238 de 2025',
    },
    {
      id: 'uvt-2027',
      label: 'UVT',
      year: 2027,
      amount: UVT_2027_PROYECTADA,
      unit: 'UVT',
      status: UVT_2027_STATUS,
      note: 'Proyecto DIAN 25-nov-2026; comentarios cerraron 4-dic. Sin resolución definitiva al 15-dic-2026. No uses en declaraciones.',
      source: UVT_2027_SOURCE,
    },
  ];
}

/** Aportes sobre IBC (simplificación pyme — misma línea que nómina v2). */
export function socialSecurityRates(): RateIndicator[] {
  return [
    {
      id: 'salud-trab',
      label: 'Salud',
      rate: 0.04,
      base: 'IBC',
      who: 'trabajador',
    },
    {
      id: 'pension-trab',
      label: 'Pensión',
      rate: 0.04,
      base: 'IBC',
      who: 'trabajador',
    },
    {
      id: 'fsp',
      label: 'Fondo de solidaridad pensional',
      rate: 0.01,
      base: 'IBC',
      who: 'trabajador',
      note: 'Desde 4 SMMLV (simplificado; tramos altos pueden variar).',
    },
    {
      id: 'pension-emp',
      label: 'Pensión',
      rate: 0.12,
      base: 'IBC',
      who: 'empleador',
    },
    {
      id: 'salud-emp',
      label: 'Salud',
      rate: 0.085,
      base: 'IBC',
      who: 'empleador',
      note: '0% si aplica exoneración art. 114-1 ET y salario < 10 SMMLV (típico pyme).',
    },
    {
      id: 'caja',
      label: 'Caja de compensación',
      rate: 0.04,
      base: 'IBC',
      who: 'empleador',
    },
    {
      id: 'sena',
      label: 'SENA',
      rate: 0.02,
      base: 'IBC',
      who: 'empleador',
      note: '0% con exoneración 114-1 cuando corresponde.',
    },
    {
      id: 'icbf',
      label: 'ICBF',
      rate: 0.03,
      base: 'IBC',
      who: 'empleador',
      note: '0% con exoneración 114-1 cuando corresponde.',
    },
  ];
}

export function provisionRates(): ProvisionRate[] {
  return [
    {
      id: 'cesantias',
      label: 'Cesantías',
      rate: 1 / 12,
      baseNote: 'Sobre base con auxilio (+ HE/comisiones en plantilla nómina v2)',
    },
    {
      id: 'intereses-cesantias',
      label: 'Intereses sobre cesantías',
      rate: 0.12,
      baseNote: '≈12% anual sobre cesantías (referencia 1% mensual en plantilla)',
    },
    {
      id: 'prima',
      label: 'Prima de servicios',
      rate: 1 / 12,
      baseNote: 'Sobre base con auxilio',
    },
    {
      id: 'vacaciones',
      label: 'Vacaciones',
      rate: 0.5 / 12,
      baseNote: 'Sobre salario ordinario (sin auxilio) — ≈4,17%',
    },
  ];
}

export function derived2026() {
  return {
    smmlv: SMMLV_2026,
    auxilio: AUXILIO_2026,
    topeAuxilio: SMMLV_2026 * 2,
    topeFsp: SMMLV_2026 * 4,
    topeExoneracion: SMMLV_2026 * 10,
    smmlvDiario: SMMLV_2026 / 30,
    auxilioDiario: AUXILIO_2026 / 30,
  };
}

/** Derivados 2027 sobre cifras anunciadas (aún no decreto). */
export function derived2027() {
  return {
    smmlv: SMMLV_2027,
    auxilio: AUXILIO_2027,
    conAuxilio: SMMLV_2027_CON_AUXILIO,
    deltaSmmlv: SMMLV_2027 - SMMLV_2026,
    deltaAuxilio: AUXILIO_2027 - AUXILIO_2026,
    deltaTotal: SMMLV_2027_CON_AUXILIO - (SMMLV_2026 + AUXILIO_2026),
    topeAuxilio: SMMLV_2027 * 2,
    topeFsp: SMMLV_2027 * 4,
    topeExoneracion: SMMLV_2027 * 10,
    smmlvDiario: SMMLV_2027 / 30,
    auxilioDiario: AUXILIO_2027 / 30,
    pctSmmlv: SMMLV_2027_PCT,
    pctAuxilio: AUXILIO_2027_PCT,
  };
}
