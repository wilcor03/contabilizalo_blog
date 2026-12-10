/**
 * Núcleo puro: consulta PUC comerciantes (Colombia).
 * Sin React / window / fetch — homologable a app móvil.
 *
 * Datos: `puc-data.ts` (export desde Excel v2).
 */

import { PUC_EXPORT_META, PUC_ROW_TUPLES, type PucRowTuple } from './puc-data';

export type PucNature = 'Débito' | 'Crédito' | '';

export type PucLevel =
  | 'CLASE'
  | 'GRUPO'
  | 'CUENTA'
  | 'SUBCUENTA'
  | string;

export interface PucAccount {
  code: string;
  name: string;
  level: PucLevel;
  classId: string;
  nature: PucNature;
  historicInflation: boolean;
  pyme: boolean;
  /** Glosa pedagógica corta (si existe). */
  gloss?: string;
}

export interface PucClassInfo {
  id: string;
  name: string;
  nature: PucNature;
  summary: string;
}

export const PUC_META = {
  ...PUC_EXPORT_META,
  title: 'PUC online Colombia',
  disclaimer:
    'Catálogo tipo PUC comerciantes (Decreto 2650 de 1993), con fines pedagógicos y de consulta. Bajo NIIF (Ley 1314 y normas del CTCP) no hay un único plan de cuentas obligatorio genérico: cada entidad adapta su catálogo a su política contable y supervisor. No sustituye asesoría profesional ni el texto oficial del decreto.',
  downloadPostSlug: 'plan-unico-de-cuentas-puc-excel-gratis',
  downloadCatalogId: 'puc',
} as const;

export const PUC_CLASSES: readonly PucClassInfo[] = [
  {
    id: '1',
    name: 'Activo',
    nature: 'Débito',
    summary:
      'Recursos controlados por la empresa: efectivo, cartera, inventarios, propiedad planta y equipo, entre otros.',
  },
  {
    id: '2',
    name: 'Pasivo',
    nature: 'Crédito',
    summary:
      'Obligaciones con terceros: proveedores, impuestos, nómina, créditos y demás pasivos.',
  },
  {
    id: '3',
    name: 'Patrimonio',
    nature: 'Crédito',
    summary:
      'Capital, reservas, resultados acumulados y demás partidas del patrimonio de los propietarios.',
  },
  {
    id: '4',
    name: 'Ingresos',
    nature: 'Crédito',
    summary:
      'Ingresos operacionales y no operacionales (ventas, servicios, financieros, otros).',
  },
  {
    id: '5',
    name: 'Gastos',
    nature: 'Débito',
    summary:
      'Gastos de administración, ventas, financieros y no operacionales.',
  },
  {
    id: '6',
    name: 'Costos de ventas',
    nature: 'Débito',
    summary: 'Costo de la mercancía o servicio vendido en el período.',
  },
  {
    id: '7',
    name: 'Costos de producción o de operación',
    nature: 'Débito',
    summary:
      'Costos de fabricación u operación (materia prima, mano de obra, CIF) cuando aplica.',
  },
  {
    id: '8',
    name: 'Cuentas de orden deudoras',
    nature: 'Débito',
    summary:
      'Cuentas de control y contingencias (deudoras); no forman parte del balance principal.',
  },
  {
    id: '9',
    name: 'Cuentas de orden acreedoras',
    nature: 'Crédito',
    summary:
      'Contrapartidas y controles de orden acreedoras; uso pedagógico / control interno.',
  },
] as const;

/** Glosas orientativas para cuentas frecuentes (no son el texto oficial del decreto). */
export const PUC_GLOSS: Readonly<Record<string, string>> = {
  '1': 'Clase activo: agrupa los recursos de la entidad.',
  '11': 'Disponible: efectivo y equivalentes de inmediata disponibilidad.',
  '1105': 'Caja: dinero en efectivo en la empresa (caja general / menores).',
  '1110': 'Bancos: saldos en cuentas corrientes o de ahorros.',
  '13': 'Deudores: derechos de cobro (clientes, anticipos, retenidos, etc.).',
  '1305': 'Clientes: cuentas por cobrar por ventas o servicios a crédito.',
  '1330': 'Anticipos y avances: entregas a proveedores o terceros a cruzar.',
  '1355': 'Anticipo de impuestos y contribuciones o saldos a favor.',
  '14': 'Inventarios: mercancías, materias primas, productos en proceso o terminados.',
  '1435': 'Mercancías no fabricadas por la empresa (inventario para la venta).',
  '15': 'Propiedades, planta y equipo: activos tangibles de uso durable.',
  '1592': 'Depreciación acumulada: contrapartida del desgaste de PPE.',
  '2': 'Clase pasivo: obligaciones presentes con terceros.',
  '22': 'Proveedores: cuentas por pagar por compras a crédito.',
  '2205': 'Proveedores nacionales: obligaciones con proveedores del país.',
  '2335': 'Costos y gastos por pagar: obligaciones causadas pendientes de pago.',
  '2365': 'Retención en la fuente: valores retenidos por pagar a la DIAN.',
  '2367': 'Impuesto a las ventas retenido: IVA retenido por pagar (cuando aplica).',
  '2370': 'Retenciones y aportes de nómina: salud, pensión, parafiscales, etc.',
  '2408': 'Impuesto sobre las ventas por pagar (IVA).',
  '2505': 'Obligaciones laborales: salarios, prestaciones y similares.',
  '3': 'Clase patrimonio: inversión de los propietarios y resultados.',
  '3105': 'Capital social: aportes de socios o accionistas.',
  '3605': 'Utilidad del ejercicio: resultado del período (cuando es ganancia).',
  '4': 'Clase ingresos: aumentos de beneficios económicos del período.',
  '4135': 'Comercio al por mayor y al por menor: ingresos por ventas (ejemplo sector).',
  '4175': 'Servicios: ingresos por prestación de servicios.',
  '5': 'Clase gastos: disminuciones de beneficios económicos del período.',
  '5105': 'Gastos de personal: sueldos, prestaciones y aportes a cargo del empleador.',
  '5135': 'Servicios: arriendos, aseo, vigilancia, etc. (gastos).',
  '5195': 'Diversos: gastos varios de administración o ventas.',
  '6': 'Clase costo de ventas: costo asociado a lo vendido.',
  '6135': 'Comercio al por mayor y al por menor: costo de mercancía vendida (ejemplo).',
};

function fromTuple(t: PucRowTuple): PucAccount {
  const [code, name, level, classId, nature, hist, pyme] = t;
  const gloss = PUC_GLOSS[code];
  return {
    code,
    name,
    level,
    classId,
    nature: (nature as PucNature) || '',
    historicInflation: hist === 1,
    pyme: pyme === 1,
    ...(gloss ? { gloss } : {}),
  };
}

let _all: PucAccount[] | null = null;
let _byCode: Map<string, PucAccount> | null = null;

function ensureIndex(): void {
  if (_all && _byCode) return;
  _all = PUC_ROW_TUPLES.map(fromTuple);
  _byCode = new Map(_all.map((a) => [a.code, a]));
}

export function getAllPucAccounts(): readonly PucAccount[] {
  ensureIndex();
  return _all!;
}

export function getPucAccount(codeRaw: string): PucAccount | null {
  const code = String(codeRaw || '')
    .trim()
    .replace(/\s+/g, '');
  if (!code) return null;
  ensureIndex();
  return _byCode!.get(code) ?? null;
}

export function getPucClass(classId: string): PucClassInfo | null {
  return PUC_CLASSES.find((c) => c.id === classId) ?? null;
}

/** Hijos directos: mismo prefijo y un nivel más largo típico (clase→grupo→cuenta→sub). */
export function getPucChildren(parentCode: string, limit = 80): PucAccount[] {
  const parent = getPucAccount(parentCode);
  if (!parent) return [];
  const len = parent.code.length;
  const nextLens =
    len === 1 ? [2] : len === 2 ? [4] : len === 4 ? [6] : len === 6 ? [8, 10] : [];
  if (!nextLens.length) return [];
  ensureIndex();
  const out: PucAccount[] = [];
  for (const a of _all!) {
    if (!a.code.startsWith(parent.code)) continue;
    if (a.code === parent.code) continue;
    if (!nextLens.includes(a.code.length)) continue;
    out.push(a);
    if (out.length >= limit) break;
  }
  return out;
}

export interface SearchPucInput {
  query?: string;
  classId?: string | null;
  /** Solo sugeridas PyME del Excel. */
  pymeOnly?: boolean;
  /** Filtrar por nivel exacto (CLASE, GRUPO, CUENTA, SUBCUENTA…). */
  level?: string | null;
  limit?: number;
}

export interface SearchPucOk {
  ok: true;
  query: string;
  totalMatched: number;
  results: PucAccount[];
  truncated: boolean;
}

export interface SearchPucErr {
  ok: false;
  error: 'empty';
  message: string;
}

export type SearchPucResult = SearchPucOk | SearchPucErr;

function normalizeQuery(q: string): string {
  return q
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Busca por código (prefijo o exacto) o por nombre.
 * Sin query pero con filtros → lista filtrada (útil para explorar por clase).
 */
export function searchPuc(input: SearchPucInput = {}): SearchPucResult {
  ensureIndex();
  const limit = Math.min(Math.max(input.limit ?? 40, 1), 100);
  const qRaw = String(input.query ?? '').trim();
  const q = normalizeQuery(qRaw);
  const classId = input.classId ? String(input.classId) : null;
  const level = input.level ? String(input.level).toUpperCase() : null;
  const pymeOnly = Boolean(input.pymeOnly);

  const digitsOnly = qRaw.replace(/\D/g, '');
  const looksLikeCode = digitsOnly.length > 0 && digitsOnly === qRaw.replace(/\s/g, '');

  const matched: PucAccount[] = [];
  for (const a of _all!) {
    if (classId && a.classId !== classId) continue;
    if (level && a.level.toUpperCase() !== level) continue;
    if (pymeOnly && !a.pyme) continue;

    if (q) {
      if (looksLikeCode) {
        if (!a.code.startsWith(digitsOnly)) continue;
      } else {
        const nameN = normalizeQuery(a.name);
        if (!nameN.includes(q) && !a.code.includes(qRaw.replace(/\s/g, ''))) continue;
      }
    }

    matched.push(a);
  }

  // Prioridad: match exacto de código → prefijo más corto → pyme → cuentas 4 dígitos
  matched.sort((a, b) => {
    if (looksLikeCode && digitsOnly) {
      const ae = a.code === digitsOnly ? 0 : 1;
      const be = b.code === digitsOnly ? 0 : 1;
      if (ae !== be) return ae - be;
      if (a.code.length !== b.code.length) return a.code.length - b.code.length;
    }
    if (a.pyme !== b.pyme) return a.pyme ? -1 : 1;
    const al = a.level === 'CUENTA' ? 0 : a.level === 'GRUPO' ? 1 : 2;
    const bl = b.level === 'CUENTA' ? 0 : b.level === 'GRUPO' ? 1 : 2;
    if (al !== bl) return al - bl;
    return a.code.localeCompare(b.code, 'es', { numeric: true });
  });

  if (!q && !classId && !level && !pymeOnly) {
    return {
      ok: false,
      error: 'empty',
      message: 'Escribe un código o nombre, o elige una clase para explorar.',
    };
  }

  return {
    ok: true,
    query: qRaw,
    totalMatched: matched.length,
    results: matched.slice(0, limit),
    truncated: matched.length > limit,
  };
}

/** Códigos destacados en la landing (intención de búsqueda frecuente). */
export const PUC_FEATURED_CODES = [
  '1105',
  '1110',
  '1305',
  '1435',
  '2205',
  '2365',
  '2408',
  '4135',
  '5105',
  '6135',
] as const;

export function getFeaturedPucAccounts(): PucAccount[] {
  return PUC_FEATURED_CODES.map((c) => getPucAccount(c)).filter(
    (a): a is PucAccount => Boolean(a)
  );
}
