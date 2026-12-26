'use client';

import { useMemo, useState } from 'react';
import ShareBar from '@/components/ShareBar';
import {
  GMF_EXEMPT_PESOS,
  GMF_LOW_AMOUNT_PESOS,
  GMF_TOOL_HREF,
  calculateGmf,
  formatPesos,
  parsePesosInput,
  type GmfAccountKind,
} from '@/lib/herramientas/gmf-4x1000';

const AMOUNT_PRESETS = [100_000, 1_000_000, 5_000_000, 20_000_000] as const;

const KINDS: { id: GmfAccountKind; label: string; hint: string }[] = [
  {
    id: 'gravada',
    label: 'Se cobra completo',
    hint: 'Cuenta corriente, empresa, o todavía no tienes la exención.',
  },
  {
    id: 'ahorros',
    label: 'Ahorros con exención',
    hint: `Persona natural. Tope ${formatPesos(GMF_EXEMPT_PESOS)} al mes.`,
  },
  {
    id: 'bajo-monto',
    label: 'Depósito de bajo monto',
    hint: `Tope propio ${formatPesos(GMF_LOW_AMOUNT_PESOS)} al mes, si el banco lo tiene así.`,
  },
];

function formatInputPesos(n: number): string {
  return n.toLocaleString('es-CO');
}

export default function GmfCalculator() {
  const [amountRaw, setAmountRaw] = useState(formatInputPesos(1_000_000));
  const [kind, setKind] = useState<GmfAccountKind>('gravada');
  const [alreadyRaw, setAlreadyRaw] = useState('0');

  const amount = useMemo(() => parsePesosInput(amountRaw), [amountRaw]);
  const already = useMemo(() => parsePesosInput(alreadyRaw) ?? 0, [alreadyRaw]);

  const result = useMemo(() => {
    if (amount == null) return null;
    return calculateGmf({ amount, kind, alreadyMoved: already });
  }, [amount, kind, already]);

  return (
    <div className="rounded-2xl border-2 border-brand-200 bg-white p-5 shadow-md sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
        Calculadora del 4x1000
      </p>
      <p className="mt-1 text-sm text-slate-600">
        Escribe el monto que sale de la cuenta. El resultado muestra el impuesto y
        lo que se debita en total.
      </p>

      <div className="mt-6">
        <label
          className="block text-sm font-semibold text-slate-900"
          htmlFor="gmf-monto"
        >
          1. Monto del movimiento
        </label>
        <input
          id="gmf-monto"
          type="text"
          inputMode="numeric"
          value={amountRaw}
          onChange={(e) => setAmountRaw(e.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-mono text-lg text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
          placeholder="1.000.000"
        />
        <div className="mt-2 flex flex-wrap gap-2">
          {AMOUNT_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setAmountRaw(formatInputPesos(preset))}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                amount === preset
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-brand-300'
              }`}
            >
              {formatPesos(preset)}
            </button>
          ))}
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold text-slate-900">
          2. ¿Esta cuenta tiene exención?
        </legend>
        <div className="mt-2 grid gap-2">
          {KINDS.map((item) => (
            <label
              key={item.id}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border px-3 py-3 text-sm ${
                kind === item.id
                  ? 'border-brand-400 bg-brand-50'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <input
                type="radio"
                name="gmf-kind"
                checked={kind === item.id}
                onChange={() => setKind(item.id)}
                className="mt-1"
              />
              <span>
                <span className="font-semibold text-slate-900">{item.label}</span>
                <span className="mt-0.5 block text-xs text-slate-500">{item.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {kind !== 'gravada' ? (
        <div className="mt-4">
          <label
            className="block text-xs font-medium text-slate-500"
            htmlFor="gmf-ya"
          >
            Lo que ya salió este mes y cuenta para ese tope
          </label>
          <input
            id="gmf-ya"
            type="text"
            inputMode="numeric"
            value={alreadyRaw}
            onChange={(e) => setAlreadyRaw(e.target.value)}
            className="mt-1.5 w-full max-w-xs rounded-xl border border-slate-300 px-4 py-2.5 font-mono text-base text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
          />
        </div>
      ) : null}

      <div className="mt-6 rounded-xl bg-slate-900 px-5 py-5 text-white">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-300">
          3. 4x1000 de este movimiento
        </p>
        <p className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          {result ? formatPesos(result.tax) : '—'}
        </p>
        {result ? (
          <ul className="mt-3 space-y-1 text-sm text-slate-300">
            <li>Sale de la cuenta: {formatPesos(result.amount)}</li>
            <li>Total debitado con el 4x1000: {formatPesos(result.totalDebit)}</li>
            {result.exemptCap != null ? (
              <li>
                Exento en este movimiento: {formatPesos(result.exemptApplied)}. Te
                queda del tope: {formatPesos(result.remainingAfter ?? 0)}.
              </li>
            ) : (
              <li>Sin exención: el 4x1000 se calcula sobre todo el monto.</li>
            )}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-amber-200">Escribe un monto en pesos.</p>
        )}
        <p className="mt-3 text-xs leading-relaxed text-slate-400">
          Cuenta de práctica. El banco liquida el cobro y puede redondear distinto.
          Recibir una transferencia no genera este impuesto para quien recibe.
        </p>
      </div>

      {result ? (
        <ShareBar
          title="Calculadora del 4x1000"
          url={GMF_TOOL_HREF}
          lead="Envía este resultado"
          text={`El 4x1000 de ${formatPesos(result.amount)} es ${formatPesos(result.tax)}. Calcúlalo aquí:`}
        />
      ) : null}
    </div>
  );
}
