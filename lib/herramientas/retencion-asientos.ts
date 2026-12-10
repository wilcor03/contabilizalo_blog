/**
 * Sugerencia de asientos con impuestos (IVA, retefuente, reteIVA, ICA/reteICA Bogotá).
 * Núcleo puro — web + app móvil. Orientativo / pedagógico.
 */

import { parseUvtAmount } from './uvt';

export type TaxParty = 'buyer' | 'seller';
export type TaxLocation = 'nacional' | 'bogota';

export interface JournalLine {
  account: string;
  name: string;
  debit: number;
  credit: number;
  memo: string;
}

export interface TaxAmountBreakdown {
  base: number;
  iva: number;
  reteFuente: number;
  reteIva: number;
  ica: number;
  reteIca: number;
  /** ICA causado − reteICA (útil en Bogotá). */
  icaNeto: number;
  /** Total factura bruta (base + IVA). */
  gross: number;
  /** Neto a pagar (comprador) o a cobrar (vendedor) tras retenciones. */
  netSettlement: number;
}

export interface TaxJournalInput {
  party: TaxParty;
  /** Base gravable antes de IVA (COP). */
  baseRaw: string;
  /** % IVA: 19 | 5 | 0 u otro. */
  ivaRatePct: number;
  includeReteFuente: boolean;
  /** % sobre la base (no sobre IVA). */
  reteFuenteRatePct: number;
  reteFuenteLabel?: string;
  includeReteIva: boolean;
  /** % sobre el IVA. */
  reteIvaRatePct: number;
  location: TaxLocation;
  /** Solo aplica con location=bogota. */
  includeIca: boolean;
  /** Tarifa ICA en % (ej. 1.0 = 10 por mil). */
  icaRatePct: number;
  includeReteIca: boolean;
  /** % del ICA teórico a retener (100 = reteICA = ICA de la operación). */
  reteIcaOfIcaPct: number;
  /** Cuenta de gasto/costo/inventario (comprador) o ingreso (vendedor). */
  mainAccount?: string;
  mainAccountName?: string;
}

export interface TaxJournalMeta {
  reviewedAt: string;
  disclaimer: string;
  location: TaxLocation;
  ivaRatePct: number;
  notes: string[];
}

export interface TaxJournalOk {
  ok: true;
  meta: TaxJournalMeta;
  amounts: TaxAmountBreakdown;
  journal: {
    party: TaxParty;
    title: string;
    lines: JournalLine[];
    debitTotal: number;
    creditTotal: number;
    balanced: boolean;
  };
  exports: { csv: string };
}

export interface TaxJournalErr {
  ok: false;
  error: 'invalid_base' | 'invalid_rate';
  message: string;
}

export type TaxJournalResult = TaxJournalOk | TaxJournalErr;

export const TAX_JOURNAL_META = {
  reviewedAt: '2026-12-10',
  disclaimer:
    'Asientos y tarifas orientativos / pedagógicos (PUC tipo comerciantes). No sustituyen el Estatuto Tributario, resoluciones DIAN, Acuerdo ICA de Bogotá ni la parametrización de tu software. Verifica bases mínimas, sujetos de retención y tarifa CIIU oficial.',
  bogotaNote:
    'ICA y reteICA son territoriales. En Bogotá consulta tarifa y periodicidad del proveedor en la Secretaría Distrital de Hacienda (Acuerdo 1084 de 2026 y vigencia según periodo).',
  uvt2026: 52_374,
  reteIcaMinBasesUvt: { servicios: 4, compras: 27 },
} as const;

/** Presets retefuente (% sobre base) — editables en UI. */
export const RETE_FUENTE_PRESETS = [
  { id: 'compras-2-5', label: 'Compras (ej. 2,5%)', ratePct: 2.5 },
  { id: 'servicios-4', label: 'Servicios (ej. 4%)', ratePct: 4 },
  { id: 'honorarios-11', label: 'Honorarios / servicios (ej. 11%)', ratePct: 11 },
  { id: 'arrenda-3-5', label: 'Arrendamientos (ej. 3,5%)', ratePct: 3.5 },
] as const;

/** Presets IVA. */
export const IVA_RATE_PRESETS = [
  { id: '19', label: '19%', ratePct: 19 },
  { id: '5', label: '5%', ratePct: 5 },
  { id: '0', label: '0% / excluido', ratePct: 0 },
] as const;

/**
 * Presets ICA Bogotá en % (por mil ÷ 10).
 * Orientativos — la tarifa real depende del CIIU / Acuerdo vigente.
 */
export const ICA_BOGOTA_PRESETS = [
  { id: '4pm', label: '4 por mil (0,4%)', ratePct: 0.4 },
  { id: '8pm', label: '8 por mil (0,8%)', ratePct: 0.8 },
  { id: '10pm', label: '10 por mil (1,0%)', ratePct: 1.0 },
  { id: '11pm', label: '11 por mil (1,1%)', ratePct: 1.1 },
  { id: '13pm', label: '13 por mil (1,3%)', ratePct: 1.3 },
] as const;

export const DEFAULT_ACCOUNTS = {
  buyerExpense: { account: '5195', name: 'Gastos diversos (o inventario / costo)' },
  buyerIva: { account: '135530', name: 'Impuestos descontables (IVA)' },
  buyerPayable: { account: '2205', name: 'Proveedores nacionales' },
  reteFuentePayable: { account: '2365', name: 'Retención en la fuente por pagar' },
  reteIvaPayable: { account: '2367', name: 'Retención IVA por pagar (auxiliar)' },
  reteIcaPayable: { account: '2368', name: 'ReteICA por pagar (auxiliar Bogotá)' },
  sellerIncome: { account: '4135', name: 'Ingresos comercio (o servicio)' },
  sellerIva: { account: '2408', name: 'Impuesto sobre las ventas por pagar' },
  sellerReceivable: { account: '1305', name: 'Clientes' },
  reteFuenteReceivable: { account: '135515', name: 'Retención en la fuente (a favor)' },
  reteIvaReceivable: { account: '135518', name: 'Retención IVA (a favor, auxiliar)' },
  reteIcaReceivable: { account: '135510', name: 'Anticipo impuestos de industria y comercio' },
  icaExpense: { account: '511505', name: 'Gasto industria y comercio' },
  icaPayable: { account: '2412', name: 'Impuesto de industria y comercio por pagar' },
} as const;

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

function balanceAdjust(lines: JournalLine[], settleAccount: string, settleName: string): JournalLine[] {
  const debitTotal = lines.reduce((s, l) => s + l.debit, 0);
  const creditTotal = lines.reduce((s, l) => s + l.credit, 0);
  const diff = debitTotal - creditTotal;
  if (diff === 0) return lines;
  // Ajuste residual por redondeo en la cuenta de liquidación
  if (diff > 0) {
    return [...lines, line(settleAccount, settleName, 0, diff, 'Ajuste redondeo')];
  }
  return [...lines, line(settleAccount, settleName, -diff, 0, 'Ajuste redondeo')];
}

export function journalToCsv(lines: JournalLine[]): string {
  const header = 'Cuenta,Nombre,Débito,Crédito,Memo';
  const rows = lines.map((l) =>
    [l.account, `"${l.name.replace(/"/g, '""')}"`, l.debit, l.credit, `"${l.memo.replace(/"/g, '""')}"`].join(
      ','
    )
  );
  return [header, ...rows].join('\n');
}

/**
 * Construye montos + asiento sugerido (comprador o vendedor).
 */
export function buildTaxJournal(input: TaxJournalInput): TaxJournalResult {
  const base = parseUvtAmount(input.baseRaw);
  if (base === null || base < 0) {
    return { ok: false, error: 'invalid_base', message: 'Indica una base gravable válida en pesos.' };
  }
  if (base === 0) {
    return { ok: false, error: 'invalid_base', message: 'La base debe ser mayor que cero.' };
  }

  const rates = [
    input.ivaRatePct,
    input.reteFuenteRatePct,
    input.reteIvaRatePct,
    input.icaRatePct,
    input.reteIcaOfIcaPct,
  ];
  if (rates.some((r) => !Number.isFinite(r) || r < 0 || r > 100)) {
    return {
      ok: false,
      error: 'invalid_rate',
      message: 'Las tarifas deben estar entre 0 y 100.',
    };
  }

  const iva = pct(base, input.ivaRatePct);
  const reteFuente =
    input.includeReteFuente && input.reteFuenteRatePct > 0 ? pct(base, input.reteFuenteRatePct) : 0;
  const reteIva =
    input.includeReteIva && input.reteIvaRatePct > 0 && iva > 0 ? pct(iva, input.reteIvaRatePct) : 0;

  const bogota = input.location === 'bogota';
  const icaTeorico =
    bogota && (input.includeIca || input.includeReteIca) && input.icaRatePct > 0
      ? pct(base, input.icaRatePct)
      : 0;
  /** ICA mostrado: teórico si se pidió ICA o reteICA (referencia). */
  const ica = icaTeorico;
  const reteIca =
    bogota && input.includeReteIca && icaTeorico > 0 && input.reteIcaOfIcaPct > 0
      ? pct(icaTeorico, input.reteIcaOfIcaPct)
      : 0;

  const gross = base + iva;
  const withholdings = reteFuente + reteIva + reteIca;
  const netSettlement = gross - withholdings;
  const icaNeto = ica - reteIca;

  const amounts: TaxAmountBreakdown = {
    base: roundCop(base),
    iva,
    reteFuente,
    reteIva,
    ica,
    reteIca,
    icaNeto,
    gross,
    netSettlement,
  };

  const notes: string[] = [];
  if (bogota && (input.includeIca || input.includeReteIca)) {
    notes.push(TAX_JOURNAL_META.bogotaNote);
    const minServ = TAX_JOURNAL_META.reteIcaMinBasesUvt.servicios * TAX_JOURNAL_META.uvt2026;
    const minComp = TAX_JOURNAL_META.reteIcaMinBasesUvt.compras * TAX_JOURNAL_META.uvt2026;
    notes.push(
      `Bases mínimas reteICA Bogotá 2026 (orientativas): servicios 4 UVT (≈ $${minServ.toLocaleString('es-CO')}), compras 27 UVT (≈ $${minComp.toLocaleString('es-CO')}). Si tu base es menor, puede no proceder retención.`
    );
  }
  if (input.includeReteIva && iva === 0) {
    notes.push('ReteIVA no aplica con IVA en 0.');
  }

  const A = DEFAULT_ACCOUNTS;
  const mainAcc = input.mainAccount || (input.party === 'buyer' ? A.buyerExpense.account : A.sellerIncome.account);
  const mainName =
    input.mainAccountName ||
    (input.party === 'buyer' ? A.buyerExpense.name : A.sellerIncome.name);

  let lines: JournalLine[] = [];
  let title = '';

  if (input.party === 'buyer') {
    title = 'Asiento sugerido — comprador / quien paga (causación de compra)';
    // Dr gasto, Dr IVA descontable; Cr proveedor neto; Cr retenciones por pagar
    lines.push(line(mainAcc, mainName, amounts.base, 0, 'Base gravable de la compra'));
    if (iva > 0) {
      lines.push(line(A.buyerIva.account, A.buyerIva.name, iva, 0, `IVA ${input.ivaRatePct}% descontable`));
    }
    if (reteFuente > 0) {
      lines.push(
        line(
          A.reteFuentePayable.account,
          A.reteFuentePayable.name,
          0,
          reteFuente,
          input.reteFuenteLabel || `ReteFuente ${input.reteFuenteRatePct}%`
        )
      );
    }
    if (reteIva > 0) {
      lines.push(
        line(
          A.reteIvaPayable.account,
          A.reteIvaPayable.name,
          0,
          reteIva,
          `ReteIVA ${input.reteIvaRatePct}% del IVA`
        )
      );
    }
    if (reteIca > 0) {
      lines.push(
        line(
          A.reteIcaPayable.account,
          A.reteIcaPayable.name,
          0,
          reteIca,
          `ReteICA Bogotá (${input.icaRatePct}% × ${input.reteIcaOfIcaPct}% del ICA)`
        )
      );
    }
    lines.push(
      line(
        A.buyerPayable.account,
        A.buyerPayable.name,
        0,
        netSettlement,
        'Neto a pagar al proveedor'
      )
    );
    lines = balanceAdjust(lines, A.buyerPayable.account, A.buyerPayable.name);
  } else {
    title = 'Asiento sugerido — vendedor / quien cobra (causación de venta)';
    lines.push(
      line(
        A.sellerReceivable.account,
        A.sellerReceivable.name,
        netSettlement,
        0,
        'Neto a cobrar del cliente'
      )
    );
    if (reteFuente > 0) {
      lines.push(
        line(
          A.reteFuenteReceivable.account,
          A.reteFuenteReceivable.name,
          reteFuente,
          0,
          input.reteFuenteLabel || `ReteFuente sufrida ${input.reteFuenteRatePct}%`
        )
      );
    }
    if (reteIva > 0) {
      lines.push(
        line(
          A.reteIvaReceivable.account,
          A.reteIvaReceivable.name,
          reteIva,
          0,
          `ReteIVA sufrida ${input.reteIvaRatePct}% del IVA`
        )
      );
    }
    if (reteIca > 0) {
      lines.push(
        line(
          A.reteIcaReceivable.account,
          A.reteIcaReceivable.name,
          reteIca,
          0,
          'ReteICA sufrida (anticipo ICA Bogotá)'
        )
      );
    }
    lines.push(line(mainAcc, mainName, 0, amounts.base, 'Ingreso / venta'));
    if (iva > 0) {
      lines.push(line(A.sellerIva.account, A.sellerIva.name, 0, iva, `IVA ${input.ivaRatePct}% por pagar`));
    }
    lines = balanceAdjust(lines, A.sellerReceivable.account, A.sellerReceivable.name);

    // Asiento separado pedagógico de ICA causado (vendedor en Bogotá)
    if (input.includeIca && ica > 0) {
      lines.push(
        line(A.icaExpense.account, A.icaExpense.name, ica, 0, 'ICA causado sobre la base (Bogotá)')
      );
      lines.push(
        line(A.icaPayable.account, A.icaPayable.name, 0, ica, 'ICA por pagar al distrito')
      );
    }
    if (ica > 0 && reteIca > 0) {
      notes.push(
        `ICA neto de la operación: $${icaNeto.toLocaleString('es-CO')} (causado $${ica.toLocaleString('es-CO')} − reteICA $${reteIca.toLocaleString('es-CO')}). El anticipo 135510 se cruza luego contra 2412 según tu política.`
      );
    }
  }

  if (input.party === 'buyer' && ica > 0) {
    notes.push(
      `ICA teórico del proveedor (referencia): $${ica.toLocaleString('es-CO')}. En el asiento del comprador solo aparece la reteICA practicada, no el gasto ICA del tercero.`
    );
  }

  const debitTotal = lines.reduce((s, l) => s + l.debit, 0);
  const creditTotal = lines.reduce((s, l) => s + l.credit, 0);

  return {
    ok: true,
    meta: {
      reviewedAt: TAX_JOURNAL_META.reviewedAt,
      disclaimer: TAX_JOURNAL_META.disclaimer,
      location: input.location,
      ivaRatePct: input.ivaRatePct,
      notes,
    },
    amounts,
    journal: {
      party: input.party,
      title,
      lines,
      debitTotal,
      creditTotal,
      balanced: debitTotal === creditTotal,
    },
    exports: { csv: journalToCsv(lines) },
  };
}

export function formatCop(n: number): string {
  return n.toLocaleString('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
}
