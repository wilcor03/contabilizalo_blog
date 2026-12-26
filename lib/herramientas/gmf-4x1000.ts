/**
 * Calculadora del 4x1000 (GMF). Lógica pura.
 * Tarifa: 4 por mil (art. 872 ET).
 * Exención general: 350 UVT al mes (art. 879 num. 1).
 * Depósito de bajo monto / trámite simplificado: 65 UVT al mes (art. 879 par. 4).
 */

import { UVT_2026, formatPesos } from '@/lib/laborIndicators';

export const GMF_TOOL_HREF = '/herramientas/calculadora-4x1000';
export const GMF_RATE = 0.004;
export const GMF_UVT = UVT_2026;
export const GMF_UVT_YEAR = 2026;
export const GMF_EXEMPT_UVT = 350;
export const GMF_LOW_AMOUNT_UVT = 65;
export const GMF_EXEMPT_PESOS = GMF_EXEMPT_UVT * GMF_UVT;
export const GMF_LOW_AMOUNT_PESOS = GMF_LOW_AMOUNT_UVT * GMF_UVT;

export type GmfAccountKind = 'gravada' | 'ahorros' | 'bajo-monto';

export interface GmfInput {
  amount: number;
  kind: GmfAccountKind;
  /** Retiros del mes que ya cuentan para el tope de esa exención. */
  alreadyMoved: number;
}

export interface GmfResult {
  amount: number;
  exemptCap: number | null;
  exemptUsedBefore: number;
  exemptApplied: number;
  taxable: number;
  tax: number;
  totalDebit: number;
  remainingAfter: number | null;
}

export function gmfCapFor(kind: GmfAccountKind): number | null {
  if (kind === 'ahorros') return GMF_EXEMPT_PESOS;
  if (kind === 'bajo-monto') return GMF_LOW_AMOUNT_PESOS;
  return null;
}

/** 4x1000 redondeado al peso. */
export function gmfTaxOn(taxable: number): number {
  if (taxable <= 0) return 0;
  return Math.round(taxable * GMF_RATE);
}

export function calculateGmf(input: GmfInput): GmfResult {
  const amount = Math.max(0, Math.round(input.amount));
  const already = Math.max(0, Math.round(input.alreadyMoved));
  const cap = gmfCapFor(input.kind);
  if (cap == null) {
    const tax = gmfTaxOn(amount);
    return {
      amount,
      exemptCap: null,
      exemptUsedBefore: 0,
      exemptApplied: 0,
      taxable: amount,
      tax,
      totalDebit: amount + tax,
      remainingAfter: null,
    };
  }
  const remainingBefore = Math.max(0, cap - already);
  const exemptApplied = Math.min(amount, remainingBefore);
  const taxable = amount - exemptApplied;
  const tax = gmfTaxOn(taxable);
  return {
    amount,
    exemptCap: cap,
    exemptUsedBefore: Math.min(already, cap),
    exemptApplied,
    taxable,
    tax,
    totalDebit: amount + tax,
    remainingAfter: Math.max(0, remainingBefore - amount),
  };
}

export function parsePesosInput(raw: string): number | null {
  const cleaned = raw.replace(/[^\d]/g, '').trim();
  if (!cleaned) return null;
  const n = Number(cleaned);
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.round(n);
}

export { formatPesos };
