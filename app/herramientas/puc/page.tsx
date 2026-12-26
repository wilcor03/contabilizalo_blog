import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AdSenseBanner, AdSenseInArticle } from '@/components/AdSense';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import PucOnlineApp from '@/components/PucOnlineApp';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { resolveCatalogDownloads } from '@/lib/catalogDownload';
import { PUC_CLASSES, PUC_META } from '@/lib/herramientas/puc';
import { getSiteUrl } from '@/lib/siteUrl';

const PAGE_TITLE = 'PUC online Colombia: consultar plan único de cuentas';
const PAGE_DESCRIPTION =
  'Consulta gratis el plan único de cuentas (PUC) Colombia: busca por código o nombre, mira naturaleza Débito/Crédito y descarga el Excel. Referencia Dec. 2650/1993.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'puc online',
    'plan único de cuentas colombia',
    'puc comerciantes',
    'decreto 2650',
    'cuenta 1105',
    'cuenta 1305',
    'plan de cuentas excel',
    'puc pyme',
    'catálogo cuentas contables',
  ],
  alternates: { canonical: `${getSiteUrl()}/herramientas/puc` },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}/herramientas/puc`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
};

function PucAppFallback() {
  return (
    <div className="animate-pulse rounded-2xl border-2 border-brand-200 bg-sky-50/50 p-8 text-sm text-slate-500">
      Cargando consultor PUC…
    </div>
  );
}

export default function PucOnlinePage() {
  const slotTop = adsenseSlots.articleTop();
  const slotMid = adsenseSlots.articleInContent();
  const slotBottom = adsenseSlots.articleBottom();
  const base = getSiteUrl();
  const excelDownloads = resolveCatalogDownloads([PUC_META.downloadCatalogId]);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: PAGE_TITLE,
      url: `${base}/herramientas/puc`,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'COP' },
      description: PAGE_DESCRIPTION,
      inLanguage: 'es-CO',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '¿Qué es el PUC en Colombia?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'El Plan Único de Cuentas (PUC) comerciantes (Decreto 2650 de 1993) es un catálogo de referencia de cuentas contables muy usado en la práctica. Bajo NIIF no es el único catálogo obligatorio genérico: cada entidad adapta su plan.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Esta herramienta es el PUC NIIF oficial?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Es una consulta pedagógica basada en la estructura tipo PUC comerciantes. Confirma códigos y políticas con tu contador y el marco NIIF / supervisor que te aplique.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Puedo descargar el plan de cuentas en Excel?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sí. En Contabilizalo puedes descargar el Excel del PUC (versión limpia con filtro PyME) desde esta página o desde el artículo de la sección de descargas.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Qué significa la naturaleza Débito o Crédito?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Indica el lado habitual de la cuenta en el PUC comerciantes (p. ej. activos e gastos suelen ser débito; pasivos, patrimonio e ingresos, crédito). Hay excepciones y cuentas de orden; verifica en tu política contable.',
          },
        },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-blog py-8">
        <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-gray-400">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <a href="/" className="hover:text-brand-600">
                Inicio
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a href="/herramientas" className="hover:text-brand-600">
                Herramientas
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-600">PUC online</li>
          </ol>
        </nav>

        <header className="mx-auto mb-8 max-w-3xl">
          <p className="eyebrow">Herramienta gratis</p>
          <h1 className="page-title mt-4">PUC online Colombia: consulta el plan de cuentas</h1>
          <p className="page-lead">
            Busca por código o nombre ({PUC_META.count.toLocaleString('es-CO')} cuentas), filtra por
            clase o PyME y mira naturaleza Débito/Crédito. Estructura de referencia tipo Decreto
            2650 de 1993 — con descarga Excel en la misma página.
          </p>
        </header>

        <div className="mx-auto max-w-4xl">
          <Suspense fallback={<PucAppFallback />}>
            <PucOnlineApp />
          </Suspense>

          {excelDownloads.length > 0 ? (
            <CatalogDownloadCta
              items={excelDownloads}
              heading="Descarga el PUC en Excel"
              lead="Misma base del consultor online: catálogo limpio, hoja PyME sugerida y aviso NIIF. La versión más reciente aparece primero en el modal."
              className="mt-8"
            />
          ) : null}

          {slotTop ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotTop} />
            </div>
          ) : null}

          <section className="mt-10 max-w-3xl">
            <h2 className="section-title--ruled">Qué es el PUC y qué consulta esta herramienta</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              El <strong>plan único de cuentas</strong> para comerciantes (Decreto 2650 de 1993)
              organiza clases (activo, pasivo, patrimonio, ingresos, gastos, costos y orden) en
              grupos, cuentas y subcuentas. En la práctica colombiana sigue siendo la base de
              muchos Excel, ERP y cursos, aunque bajo <strong>NIIF</strong> cada entidad define su
              catálogo.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Aquí puedes consultar códigos y nombres al instante, ver la naturaleza habitual y una
              glosa orientativa en cuentas frecuentes. No inventamos códigos: el listado sale del
              Excel Contabilizalo PUC v2.
            </p>
          </section>

          <section className="mt-10 max-w-3xl">
            <h2 className="section-title--ruled">Clases del plan de cuentas</h2>
            <ul className="mt-4 space-y-3 text-base text-slate-600">
              {PUC_CLASSES.map((c) => (
                <li key={c.id}>
                  <strong className="text-slate-900">
                    {c.id} · {c.name}
                  </strong>{' '}
                  ({c.nature}). {c.summary}
                </li>
              ))}
            </ul>
          </section>

          {slotMid ? (
            <div className="mt-8">
              <AdSenseInArticle adSlot={slotMid} />
            </div>
          ) : null}

          <section className="mt-10 max-w-3xl">
            <h2 className="section-title--ruled">Cómo usarla</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base text-slate-600">
              <li>Escribe un código (ej. 1105) o un nombre (ej. clientes, retención).</li>
              <li>Opcional: filtra por clase 1–9 o marca «solo PyME».</li>
              <li>Selecciona un resultado para ver detalle, cuenta padre e hijas.</li>
              <li>Descarga el Excel si necesitas el catálogo completo filtrable offline.</li>
            </ol>
          </section>

          <section className="mt-10 max-w-3xl">
            <h2 className="section-title--ruled">Preguntas frecuentes</h2>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Qué es el PUC en Colombia?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              Es el catálogo de cuentas del Decreto 2650/1993 (comerciantes), muy usado como
              referencia. Bajo NIIF no sustituye por sí solo la política contable de la entidad.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Esto es el PUC NIIF oficial?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              No. Es consulta pedagógica / práctica. El CTCP ha aclarado que no hay un único
              catálogo genérico obligatorio de presentación bajo NIIF.
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Dónde descargo el plan de cuentas en Excel?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              En el botón de descarga de esta página o en el artículo{' '}
              <a
                href={`/${PUC_META.downloadPostSlug}`}
                className="font-medium text-brand-700 hover:underline"
              >
                Plan único de cuentas (PUC) en Excel
              </a>
              .
            </p>
            <h3 className="mt-5 font-display text-base font-semibold text-slate-900">
              ¿Habrá una URL por cada cuenta?
            </h3>
            <p className="mt-2 text-base text-slate-600">
              Por ahora el hub concentra la consulta (mejor para el usuario y evita contenido
              fino). Puedes compartir{' '}
              <span className="font-mono text-slate-800">?codigo=1105</span>. URLs dedicadas solo
              para cuentas con demanda real quedarán para una fase posterior.
            </p>
          </section>

          <p className="mt-8 text-sm text-slate-500">
            Relacionado:{' '}
            <a
              href="/cuentas-contables-de-contabilidad"
              className="font-medium text-brand-700 hover:underline"
            >
              Cuentas contables y PUC
            </a>
            {' · '}
            <a
              href="/metodo-de-inventario-peps"
              className="font-medium text-brand-700 hover:underline"
            >
              Método PEPS
            </a>
            {' · '}
            <a
              href="/formato-kardex-inventarios-excel-gratis"
              className="font-medium text-brand-700 hover:underline"
            >
              Kardex en Excel
            </a>
            {' · '}
            <a href="/admix" className="font-medium text-brand-700 hover:underline">
              ADMIX costos
            </a>
            {' · '}
            <a href="/descargas" className="font-medium text-brand-700 hover:underline">
              Todas las descargas
            </a>
            {' · '}
            <a href="/herramientas" className="font-medium text-brand-700 hover:underline">
              Herramientas
            </a>
          </p>

          {slotBottom ? (
            <div className="mt-8">
              <AdSenseBanner adSlot={slotBottom} />
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}
