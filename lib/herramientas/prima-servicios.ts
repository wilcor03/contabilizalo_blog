/**
 * Lógica pura — calculadora de prima de servicios (Colombia).
 * Fórmula habitual: base × días computables ÷ 360 (CST art. 306 / práctica laboral).
 */

import {
  AUXILIO_2026,
  SMMLV_2026,
  calcularPrima,
  formatPesos,
} from '@/lib/laborIndicators';

export const PRIMA_SEMESTER_DAYS = 180;
export const PRIMA_ARTICLE_HREF = '/prima-servicios-diciembre-2026';
export const PRIMA_TOOL_HREF = '/herramientas/calculadora-prima-servicios';

/** Tope habitual auxilio: ≤ 2 SMMLV (año de referencia de la tool = 2026 vigente). */
export const PRIMA_AUXILIO_TOPE = SMMLV_2026 * 2;
export const PRIMA_DEFAULT_SALARIO = SMMLV_2026;
export const PRIMA_DEFAULT_AUXILIO = AUXILIO_2026;

export const PRIMA_PLAZO_JUNIO = '30 de junio';
export const PRIMA_PLAZO_DICIEMBRE = '20 de diciembre';

export interface PrimaInput {
  salarioMensual: number;
  incluirAuxilio: boolean;
  auxilioMonto: number;
  diasComputables: number;
}

export interface PrimaResult {
  base: number;
  dias: number;
  prima: number;
  auxilioAplicado: number;
}

/** Parsea pesos con puntos/comas/espacios; null si inválido. */
export function parsePesosInput(raw: string): number | null {
  const cleaned = raw.replace(/[^\d]/g, '').trim();
  if (!cleaned) return null;
  const n = Number(cleaned);
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.round(n);
}

export function parseDiasInput(raw: string): number | null {
  const cleaned = raw.replace(/[^\d]/g, '').trim();
  if (!cleaned) return null;
  const n = Number(cleaned);
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.min(360, Math.round(n));
}

export function resolvePrimaBase(
  salarioMensual: number,
  incluirAuxilio: boolean,
  auxilioMonto: number,
): { base: number; auxilioAplicado: number } {
  const auxilioAplicado =
    incluirAuxilio && auxilioMonto > 0 ? Math.round(auxilioMonto) : 0;
  return {
    base: Math.round(salarioMensual) + auxilioAplicado,
    auxilioAplicado,
  };
}

export function estimatePrima(input: PrimaInput): PrimaResult | null {
  if (
    !Number.isFinite(input.salarioMensual) ||
    input.salarioMensual < 0 ||
    !Number.isFinite(input.diasComputables) ||
    input.diasComputables < 0
  ) {
    return null;
  }
  const { base, auxilioAplicado } = resolvePrimaBase(
    input.salarioMensual,
    input.incluirAuxilio,
    input.auxilioMonto,
  );
  const dias = Math.min(360, Math.max(0, Math.round(input.diasComputables)));
  return {
    base,
    dias,
    prima: calcularPrima(base, dias),
    auxilioAplicado,
  };
}

export function formatPrimaBreakdown(result: PrimaResult): string {
  return `${formatPesos(result.base)} × ${result.dias} ÷ 360`;
}

export { calcularPrima, formatPesos, SMMLV_2026, AUXILIO_2026 };
