'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type RitualStatus = {
  ok?: boolean;
  age_days?: number | null;
  checks?: { id?: string; ok?: boolean; msg?: string }[];
  next_actions?: string[];
  seasonal?: {
    current?: { month?: number; label?: string; actions?: string[] } | null;
  };
};

type Summary = {
  ok?: boolean;
  latest?: string | null;
  message?: string;
  meta?: Record<string, unknown>;
  has?: Record<string, boolean>;
  wave1?: string[];
  ritual?: RitualStatus | null;
  error?: string;
};

export default function OpsMetricasPage() {
  const [data, setData] = useState<Summary | null>(null);
  const [status, setStatus] = useState<'loading' | 'ok' | 'auth' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/ops/metrics-summary');
        if (res.status === 401) {
          if (!cancelled) setStatus('auth');
          return;
        }
        const json = (await res.json()) as Summary;
        if (!cancelled) {
          setData(json);
          setStatus('ok');
        }
      } catch {
        if (!cancelled) setStatus('error');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (status === 'loading') {
    return <p className="text-sm text-stone-500">Cargando…</p>;
  }

  if (status === 'auth') {
    return (
      <div className="space-y-3">
        <p className="text-stone-700">Necesitas iniciar sesión en Ops.</p>
        <Link href="/ops/login" className="font-medium text-teal-800 underline">
          Ir a acceso
        </Link>
      </div>
    );
  }

  if (status === 'error') {
    return <p className="text-sm text-red-700">Error al cargar el resumen.</p>;
  }

  const meta = data?.meta || {};
  const has = data?.has || {};
  const ga4 = (meta.ga4_overview || {}) as Record<string, unknown>;
  const ritual = data?.ritual;
  const adsenseHist = (meta.adsense_history || {}) as Record<string, unknown>;
  const season = ritual?.seasonal?.current;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Panel de métricas</h1>
        <p className="mt-2 text-sm text-stone-600">
          Snapshot:{' '}
          <strong>{data?.latest || 'ninguno'}</strong>
          {ritual?.age_days != null ? (
            <>
              {' '}
              · {ritual.age_days}d · ritual{' '}
              <span className={ritual.ok ? 'text-teal-800' : 'text-amber-800'}>
                {ritual.ok ? 'OK' : 'ATENCIÓN'}
              </span>
            </>
          ) : null}
          {data?.message ? (
            <>
              <br />
              <span className="text-amber-800">{data.message}</span>
            </>
          ) : null}
        </p>
      </div>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Clicks GSC" value={String(meta.gsc_total_clicks ?? '—')} />
        <Stat label="Impresiones GSC" value={String(meta.gsc_total_impressions ?? '—')} />
        <Stat label="Sesiones GA4" value={String(ga4.sessions ?? '—')} />
        <Stat label="Usuarios GA4" value={String(ga4.totalUsers ?? '—')} />
      </section>

      {adsenseHist.total_earnings != null ? (
        <section className="rounded-lg border border-stone-200 bg-white px-4 py-3 text-sm">
          <h2 className="font-semibold text-stone-900">AdSense (historia en meta)</h2>
          <p className="mt-1 text-stone-600">
            Periodo {String(adsenseHist.start ?? '?')} → {String(adsenseHist.end ?? '?')}:{' '}
            <strong>${String(adsenseHist.total_earnings)}</strong>
            {adsenseHist.late90_earnings != null ? (
              <>
                {' '}
                · últimos 90d ${String(adsenseHist.late90_earnings)}
              </>
            ) : null}
          </p>
        </section>
      ) : null}

      <section>
        <h2 className="text-lg font-semibold">Fuentes conectadas (último snapshot)</h2>
        <ul className="mt-2 space-y-1 text-sm">
          <Source ok={!!has.gsc} name="Search Console" />
          <Source ok={!!has.ga4} name="GA4" />
          <Source ok={!!has.adsense} name="AdSense" />
          <Source ok={!!has.youtube} name="YouTube" />
          <Source ok={!!has.ritual} name="Ritual" />
        </ul>
      </section>

      {ritual ? (
        <section className="rounded-lg border border-stone-200 bg-white p-4 text-sm text-stone-700">
          <h2 className="font-semibold text-stone-900">Ritual de medición</h2>
          {season ? (
            <p className="mt-2">
              Ventana mes {String(season.month).padStart(2, '0')}:{' '}
              <strong>{season.label}</strong>
            </p>
          ) : null}
          <ul className="mt-2 space-y-1">
            {(ritual.checks || []).slice(0, 8).map((c) => (
              <li key={c.id || c.msg} className={c.ok ? 'text-teal-800' : 'text-amber-800'}>
                {c.ok ? '✓' : '✗'} {c.msg}
              </li>
            ))}
          </ul>
          {(ritual.next_actions || []).length > 0 ? (
            <>
              <h3 className="mt-4 font-medium text-stone-900">Próximas acciones</h3>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {(ritual.next_actions || []).slice(0, 6).map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </>
          ) : null}
        </section>
      ) : null}

      <section>
        <h2 className="text-lg font-semibold">Rutas en vigilancia (`watch_paths`)</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-stone-700">
          {(data?.wave1 || []).map((p) => (
            <li key={p}>
              <code className="text-xs">{p}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-lg border border-stone-200 bg-white p-4 text-sm text-stone-700">
        <h2 className="font-semibold text-stone-900">Cómo alimentar este panel</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>
            Plan: <code className="rounded bg-stone-100 px-1">doc/ops/plan-medicion.md</code>
          </li>
          <li>
            <code className="rounded bg-stone-100 px-1">
              python scripts/metrics/run_all.py --with-adsense
            </code>
          </li>
          <li>
            Backlog:{' '}
            <code className="rounded bg-stone-100 px-1">doc/ops/backlog-crecimiento.md</code>
          </li>
          <li>
            Dashboard HTML:{' '}
            <code className="rounded bg-stone-100 px-1">tmp/metrics/…/dashboard.html</code>
          </li>
        </ol>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-stone-200 bg-white px-4 py-3">
      <div className="text-xs text-stone-500">{label}</div>
      <div className="mt-1 text-xl font-semibold text-teal-900">{value}</div>
    </div>
  );
}

function Source({ ok, name }: { ok: boolean; name: string }) {
  return (
    <li className={ok ? 'text-teal-800' : 'text-amber-800'}>
      {ok ? '●' : '○'} {name}: {ok ? 'datos en snapshot' : 'pendiente'}
    </li>
  );
}
