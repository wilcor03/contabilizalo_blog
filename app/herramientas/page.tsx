import type { Metadata } from 'next';
import { HERRAMIENTAS_CATALOG } from '@/lib/herramientas/catalog';
import { getSiteUrl } from '@/lib/siteUrl';

const PAGE_TITLE = 'Herramientas contables y tributarias gratis';
const PAGE_DESCRIPTION =
  'Herramientas gratis Contabilizalo: calculadora del 4x1000, dígito NIT, convertidor UVT, SOAT de moto, impuesto vehicular, calendario tributario DIAN, PUC online y asientos de retención. Sin registro, para pyme y contadores en Colombia.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'herramientas contables',
    'calculadora dígito verificación',
    'convertidor uvt',
    'herramientas tributarias colombia',
  ],
  alternates: { canonical: `${getSiteUrl()}/herramientas` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}/herramientas`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
};

export default function HerramientasHubPage() {
  return (
    <div className="container-blog py-10">
      <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-gray-400">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <a href="/" className="hover:text-brand-600">
              Inicio
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-gray-600">Herramientas</li>
        </ol>
      </nav>

      <header className="mx-auto mb-10 max-w-3xl text-center">
        <p className="eyebrow">Apps gratis</p>
        <h1 className="page-title mt-4">Herramientas</h1>
        <p className="page-lead mx-auto">
          Calculadoras y consultas listas: NIT, UVT, SOAT de moto, impuesto vehicular, calendario
          tributario DIAN, PUC online y asientos de IVA/retefuente. Sin registro. Ideal para
          consultas rápidas mientras trabajas.
        </p>
      </header>

      <ul className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
        {HERRAMIENTAS_CATALOG.map((tool) => {
          const ready = tool.ready !== false;
          const cardClass =
            'flex h-full flex-col rounded-2xl border p-6 shadow-sm transition ' +
            (ready
              ? 'border-slate-200 bg-white hover:border-brand-300 hover:shadow-md'
              : 'border-dashed border-slate-200 bg-slate-50 opacity-90');
          const inner = (
            <>
              {tool.badge ? <span className="eyebrow w-fit">{tool.badge}</span> : null}
              <h2 className="mt-3 font-display text-xl font-bold text-slate-900">{tool.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {tool.description}
              </p>
              <span className="mt-4 text-sm font-semibold text-brand-700">
                {ready ? 'Abrir →' : 'En backlog'}
              </span>
            </>
          );
          return (
            <li key={tool.href}>
              {ready ? (
                <a href={tool.href} className={cardClass}>
                  {inner}
                </a>
              ) : (
                <div className={cardClass} aria-disabled>
                  {inner}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-slate-500">
        ¿Buscas indicadores?{' '}
        <a href="/guias/contabilidad-excel-tributaria" className="font-medium text-brand-700 hover:underline">
          Guías de contabilidad
        </a>
        {' · '}
        <a href="/descargas" className="font-medium text-brand-700 hover:underline">
          Descargas Excel
        </a>
      </p>
    </div>
  );
}
