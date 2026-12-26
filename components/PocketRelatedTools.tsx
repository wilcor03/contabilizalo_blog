import { POCKET_TOOLS } from '@/lib/pocketTools';

export default function PocketRelatedTools({ currentHref }: { currentHref: string }) {
  const others = POCKET_TOOLS.filter((t) => t.href !== currentHref);
  if (others.length === 0) return null;

  return (
    <section className="mt-12 border-t border-slate-200 pt-8">
      <h2 className="section-title--ruled">Otras consultas rápidas</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {others.map((tool) => (
          <li key={tool.href}>
            <a
              href={tool.href}
              className="block rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand-300 hover:shadow-sm"
            >
              <span className="font-display text-base font-semibold text-slate-900">
                {tool.title}
              </span>
              <p className="mt-1 text-sm text-slate-600">{tool.description}</p>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-slate-500">
        Las consultas de nómina están en el{' '}
        <a
          href="/categoria/curso-nomina-y-laboral-gratis-en-video-online"
          className="font-medium text-brand-700 hover:underline"
        >
          mapa laboral
        </a>
        . Las tributarias están en el{' '}
        <a
          href="/guias/contabilidad-excel-tributaria"
          className="font-medium text-brand-700 hover:underline"
        >
          mapa de contabilidad
        </a>
        .
      </p>
    </section>
  );
}
