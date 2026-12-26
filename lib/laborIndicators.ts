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
export const LABOR_REVIEWED_AT = '2026-12-24';

/** SMMLV y auxilio 2025 (referencia comparativa). */
export const SMMLV_2025 = 1_423_500;
export const AUXILIO_2025 = 200_000;

/** SMMLV 2026 — Decretos 1469/2025 y 0159/2026 (transitorio hasta sentencia). */
export const SMMLV_2026 = 1_750_905;
export const AUXILIO_2026 = 249_095;

/**
 * SMMLV 2027 — Decreto 1985 de 2026. Rige desde el 1 de enero de 2027.
 * Las guías públicas leen `vigenteLaborFigures()`, que sigue en 2026 hasta esa fecha.
 */
export const SMMLV_2027 = 1_927_746;
export const AUXILIO_2027 = 294_254;
/** Variación nominal anunciada vs. 2026. */
export const SMMLV_2027_PCT = 0.101;
export const AUXILIO_2027_PCT = 0.1813;
/** SMMLV + auxilio cuando el trabajador tiene derecho al auxilio. */
export const SMMLV_2027_CON_AUXILIO = SMMLV_2027 + AUXILIO_2027;

export const SMMLV_2027_STATUS: IndicatorStatus = 'vigente';
export const SMMLV_2027_ANNOUNCED_AT = '2026-12-15';
/** Decreto del mínimo. El auxilio 2027 quedó en el Decreto 1986 de 2026. */
export const SMMLV_2027_DECREE: string | null = 'Decreto 1985 de 2026';
export const SMMLV_2027_SOURCE =
  'Decreto 1985 de 2026, salario mínimo 2027, y Decreto 1986 de 2026, auxilio de transporte 2027. Rigen desde el 1 de enero de 2027.';

/** UVT 2026 vigente (Res. DIAN 000238/2025). */
export const UVT_2026 = 52_374;

/**
 * UVT 2027 — proyecto DIAN 25-nov-2026 ($55.673, IPC clase media +6,30%).
 * Consulta pública cerró 4-dic-2026. Al 16-dic-2026 NO hay resolución definitiva
 * en Diario Oficial (DIAN aún debe expedirla antes del 1-ene-2027).
 *
 * Flip: `UVT_2027_STATUS` → `'vigente'` + `UVT_2027_RESOLUTION` con el número.
 */
export const UVT_2027_PROYECTADA = 55_673;
export const UVT_2027_STATUS: IndicatorStatus = 'proyectado';
export const UVT_2027_RESOLUTION: string | null = null;
export const UVT_2027_SOURCE =
  'Proyecto resolución DIAN 25-nov-2026 — no definitiva al 2026-12-16';

/** Landings que reaccionan al flip de decreto SMMLV/auxilio 2027. */
export const LANDINGS_FLIP_ON_SMMLV_DECREE = [
  '/salario-minimo-2027',
  '/auxilio-transporte-2027',
  '/salario-minimo-2027-neto',
  '/costo-empleado-salario-minimo-2027',
  '/salario-minimo-colombia',
] as const;

/** Landings que reaccionan al flip de resolución UVT 2027. */
export const LANDINGS_FLIP_ON_UVT_RESOLUTION = [
  '/valor-uvt-colombia',
  '/herramientas/convertidor-uvt',
  '/herramientas/sancion-minima-uvt',
] as const;

/** Temporada dic–feb con cifras 2026 vigentes (no esperan decreto 2027). */
export const LANDINGS_SEASON_2026_VIGENTE = [
  '/prima-servicios-diciembre-2026',
  '/intereses-cesantias-2027',
  '/cesantias-2026-consignacion',
] as const;

export function isSmmlv2027Vigente(): boolean {
  return SMMLV_2027_STATUS === 'vigente';
}

export function isUvt2027Vigente(): boolean {
  return UVT_2027_STATUS === 'vigente';
}

/** Eyebrow corto para landings SMMLV/auxilio/costo/neto 2027. */
export function smmlv2027Eyebrow(): string {
  if (isSmmlv2027Vigente()) {
    return SMMLV_2027_DECREE
      ? `Vigente · ${SMMLV_2027_DECREE}`
      : 'Vigente · 1 ene 2027';
  }
  const day = SMMLV_2027_ANNOUNCED_AT.slice(8, 10);
  const month = Number(SMMLV_2027_ANNOUNCED_AT.slice(5, 7));
  const months = [
    'ene',
    'feb',
    'mar',
    'abr',
    'may',
    'jun',
    'jul',
    'ago',
    'sep',
    'oct',
    'nov',
    'dic',
  ];
  return `Anuncio · ${Number(day)} ${months[month - 1]} ${SMMLV_2027_ANNOUNCED_AT.slice(0, 4)}`;
}

/** Etiqueta de columna/tabla (“anunciado” vs “vigente”). */
export function smmlv2027ColumnLabel(): string {
  return isSmmlv2027Vigente() ? '2027' : '2027*';
}

export function smmlv2027DisclaimerShort(): string {
  if (isSmmlv2027Vigente()) {
    return SMMLV_2027_DECREE
      ? `Vigente según ${SMMLV_2027_DECREE}. Revisión Contabilizalo: ${LABOR_REVIEWED_AT}.`
      : `Vigente desde 1 ene 2027. Revisión Contabilizalo: ${LABOR_REVIEWED_AT}.`;
  }
  return `*Anuncio de concertación (${SMMLV_2027_ANNOUNCED_AT}); pendiente decreto en Diario Oficial. Revisión ${LABOR_REVIEWED_AT}.`;
}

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
      status: SMMLV_2027_STATUS,
      note: isSmmlv2027Vigente()
        ? `+${(SMMLV_2027_PCT * 100).toLocaleString('es-CO', { maximumFractionDigits: 1 })}% vs. 2026. Vigencia 1-ene-2027.`
        : `+${(SMMLV_2027_PCT * 100).toLocaleString('es-CO', { maximumFractionDigits: 1 })}% vs. 2026. Acuerdo de concertación ${SMMLV_2027_ANNOUNCED_AT}; pendiente decreto en Diario Oficial (vigencia 1-ene-2027).`,
      source: SMMLV_2027_DECREE
        ? `${SMMLV_2027_DECREE} · ${SMMLV_2027_SOURCE}`
        : SMMLV_2027_SOURCE,
    },
    {
      id: 'auxilio-2027',
      label: 'Auxilio de transporte',
      year: 2027,
      amount: AUXILIO_2027,
      unit: 'COP',
      status: SMMLV_2027_STATUS,
      note: isSmmlv2027Vigente()
        ? `+${(AUXILIO_2027_PCT * 100).toLocaleString('es-CO', { maximumFractionDigits: 2 })}%. Mismo decreto/acto del SMMLV.`
        : `+${(AUXILIO_2027_PCT * 100).toLocaleString('es-CO', { maximumFractionDigits: 2 })}%. Mismo aviso de concertación; formalización por decreto pendiente.`,
      source: SMMLV_2027_DECREE
        ? `${SMMLV_2027_DECREE} · ${SMMLV_2027_SOURCE}`
        : SMMLV_2027_SOURCE,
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
      note: 'Proyecto DIAN 25-nov-2026; comentarios cerraron 4-dic. Sin resolución definitiva al 16-dic-2026. No uses en declaraciones.',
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

/** Derivados 2027 sobre las cifras decretadas. */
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

/** ARL clase I (referencia pyme de bajo riesgo; el % real depende de la actividad). */
export const ARL_RIESGO_I = 0.00522;

/**
 * Costo simplificado de un empleado al SMMLV + auxilio (pyme con exoneración 114-1).
 * IBC = SMMLV (el auxilio no integra IBC en esta simplificación).
 * Provisiones: base con auxilio para prima/cesantías; vacaciones sin auxilio.
 */
export function minWageEmployerCost(year: 2026 | 2027) {
  const smmlv = year === 2027 ? SMMLV_2027 : SMMLV_2026;
  const auxilio = year === 2027 ? AUXILIO_2027 : AUXILIO_2026;
  const ibc = smmlv;
  const basePrestaciones = smmlv + auxilio;
  const saludTrab = Math.round(ibc * 0.04);
  const pensionTrab = Math.round(ibc * 0.04);
  const descTrabajador = saludTrab + pensionTrab;
  const neto = basePrestaciones - descTrabajador;
  const pensionEmp = Math.round(ibc * 0.12);
  const caja = Math.round(ibc * 0.04);
  const arl = Math.round(ibc * ARL_RIESGO_I);
  const cesantiasMes = Math.round(basePrestaciones / 12);
  const interesesMes = Math.round(basePrestaciones * 0.01);
  const primaMes = Math.round(basePrestaciones / 12);
  const vacacionesMes = Math.round((smmlv * 0.5) / 12);
  const aportesEmpMes = pensionEmp + caja + arl;
  const provisionesMes = cesantiasMes + interesesMes + primaMes + vacacionesMes;
  const costoMes =
    basePrestaciones + aportesEmpMes + provisionesMes;
  return {
    year,
    smmlv,
    auxilio,
    ibc,
    basePrestaciones,
    saludTrab,
    pensionTrab,
    descTrabajador,
    neto,
    pensionEmp,
    caja,
    arl,
    cesantiasMes,
    interesesMes,
    primaMes,
    vacacionesMes,
    aportesEmpMes,
    provisionesMes,
    costoMes,
    cesantiasAnual: basePrestaciones,
    interesesAnual: Math.round(basePrestaciones * 0.12),
    primaSemestreCompleto: Math.round(basePrestaciones / 2),
  };
}

/** Prima de servicios: base × días / 360 (convención laboral habitual). */
export function calcularPrima(base: number, diasComputables: number): number {
  return Math.round((base * diasComputables) / 360);
}

export interface VigenteLaborFigures {
  year: number;
  uvtYear: number;
  smmlv: number;
  auxilio: number;
  uvt: number;
  dosSmmlv: number;
  diezSmmlv: number;
  smmlvMasAuxilio: number;
  horaMinimo: number;
  diaMinimo: number;
  auxilioDiario: number;
  baseRetencionMinimo: number;
  saludMinimo: number;
  pensionMinimo: number;
  netoMinimoConAuxilio: number;
  primaSemestreMinimo: number;
  interesesAnioMinimo: number;
  vacacionesQuince: number;
  horaExtraDiurna: number;
  recargoDomingo: number;
  integralMinimo: number;
}

function guidePesos(amount: number): string {
  return `$${Math.round(amount).toLocaleString('es-CO')}`;
}

/** Cifras que ya rigen en la fecha indicada. El decreto 2027 no se usa antes del 1 de enero. */
export function vigenteLaborFigures(now = new Date()): VigenteLaborFigures {
  const use2027 = now >= new Date('2027-01-01T00:00:00-05:00') && isSmmlv2027Vigente();
  const year = use2027 ? 2027 : 2026;
  const smmlv = use2027 ? SMMLV_2027 : SMMLV_2026;
  const auxilio = use2027 ? AUXILIO_2027 : AUXILIO_2026;
  const uvtReady = now >= new Date('2027-01-01T00:00:00-05:00') && isUvt2027Vigente();
  const uvt = uvtReady ? UVT_2027_PROYECTADA : UVT_2026;
  const uvtYear = uvtReady ? 2027 : 2026;
  const horaMinimo = Math.round(smmlv / 210);
  const saludMinimo = Math.round(smmlv * 0.04);
  const pensionMinimo = Math.round(smmlv * 0.04);
  const domingoDesde = new Date('2027-07-01T00:00:00-05:00');
  return {
    year,
    uvtYear,
    smmlv,
    auxilio,
    uvt,
    dosSmmlv: smmlv * 2,
    diezSmmlv: smmlv * 10,
    smmlvMasAuxilio: smmlv + auxilio,
    horaMinimo,
    diaMinimo: Math.round(smmlv / 30),
    auxilioDiario: Math.round(auxilio / 30),
    baseRetencionMinimo: smmlv - saludMinimo - pensionMinimo,
    saludMinimo,
    pensionMinimo,
    netoMinimoConAuxilio: smmlv + auxilio - saludMinimo - pensionMinimo,
    primaSemestreMinimo: Math.round((smmlv + auxilio) / 2),
    interesesAnioMinimo: Math.round((smmlv + auxilio) * 0.12),
    vacacionesQuince: Math.round(smmlv / 2),
    horaExtraDiurna: Math.round(horaMinimo * 1.25),
    recargoDomingo: now >= domingoDesde ? 100 : 90,
    integralMinimo: Math.round(smmlv * 10 * 1.3),
  };
}

/** Marcas de las guías públicas. Cambiar las constantes actualiza el texto al renderizar. */
export function laborGuideTokens(now = new Date()): Record<string, string> {
  const figures = vigenteLaborFigures(now);
  return {
    anio: String(figures.year),
    uvtAnio: String(figures.uvtYear),
    smmlv: guidePesos(figures.smmlv),
    auxilio: guidePesos(figures.auxilio),
    uvt: guidePesos(figures.uvt),
    dosSmmlv: guidePesos(figures.dosSmmlv),
    diezSmmlv: guidePesos(figures.diezSmmlv),
    smmlvMasAuxilio: guidePesos(figures.smmlvMasAuxilio),
    horaMinimo: guidePesos(figures.horaMinimo),
    diaMinimo: guidePesos(figures.diaMinimo),
    auxilioDiario: guidePesos(figures.auxilioDiario),
    baseRetencionMinimo: guidePesos(figures.baseRetencionMinimo),
    saludMinimo: guidePesos(figures.saludMinimo),
    pensionMinimo: guidePesos(figures.pensionMinimo),
    netoMinimoConAuxilio: guidePesos(figures.netoMinimoConAuxilio),
    primaSemestreMinimo: guidePesos(figures.primaSemestreMinimo),
    interesesAnioMinimo: guidePesos(figures.interesesAnioMinimo),
    vacacionesQuince: guidePesos(figures.vacacionesQuince),
    horaExtraDiurna: guidePesos(figures.horaExtraDiurna),
    recargoDomingo: `${figures.recargoDomingo} %`,
    integralMinimo: guidePesos(figures.integralMinimo),
  };
}

export function applyLaborTokens(text: string, now = new Date()): string {
  if (!text.includes('{{')) return text;
  const tokens = laborGuideTokens(now);
  return text.replace(/\{\{([a-zA-Z]+)\}\}/g, (match, key: string) => tokens[key] ?? match);
}

/** Reemplaza las marcas de una guía en título, SEO y cuerpo. */
export function applyLaborTokensToPost<
  T extends {
    title?: string;
    seoTitle?: string;
    seoDescription?: string;
    bodyHtml?: string;
  },
>(post: T, now = new Date()): T {
  return {
    ...post,
    title: post.title ? applyLaborTokens(post.title, now) : post.title,
    seoTitle: post.seoTitle ? applyLaborTokens(post.seoTitle, now) : post.seoTitle,
    seoDescription: post.seoDescription
      ? applyLaborTokens(post.seoDescription, now)
      : post.seoDescription,
    bodyHtml: post.bodyHtml ? applyLaborTokens(post.bodyHtml, now) : post.bodyHtml,
  };
}
