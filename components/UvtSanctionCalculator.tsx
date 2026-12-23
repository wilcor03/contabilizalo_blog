'use client';

import { useMemo, useState } from 'react';
import ShareBar from '@/components/ShareBar';
import {
  getUvtValue,
  parseUvtAmount,
  uvtToCopRounded,
  type UvtYearKey,
} from '@/lib/herramientas/uvt';
import { WEB_UVT_CONFIG, formatPesos } from '@/lib/herramientas/uvt-config.web';

/**
 * Calculadora interactiva: UVT → pesos con atajo sanción mínima (10 UVT).
 * Obliga interacción (input) — anti zero-click.
 */
export default function UvtSanctionCalculator() {
  const config = WEB_UVT_CONFIG;
  const [year, setYear] = useState<UvtYearKey>(config.defaultKey);
  const [raw, setRaw] = useState('10');
  const uvtValue = getUvtValue(config, year);
  const yearMeta = config.years.find((o) => o.key === year)!;

  const parsed = useMemo(() => parseUvtAmount(raw), [raw]);
  const pesos =
    parsed != null && parsed >= 0 ? uvtToCopRounded(parsed, uvtValue) : null;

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
        {yearMeta.status === 'proyectada' ? ' · proyecto (no definitiva)' : ''}
      </p>

      <label className="mt-5 block text-sm font-semibold text-slate-800" htmlFor="sancion-uvt">
        Cantidad de UVT
      </label>
      <input
        id="sancion-uvt"
        type="text"
        inputMode="decimal"
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 font-mono text-lg text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
        placeholder="10"
      />

      <div className="mt-3 flex flex-wrap gap-2">
        {[
          { uvt: 10, label: 'Sanción mínima (10)' },
          { uvt: 1, label: '1 UVT' },
          { uvt: 100, label: '100 UVT' },
        ].map((s) => (
          <button
            key={s.uvt}
            type="button"
            onClick={() => setRaw(String(s.uvt))}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-brand-300"
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-slate-900 px-5 py-4 text-white">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-300">
          Resultado (art. 868 ET, aprox.)
        </p>
        <p className="mt-1 font-display text-3xl font-extrabold tracking-tight">
          {pesos == null ? '—' : formatPesos(pesos)}
        </p>
        {parsed != null ? (
          <p className="mt-2 text-sm text-slate-300">
            {parsed.toLocaleString('es-CO')} UVT × {formatPesos(uvtValue)}
          </p>
        ) : (
          <p className="mt-2 text-sm text-amber-200">Ingresa un número válido de UVT.</p>
        )}
      </div>

      {pesos != null ? (
        <ShareBar
          title="Sanción mínima UVT"
          url="/herramientas/sancion-minima-uvt"
          lead="Envía este resultado"
          text={`La sanción aproximada es ${formatPesos(pesos)}. Calcúlala aquí:`}
        />
      ) : null}
    </div>
  );
}
