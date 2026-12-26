'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import {
  IMPUESTO_VEHICULAR_FICHAS,
  IMPUESTO_VEHICULAR_REVIEWED_AT,
  fichaSharePath,
  resolveLugar,
  type ImpuestoVehicularFicha,
} from '@/lib/herramientas/impuesto-vehicular';
import { getSiteUrl } from '@/lib/siteUrl';

const ESTADO_LABEL: Record<ImpuestoVehicularFicha['estado'], string> = {
  vigente: 'Calendario 2027 en firme',
  proyecto: 'Calendario 2027 en proyecto',
  pendiente: 'Calendario 2027 pendiente',
};

function FichaCard({
  ficha,
  destacada,
}: {
  ficha: ImpuestoVehicularFicha;
  destacada: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    const url = `${getSiteUrl()}${fichaSharePath(ficha.id)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article
      id={ficha.id}
      className={
        'scroll-mt-24 rounded-2xl border bg-white p-5 shadow-sm ' +
        (destacada ? 'border-brand-400 ring-2 ring-brand-200' : 'border-slate-200')
      }
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {ficha.tipo === 'distrito' ? 'Distrito' : 'Departamento'}
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-slate-900">{ficha.nombre}</h3>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
          {ESTADO_LABEL[ficha.estado]}
        </span>
      </div>

      <p className="mt-3 text-sm text-slate-600">
        Cobra: <strong className="font-semibold text-slate-800">{ficha.entidad}</strong>
      </p>
      <p className="mt-2 text-sm text-slate-600">
        Ciudades de búsqueda: {ficha.ciudades.join(', ')}.
      </p>

      <dl className="mt-4 space-y-2 text-sm text-slate-700">
        <div>
          <dt className="font-semibold text-slate-900">Descuento</dt>
          <dd>{ficha.descuento ?? 'Sin dato oficial de 2027 en esta revisión.'}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-900">Fecha límite</dt>
          <dd>{ficha.fechaLimite ?? 'Pendiente de publicación oficial.'}</dd>
        </div>
        {ficha.amnistia ? (
          <div>
            <dt className="font-semibold text-slate-900">Alivio o amnistía</dt>
            <dd>{ficha.amnistia}</dd>
          </div>
        ) : null}
      </dl>

      <p className="mt-3 text-sm leading-relaxed text-slate-600">{ficha.nota}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <a
          href={ficha.payUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          Ir al portal oficial
        </a>
        <button
          type="button"
          onClick={copyLink}
          className="inline-flex h-10 items-center rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 hover:border-brand-200 hover:bg-brand-50"
        >
          {copied ? 'Enlace copiado' : 'Copiar enlace de esta ficha'}
        </button>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-slate-500">
        Fuente:{' '}
        <a
          href={ficha.fuenteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-brand-700 hover:underline"
        >
          {ficha.fuenteLabel}
        </a>
        . Revisión: {IMPUESTO_VEHICULAR_REVIEWED_AT}.
      </p>
    </article>
  );
}

export default function ImpuestoVehicularApp() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initial = searchParams.get('lugar') || '';
  const [query, setQuery] = useState(initial);

  const match = useMemo(() => resolveLugar(query), [query]);
  const destacadaId = match.kind === 'one' ? match.ficha.id : null;

  const syncUrl = useCallback(
    (next: string) => {
      const lugar = next.trim();
      const resolved = resolveLugar(lugar);
      const hash = resolved.kind === 'one' ? `#${resolved.ficha.id}` : '';
      const qs = lugar ? `?lugar=${encodeURIComponent(lugar)}` : '';
      router.replace(`${pathname}${qs}${hash}`, { scroll: false });
    },
    [pathname, router],
  );

  useEffect(() => {
    const timer = window.setTimeout(() => syncUrl(query), 280);
    return () => window.clearTimeout(timer);
  }, [query, syncUrl]);

  useEffect(() => {
    if (!destacadaId) return;
    const node = document.getElementById(destacadaId);
    node?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [destacadaId]);

  let status = 'Escribe la ciudad de matrícula o el departamento. La placa no indica dónde se paga.';
  if (match.kind === 'one') {
    status = `El vehículo matriculado en ${match.ficha.nombre} se consulta en esta ficha.`;
  } else if (match.kind === 'many') {
    status = `Hay varias coincidencias: ${match.fichas.map((ficha) => ficha.nombre).join(', ')}. Elige una.`;
  } else if (match.kind === 'none') {
    status = 'No encontramos ese lugar. Revisa la escritura o elige la ficha en la lista.';
  }

  return (
    <div>
      <div className="rounded-2xl border-2 border-brand-300 bg-gradient-to-br from-sky-50 via-white to-white p-5 shadow-md sm:p-6">
        <label htmlFor="lugar-vehiculo" className="font-display text-base font-bold text-slate-900">
          ¿Dónde está matriculado el vehículo?
        </label>
        <p className="mt-1 text-sm text-slate-600">
          Ciudad o departamento. Ejemplo: Medellín, Soacha, Cali o Bogotá.
        </p>
        <input
          id="lugar-vehiculo"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ciudad o departamento de matrícula"
          className="mt-3 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
          autoComplete="off"
        />
        <p className="mt-3 text-sm text-slate-700" role="status">
          {status}
        </p>
        {match.kind === 'one' ? (
          <a
            href={`#${match.ficha.id}`}
            className="mt-3 inline-flex text-sm font-semibold text-brand-700 hover:underline"
          >
            Ir a la ficha de {match.ficha.nombre}
          </a>
        ) : null}
      </div>

      <div className="mt-6 space-y-4">
        {IMPUESTO_VEHICULAR_FICHAS.map((ficha) => (
          <FichaCard key={ficha.id} ficha={ficha} destacada={ficha.id === destacadaId} />
        ))}
      </div>
    </div>
  );
}
