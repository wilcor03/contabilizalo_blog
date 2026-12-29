/**
 * Retención en la fuente y asientos de compra o venta.
 * Decide si procede la retención según quién paga y quién cobra, y arma el asiento.
 * Núcleo puro — web + app móvil.
 */

import { UVT_2027_PROYECTADA } from '../laborIndicators';
import { parseUvtAmount, roundEt868 } from './uvt';

/** UVT de los pagos que calcula la herramienta. */
export const RETENTION_YEAR = 2027;
export const RETENTION_UVT = UVT_2027_PROYECTADA;

export type RetentionConcept =
  | 'compras'
  | 'servicios'
  | 'honorarios'
  | 'arriendo-inmueble'
  | 'arriendo-mueble';
export type PayerKind =
  | 'juridica'
  | 'gran-contribuyente'
  | 'entidad-estatal'
  | 'natural-agente'
  | 'natural-no-agente'
  | 'simple';
export type PayeeKind =
  | 'juridica'
  | 'natural-declarante'
  | 'natural-no-declarante'
  | 'simple'
  | 'autorretenedor'
  | 'no-contribuyente';
export type TaxParty = 'buyer' | 'seller';

export interface JournalLine {
  account: string;
  name: string;
  debit: number;
  credit: number;
  memo: string;
}

export interface RetentionCaseInput {
  concept: RetentionConcept;
  payer: PayerKind;
  payee: PayeeKind;
  /** Valor antes de IVA. */
  baseRaw: string;
  ivaRatePct: number;
  payerResponsableIva: boolean;
  payeeResponsableIva: boolean;
  payeeGranContribuyente: boolean;
  /** Honorarios de persona natural: opta por tomar costos y gastos. */
  honorariosPidioCostos: boolean;
  /** Pagos del año con este agente, sin contar este pago. */
  pagosAnioPreviosRaw: string;
  includeReteIca: boolean;
  /** Tarifa ICA del municipio, en porcentaje. 1 = 1%. */
  icaRatePct: number;
}

export interface JournalBlock {
  party: TaxParty;
  title: string;
  lines: JournalLine[];
  debitTotal: number;
  creditTotal: number;
  balanced: boolean;
}

export interface RetentionCaseOk {
  ok: true;
  uvt: number;
  base: number;
  iva: number;
  reteFuente: number;
  reteFuenteRatePct: number;
  reteFuenteMotivo: string;
  autorretencion: number;
  reteIva: number;
  reteIvaMotivo: string;
  reteIca: number;
  reteIcaMotivo: string;
  gross: number;
  netSettlement: number;
  needsArt383: boolean;
  buyer: JournalBlock;
  seller: JournalBlock;
  notes: string[];
  csv: string;
}

export interface RetentionCaseErr {
  ok: false;
  message: string;
}

export type RetentionCaseResult = RetentionCaseOk | RetentionCaseErr;

export const RETENTION_CONCEPTS: readonly { id: RetentionConcept; label: string }[] = [
  { id: 'compras', label: 'Compras generales' },
  { id: 'servicios', label: 'Servicios generales' },
  { id: 'honorarios', label: 'Honorarios o comisiones' },
  { id: 'arriendo-inmueble', label: 'Arrendamiento de inmuebles' },
  { id: 'arriendo-mueble', label: 'Arrendamiento de muebles' },
];

export const PAYER_OPTIONS: readonly { id: PayerKind; label: string }[] = [
  { id: 'juridica', label: 'Persona jurídica o sociedad' },
  { id: 'gran-contribuyente', label: 'Gran contribuyente' },
  { id: 'entidad-estatal', label: 'Entidad estatal' },
  { id: 'natural-agente', label: 'Persona natural agente de retención' },
  { id: 'natural-no-agente', label: 'Persona natural que no es agente' },
  { id: 'simple', label: 'Contribuyente del SIMPLE' },
];

export const PAYEE_OPTIONS: readonly { id: PayeeKind; label: string }[] = [
  { id: 'juridica', label: 'Persona jurídica' },
  { id: 'natural-declarante', label: 'Persona natural declarante' },
  { id: 'natural-no-declarante', label: 'Persona natural no declarante' },
  { id: 'simple', label: 'Contribuyente del SIMPLE' },
  { id: 'autorretenedor', label: 'Autorretenedor de renta' },
  { id: 'no-contribuyente', label: 'No contribuyente o exento de renta' },
];

export const TAX_JOURNAL_META = {
  reviewedAt: '2026-12-28',
  disclaimer:
    'Cálculo de consulta con el Estatuto Tributario y el Decreto 1625 de 2016. Confirma el RUT de cada parte. Las cuentas siguen el PUC de comerciantes; el auxiliar de cada empresa puede cambiar.',
} as const;

const ACCOUNTS = {
  inventario: { account: '1435', name: 'Mercancías no fabricadas por la empresa' },
  gasto: { account: '5195', name: 'Diversos' },
  iva: { account: '2408', name: 'Impuesto sobre las ventas por pagar' },
  proveedores: { account: '2205', name: 'Proveedores nacionales' },
  clientes: { account: '1305', name: 'Clientes' },
  ingresoComercio: { account: '4135', name: 'Comercio al por mayor y al por menor' },
  ingresoServicio: { account: '4155', name: 'Actividades inmobiliarias, empresariales y de alquiler' },
  reteRentaFavor: { account: '135515', name: 'Retención en la fuente' },
  reteIvaFavor: { account: '135517', name: 'Impuesto a las ventas retenido' },
  reteIcaFavor: { account: '135518', name: 'Impuesto de industria y comercio retenido' },
  reteRentaPagar: { account: '2365', name: 'Retención en la fuente' },
  reteIvaPagar: { account: '2367', name: 'Impuesto a las ventas retenido' },
  reteIcaPagar: { account: '2368', name: 'Impuesto de industria y comercio retenido' },
} as const;

const RENTA_SUBACCOUNT: Record<RetentionConcept, { account: string; name: string }> = {
  compras: { account: '236540', name: 'Retención en la fuente, compras' },
  servicios: { account: '236525', name: 'Retención en la fuente, servicios' },
  honorarios: { account: '236515', name: 'Retención en la fuente, honorarios' },
  'arriendo-inmueble': { account: '236530', name: 'Retención en la fuente, arrendamientos' },
  'arriendo-mueble': { account: '236530', name: 'Retención en la fuente, arrendamientos' },
};

function roundCop(n: number): number {
  return Math.round(n);
}

function pct(amount: number, ratePct: number): number {
  return roundCop((amount * ratePct) / 100);
}

function line(
  account: string,
  name: string,
  debit: number,
  credit: number,
  memo: string
): JournalLine {
  return {
    account,
    name,
    debit: debit > 0 ? roundCop(debit) : 0,
    credit: credit > 0 ? roundCop(credit) : 0,
    memo,
  };
}

function pack(party: TaxParty, title: string, lines: JournalLine[]): JournalBlock {
  const debitTotal = lines.reduce((s, l) => s + l.debit, 0);
  const creditTotal = lines.reduce((s, l) => s + l.credit, 0);
  return { party, title, lines, debitTotal, creditTotal, balanced: debitTotal === creditTotal };
}

function payerIsRentaAgent(payer: PayerKind): boolean {
  return payer !== 'natural-no-agente' && payer !== 'simple';
}

function minUvtRenta(concept: RetentionConcept): number {
  if (concept === 'compras' || concept === 'arriendo-inmueble') return 10;
  if (concept === 'servicios') return 2;
  return 0;
}

function minUvtReteIva(concept: RetentionConcept): number {
  return concept === 'compras' ? 10 : 2;
}

function conceptRate(
  concept: RetentionConcept,
  payee: PayeeKind,
  yearUvt: number,
  base: number,
  pagosPrevios: number,
  honorariosPidioCostos: boolean
): { ratePct: number; needsArt383: boolean; motivoTarifa: string } {
  const acumuladoUvt = (pagosPrevios + base) / yearUvt;
  const supera3300 = acumuladoUvt > 3300;

  if (concept === 'compras') {
    const noDeclarante = payee === 'natural-no-declarante';
    return {
      ratePct: noDeclarante ? 3.5 : 2.5,
      needsArt383: false,
      motivoTarifa: noDeclarante
        ? 'Compras a persona natural no declarante: 3,5%.'
        : 'Compras a declarante de renta: 2,5%.',
    };
  }
  if (concept === 'servicios') {
    if (payee === 'natural-no-declarante' && !supera3300) {
      return {
        ratePct: 6,
        needsArt383: false,
        motivoTarifa: 'Servicios a persona natural no declarante: 6%.',
      };
    }
    return {
      ratePct: 4,
      needsArt383: false,
      motivoTarifa:
        payee === 'natural-no-declarante'
          ? 'Servicios a no declarante que supera 3.300 UVT en el año: 4%.'
          : 'Servicios a declarante de renta: 4%.',
    };
  }
  if (concept === 'honorarios') {
    if (payee === 'natural-declarante' || payee === 'natural-no-declarante') {
      if (!honorariosPidioCostos) {
        return {
          ratePct: 0,
          needsArt383: true,
          motivoTarifa:
            'La persona natural no toma costos y gastos. La retención de honorarios se lee en la tabla del artículo 383.',
        };
      }
      return {
        ratePct: supera3300 ? 11 : 10,
        needsArt383: false,
        motivoTarifa: supera3300
          ? 'Honorarios de persona natural, con costos, por encima de 3.300 UVT en el año: 11%.'
          : 'Honorarios de persona natural, con costos y gastos: 10%.',
      };
    }
    return {
      ratePct: 11,
      needsArt383: false,
      motivoTarifa: 'Honorarios o comisiones de persona jurídica: 11%.',
    };
  }
  if (concept === 'arriendo-inmueble') {
    return { ratePct: 3.5, needsArt383: false, motivoTarifa: 'Arrendamiento de inmuebles: 3,5%.' };
  }
  return { ratePct: 4, needsArt383: false, motivoTarifa: 'Arrendamiento de muebles: 4%.' };
}

function buyerIsReteIvaAgent(input: RetentionCaseInput): boolean {
  if (input.payer === 'gran-contribuyente' || input.payer === 'entidad-estatal') return true;
  if (input.payerResponsableIva && input.payee === 'simple') return true;
  return false;
}

function reteIvaBlockedBetweenAgents(input: RetentionCaseInput): boolean {
  const payerListed = input.payer === 'gran-contribuyente' || input.payer === 'entidad-estatal';
  return payerListed && input.payeeGranContribuyente;
}

function journalCsv(buyer: JournalBlock, seller: JournalBlock): string {
  const header = 'Libro,Cuenta,Nombre,Débito,Crédito,Memo';
  const rows = [...buyer.lines.map((l) => ['Comprador', l] as const), ...seller.lines.map((l) => ['Vendedor', l] as const)].map(
    ([libro, l]) =>
      [libro, l.account, `"${l.name.replace(/"/g, '""')}"`, l.debit, l.credit, `"${l.memo.replace(/"/g, '""')}"`].join(',')
  );
  return [header, ...rows].join('\n');
}

export function buildRetentionCase(input: RetentionCaseInput): RetentionCaseResult {
  const base = parseUvtAmount(input.baseRaw);
  if (base === null || base <= 0) {
    return { ok: false, message: 'Indica el valor antes de IVA, mayor que cero.' };
  }
  if (!Number.isFinite(input.ivaRatePct) || input.ivaRatePct < 0 || input.ivaRatePct > 100) {
    return { ok: false, message: 'La tarifa de IVA debe estar entre 0 y 100.' };
  }
  if (!Number.isFinite(input.icaRatePct) || input.icaRatePct < 0 || input.icaRatePct > 100) {
    return { ok: false, message: 'La tarifa de ICA debe estar entre 0 y 100.' };
  }

  const uvt = RETENTION_UVT;
  const pagosPrevios = parseUvtAmount(input.pagosAnioPreviosRaw || '0') ?? 0;
  if (pagosPrevios < 0) {
    return { ok: false, message: 'Los pagos anteriores del año no pueden ser negativos.' };
  }

  const iva = input.payeeResponsableIva && input.ivaRatePct > 0 ? pct(base, input.ivaRatePct) : 0;
  const notes: string[] = [];
  const tarifa = conceptRate(
    input.concept,
    input.payee,
    uvt,
    base,
    pagosPrevios,
    input.honorariosPidioCostos
  );

  let reteFuente = 0;
  let reteFuenteRatePct = 0;
  let autorretencion = 0;
  let reteFuenteMotivo = '';

  const minRenta = minUvtRenta(input.concept);
  const bajoMinimoRenta = minRenta > 0 && base < minRenta * uvt;

  let needsArt383 = false;

  if (input.payee === 'no-contribuyente') {
    reteFuenteMotivo = 'No se retiene renta a un no contribuyente o a un exento.';
  } else if (input.payee === 'simple') {
    reteFuenteMotivo = 'El contribuyente del SIMPLE no está sujeto a retención de renta.';
  } else if (!payerIsRentaAgent(input.payer)) {
    reteFuenteMotivo =
      input.payer === 'simple'
        ? 'El contribuyente del SIMPLE no practica retención de renta, salvo pagos laborales y pagos a no residentes.'
        : 'Quien paga no es agente de retención. La retención de renta es cero.';
    if (input.payee === 'autorretenedor') {
      reteFuenteMotivo +=
        input.payer === 'simple'
          ? ' Desde 2027 el artículo 911 ya no ordena que el vendedor se autorretenga por esa venta.'
          : ' El autorretenedor tampoco se autorretiene en este pago: artículo 1.2.6.4 del Decreto 1625 de 2016.';
    }
  } else if (tarifa.needsArt383) {
    needsArt383 = true;
    reteFuenteMotivo = tarifa.motivoTarifa;
  } else if (input.payee === 'autorretenedor') {
    if (bajoMinimoRenta) {
      const pesos = roundEt868(minRenta * uvt);
      reteFuenteMotivo = `El vendedor es autorretenedor. La base es inferior a ${minRenta} UVT. En pesos aproximados, el corte es $${pesos.toLocaleString('es-CO')}. No hay autorretención de renta en este pago.`;
    } else {
      autorretencion = pct(base, tarifa.ratePct);
      reteFuenteRatePct = tarifa.ratePct;
      reteFuenteMotivo = `El vendedor es autorretenedor de renta. El comprador no retiene. El vendedor se autorretiene ${String(tarifa.ratePct).replace('.', ',')}%.`;
    }
  } else if (bajoMinimoRenta) {
    const pesos = roundEt868(minRenta * uvt);
    reteFuenteMotivo = `La base es inferior a ${minRenta} UVT. En pesos aproximados, el corte es $${pesos.toLocaleString('es-CO')}. No hay retención de renta.`;
  } else {
    reteFuenteRatePct = tarifa.ratePct;
    reteFuente = pct(base, tarifa.ratePct);
    reteFuenteMotivo = `${tarifa.motivoTarifa} Retención: $${reteFuente.toLocaleString('es-CO')}.`;
  }

  let reteIva = 0;
  let reteIvaMotivo = '';
  const minIva = minUvtReteIva(input.concept);
  if (iva <= 0) {
    reteIvaMotivo = 'No hay reteIVA porque la factura no lleva IVA.';
  } else if (!buyerIsReteIvaAgent(input)) {
    reteIvaMotivo =
      'Quien compra no es agente de retención de IVA en este caso. Dos responsables de IVA no se practican reteIVA entre sí.';
  } else if (reteIvaBlockedBetweenAgents(input)) {
    reteIvaMotivo = 'Entre grandes contribuyentes y entidades estatales no se practica reteIVA.';
  } else if (base < minIva * uvt) {
    reteIvaMotivo = `La base es inferior a ${minIva} UVT. No hay reteIVA.`;
  } else {
    reteIva = pct(iva, 15);
    reteIvaMotivo = `ReteIVA del 15% sobre el IVA: $${reteIva.toLocaleString('es-CO')}.`;
  }

  let reteIca = 0;
  let reteIcaMotivo = 'La reteICA queda apagada. El ICA es municipal y la tarifa la escribes tú.';
  if (input.includeReteIca) {
    if (input.payer === 'simple') {
      reteIcaMotivo = 'El contribuyente del SIMPLE no practica reteICA.';
    } else if (input.payee === 'simple') {
      reteIcaMotivo = 'Al contribuyente del SIMPLE no se le practica reteICA.';
    } else if (input.icaRatePct <= 0) {
      reteIcaMotivo = 'Indica la tarifa de ICA del municipio para calcular la reteICA.';
    } else {
      reteIca = pct(base, input.icaRatePct);
      reteIcaMotivo = `ReteICA del ${input.icaRatePct}% sobre la base: $${reteIca.toLocaleString('es-CO')}.`;
    }
  }

  const gross = roundCop(base) + iva;
  const withheldByBuyer = reteFuente + reteIva + reteIca;
  const netSettlement = gross - withheldByBuyer;

  const compra = input.concept === 'compras';
  const costo = compra ? ACCOUNTS.inventario : ACCOUNTS.gasto;
  const ingreso = compra ? ACCOUNTS.ingresoComercio : ACCOUNTS.ingresoServicio;
  const costoValor = input.payerResponsableIva ? roundCop(base) : gross;
  const sub = RENTA_SUBACCOUNT[input.concept];

  const buyerLines: JournalLine[] = [
    line(costo.account, costo.name, costoValor, 0, input.payerResponsableIva ? 'Base de la compra' : 'Base e IVA que no es descontable'),
  ];
  if (input.payerResponsableIva && iva > 0) {
    buyerLines.push(line(ACCOUNTS.iva.account, ACCOUNTS.iva.name, iva, 0, 'IVA descontable'));
  }
  if (reteFuente > 0) {
    buyerLines.push(line(sub.account, sub.name, 0, reteFuente, reteFuenteMotivo));
  }
  if (reteIva > 0) {
    buyerLines.push(line(ACCOUNTS.reteIvaPagar.account, ACCOUNTS.reteIvaPagar.name, 0, reteIva, 'ReteIVA por pagar'));
  }
  if (reteIca > 0) {
    buyerLines.push(line(ACCOUNTS.reteIcaPagar.account, ACCOUNTS.reteIcaPagar.name, 0, reteIca, 'ReteICA por pagar'));
  }
  buyerLines.push(line(ACCOUNTS.proveedores.account, ACCOUNTS.proveedores.name, 0, netSettlement, 'Neto a pagar'));

  const sellerLines: JournalLine[] = [
    line(ACCOUNTS.clientes.account, ACCOUNTS.clientes.name, netSettlement, 0, 'Neto a cobrar'),
  ];
  if (reteFuente > 0) {
    sellerLines.push(line(ACCOUNTS.reteRentaFavor.account, ACCOUNTS.reteRentaFavor.name, reteFuente, 0, 'Retención de renta sufrida'));
  }
  if (reteIva > 0) {
    sellerLines.push(line(ACCOUNTS.reteIvaFavor.account, ACCOUNTS.reteIvaFavor.name, reteIva, 0, 'IVA retenido'));
  }
  if (reteIca > 0) {
    sellerLines.push(line(ACCOUNTS.reteIcaFavor.account, ACCOUNTS.reteIcaFavor.name, reteIca, 0, 'ICA retenido'));
  }
  sellerLines.push(line(ingreso.account, ingreso.name, 0, roundCop(base), 'Ingreso'));
  if (iva > 0) {
    sellerLines.push(line(ACCOUNTS.iva.account, ACCOUNTS.iva.name, 0, iva, 'IVA generado'));
  }
  if (autorretencion > 0) {
    sellerLines.push(line(ACCOUNTS.reteRentaFavor.account, ACCOUNTS.reteRentaFavor.name, autorretencion, 0, 'Autorretención de renta'));
    sellerLines.push(line(ACCOUNTS.reteRentaPagar.account, ACCOUNTS.reteRentaPagar.name, 0, autorretencion, 'Autorretención por pagar'));
  }

  if (!input.payeeResponsableIva && input.ivaRatePct > 0) {
    notes.push('Quien cobra no es responsable de IVA. La factura de este cálculo va sin IVA.');
  }
  if (!input.payerResponsableIva && iva > 0) {
    notes.push('Quien compra no es responsable de IVA. El IVA pagado entra al costo o al gasto.');
  }
  if (
    reteFuente > 0 &&
    input.concept === 'servicios' &&
    (input.payee === 'natural-declarante' || input.payee === 'natural-no-declarante')
  ) {
    notes.push(
      'Esta tarifa aplica si la persona natural toma costos y gastos. Si es un servicio personal y no los toma, la retención se lee en la tabla del artículo 383.'
    );
  }
  if (needsArt383) {
    notes.push('Abre la tabla de retención a trabajadores para leer el artículo 383. Esta herramienta no inventa ese porcentaje.');
  }
  if (autorretencion > 0 && input.concept === 'honorarios') {
    notes.push(
      'La autorretención de honorarios usa 11%, la tarifa de la persona jurídica. Si el autorretenedor es persona natural, la tarifa es 10% u 11%, o la tabla del artículo 383.'
    );
  }

  const buyer = pack('buyer', 'Asiento del comprador', buyerLines);
  const seller = pack('seller', 'Asiento del vendedor', sellerLines);

  return {
    ok: true,
    uvt,
    base: roundCop(base),
    iva,
    reteFuente,
    reteFuenteRatePct,
    reteFuenteMotivo,
    autorretencion,
    reteIva,
    reteIvaMotivo,
    reteIca,
    reteIcaMotivo,
    gross,
    netSettlement,
    needsArt383,
    buyer,
    seller,
    notes,
    csv: journalCsv(buyer, seller),
  };
}

export function formatCop(n: number): string {
  return n.toLocaleString('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
}

/** Compatibilidad: el asiento se arma con buildRetentionCase. */
export function journalToCsv(lines: JournalLine[]): string {
  const header = 'Cuenta,Nombre,Débito,Crédito,Memo';
  const rows = lines.map((l) =>
    [l.account, `"${l.name.replace(/"/g, '""')}"`, l.debit, l.credit, `"${l.memo.replace(/"/g, '""')}"`].join(',')
  );
  return [header, ...rows].join('\n');
}
