'use client';

import { useMemo, useState } from 'react';
import ShareBar from '@/components/ShareBar';
import {
  PRIMA_ARTICLE_HREF,
  PRIMA_AUXILIO_TOPE,
  PRIMA_DEFAULT_AUXILIO,
  PRIMA_DEFAULT_SALARIO,
  PRIMA_PLAZO_DICIEMBRE,
  PRIMA_PLAZO_JUNIO,
  PRIMA_SEMESTER_DAYS,
  estimatePrima,
  formatPesos,
  formatPrimaBreakdown,
  parseDiasInput,
  parsePesosInput,
} from '@/lib/herramientas/prima-servicios';

const DAY_PRESETS = [
  { days: 180, label: 'Semestre completo (180)' },
  { days: 90, label: '3 meses (90)' },
  { days: 30, label: '1 mes (30)' },
] as const;

function formatInputPesos(n: number): string {
  return n.toLocaleString('es-CO');
}

/**
 * Calculadora interactiva de prima de servicios (3 pasos).
 * Resultado aproximado — anti zero-click.
 */
export default function PrimaServiciosCalculator() {
  const [salarioRaw, setSalarioRaw] = useState(
    formatInputPesos(PRIMA_DEFAULT_SALARIO),
  );
  const [incluirAuxilio, setIncluirAuxilio] = useState(true);
  const [auxilioRaw, setAuxilioRaw] = useState(
    formatInputPesos(PRIMA_DEFAULT_AUXILIO),
  );
  const [diasRaw, setDiasRaw] = useState(String(PRIMA_SEMESTER_DAYS));

  const salario = useMemo(() => parsePesosInput(salarioRaw), [salarioRaw]);
  const auxilio = useMemo(() => parsePesosInput(auxilioRaw), [auxilioRaw]);
  const dias = useMemo(() => parseDiasInput(diasRaw), [diasRaw]);

  const result = useMemo(() => {
    if (salario == null || dias == null) return null;
    return estimatePrima({
      salarioMensual: salario,
      incluirAuxilio,
      auxilioMonto: auxilio ?? 0,
      diasComputables: dias,
    });
  }, [salario, incluirAuxilio, auxilio, dias]);

  const overTope =
    incluirAuxilio && salario != null && salario > PRIMA_AUXILIO_TOPE;

  return (
    <div className="rounded-2xl border-2 border-brand-200 bg-white p-5 shadow-md sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
        Calculadora · 3 pasos
      </p>
      <p className="mt-1 text-sm text-slate-600">
        Estima tu prima con la fórmula habitual (base × días ÷ 360). Resultado{' '}
        <strong>aproximado</strong>.
      </p>

      {/* Paso 1 */}
      <div className="mt-6">
        <p className="text-sm font-semibold text-slate-900">
          1. Salario mensual
        </p>
        <label className="mt-2 block text-xs font-medium text-slate-500" htmlFor="prima-salario">
          Valor en pesos (COP)
        </label>
        <input
          id="prima-salario"
          type="text"
          inputMode="numeric"
          value={salarioRaw}
          onChange={(e) => setSalarioRaw(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 font-mono text-lg text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
          placeholder="1.750.905"
        />

        <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={incluirAuxilio}
            onChange={(e) => setIncluirAuxilio(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-700 focus:ring-brand-500"
          />
          <span>
            Incluir auxilio de transporte en la base
            <span className="mt-0.5 block text-xs text-slate-500">
              Regla habitual: salario ≤ 2 SMMLV (
              {formatPesos(PRIMA_AUXILIO_TOPE)} en 2026).
            </span>
          </span>
        </label>

        {incluirAuxilio ? (
          <div className="mt-3">
            <label
              className="block text-xs font-medium text-slate-500"
              htmlFor="prima-auxilio"
            >
              Monto del auxilio
            </label>
            <input
              id="prima-auxilio"
              type="text"
              inputMode="numeric"
              value={auxilioRaw}
              onChange={(e) => setAuxilioRaw(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 font-mono text-base text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
              placeholder="249.095"
            />
            {overTope ? (
              <p className="mt-2 text-xs text-amber-800">
                Tu salario supera el tope habitual de 2 SMMLV: revisa si realmente
                tienes derecho al auxilio.
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Paso 2 */}
      <div className="mt-6">
        <p className="text-sm font-semibold text-slate-900">
          2. Días laborados en el semestre
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {DAY_PRESETS.map((p) => (
            <button
              key={p.days}
              type="button"
              onClick={() => setDiasRaw(String(p.days))}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                dias === p.days
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-brand-300'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <label className="mt-3 block text-xs font-medium text-slate-500" htmlFor="prima-dias">
          O escribe los días (máx. 360)
        </label>
        <input
          id="prima-dias"
          type="text"
          inputMode="numeric"
          value={diasRaw}
          onChange={(e) => setDiasRaw(e.target.value)}
          className="mt-1.5 w-full max-w-[12rem] rounded-xl border border-slate-300 px-4 py-2.5 font-mono text-base text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
          placeholder="180"
        />
      </div>

      {/* Paso 3 — resultado */}
      <div className="mt-6 rounded-xl bg-slate-900 px-5 py-5 text-white">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-300">
          3. Prima estimada (aproximada)
        </p>
        <p className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          {result ? formatPesos(result.prima) : '—'}
        </p>
        {result ? (
          <p className="mt-2 text-sm text-slate-300">
            {formatPrimaBreakdown(result)}
            {result.auxilioAplicado > 0
              ? ` · auxilio ${formatPesos(result.auxilioAplicado)}`
              : ''}
          </p>
        ) : (
          <p className="mt-2 text-sm text-amber-200">
            Revisa el salario y los días para ver el resultado.
          </p>
        )}
        <p className="mt-3 text-xs leading-relaxed text-slate-400">
          Estimación educativa. No es liquidación oficial ni asesoría laboral.
          Variables, horas extras o novedades pueden cambiar la base real.
        </p>
      </div>

      {result ? (
        <ShareBar
          title="Calculadora de prima de servicios Colombia"
          url="/herramientas/calculadora-prima-servicios"
          lead="Envía este resultado"
          text={`Mi prima estimada es ${formatPesos(result.prima)}. Calcúlala aquí:`}
        />
      ) : null}

      <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-600">
        <p>
          <strong className="text-slate-800">Plazos del empleador:</strong> primera
          cuota ≤ {PRIMA_PLAZO_JUNIO}; segunda ≤ {PRIMA_PLAZO_DICIEMBRE} (art. 306
          CST).
        </p>
        <p className="mt-2">
          <a
            href={PRIMA_ARTICLE_HREF}
            className="font-medium text-brand-700 hover:underline"
          >
            Ampliar: guía prima diciembre 2026 →
          </a>
        </p>
      </div>
    </div>
  );
}
