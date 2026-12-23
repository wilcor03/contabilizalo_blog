import Link from 'next/link';

export default function OpsHomePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Metrics Hub</h1>
        <p className="mt-2 max-w-2xl text-stone-600">
          Seguimiento SEO, GA4, AdSense y YouTube para decidir oleadas. Los datos vivos
          vienen de snapshots locales o de Looker Studio; esta zona no es pública.
        </p>
      </div>
      <ul className="space-y-3 text-sm">
        <li>
          <Link className="font-medium text-teal-800 underline" href="/ops/metricas">
            Panel de métricas
          </Link>
          <span className="text-stone-500"> — snapshot, ritual, watch_paths</span>
        </li>
        <li>
          <Link className="font-medium text-teal-800 underline" href="/ops/login">
            Acceso
          </Link>
          <span className="text-stone-500"> — cookie con OPS_DASHBOARD_SECRET</span>
        </li>
      </ul>
      <p className="text-sm text-stone-500">
        Medición:{' '}
        <code className="rounded bg-stone-200 px-1">doc/ops/plan-medicion.md</code>
        {' · '}
        Backlog:{' '}
        <code className="rounded bg-stone-200 px-1">doc/ops/backlog-crecimiento.md</code>
        {' · '}
        Hub:{' '}
        <code className="rounded bg-stone-200 px-1">doc/ops/metrics-hub.md</code>
      </p>
    </div>
  );
}
