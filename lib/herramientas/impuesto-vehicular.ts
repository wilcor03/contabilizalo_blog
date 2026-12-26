/**
 * Consulta del impuesto vehicular por ciudad o departamento.
 * Sin React, sin window, sin fetch.
 */

import {
  IMPUESTO_VEHICULAR_FICHAS,
  type ImpuestoVehicularFicha,
} from './impuesto-vehicular-data';

export {
  IMPUESTO_VEHICULAR_FICHAS,
  IMPUESTO_VEHICULAR_HREF,
  IMPUESTO_VEHICULAR_REVIEWED_AT,
  IMPUESTO_VEHICULAR_VIGENCIA,
  type ImpuestoVehicularEstado,
  type ImpuestoVehicularFicha,
  type ImpuestoVehicularTipo,
} from './impuesto-vehicular-data';

export function normalizeLugar(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function keysOf(ficha: ImpuestoVehicularFicha): string[] {
  return [ficha.id, ficha.nombre, ...ficha.alias, ...ficha.ciudades].map(normalizeLugar);
}

export type LugarMatch =
  | { kind: 'empty' }
  | { kind: 'one'; ficha: ImpuestoVehicularFicha }
  | { kind: 'many'; fichas: ImpuestoVehicularFicha[] }
  | { kind: 'none' };

export function resolveLugar(raw: string): LugarMatch {
  const query = normalizeLugar(raw);
  if (!query) return { kind: 'empty' };

  const exact = IMPUESTO_VEHICULAR_FICHAS.filter((ficha) => keysOf(ficha).includes(query));
  if (exact.length === 1) return { kind: 'one', ficha: exact[0] };
  if (exact.length > 1) return { kind: 'many', fichas: exact };

  if (query.length < 4) return { kind: 'none' };

  const partial = IMPUESTO_VEHICULAR_FICHAS.filter((ficha) =>
    keysOf(ficha).some((key) => key.startsWith(query) || key.includes(` ${query}`)),
  );
  if (partial.length === 1) return { kind: 'one', ficha: partial[0] };
  if (partial.length > 1) return { kind: 'many', fichas: partial };
  return { kind: 'none' };
}

export function fichaSharePath(fichaId: string): string {
  return `/herramientas/impuesto-vehicular?lugar=${encodeURIComponent(fichaId)}#${fichaId}`;
}
