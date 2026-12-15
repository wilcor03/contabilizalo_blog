import type { Metadata } from 'next';
import { INFORMACION_UTIL_CATEGORY_SLUG } from '@/lib/consultasNav';
import { POCKET_TOOLS } from '@/lib/pocketTools';
import { getSiteUrl } from '@/lib/siteUrl';

const PAGE_TITLE = 'Consultas contables Colombia: TRM, UVT y salario mínimo';
const PAGE_DESCRIPTION =
  'Consultas rápidas: TRM hoy, valor UVT 2026, salario mínimo 2027, auxilio de transporte, quién declara renta y tabla de retención en Excel.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'consultas contables colombia',
    'información útil contabilidad',
    'trm colombia hoy',
    'valor uvt 2026',
    'salario mínimo 2027',
    'auxilio de transporte 2027',
    'quién declara renta',
    'tabla retención fuente',
  ],
  alternates: { canonical: `${getSiteUrl()}/consultas` },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}/consultas`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
};

export default function ConsultasPage() {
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
          <li className="text-gray-600">Consultas</li>
        </ol>
      </nav>

      <header className="mx-auto mb-10 max-w-3xl text-center">
        <p className="eyebrow">Información útil</p>
        <h1 className="page-title mt-4">Consultas rápidas</h1>
        <p className="page-lead mx-auto">
          Indicadores y guías de bolsillo: dólar oficial, valor UVT, salario mínimo, declaración de
          renta y retención en la fuente. Las calculadoras interactivas están en{' '}
          <a href="/herramientas" className="font-medium text-brand-700 hover:underline">
            Herramientas
          </a>
          .
        </p>
      </header>

      <ul className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
        {POCKET_TOOLS.map((tool) => (
          <li key={tool.href}>
            <a
              href={tool.href}
              className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-brand-300 hover:shadow-md"
            >
              {tool.badge ? <span className="eyebrow w-fit">{tool.badge}</span> : null}
              <h2 className="mt-3 font-display text-xl font-bold text-slate-900">
                {tool.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {tool.description}
              </p>
              <span className="mt-4 text-sm font-semibold text-brand-700">Abrir →</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-slate-500">
        Categoría{' '}
        <a
          href={`/categoria/${INFORMACION_UTIL_CATEGORY_SLUG}`}
          className="font-medium text-brand-700 hover:underline"
        >
          Información útil
        </a>
        {' · '}
        <a href="/descargas" className="font-medium text-brand-700 hover:underline">
          Repositorio de descargas
        </a>
      </p>
    </div>
  );
}
