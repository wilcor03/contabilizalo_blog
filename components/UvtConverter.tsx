'use client';

import { useMemo, useState } from 'react';
import ShareBar from '@/components/ShareBar';
import {
  convertUvt,
  defaultUvtShortcuts,
  getUvtValue,
  roundEt868,
  type UvtMode,
  type UvtYearKey,
} from '@/lib/herramientas/uvt';
import { WEB_UVT_CONFIG, formatPesos } from '@/lib/herramientas/uvt-config.web';

function formatUvt(n: number, digits = 2): string {
  return n.toLocaleString('es-CO', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

/**
 * UI web del convertidor UVT. Núcleo en `lib/herramientas/uvt.ts` (móvil-ready).
 */
export default function UvtConverter() {
  const config = WEB_UVT_CONFIG;
  const [year, setYear] = useState<UvtYearKey>(config.defaultKey);
  const [mode, setMode] = useState<UvtMode>('uvt-to-cop');
  const [raw, setRaw] = useState('1');
  const uvtValue = getUvtValue(config, year);
  const yearMeta = config.years.find((o) => o.key === year)!;
  const shortcuts = defaultUvtShortcuts(year);

  const result = useMemo(
    () => convertUvt({ config, yearKey: year, mode, amountRaw: raw }),
    [config, year, mode, raw]
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <div className="flex flex-wrap gap-2">
        {config.years.map((opt) => (
          <button
            key={opt.key}
            type="button"
            onClick={() => setYear(opt.key)}
            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
              year === opt.key
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-brand-300'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500">
        1 UVT = {formatPesos(uvtValue)}
        {yearMeta.note ? ` · ${yearMeta.note}` : ''}
        {yearMeta.status === 'proyectada' ? ' (no definitiva)' : ''}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('uvt-to-cop')}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
            mode === 'uvt-to-cop'
              ? 'bg-brand-600 text-white'
              : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          UVT → pesos
        </button>
        <button
          type="button"
          onClick={() => setMode('cop-to-uvt')}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
            mode === 'cop-to-uvt'
              ? 'bg-brand-600 text-white'
              : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          Pesos → UVT
        </button>
      </div>

      <label htmlFor="uvt-amount" className="mt-5 block text-sm font-semibold text-slate-800">
        {mode === 'uvt-to-cop' ? 'Cantidad en UVT' : 'Cantidad en pesos (COP)'}
      </label>
      <input
        id="uvt-amount"
        inputMode="decimal"
        autoComplete="off"
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 font-mono text-lg text-slate-900 outline-none ring-brand-500/30 focus:border-brand-500 focus:bg-white focus:ring-2"
        aria-describedby="uvt-result"
      />

      <div
        id="uvt-result"
        className="mt-5 rounded-xl border border-slate-100 bg-slate-50 px-4 py-4"
        aria-live="polite"
      >
        {result.ok ? (
          <>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {mode === 'uvt-to-cop' ? 'En pesos (COP)' : 'En UVT'}
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              {mode === 'uvt-to-cop'
                ? formatPesos(result.output)
                : `${formatUvt(result.output)} UVT`}
            </p>
            {mode === 'uvt-to-cop' ? (
              <p className="mt-2 text-sm text-slate-600">
                Aproximado del artículo 868: {formatPesos(roundEt868(result.output))}
                {roundEt868(result.output) === result.output
                  ? '. Coincide con el valor exacto.'
                  : '. El valor de arriba es la multiplicación, sin aproximar.'}
              </p>
            ) : (
              <p className="mt-2 text-sm text-slate-600">
                {formatPesos(result.input)} ÷ {formatPesos(uvtValue)} = {formatUvt(result.output)}{' '}
                UVT.
              </p>
            )}
          </>
        ) : (
          <p className="text-sm text-amber-800">{result.message}</p>
        )}
      </div>

      {result.ok ? (
        <ShareBar
          title="Convertir UVT a pesos colombianos"
          url="/herramientas/convertidor-uvt"
          lead="Envía este resultado"
          text={
            mode === 'uvt-to-cop'
              ? `El equivalente es ${formatPesos(result.output)}. Conviértelo aquí:`
              : `El equivalente es ${formatUvt(result.output)} UVT. Conviértelo aquí:`
          }
        />
      ) : null}

      <div className="mt-6">
        <p className="text-sm font-semibold text-slate-800">Atajos frecuentes</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {shortcuts.map((s) => {
            const cop = s.uvt * uvtValue;
            const approx = roundEt868(cop);
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => {
                    setMode('uvt-to-cop');
                    setRaw(String(s.uvt));
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-left transition hover:border-brand-300 hover:shadow-sm"
                >
                  <span className="block text-sm font-semibold text-slate-900">{s.label}</span>
                  <span className="mt-0.5 block font-mono text-sm text-brand-800">
                    {formatPesos(cop)}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    {approx === cop ? s.hint : `${s.hint}. Art. 868: ${formatPesos(approx)}`}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        {year === '2027' ? (
          <p className="mt-3 text-xs text-slate-500">
            La UVT 2027 de este botón es el proyecto de la DIAN. Los topes nuevos de la
            declaración se quedan en UVT hasta que exista la resolución.
          </p>
        ) : null}
        <p className="mt-3 text-xs text-slate-500">
          Topes de renta:{' '}
          <a href="/quien-declara-renta-colombia" className="font-medium text-brand-700 hover:underline">
            quién declara renta
          </a>
          {' · '}
          <a
            href="/tabla-retencion-en-la-fuente-excel"
            className="font-medium text-brand-700 hover:underline"
          >
            tabla retención Excel
          </a>
        </p>
      </div>
    </div>
  );
}
