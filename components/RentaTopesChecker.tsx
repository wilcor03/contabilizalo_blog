'use client';

import { useMemo, useState } from 'react';
import ShareBar from '@/components/ShareBar';
import { parseUvtAmount, uvtToCopRounded } from '@/lib/herramientas/uvt';
import { formatPesos } from '@/lib/herramientas/uvt-config.web';

type YearKey = '2025' | '2026';

const UVT: Record<YearKey, number> = {
  2025: 49_799,
  2026: 52_374,
};

const THRESHOLDS = [
  { id: 'ing', label: 'Ingresos brutos / compras', uvt: 1_400 },
  { id: 'pat', label: 'Patrimonio bruto', uvt: 4_500 },
] as const;

/**
 * Chequeo interactivo de topes renta PN en UVT.
 * El usuario debe digitar montos — no basta copiar un párrafo de IA.
 */
export default function RentaTopesChecker() {
  const [year, setYear] = useState<YearKey>('2026');
  const [ingresos, setIngresos] = useState('');
  const [patrimonio, setPatrimonio] = useState('');
  const uvt = UVT[year];

  const results = useMemo(() => {
    const ing = parseUvtAmount(ingresos);
    const pat = parseUvtAmount(patrimonio);
    return THRESHOLDS.map((t) => {
      const limit = uvtToCopRounded(t.uvt, uvt);
      const amount = t.id === 'ing' ? ing : pat;
      let status: 'ok' | 'over' | 'empty' = 'empty';
      if (amount != null) status = amount >= limit ? 'over' : 'ok';
      return { ...t, limit, amount, status };
    });
  }, [ingresos, patrimonio, uvt]);

  const anyOver = results.some((r) => r.status === 'over');

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <div className="flex flex-wrap gap-2">
        {(['2025', '2026'] as YearKey[]).map((y) => (
          <button
            key={y}
            type="button"
            onClick={() => setYear(y)}
            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
              year === y
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-brand-300'
            }`}
          >
            Año gravable {y}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500">
        UVT {year} = {formatPesos(uvt)}. Topes orientativos PN; confirma en DIAN / tu contador.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-slate-800" htmlFor="renta-ing">
            Ingresos / compras (COP)
          </label>
          <input
            id="renta-ing"
            type="text"
            inputMode="decimal"
            value={ingresos}
            onChange={(e) => setIngresos(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 font-mono text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
            placeholder="Ej. 80.000.000"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-800" htmlFor="renta-pat">
            Patrimonio bruto (COP)
          </label>
          <input
            id="renta-pat"
            type="text"
            inputMode="decimal"
            value={patrimonio}
            onChange={(e) => setPatrimonio(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 font-mono text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
            placeholder="Ej. 250.000.000"
          />
        </div>
      </div>

      <ul className="mt-6 space-y-3">
        {results.map((r) => (
          <li
            key={r.id}
            className={`rounded-xl border px-4 py-3 ${
              r.status === 'over'
                ? 'border-amber-300 bg-amber-50'
                : r.status === 'ok'
                  ? 'border-emerald-200 bg-emerald-50/60'
                  : 'border-slate-200 bg-slate-50'
            }`}
          >
            <p className="font-semibold text-slate-900">{r.label}</p>
            <p className="mt-1 text-sm text-slate-600">
              Tope {r.uvt.toLocaleString('es-CO')} UVT ≈ {formatPesos(r.limit)}
            </p>
            {r.status === 'over' ? (
              <p className="mt-1 text-sm font-medium text-amber-900">
                Tu monto supera el tope → probable obligación (basta un criterio).
              </p>
            ) : null}
            {r.status === 'ok' ? (
              <p className="mt-1 text-sm font-medium text-emerald-900">
                Por debajo de este tope ({formatPesos(r.amount!)}).
              </p>
            ) : null}
          </li>
        ))}
      </ul>

      {anyOver ? (
        <p className="mt-4 rounded-xl bg-slate-900 px-4 py-3 text-sm text-white">
          Con al menos un tope superado suele haber obligación de declarar. Revisa la guía{' '}
          <a href="/quien-declara-renta-colombia" className="font-semibold underline">
            quién declara renta
          </a>
          .
        </p>
      ) : null}

      {results.some((r) => r.status !== 'empty') ? (
        <ShareBar
          title="Topes para declarar renta en UVT"
          url="/herramientas/topes-renta-uvt"
          lead="Envía este resultado"
          text={
            anyOver
              ? 'Con estos montos se supera al menos un tope de renta. Revísalo aquí:'
              : 'Con estos montos, los topes de renta quedan por debajo. Revísalo aquí:'
          }
        />
      ) : null}
    </div>
  );
}
