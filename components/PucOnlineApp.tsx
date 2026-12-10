'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  PUC_CLASSES,
  PUC_META,
  getFeaturedPucAccounts,
  getPucAccount,
  getPucChildren,
  getPucClass,
  searchPuc,
  type PucAccount,
} from '@/lib/herramientas/puc';

function LevelBadge({ level }: { level: string }) {
  return (
    <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-slate-600">
      {level}
    </span>
  );
}

function NatureBadge({ nature }: { nature: string }) {
  if (!nature) return null;
  const debit = nature === 'Débito';
  return (
    <span
      className={
        debit
          ? 'rounded-md bg-sky-50 px-1.5 py-0.5 text-[10px] font-semibold text-sky-800'
          : 'rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-900'
      }
    >
      {nature}
    </span>
  );
}

function AccountRow({
  account,
  onSelect,
  active,
}: {
  account: PucAccount;
  onSelect: (code: string) => void;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(account.code)}
      className={`flex w-full items-start gap-3 rounded-xl border px-3 py-3 text-left transition ${
        active
          ? 'border-brand-400 bg-brand-50 ring-2 ring-brand-200'
          : 'border-slate-200 bg-white hover:border-brand-300 hover:bg-sky-50/40'
      }`}
    >
      <span className="shrink-0 font-mono text-sm font-bold text-brand-800">{account.code}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-slate-900">{account.name}</span>
        <span className="mt-1 flex flex-wrap items-center gap-1.5">
          <LevelBadge level={account.level} />
          <NatureBadge nature={account.nature} />
          {account.pyme ? (
            <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
              PyME
            </span>
          ) : null}
        </span>
      </span>
    </button>
  );
}

function DetailPanel({
  account,
  onSelect,
}: {
  account: PucAccount;
  onSelect: (code: string) => void;
}) {
  const classInfo = getPucClass(account.classId);
  const children = getPucChildren(account.code, 24);
  const parentCode =
    account.code.length > 1
      ? account.code.length >= 6
        ? account.code.slice(0, 4)
        : account.code.length >= 4
          ? account.code.slice(0, 2)
          : account.code.slice(0, 1)
      : null;
  const parent = parentCode ? getPucAccount(parentCode) : null;

  return (
    <div className="rounded-2xl border border-brand-200 bg-white p-5 shadow-sm sm:p-6">
      <p className="font-display text-[11px] font-bold uppercase tracking-[0.12em] text-brand-700">
        Cuenta seleccionada
      </p>
      <p className="mt-2 font-mono text-2xl font-bold tracking-tight text-slate-900">{account.code}</p>
      <h2 className="mt-1 font-display text-xl font-bold text-slate-900">{account.name}</h2>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <LevelBadge level={account.level} />
        <NatureBadge nature={account.nature} />
        {classInfo ? (
          <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700">
            Clase {classInfo.id} · {classInfo.name}
          </span>
        ) : null}
        {account.pyme ? (
          <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
            Sugerida PyME
          </span>
        ) : null}
        {account.historicInflation ? (
          <span className="rounded-md bg-rose-50 px-1.5 py-0.5 text-[10px] font-semibold text-rose-800">
            Histórico inflación
          </span>
        ) : null}
      </div>

      {account.gloss ? (
        <p className="mt-4 text-base leading-relaxed text-slate-700">{account.gloss}</p>
      ) : classInfo ? (
        <p className="mt-4 text-base leading-relaxed text-slate-700">
          Forma parte de la clase <strong>{classInfo.name}</strong>: {classInfo.summary}
        </p>
      ) : null}

      <p className="mt-3 text-sm text-slate-500">
        Naturaleza habitual en PUC comerciantes: <strong>{account.nature || '—'}</strong>. Confirma
        en tu política contable / NIIF.
      </p>

      {parent ? (
        <p className="mt-4 text-sm text-slate-600">
          Superior:{' '}
          <button
            type="button"
            onClick={() => onSelect(parent.code)}
            className="font-mono font-semibold text-brand-700 hover:underline"
          >
            {parent.code}
          </button>{' '}
          <span className="text-slate-500">{parent.name}</span>
        </p>
      ) : null}

      {children.length > 0 ? (
        <div className="mt-5">
          <p className="text-sm font-semibold text-slate-800">Cuentas / subcuentas hijas</p>
          <ul className="mt-2 max-h-48 space-y-1 overflow-y-auto text-sm">
            {children.map((c) => (
              <li key={c.code}>
                <button
                  type="button"
                  onClick={() => onSelect(c.code)}
                  className="font-mono text-brand-700 hover:underline"
                >
                  {c.code}
                </button>{' '}
                <span className="text-slate-600">{c.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

/**
 * App web: buscar / explorar PUC. Núcleo en `lib/herramientas/puc.ts`.
 */
export default function PucOnlineApp() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialQ = searchParams.get('q') || '';
  const initialClase = searchParams.get('clase') || '';
  const initialCode = searchParams.get('codigo') || '';

  const [query, setQuery] = useState(initialQ);
  const [classId, setClassId] = useState(initialClase);
  const [pymeOnly, setPymeOnly] = useState(false);
  const [selectedCode, setSelectedCode] = useState(initialCode);

  const syncUrl = useCallback(
    (next: { q?: string; clase?: string; codigo?: string }) => {
      const params = new URLSearchParams();
      const q = next.q ?? query;
      const clase = next.clase ?? classId;
      const codigo = next.codigo ?? selectedCode;
      if (q.trim()) params.set('q', q.trim());
      if (clase) params.set('clase', clase);
      if (codigo) params.set('codigo', codigo);
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [router, pathname, query, classId, selectedCode]
  );

  useEffect(() => {
    const t = window.setTimeout(() => {
      syncUrl({ q: query, clase: classId, codigo: selectedCode });
    }, 280);
    return () => window.clearTimeout(t);
  }, [query, classId, selectedCode, syncUrl]);

  const result = useMemo(
    () =>
      searchPuc({
        query,
        classId: classId || null,
        pymeOnly,
        limit: 50,
      }),
    [query, classId, pymeOnly]
  );

  const selected = selectedCode ? getPucAccount(selectedCode) : null;
  const featured = useMemo(() => getFeaturedPucAccounts(), []);

  function selectCode(code: string) {
    setSelectedCode(code);
    const acc = getPucAccount(code);
    if (acc && !query.trim()) {
      setQuery(code);
    }
  }

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-2xl border-2 border-brand-300 bg-gradient-to-br from-sky-50 via-white to-white shadow-md ring-1 ring-brand-100">
        <div className="border-b border-brand-200/80 bg-brand-600 px-5 py-4 text-white sm:px-7">
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-sky-100">
            PUC Colombia · consulta online
          </p>
          <p className="mt-1 font-display text-lg font-bold tracking-tight sm:text-xl">
            Busca por código o nombre de cuenta
          </p>
          <p className="mt-1 text-sm text-sky-100/95">
            {PUC_META.count.toLocaleString('es-CO')} cuentas · estructura tipo Dec. 2650/1993
          </p>
        </div>

        <div className="p-5 sm:p-7">
          <label htmlFor="puc-q" className="block font-display text-base font-bold text-slate-900">
            Código o nombre
          </label>
          <input
            id="puc-q"
            type="search"
            autoComplete="off"
            placeholder="Ej. 1105, caja, retención, clientes…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="mt-3 w-full rounded-xl border-2 border-brand-300 bg-white px-4 py-3.5 text-lg text-slate-900 outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/25"
          />

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setClassId('')}
              className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                !classId
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Todas
            </button>
            {PUC_CLASSES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setClassId(c.id)}
                className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                  classId === c.id
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {c.id} {c.name}
              </button>
            ))}
          </div>

          <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={pymeOnly}
              onChange={(e) => setPymeOnly(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
            />
            Solo sugeridas para PyME (subconjunto del Excel)
          </label>

          {classId ? (
            <p className="mt-3 text-sm text-slate-600">
              {getPucClass(classId)?.summary}
            </p>
          ) : null}
        </div>
      </div>

      <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
        {PUC_META.disclaimer}
      </p>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-2 lg:col-span-2">
          {result.ok === false ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-600">
              <p>{result.message}</p>
              <p className="mt-3 font-semibold text-slate-800">Cuentas frecuentes</p>
              <div className="mt-2 space-y-2">
                {featured.map((a) => (
                  <AccountRow
                    key={a.code}
                    account={a}
                    onSelect={selectCode}
                    active={selectedCode === a.code}
                  />
                ))}
              </div>
            </div>
          ) : (
            <>
              <p className="text-sm text-slate-500">
                {result.totalMatched.toLocaleString('es-CO')} resultado
                {result.totalMatched === 1 ? '' : 's'}
                {result.truncated ? ' (mostrando los primeros)' : ''}
              </p>
              <div className="max-h-[28rem] space-y-2 overflow-y-auto pr-1">
                {result.results.map((a) => (
                  <AccountRow
                    key={a.code}
                    account={a}
                    onSelect={selectCode}
                    active={selectedCode === a.code}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="lg:col-span-3">
          {selected ? (
            <DetailPanel account={selected} onSelect={selectCode} />
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
              Selecciona una cuenta de la lista para ver naturaleza, clase, glosa orientativa e
              hijas. También puedes abrir un enlace compartible con{' '}
              <span className="font-mono text-slate-800">?codigo=1105</span>.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
