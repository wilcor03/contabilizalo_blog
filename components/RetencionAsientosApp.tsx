'use client';

import { useMemo, useState } from 'react';
import {
  ICA_BOGOTA_PRESETS,
  IVA_RATE_PRESETS,
  RETE_FUENTE_PRESETS,
  TAX_JOURNAL_META,
  buildTaxJournal,
  formatCop,
  type TaxLocation,
  type TaxParty,
} from '@/lib/herramientas/retencion-asientos';

/**
 * UI: sugerencia de asientos IVA / retefuente / reteIVA / ICA Bogotá.
 * Núcleo: `lib/herramientas/retencion-asientos.ts`.
 */
export default function RetencionAsientosApp() {
  const [party, setParty] = useState<TaxParty>('buyer');
  const [baseRaw, setBaseRaw] = useState('1.000.000');
  const [ivaRatePct, setIvaRatePct] = useState(19);
  const [includeReteFuente, setIncludeReteFuente] = useState(true);
  const [reteFuenteRatePct, setReteFuenteRatePct] = useState(2.5);
  const [includeReteIva, setIncludeReteIva] = useState(false);
  const [reteIvaRatePct, setReteIvaRatePct] = useState(15);
  const [location, setLocation] = useState<TaxLocation>('nacional');
  const [includeIca, setIncludeIca] = useState(false);
  const [icaRatePct, setIcaRatePct] = useState(1.0);
  const [includeReteIca, setIncludeReteIca] = useState(false);
  const [reteIcaOfIcaPct, setReteIcaOfIcaPct] = useState(100);

  const result = useMemo(
    () =>
      buildTaxJournal({
        party,
        baseRaw,
        ivaRatePct,
        includeReteFuente,
        reteFuenteRatePct,
        includeReteIva,
        reteIvaRatePct,
        location,
        includeIca: location === 'bogota' && includeIca,
        icaRatePct,
        includeReteIca: location === 'bogota' && includeReteIca,
        reteIcaOfIcaPct,
      }),
    [
      party,
      baseRaw,
      ivaRatePct,
      includeReteFuente,
      reteFuenteRatePct,
      includeReteIva,
      reteIvaRatePct,
      location,
      includeIca,
      icaRatePct,
      includeReteIca,
      reteIcaOfIcaPct,
    ]
  );

  function downloadCsv() {
    if (!result.ok) return;
    const blob = new Blob([result.exports.csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ConTabilizalo_Asiento_Impuestos_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-2xl border-2 border-brand-300 bg-gradient-to-br from-sky-50 via-white to-white shadow-md ring-1 ring-brand-100">
        <div className="border-b border-brand-200/80 bg-brand-600 px-5 py-4 text-white sm:px-7">
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-sky-100">
            Asientos con impuestos
          </p>
          <p className="mt-1 font-display text-lg font-bold tracking-tight sm:text-xl">
            IVA, retefuente, reteIVA e ICA Bogotá (opcional)
          </p>
          <p className="mt-1 text-sm text-sky-100/95">
            Tarifas editables · PUC pedagógico · ejemplo de aprendizaje
          </p>
        </div>

        <div className="space-y-5 p-5 sm:p-7">
          <div>
            <p className="text-sm font-semibold text-slate-800">¿Desde qué libros lo miras?</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(
                [
                  ['buyer', 'Comprador (quien paga)'],
                  ['seller', 'Vendedor (quien cobra)'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setParty(id)}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                    party === id
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="tax-base" className="block font-display text-base font-bold text-slate-900">
              Base gravable (antes de IVA)
            </label>
            <input
              id="tax-base"
              inputMode="decimal"
              value={baseRaw}
              onChange={(e) => setBaseRaw(e.target.value)}
              className="mt-2 w-full rounded-xl border-2 border-brand-300 bg-white px-4 py-3.5 font-mono text-lg text-slate-900 outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/25"
              placeholder="1.000.000"
            />
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800">IVA</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {IVA_RATE_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setIvaRatePct(p.ratePct)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${
                    ivaRatePct === p.ratePct
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <label className="mt-2 flex items-center gap-2 text-sm text-slate-600">
              Otra %
              <input
                type="number"
                min={0}
                max={100}
                step={0.1}
                value={ivaRatePct}
                onChange={(e) => setIvaRatePct(Number(e.target.value))}
                className="w-24 rounded-lg border border-slate-300 px-2 py-1 font-mono"
              />
            </label>
          </div>

          <fieldset className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
            <legend className="px-1 text-sm font-bold text-slate-900">Retención en la fuente</legend>
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={includeReteFuente}
                onChange={(e) => setIncludeReteFuente(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-brand-600"
              />
              Incluir retefuente sobre la base
            </label>
            {includeReteFuente ? (
              <div className="mt-3 space-y-2">
                <div className="flex flex-wrap gap-2">
                  {RETE_FUENTE_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setReteFuenteRatePct(p.ratePct)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                        reteFuenteRatePct === p.ratePct
                          ? 'bg-brand-600 text-white'
                          : 'bg-white text-slate-700 ring-1 ring-slate-200'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <label className="flex items-center gap-2 text-sm text-slate-600">
                  % retefuente
                  <input
                    type="number"
                    min={0}
                    max={100}
                    step={0.1}
                    value={reteFuenteRatePct}
                    onChange={(e) => setReteFuenteRatePct(Number(e.target.value))}
                    className="w-24 rounded-lg border border-slate-300 px-2 py-1 font-mono"
                  />
                </label>
              </div>
            ) : null}
          </fieldset>

          <fieldset className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
            <legend className="px-1 text-sm font-bold text-slate-900">ReteIVA</legend>
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={includeReteIva}
                onChange={(e) => setIncludeReteIva(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-brand-600"
              />
              Incluir retención de IVA (% sobre el IVA)
            </label>
            {includeReteIva ? (
              <label className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                % sobre IVA
                <input
                  type="number"
                  min={0}
                  max={100}
                  step={0.1}
                  value={reteIvaRatePct}
                  onChange={(e) => setReteIvaRatePct(Number(e.target.value))}
                  className="w-24 rounded-lg border border-slate-300 px-2 py-1 font-mono"
                />
                <span className="text-xs text-slate-500">Frecuente pedagógico: 15%</span>
              </label>
            ) : null}
          </fieldset>

          <fieldset className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
            <legend className="px-1 text-sm font-bold text-slate-900">Ámbito territorial</legend>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setLocation('nacional');
                  setIncludeIca(false);
                  setIncludeReteIca(false);
                }}
                className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${
                  location === 'nacional' ? 'bg-slate-900 text-white' : 'bg-white ring-1 ring-slate-200'
                }`}
              >
                Solo nacional (sin ICA)
              </button>
              <button
                type="button"
                onClick={() => setLocation('bogota')}
                className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${
                  location === 'bogota' ? 'bg-slate-900 text-white' : 'bg-white ring-1 ring-slate-200'
                }`}
              >
                Incluir Bogotá (ICA / reteICA)
              </button>
            </div>

            {location === 'bogota' ? (
              <div className="mt-4 space-y-3 border-t border-slate-200 pt-4">
                <p className="text-xs leading-relaxed text-slate-500">{TAX_JOURNAL_META.bogotaNote}</p>
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={includeIca}
                    onChange={(e) => setIncludeIca(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-brand-600"
                  />
                  Calcular ICA teórico (tarifa editable)
                </label>
                {includeIca ? (
                  <div className="space-y-2 pl-1">
                    <div className="flex flex-wrap gap-2">
                      {ICA_BOGOTA_PRESETS.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setIcaRatePct(p.ratePct)}
                          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                            icaRatePct === p.ratePct
                              ? 'bg-brand-600 text-white'
                              : 'bg-white text-slate-700 ring-1 ring-slate-200'
                          }`}
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                    <label className="flex items-center gap-2 text-sm text-slate-600">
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
                  </div>
                ) : null}

                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={includeReteIca}
                    onChange={(e) => setIncludeReteIca(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-brand-600"
                  />
                  Incluir reteICA (retención del ICA)
                </label>
                {includeReteIca ? (
                  <label className="flex items-center gap-2 text-sm text-slate-600">
                    % del ICA a retener
                    <input
                      type="number"
                      min={0}
                      max={100}
                      step={1}
                      value={reteIcaOfIcaPct}
                      onChange={(e) => setReteIcaOfIcaPct(Number(e.target.value))}
                      className="w-24 rounded-lg border border-slate-300 px-2 py-1 font-mono"
                    />
                    <span className="text-xs text-slate-500">100 = reteICA = ICA de la operación</span>
                  </label>
                ) : null}
              </div>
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
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                ['Base', result.amounts.base],
                ['IVA', result.amounts.iva],
                ['ReteFuente', result.amounts.reteFuente],
                ['ReteIVA', result.amounts.reteIva],
                ['ICA', result.amounts.ica],
                ['ReteICA', result.amounts.reteIca],
                ['ICA neto', result.amounts.icaNeto],
                [party === 'buyer' ? 'Neto a pagar' : 'Neto a cobrar', result.amounts.netSettlement],
              ] as const
            ).map(([label, value]) => (
              <div key={label} className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{label}</p>
                <p className="mt-1 font-mono text-base font-bold text-slate-900">{formatCop(value)}</p>
              </div>
            ))}
          </div>

          {result.meta.notes.length > 0 ? (
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600">
              {result.meta.notes.map((n) => (
                <li key={n.slice(0, 48)}>{n}</li>
              ))}
            </ul>
          ) : null}

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 sm:px-5">
              <div>
                <h2 className="font-display text-base font-bold text-slate-900">{result.journal.title}</h2>
                <p className="text-xs text-slate-500">
                  {result.journal.balanced ? 'Cuadre DB = CR' : 'Revisa el cuadre'} · Débitos{' '}
                  {formatCop(result.journal.debitTotal)} · Créditos {formatCop(result.journal.creditTotal)}
                </p>
              </div>
              <button
                type="button"
                onClick={downloadCsv}
                className="rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700"
              >
                Descargar CSV
              </button>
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
                  {result.journal.lines.map((l, i) => (
                    <tr key={`${l.account}-${i}`} className="border-t border-slate-100">
                      <td className="px-2 py-2 font-mono text-brand-800 sm:px-4">{l.account}</td>
                      <td className="px-2 py-2 text-slate-700 sm:px-4">
                        <span className="font-medium text-slate-900">{l.name}</span>
                        {l.memo ? (
                          <span className="mt-0.5 block text-xs text-slate-500">{l.memo}</span>
                        ) : null}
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
        </>
      )}
    </div>
  );
}
