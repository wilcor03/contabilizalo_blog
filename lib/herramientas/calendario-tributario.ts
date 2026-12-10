/**
 * Calendario tributario DIAN — núcleo puro (web + móvil).
 * Entrada: NIT + perfiles de obligación → vencimientos por último dígito.
 */

import { stripNitInput } from '@/lib/herramientas/nit-dv';
import {
  CALENDARIO_META,
  OBLIGATIONS_2026,
  TAXPAYER_PROFILES,
  type ObligationDef,
  type ObligationKind,
  type DigitDayRow,
} from '@/lib/herramientas/calendario-tributario-data';

export type { ObligationKind, ObligationDef };
export { CALENDARIO_META, TAXPAYER_PROFILES };

export interface CalendarDeadline {
  id: string;
  tax: string;
  periodLabel: string;
  kind: ObligationKind;
  /** Fecha de vencimiento YYYY-MM-DD */
  dueDate: string;
  lastDigit: number;
  day: number;
}

export interface CalendarQuerySuccess {
  ok: true;
  nitDigits: string;
  lastDigit: number;
  profiles: ObligationKind[];
  deadlines: CalendarDeadline[];
  upcoming: CalendarDeadline[];
  past: CalendarDeadline[];
  meta: typeof CALENDARIO_META;
}

export interface CalendarQueryFailure {
  ok: false;
  error: 'empty' | 'invalid_nit' | 'no_profiles';
  message: string;
}

export type CalendarQueryResult = CalendarQuerySuccess | CalendarQueryFailure;

function dayForDigit(days: DigitDayRow, lastDigit: number): number {
  // days[0]=dígito1 … days[8]=dígito9, days[9]=dígito0
  const idx = lastDigit === 0 ? 9 : lastDigit - 1;
  return days[idx]!;
}

function toIso(year: number, month: number, day: number): string {
  const mm = String(month).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
}

/** Último dígito del NIT sin DV (solo el cuerpo numérico). */
export function nitLastDigit(nitBody: string): number | null {
  const n = stripNitInput(nitBody);
  if (!/^[0-9]{5,15}$/.test(n)) return null;
  return Number(n[n.length - 1]);
}

export function resolveDeadline(
  row: ObligationDef,
  lastDigit: number
): CalendarDeadline {
  const day = dayForDigit(row.days, lastDigit);
  const year = row.yearOffset === 1 ? row.year : row.year;
  // year already set correctly in data for 2027 rows
  return {
    id: row.id,
    tax: row.tax,
    periodLabel: row.periodLabel,
    kind: row.kind,
    dueDate: toIso(year, row.month, day),
    lastDigit,
    day,
  };
}

export function queryCalendar(params: {
  nitRaw: string;
  profiles: ObligationKind[];
  /** ISO date “hoy” (inyectable para tests / móvil). */
  asOf?: string;
  obligations?: readonly ObligationDef[];
}): CalendarQueryResult {
  const nitDigits = stripNitInput(params.nitRaw);
  if (!nitDigits) {
    return {
      ok: false,
      error: 'empty',
      message: 'Introduce tu NIT sin el dígito de verificación.',
    };
  }
  const lastDigit = nitLastDigit(nitDigits);
  if (lastDigit == null) {
    return {
      ok: false,
      error: 'invalid_nit',
      message: 'Usa entre 5 y 15 dígitos (NIT o cédula sin DV).',
    };
  }
  if (!params.profiles.length) {
    return {
      ok: false,
      error: 'no_profiles',
      message: 'Marca al menos un tipo de obligación que te aplique (según tu RUT).',
    };
  }

  const profileSet = new Set(params.profiles);
  const source = params.obligations ?? OBLIGATIONS_2026;
  const deadlines = source
    .filter((row) => profileSet.has(row.kind))
    .map((row) => resolveDeadline(row, lastDigit))
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  const asOf = (params.asOf || new Date().toISOString().slice(0, 10)).slice(0, 10);
  const upcoming = deadlines.filter((d) => d.dueDate >= asOf);
  const past = deadlines.filter((d) => d.dueDate < asOf);

  return {
    ok: true,
    nitDigits,
    lastDigit,
    profiles: params.profiles,
    deadlines,
    upcoming,
    past,
    meta: CALENDARIO_META,
  };
}

export function defaultProfiles(): ObligationKind[] {
  return TAXPAYER_PROFILES.filter((p) => p.defaultOn).map((p) => p.id);
}

export function formatDueDateEs(iso: string): string {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('es-CO', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
