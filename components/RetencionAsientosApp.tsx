'use client';

import { useMemo, useState } from 'react';
import {
  PAYEE_OPTIONS,
  PAYER_OPTIONS,
  RETENTION_CONCEPTS,
  RETENTION_UVT,
  RETENTION_YEAR,
  TAX_JOURNAL_META,
  buildRetentionCase,
  formatCop,
  type JournalBlock,
  type PayeeKind,
  type PayerKind,
  type RetentionConcept,
} from '@/lib/herramientas/retencion-asientos';

function JournalTable({ journal }: { journal: JournalBlock }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 px-4 py-3 sm:px-5">
        <h2 className="font-display text-base font-bold text-slate-900">{journal.title}</h2>
        <p className="text-xs text-slate-500">
          {journal.balanced ? 'Débitos y créditos cuadran' : 'Revisa el cuadre'} · Débitos{' '}
          {formatCop(journal.debitTotal)} · Créditos {formatCop(journal.creditTotal)}
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500 sm:text-xs">
            <tr>
              <th className="px-2 py-2 font-semibold sm:px-4">Cuenta</th>
              <th className="px-2 py-2 font-semibold sm:px-4">Nombre</th>
              <th className="px-2 py-2 text-right font-semibold sm:px-4">Débito</th>
              <th className="px-2 py-2 text-right font-semibold sm:px-4">Crédito</th>
            </tr>
          </thead>
          <tbody>
            {journal.lines.map((l, i) => (
              <tr key={`${l.account}-${i}`} className="border-t border-slate-100">
                <td className="px-2 py-2 font-mono text-brand-800 sm:px-4">{l.account}</td>
                <td className="px-2 py-2 text-slate-700 sm:px-4">
                  <span className="font-medium text-slate-900">{l.name}</span>
                  {l.memo ? <span className="mt-0.5 block text-xs text-slate-500">{l.memo}</span> : null}
                </td>
                <td className="whitespace-nowrap px-2 py-2 text-right font-mono tabular-nums text-slate-800 sm:px-4">
                  {l.debit ? formatCop(l.debit) : '—'}
                </td>
                <td className="whitespace-nowrap px-2 py-2 text-right font-mono tabular-nums text-slate-800 sm:px-4">
                  {l.credit ? formatCop(l.credit) : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function RetencionAsientosApp() {
  const [concept, setConcept] = useState<RetentionConcept>('compras');
  const [payer, setPayer] = useState<PayerKind>('juridica');
  const [payee, setPayee] = useState<PayeeKind>('juridica');
  const [baseRaw, setBaseRaw] = useState('1.200.000');
  const [ivaRatePct, setIvaRatePct] = useState(19);
  const [payerResponsableIva, setPayerResponsableIva] = useState(true);
  const [payeeResponsableIva, setPayeeResponsableIva] = useState(true);
  const [payeeGranContribuyente, setPayeeGranContribuyente] = useState(false);
  const [honorariosPidioCostos, setHonorariosPidioCostos] = useState(false);
  const [pagosAnioPreviosRaw, setPagosAnioPreviosRaw] = useState('0');
  const [includeReteIca, setIncludeReteIca] = useState(false);
  const [icaRatePct, setIcaRatePct] = useState(1);

  const result = useMemo(
    () =>
      buildRetentionCase({
        concept,
        payer,
        payee,
        baseRaw,
        ivaRatePct,
        payerResponsableIva,
        payeeResponsableIva,
        payeeGranContribuyente,
        honorariosPidioCostos,
        pagosAnioPreviosRaw,
        includeReteIca,
        icaRatePct,
      }),
    [
      concept,
      payer,
      payee,
      baseRaw,
      ivaRatePct,
      payerResponsableIva,
      payeeResponsableIva,
      payeeGranContribuyente,
      honorariosPidioCostos,
      pagosAnioPreviosRaw,
      includeReteIca,
      icaRatePct,
    ]
  );

  function downloadCsv() {
    if (!result.ok) return;
    const blob = new Blob([result.csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ConTabilizalo_Asiento_Retencion_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const showHonorariosNatural =
    concept === 'honorarios' && (payee === 'natural-declarante' || payee === 'natural-no-declarante');
  const showAcumulado =
    concept === 'servicios' || concept === 'honorarios';

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-2xl border-2 border-brand-300 bg-gradient-to-br from-sky-50 via-white to-white shadow-md ring-1 ring-brand-100">
        <div className="border-b border-brand-200/80 bg-brand-600 px-5 py-4 text-white sm:px-7">
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-sky-100">
            Cuánto se retiene y cómo se registra
          </p>
          <p className="mt-1 font-display text-lg font-bold tracking-tight sm:text-xl">
            Quién paga, quién cobra y el asiento
          </p>
          <p className="mt-1 text-sm text-sky-100/95">
            Pagos de {RETENTION_YEAR}, con UVT de {formatCop(RETENTION_UVT)}
          </p>
        </div>

        <div className="space-y-5 p-5 sm:p-7">
          <div>
            <label htmlFor="ret-concept" className="block text-sm font-semibold text-slate-800">
              Concepto
            </label>
            <select
              id="ret-concept"
              value={concept}
              onChange={(e) => setConcept(e.target.value as RetentionConcept)}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
            >
              {RETENTION_CONCEPTS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ret-payer" className="block text-sm font-semibold text-slate-800">
                Quién paga
              </label>
              <select
                id="ret-payer"
                value={payer}
                onChange={(e) => setPayer(e.target.value as PayerKind)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
              >
                {PAYER_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="ret-payee" className="block text-sm font-semibold text-slate-800">
                Quién cobra
              </label>
              <select
                id="ret-payee"
                value={payee}
                onChange={(e) => setPayee(e.target.value as PayeeKind)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
              >
                {PAYEE_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="tax-base" className="block font-display text-base font-bold text-slate-900">
              Valor antes de IVA
            </label>
            <input
              id="tax-base"
              inputMode="decimal"
              value={baseRaw}
              onChange={(e) => setBaseRaw(e.target.value)}
              className="mt-2 w-full rounded-xl border-2 border-brand-300 bg-white px-4 py-3.5 font-mono text-lg text-slate-900 outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/25"
              placeholder="1.200.000"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={payerResponsableIva}
                onChange={(e) => setPayerResponsableIva(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-brand-600"
              />
              Quien paga es responsable de IVA
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={payeeResponsableIva}
                onChange={(e) => setPayeeResponsableIva(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-brand-600"
              />
              Quien cobra es responsable de IVA
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={payeeGranContribuyente}
                onChange={(e) => setPayeeGranContribuyente(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-brand-600"
              />
              Quien cobra es gran contribuyente
            </label>
            {payeeResponsableIva ? (
              <label className="flex items-center gap-2 text-sm text-slate-600">
                IVA %
                <input
                  type="number"
                  min={0}
                  max={100}
                  step={1}
                  value={ivaRatePct}
                  onChange={(e) => setIvaRatePct(Number(e.target.value))}
                  className="w-24 rounded-lg border border-slate-300 px-2 py-1 font-mono"
                />
              </label>
            ) : null}
          </div>

          {showHonorariosNatural ? (
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={honorariosPidioCostos}
                onChange={(e) => setHonorariosPidioCostos(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-brand-600"
              />
              La persona natural toma costos y gastos
            </label>
          ) : null}

          {showAcumulado ? (
            <div>
              <label htmlFor="ret-acum" className="block text-sm font-semibold text-slate-800">
                Pagos anteriores del año con este agente
              </label>
              <input
                id="ret-acum"
                inputMode="decimal"
                value={pagosAnioPreviosRaw}
                onChange={(e) => setPagosAnioPreviosRaw(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 font-mono text-sm"
              />
            </div>
          ) : null}

          <fieldset className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
            <legend className="px-1 text-sm font-bold text-slate-900">ReteICA, opcional</legend>
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={includeReteIca}
                onChange={(e) => setIncludeReteIca(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-brand-600"
              />
              Quien paga practica reteICA en el municipio
            </label>
            {includeReteIca ? (
              <label className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                Tarifa ICA %
                <input
                  type="number"
                  min={0}
                  max={100}
                  step={0.01}
                  value={icaRatePct}
                  onChange={(e) => setIcaRatePct(Number(e.target.value))}
                  className="w-24 rounded-lg border border-slate-300 px-2 py-1 font-mono"
                />
              </label>
            ) : null}
          </fieldset>
        </div>
      </div>

      <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
        {TAX_JOURNAL_META.disclaimer}
      </p>

      {!result.ok ? (
        <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900">
          {result.message}
        </p>
      ) : (
        <>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
            <p className="text-base text-slate-800">{result.reteFuenteMotivo}</p>
            <p className="mt-2 text-sm text-slate-600">{result.reteIvaMotivo}</p>
            <p className="mt-1 text-sm text-slate-600">{result.reteIcaMotivo}</p>
            {result.needsArt383 ? (
              <p className="mt-2 text-sm">
                <a href="/tabla-retencion-laboral" className="font-medium text-brand-700 hover:underline">
                  Tabla del artículo 383
                </a>
              </p>
            ) : null}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                ['Base', result.base],
                ['IVA', result.iva],
                ['Retención de renta', result.reteFuente],
                ['Autorretención', result.autorretencion],
                ['ReteIVA', result.reteIva],
                ['ReteICA', result.reteIca],
                ['Total factura', result.gross],
                ['Neto a pagar o cobrar', result.netSettlement],
              ] as const
            ).map(([label, value]) => (
              <div key={label} className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{label}</p>
                <p className="mt-1 font-mono text-base font-bold text-slate-900">{formatCop(value)}</p>
              </div>
            ))}
          </div>

          {result.notes.length > 0 ? (
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600">
              {result.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          ) : null}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={downloadCsv}
              className="rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Descargar CSV
            </button>
          </div>

          <JournalTable journal={result.buyer} />
          <JournalTable journal={result.seller} />
        </>
      )}
    </div>
  );
}
