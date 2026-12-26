'use client';

import { useMemo, useState } from 'react';
import ShareBar from '@/components/ShareBar';
import { calculateNitDv } from '@/lib/herramientas/nit-dv';

/**
 * UI web del DV NIT. La regla de negocio está en `lib/herramientas/nit-dv.ts` (móvil-ready).
 */
export default function NitDvCalculator() {
  const [raw, setRaw] = useState('');
  const result = useMemo(() => calculateNitDv(raw), [raw]);

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-brand-300 bg-gradient-to-br from-sky-50 via-white to-white shadow-md ring-1 ring-brand-100 sm:shadow-lg">
      <div className="border-b border-brand-200/80 bg-brand-600 px-5 py-4 text-white sm:px-7">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-sky-100">
          Calculadora
        </p>
        <p className="mt-1 font-display text-lg font-bold tracking-tight sm:text-xl">
          Escribe la cédula o el NIT y obtén el dígito de verificación
        </p>
        <p className="mt-1 text-sm text-sky-100/95">
          Es el número de la casilla 5 del RUT. Si pegas el NIT con el dígito, lo revisamos.
        </p>
      </div>

      <div className="p-5 sm:p-7">
        <label htmlFor="nit-body" className="block font-display text-base font-bold text-slate-900">
          Cédula o NIT (sin dígito de verificación)
        </label>
        <p className="mt-1.5 text-sm text-slate-600">
          Pega o escribe el número. Si ya trae el dígito después del guion, lo separamos y te
          decimos si coincide.
        </p>
        <input
          id="nit-body"
          inputMode="numeric"
          autoComplete="off"
          spellCheck={false}
          placeholder="Ej. 900123456 o tu cédula"
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          className="mt-4 w-full rounded-xl border-2 border-brand-300 bg-white px-4 py-4 font-mono text-xl tracking-wide text-slate-900 shadow-inner outline-none ring-brand-500/25 placeholder:text-slate-400 focus:border-brand-600 focus:ring-4"
          aria-describedby="nit-dv-hint nit-dv-result"
        />
        <p id="nit-dv-hint" className="mt-2 text-xs font-medium text-brand-800">
          Ejemplo: 900123456 da el dígito 8. También puedes pegar 900.123.456-8 para revisarlo.
        </p>

        <div
          id="nit-dv-result"
          className={`mt-5 rounded-xl border-2 px-4 py-5 sm:px-5 ${
            result.ok
              ? 'border-emerald-300 bg-emerald-50'
              : 'border-dashed border-brand-200 bg-sky-50/60'
          }`}
          aria-live="polite"
        >
          {!result.ok && result.error === 'empty' ? (
            <p className="text-base font-medium text-slate-600">
              El dígito de verificación aparecerá aquí en cuanto escribas tu cédula o NIT.
            </p>
          ) : !result.ok ? (
            <p className="text-sm font-medium text-amber-900">{result.message}</p>
          ) : (
            <>
              <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                Tu dígito de verificación (casilla 6)
              </p>
              <p className="mt-1 font-display text-5xl font-extrabold text-slate-900">
                {result.dv}
              </p>
              <p className="mt-2 font-mono text-lg font-semibold text-brand-900">
                {result.formatted}
              </p>
              {result.typedDv != null ? (
                <p className="mt-2 text-sm font-medium text-slate-700">
                  {result.matchesTypedDv
                    ? `El dígito ${result.typedDv} que venía después del guion coincide.`
                    : `El dígito después del guion era ${result.typedDv}. El que corresponde es ${result.dv}.`}
                </p>
              ) : null}
              <button
                type="button"
                className="mt-4 inline-flex items-center rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
                onClick={() => {
                  void navigator.clipboard?.writeText(result.formatted);
                }}
              >
                Copiar NIT con DV
              </button>
            </>
          )}
        </div>

        {result.ok ? (
          <details className="mt-5 rounded-xl border border-slate-200 bg-white">
            <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-slate-800">
              Ver cómo se calcula (paso a paso)
            </summary>
            <div className="border-t border-slate-100 px-4 py-3 text-sm text-slate-600">
              <p>
                Suma ponderada: <strong>{result.explain.sum}</strong> · Residuo módulo 11:{' '}
                <strong>{result.explain.rem}</strong> · DV:{' '}
                <strong>
                  {result.explain.rem > 1
                    ? `11 − ${result.explain.rem} = ${result.dv}`
                    : result.dv}
                </strong>
              </p>
              <div className="mt-3 max-h-48 overflow-auto">
                <table className="min-w-full text-left text-xs">
                  <thead className="text-slate-500">
                    <tr>
                      <th className="py-1 pr-3">Dígito</th>
                      <th className="py-1 pr-3">Peso</th>
                      <th className="py-1">Producto</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.explain.steps.map((s, i) => (
                      <tr key={`${s.digit}-${i}`} className="border-t border-slate-100">
                        <td className="py-1 pr-3 font-mono">{s.digit}</td>
                        <td className="py-1 pr-3">{s.weight}</td>
                        <td className="py-1">{s.product}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </details>
        ) : null}

        {result.ok ? (
          <ShareBar
            title="Dígito de verificación del NIT: cómo calcularlo"
            url="/herramientas/digito-verificacion-nit"
            lead="Envía esta calculadora"
            text={`El dígito de verificación de ${result.formatted} es ${result.dv}. Calcúlalo aquí:`}
          />
        ) : null}
      </div>
    </div>
  );
}
