/**
 * Vencimientos DIAN 2026 curados desde el Calendario Tributario oficial.
 * Fuente: https://www.dian.gov.co/Calendarios/Calendario_Tributario_2026.pdf
 * Decreto 2229 de 2023 (plazos por último dígito del NIT sin DV).
 *
 * days: [dígito1, dígito2, …, dígito9, dígito0] = día del mes de vencimiento.
 */

export const CALENDARIO_META = {
  year: 2026,
  reviewedAt: '2026-12-09',
  sourceLabel: 'Calendario Tributario DIAN 2026 (PDF oficial)',
  sourceUrl: 'https://www.dian.gov.co/Calendarios/Calendario_Tributario_2026.pdf',
  portalUrl: 'https://www.dian.gov.co/Paginas/CalendarioTributario.aspx',
  decreeNote: 'Plazos según Decreto 2229 de 2023 / Decreto 1625 de 2016 y modificaciones.',
} as const;

/** Orden fijo: dígitos 1,2,3,4,5,6,7,8,9,0 */
export type DigitDayRow = readonly [
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
];

export type ObligationKind =
  | 'retencion'
  | 'iva_bimestral'
  | 'iva_cuatrimestral'
  | 'renta_gc'
  | 'renta_pj';

export interface ObligationDef {
  id: string;
  kind: ObligationKind;
  tax: string;
  periodLabel: string;
  year: number;
  month: number; // mes de vencimiento 1-12
  days: DigitDayRow;
  /** Si el vencimiento cae en enero del año siguiente al calendario base. */
  yearOffset?: 0 | 1;
}

/** Perfiles que el usuario marca (qué le aplica según su RUT). */
export interface TaxpayerProfileOption {
  id: ObligationKind;
  label: string;
  hint: string;
  defaultOn?: boolean;
}

export const TAXPAYER_PROFILES: readonly TaxpayerProfileOption[] = [
  {
    id: 'retencion',
    label: 'Agente de retención / autorretenedor',
    hint: 'Declaración mensual de retención en la fuente',
    defaultOn: true,
  },
  {
    id: 'iva_bimestral',
    label: 'IVA bimestral',
    hint: 'Grandes contribuyentes o ingresos ≥ 92.000 UVT (año anterior)',
    defaultOn: false,
  },
  {
    id: 'iva_cuatrimestral',
    label: 'IVA cuatrimestral',
    hint: 'Responsables de IVA con ingresos menores a 92.000 UVT',
    defaultOn: true,
  },
  {
    id: 'renta_pj',
    label: 'Renta — persona jurídica',
    hint: 'Declaración y cuotas (no gran contribuyente)',
    defaultOn: true,
  },
  {
    id: 'renta_gc',
    label: 'Renta — gran contribuyente',
    hint: 'Solo si la DIAN te calificó como gran contribuyente',
    defaultOn: false,
  },
] as const;

function o(
  id: string,
  kind: ObligationKind,
  tax: string,
  periodLabel: string,
  year: number,
  month: number,
  days: DigitDayRow,
  yearOffset: 0 | 1 = 0
): ObligationDef {
  return { id, kind, tax, periodLabel, year, month, days, yearOffset };
}

/**
 * Filas principales 2026 (nacionales). No incluye ICA distrital ni renta PN por rangos de 2 dígitos
 * (ver PDF DIAN). Consumo sigue fechas de IVA bimestral según el mismo PDF.
 */
export const OBLIGATIONS_2026: readonly ObligationDef[] = [
  // —— Retención en la fuente (periodo → mes de vencimiento) ——
  o('ret-ene', 'retencion', 'Retención en la fuente', 'Periodo enero 2026', 2026, 2, [10, 11, 12, 13, 16, 17, 18, 19, 20, 23]),
  o('ret-feb', 'retencion', 'Retención en la fuente', 'Periodo febrero 2026', 2026, 3, [10, 11, 12, 13, 16, 17, 18, 19, 20, 24]),
  o('ret-mar', 'retencion', 'Retención en la fuente', 'Periodo marzo 2026', 2026, 4, [13, 14, 15, 16, 20, 21, 22, 23, 24, 27]),
  o('ret-abr', 'retencion', 'Retención en la fuente', 'Periodo abril 2026', 2026, 5, [12, 13, 14, 15, 19, 20, 21, 22, 25, 26]),
  o('ret-may', 'retencion', 'Retención en la fuente', 'Periodo mayo 2026', 2026, 6, [10, 11, 12, 16, 17, 18, 19, 22, 23, 24]),
  o('ret-jun', 'retencion', 'Retención en la fuente', 'Periodo junio 2026', 2026, 7, [9, 10, 14, 15, 16, 17, 21, 22, 23, 24]),
  o('ret-jul', 'retencion', 'Retención en la fuente', 'Periodo julio 2026', 2026, 8, [12, 13, 14, 18, 19, 20, 21, 24, 25, 26]),
  o('ret-ago', 'retencion', 'Retención en la fuente', 'Periodo agosto 2026', 2026, 9, [9, 10, 11, 14, 15, 16, 17, 18, 21, 22]),
  o('ret-sep', 'retencion', 'Retención en la fuente', 'Periodo septiembre 2026', 2026, 10, [9, 13, 14, 15, 16, 19, 20, 21, 22, 23]),
  o('ret-oct', 'retencion', 'Retención en la fuente', 'Periodo octubre 2026', 2026, 11, [11, 12, 13, 17, 18, 19, 20, 23, 24, 25]),
  o('ret-nov', 'retencion', 'Retención en la fuente', 'Periodo noviembre 2026', 2026, 12, [10, 11, 14, 15, 16, 17, 18, 21, 22, 23]),
  o('ret-dic', 'retencion', 'Retención en la fuente', 'Periodo diciembre 2026', 2027, 1, [13, 14, 15, 18, 19, 20, 21, 22, 25, 26], 1),

  // —— IVA bimestral ——
  o('iva-b-ef', 'iva_bimestral', 'IVA bimestral', 'Enero – febrero 2026', 2026, 3, [10, 11, 12, 13, 16, 17, 18, 19, 20, 24]),
  o('iva-b-ma', 'iva_bimestral', 'IVA bimestral', 'Marzo – abril 2026', 2026, 5, [12, 13, 14, 15, 19, 20, 21, 22, 25, 26]),
  o('iva-b-mj', 'iva_bimestral', 'IVA bimestral', 'Mayo – junio 2026', 2026, 7, [9, 10, 14, 15, 16, 17, 21, 22, 23, 24]),
  o('iva-b-ja', 'iva_bimestral', 'IVA bimestral', 'Julio – agosto 2026', 2026, 9, [9, 10, 11, 14, 15, 16, 17, 18, 21, 22]),
  o('iva-b-so', 'iva_bimestral', 'IVA bimestral', 'Septiembre – octubre 2026', 2026, 11, [11, 12, 13, 17, 18, 19, 20, 23, 24, 25]),
  o('iva-b-nd', 'iva_bimestral', 'IVA bimestral', 'Noviembre – diciembre 2026', 2027, 1, [13, 14, 15, 18, 19, 20, 21, 22, 25, 26], 1),

  // —— IVA cuatrimestral ——
  o('iva-c-ea', 'iva_cuatrimestral', 'IVA cuatrimestral', 'Enero – abril 2026', 2026, 5, [12, 13, 14, 15, 19, 20, 21, 22, 25, 26]),
  o('iva-c-ma', 'iva_cuatrimestral', 'IVA cuatrimestral', 'Mayo – agosto 2026', 2026, 9, [9, 10, 11, 14, 15, 16, 17, 18, 21, 22]),
  o('iva-c-sd', 'iva_cuatrimestral', 'IVA cuatrimestral', 'Septiembre – diciembre 2026', 2027, 1, [13, 14, 15, 18, 19, 20, 21, 22, 25, 26], 1),

  // —— Renta grandes contribuyentes ——
  o('renta-gc-1', 'renta_gc', 'Renta grandes contribuyentes', 'Primera cuota (pago)', 2026, 2, [10, 11, 12, 13, 16, 17, 18, 19, 20, 23]),
  o('renta-gc-2', 'renta_gc', 'Renta grandes contribuyentes', 'Declaración y segunda cuota', 2026, 4, [13, 14, 15, 16, 20, 21, 22, 23, 24, 27]),
  o('renta-gc-3', 'renta_gc', 'Renta grandes contribuyentes', 'Tercera cuota (pago)', 2026, 6, [10, 11, 12, 16, 17, 18, 19, 22, 23, 24]),

  // —— Renta personas jurídicas ——
  o('renta-pj-1', 'renta_pj', 'Renta personas jurídicas', 'Declaración y primera cuota', 2026, 5, [12, 13, 14, 15, 19, 20, 21, 22, 25, 26]),
  o('renta-pj-2', 'renta_pj', 'Renta personas jurídicas', 'Segunda cuota (pago)', 2026, 7, [9, 10, 14, 15, 16, 17, 21, 22, 23, 24]),
];
