/**
 * Dígito de verificación del NIT (Colombia) — núcleo puro (web + móvil).
 * Sin React, sin DOM, sin fetch. Algoritmo DIAN (pesos + módulo 11).
 *
 * Pesos (derecha → izquierda): 3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71.
 */

export const NIT_DV_WEIGHTS = [
  3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71,
] as const;

export interface NitDvStep {
  digit: string;
  weight: number;
  product: number;
}

export interface NitDvExplain {
  dv: number;
  steps: NitDvStep[];
  sum: number;
  rem: number;
}

/** Resultado listo para UI web o app móvil. */
export interface NitDvSuccess {
  ok: true;
  inputDigits: string;
  dv: number;
  formatted: string;
  explain: NitDvExplain;
  /** DV que venía después del guion, si la persona pegó el NIT completo. */
  typedDv?: number;
  matchesTypedDv?: boolean;
}

export interface NitDvFailure {
  ok: false;
  error: 'empty' | 'too_short' | 'too_long' | 'invalid';
  message: string;
}

export type NitDvResult = NitDvSuccess | NitDvFailure;

export function stripNitInput(raw: string): string {
  return String(raw || '').replace(/\D/g, '');
}

export function isValidNitBody(digits: string): boolean {
  return /^[0-9]{5,15}$/.test(digits);
}

/** Calcula el DV (0–9). `nitBody` = NIT sin dígito de verificación. */
export function computeNitCheckDigit(nitBody: string): number | null {
  const n = stripNitInput(nitBody);
  if (!isValidNitBody(n)) return null;

  let sum = 0;
  const len = n.length;
  for (let i = 0; i < len; i++) {
    const digit = Number(n[i]);
    const weight = NIT_DV_WEIGHTS[len - i - 1];
    if (weight == null) return null;
    sum += digit * weight;
  }

  const rem = sum % 11;
  return rem > 1 ? 11 - rem : rem;
}

export function formatNitWithDv(nitBody: string, dv: number): string {
  const n = stripNitInput(nitBody);
  return `${n}-${dv}`;
}

export function explainNitCheckDigit(nitBody: string): NitDvExplain | null {
  const n = stripNitInput(nitBody);
  const dv = computeNitCheckDigit(n);
  if (dv == null) return null;

  const steps: NitDvStep[] = [];
  let sum = 0;
  const len = n.length;
  for (let i = 0; i < len; i++) {
    const digit = n[i]!;
    const weight = NIT_DV_WEIGHTS[len - i - 1]!;
    const product = Number(digit) * weight;
    sum += product;
    steps.push({ digit, weight, product });
  }
  const rem = sum % 11;
  return { dv, steps, sum, rem };
}

/**
 * API única para web y móvil: limpia input → valida → DV + explicación.
 * Homologar en RN/Flutter llamando solo esta función (o las puras de arriba).
 */
export function calculateNitDv(raw: string): NitDvResult {
  const trimmed = String(raw || '').trim();
  const withDv = trimmed.match(/^(.*)-(\d)\s*$/);
  const inputDigits = stripNitInput(withDv ? withDv[1] : raw);
  const typedDv = withDv ? Number(withDv[2]) : undefined;
  if (!inputDigits) {
    return {
      ok: false,
      error: 'empty',
      message: 'Introduce tu cédula o NIT sin el dígito de verificación.',
    };
  }
  if (inputDigits.length < 5) {
    return { ok: false, error: 'too_short', message: 'Usa al menos 5 dígitos (sin el DV).' };
  }
  if (inputDigits.length > 15) {
    return { ok: false, error: 'too_long', message: 'Máximo 15 dígitos (sin el DV).' };
  }
  const explain = explainNitCheckDigit(inputDigits);
  if (!explain) {
    return { ok: false, error: 'invalid', message: 'Revisa que solo haya números válidos.' };
  }
  return {
    ok: true,
    inputDigits,
    dv: explain.dv,
    formatted: formatNitWithDv(inputDigits, explain.dv),
    explain,
    typedDv,
    matchesTypedDv: typedDv == null ? undefined : typedDv === explain.dv,
  };
}
