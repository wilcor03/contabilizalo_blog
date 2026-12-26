'use client';

import { useMemo, useState } from 'react';
import ShareBar from '@/components/ShareBar';
import { parseUvtAmount } from '@/lib/herramientas/uvt';
import { formatPesos } from '@/lib/herramientas/uvt-config.web';

type YearKey = '2025' | '2026';

const UVT: Record<YearKey, number> = {
  2025: 49_799,
  2026: 52_374,
};

type FieldId = 'ingresos' | 'patrimonio' | 'tarjeta' | 'compras' | 'consignaciones';

const FIELDS: {
  id: FieldId;
  label: string;
  uvt: number;
  /** Ingresos: iguales o superiores. Los demás: por encima del tope. */
  rule: 'gte' | 'gt';
  ruleLabel: string;
}[] = [
  {
    id: 'ingresos',
    label: 'Ingresos brutos del año',
    uvt: 1_400,
    rule: 'gte',
    ruleLabel: 'Declara desde 1.400 UVT',
  },
  {
    id: 'patrimonio',
    label: 'Patrimonio bruto al 31 de diciembre',
    uvt: 4_500,
    rule: 'gt',
    ruleLabel: 'Declara si pasa de 4.500 UVT',
  },
  {
    id: 'tarjeta',
    label: 'Consumos con tarjeta de crédito',
    uvt: 1_400,
    rule: 'gt',
    ruleLabel: 'Declara si pasa de 1.400 UVT',
  },
  {
    id: 'compras',
    label: 'Compras y consumos totales',
    uvt: 1_400,
    rule: 'gt',
    ruleLabel: 'Declara si pasa de 1.400 UVT',
  },
  {
    id: 'consignaciones',
    label: 'Consignaciones, depósitos o inversiones',
    uvt: 1_400,
    rule: 'gt',
    ruleLabel: 'Declara si pasa de 1.400 UVT',
  },
];

function formatUvt(n: number): string {
  return n.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/**
 * Chequeo de los topes de renta de la persona natural residente.
 * La comparación se hace en UVT: el tope en pesos es UVT × valor del año.
 */
export default function RentaTopesChecker() {
  const [year, setYear] = useState<YearKey>('2026');
  const [iva, setIva] = useState(false);
  const [values, setValues] = useState<Record<FieldId, string>>({
    ingresos: '',
    patrimonio: '',
    tarjeta: '',
    compras: '',
    consignaciones: '',
  });
  const uvt = UVT[year];

  const results = useMemo(() => {
    return FIELDS.map((field) => {
      const amount = parseUvtAmount(values[field.id]);
      const limit = field.uvt * uvt;
      let status: 'ok' | 'over' | 'empty' = 'empty';
      let inUvt: number | null = null;
      if (amount != null) {
        inUvt = amount / uvt;
        const over = field.rule === 'gte' ? inUvt >= field.uvt : inUvt > field.uvt;
        status = over ? 'over' : 'ok';
      }
      return { ...field, limit, amount, inUvt, status };
    });
  }, [values, uvt]);

  const filled = results.some((row) => row.status !== 'empty');
  const anyOver = iva || results.some((row) => row.status === 'over');
  const missing = results.filter((row) => row.status === 'empty').length;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <div className="flex flex-wrap gap-2">
        {(['2026', '2025'] as YearKey[]).map((y) => (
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
      <p className="mt-2 text-xs leading-relaxed text-slate-500">
        UVT {year} = {formatPesos(uvt)}. El año gravable {year} se declara en {Number(year) + 1}.
        El año gravable 2027 se deja en UVT hasta que exista la UVT oficial.
      </p>

      <label className="mt-5 flex items-start gap-3 text-sm text-slate-800">
        <input
          type="checkbox"
          checked={iva}
          onChange={(e) => setIva(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-700"
        />
        <span>
          Fui responsable de IVA al 31 de diciembre de {year}. En ese caso se declara aunque
          ningún tope se haya superado.
        </span>
      </label>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {FIELDS.map((field) => (
          <div key={field.id} className={field.id === 'consignaciones' ? 'sm:col-span-2' : ''}>
            <label className="block text-sm font-semibold text-slate-800" htmlFor={`renta-${field.id}`}>
              {field.label} (COP)
            </label>
            <input
              id={`renta-${field.id}`}
              type="text"
              inputMode="decimal"
              value={values[field.id]}
              onChange={(e) =>
                setValues((prev) => ({
                  ...prev,
                  [field.id]: e.target.value,
                }))
              }
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 font-mono text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
              placeholder="Ej. 80.000.000"
            />
          </div>
        ))}
      </div>

      <ul className="mt-6 space-y-3">
        {results.map((row) => (
          <li
            key={row.id}
            className={`rounded-xl border px-4 py-3 ${
              row.status === 'over'
                ? 'border-amber-300 bg-amber-50'
                : row.status === 'ok'
                  ? 'border-emerald-200 bg-emerald-50/60'
                  : 'border-slate-200 bg-slate-50'
            }`}
          >
            <p className="font-semibold text-slate-900">{row.label}</p>
            <p className="mt-1 text-sm text-slate-600">
              {row.ruleLabel}. Tope en pesos: {formatPesos(row.limit)}.
            </p>
            {row.status === 'over' ? (
              <p className="mt-1 text-sm font-medium text-amber-900">
                {formatPesos(row.amount!)} equivalen a {formatUvt(row.inUvt!)} UVT. Este tope
                queda superado.
              </p>
            ) : null}
            {row.status === 'ok' ? (
              <p className="mt-1 text-sm font-medium text-emerald-900">
                {formatPesos(row.amount!)} equivalen a {formatUvt(row.inUvt!)} UVT. Queda dentro
                de este tope.
              </p>
            ) : null}
          </li>
        ))}
      </ul>

      {filled || iva ? (
        <p className="mt-4 rounded-xl bg-slate-900 px-4 py-3 text-sm leading-relaxed text-white">
          {iva
            ? `Ser responsable de IVA al cierre de ${year} obliga a declarar renta, aunque los topes en pesos no se hayan pasado.`
            : anyOver
              ? 'Con al menos un tope superado, la persona natural residente queda obligada a declarar. Basta uno.'
              : missing > 0
                ? 'Con lo digitado, ningún tope queda superado. Completa los datos que falten antes de concluir.'
                : 'Con estas cifras, ningún tope de esta lista queda superado y no marcaste responsable de IVA.'}{' '}
          La norma de cada caso está en{' '}
          <a href="/quien-declara-renta-colombia" className="font-semibold underline">
            quién declara renta
          </a>
          .
        </p>
      ) : null}

      {filled || iva ? (
        <ShareBar
          title="Topes para declarar renta en UVT"
          url="/herramientas/topes-renta-uvt"
          lead="Envía este resultado"
          text={
            anyOver
              ? 'Con estos datos se supera al menos un tope para declarar renta. Revísalo aquí:'
              : 'Con estos datos, los topes digitados quedan sin superar. Revísalo aquí:'
          }
        />
      ) : null}
    </div>
  );
}
