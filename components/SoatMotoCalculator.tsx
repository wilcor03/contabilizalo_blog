'use client';

import { useMemo, useState } from 'react';
import ShareBar from '@/components/ShareBar';
import {
  SOAT_DEFAULT_CILINDRAJE,
  SOAT_DEFAULT_KIND,
  SOAT_DEFAULT_YEAR,
  SOAT_TOOL_HREF,
  calculateSoatMoto,
  formatPesos,
  formatSoatBreakdown,
  type SoatVehicleKind,
  type SoatYearKey,
} from '@/lib/herramientas/soat-moto';

const KINDS: { id: SoatVehicleKind; label: string; hint: string }[] = [
  { id: 'moto', label: 'Moto', hint: 'Según cilindraje' },
  { id: 'ciclomotor', label: 'Ciclomotor', hint: 'Hasta 50 cc o 4 kW' },
  {
    id: 'motocarro',
    label: 'Motocarro',
    hint: 'Tricimoto, cuadriciclo o 5 pasajeros',
  },
];

const YEARS: {
  id: SoatYearKey;
  label: string;
  hint: string;
}[] = [
  { id: '2026', label: '2026', hint: 'Lo que pagas hoy' },
  { id: '2027', label: '2027', hint: 'Cuánto costaría' },
];

const CC_PRESETS = [100, 125, 150, 200, 250] as const;

export default function SoatMotoCalculator() {
  const [kind, setKind] = useState<SoatVehicleKind>(SOAT_DEFAULT_KIND);
  const [cilindrajeRaw, setCilindrajeRaw] = useState(String(SOAT_DEFAULT_CILINDRAJE));
  const [year, setYear] = useState<SoatYearKey>(SOAT_DEFAULT_YEAR);

  const result = useMemo(
    () => calculateSoatMoto({ kind, cilindrajeRaw, year }),
    [kind, cilindrajeRaw, year],
  );

  const otherYear = useMemo(() => {
    const nextYear: SoatYearKey = year === '2026' ? '2027' : '2026';
    const next = calculateSoatMoto({ kind, cilindrajeRaw, year: nextYear });
    return next.ok ? next : null;
  }, [year, kind, cilindrajeRaw]);

  const cilindrajeNumber = Number(cilindrajeRaw.replace(',', '.'));
  const total2026 = result.ok
    ? year === '2026'
      ? result.total
      : otherYear?.total
    : null;
  const total2027 = result.ok
    ? year === '2027'
      ? result.total
      : otherYear?.total
    : null;
  const diferencia =
    total2026 != null && total2027 != null ? total2027 - total2026 : null;

  return (
    <div className="rounded-2xl border-2 border-brand-200 bg-white p-4 shadow-md sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
        ¿De qué año quieres el precio?
      </p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {YEARS.map((item) => {
          const active = year === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setYear(item.id)}
              aria-pressed={active}
              className={`rounded-xl border px-3 py-3 text-left transition ${
                active
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-brand-300'
              }`}
            >
              <span className="block font-display text-2xl font-extrabold tracking-tight">
                {item.label}
              </span>
              <span
                className={`mt-0.5 block text-xs ${
                  active ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                {item.hint}
                {item.id === '2027' ? ' · proyecto' : ' · vigente'}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-slate-600">
        Elige el tipo. Si es moto, escribe el cilindraje de la tarjeta de propiedad.
      </p>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {KINDS.map((item) => {
          const active = kind === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setKind(item.id)}
              className={`rounded-xl border px-2 py-2.5 text-center transition sm:px-3 ${
                active
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-brand-300'
              }`}
            >
              <span className="block text-sm font-semibold">{item.label}</span>
              <span
                className={`mt-0.5 block text-[11px] leading-tight ${
                  active ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                {item.hint}
              </span>
            </button>
          );
        })}
      </div>

      {kind === 'moto' ? (
        <div className="mt-4">
          <label
            className="block text-xs font-medium text-slate-500"
            htmlFor="soat-cilindraje"
          >
            Cilindraje en cc
          </label>
          <input
            id="soat-cilindraje"
            type="text"
            inputMode="decimal"
            value={cilindrajeRaw}
            onChange={(e) => setCilindrajeRaw(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 font-mono text-lg text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
            placeholder="150"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            {CC_PRESETS.map((cc) => (
              <button
                key={cc}
                type="button"
                onClick={() => setCilindrajeRaw(String(cc))}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  cilindrajeNumber === cc
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-brand-300'
                }`}
              >
                {cc} cc
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Mira el cilindraje en la tarjeta de propiedad, no el nombre comercial.
          </p>
        </div>
      ) : null}

      <div className="mt-4 rounded-xl bg-slate-900 px-4 py-4 text-white sm:px-5">
        {result.ok ? (
          <>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-300">
              {result.officialTotal
                ? 'Cuánto debes pagar por el SOAT en 2026'
                : 'Cuánto costaría el SOAT en 2027, todavía no oficial'}
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {formatPesos(result.total)}
            </p>
            <p className="mt-2 text-sm text-slate-200">{result.categoryLabel}</p>
            <p className="mt-1 text-sm text-slate-300">{formatSoatBreakdown(result)}</p>

            {total2026 != null && total2027 != null && diferencia != null ? (
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setYear('2026')}
                  className={`rounded-lg px-3 py-2 text-left ${
                    year === '2026' ? 'bg-white/15' : 'bg-white/5'
                  }`}
                >
                  <span className="block text-[11px] uppercase tracking-wide text-slate-300">
                    2026 vigente
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold">
                    {formatPesos(total2026)}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setYear('2027')}
                  className={`rounded-lg px-3 py-2 text-left ${
                    year === '2027' ? 'bg-white/15' : 'bg-white/5'
                  }`}
                >
                  <span className="block text-[11px] uppercase tracking-wide text-amber-200">
                    2027 proyecto
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold">
                    {formatPesos(total2027)}
                  </span>
                </button>
                <p className="col-span-2 text-xs leading-relaxed text-slate-300">
                  {diferencia > 0
                    ? `En 2027 subiría unos ${formatPesos(diferencia)}.`
                    : diferencia < 0
                      ? `En 2027 bajaría unos ${formatPesos(Math.abs(diferencia))}.`
                      : 'El estimado de 2027 queda igual al de 2026.'}{' '}
                  El valor de 2027 puede cambiar cuando salga la circular.
                </p>
              </div>
            ) : null}

            <p className="mt-3 text-xs leading-relaxed text-slate-400">{result.note}</p>
          </>
        ) : (
          <>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-300">
              Total a pagar
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold tracking-tight">—</p>
            <p className="mt-2 text-sm text-amber-200">{result.message}</p>
          </>
        )}
      </div>

      {result.ok && total2026 != null && total2027 != null ? (
        <ShareBar
          title="Cuánto debo pagar por el SOAT de moto"
          url={SOAT_TOOL_HREF}
          lead="Envía esta comparación"
          text={`${result.categoryLabel}: ${formatPesos(total2026)} en 2026 y unos ${formatPesos(total2027)} en 2027, proyecto. Calcúlalo aquí:`}
        />
      ) : null}
    </div>
  );
}
