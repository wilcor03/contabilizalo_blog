import type { Metadata } from 'next';
import { getAllDownloadResources } from '@/lib/sanity';
import { getSiteUrl } from '@/lib/siteUrl';
import { ADMIX_FEATURED } from '@/lib/navLabels';
import { filterStandaloneDownloads } from '@/lib/standaloneDownloads';
import { seoDownloadTitle } from '@/lib/downloadSeo';
import { AdSenseBanner } from '@/components/AdSense';
import AdmixFeaturedDownload from '@/components/AdmixFeaturedDownload';
import DownloadsGrid from '@/components/DownloadsGrid';
import { adsenseSlots } from '@/lib/adsenseSlots';

const PAGE_TITLE = 'Descargar plantillas Excel gratis';
const PAGE_DESCRIPTION =
  'Descarga gratis formatos Excel: recibo de caja, caja menor, PUC, inventarios ADMIX, egreso, cotización, nómina, macros y RUES editable. Actualizados y listos para Contabilizalo.com.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'descargar plantillas excel',
    'formato factura de venta excel',
    'plantilla factura de venta colombia',
    'formato recibo de caja excel',
    'formato comprobante de egreso',
    'plantilla excel inventarios ADMIX',
    'formatos contables excel gratis',
    'macros excel descargar',
    'plantilla cotización excel',
    'formulario rues editable',
    'descargar formulario rues pdf',
  ],
  alternates: {
    canonical: `${getSiteUrl()}/descargas`,
  },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}/descargas`,
    images: [{ url: '/og-default.jpg', width: 1200, height: 630, alt: PAGE_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/og-default.jpg'],
  },
};

export const revalidate = false;

export default async function DescargasPage() {
  const rawResources = await getAllDownloadResources();

  // Orden = DOWNLOADS_CATALOG (relevancia de búsqueda)
  const allResources = filterStandaloneDownloads(rawResources);

  const admixFile =
    allResources.find(
      (r) =>
        r.postSlug === ADMIX_FEATURED.downloadPostSlug &&
        (r.fileType === 'excel' || r.fileType === 'zip')
    ) ||
    allResources.find((r) => r.postSlug === ADMIX_FEATURED.downloadPostSlug) ||
    rawResources.find(
      (r) =>
        r.postSlug === ADMIX_FEATURED.downloadPostSlug &&
        (r.fileType === 'excel' || r.fileType === 'zip')
    );

  const rest = allResources.filter((r) => !admixFile || r.key !== admixFile.key);

  const excelCount = allResources.filter((r) => r.fileType === 'excel' || r.fileType === 'zip').length;
  const slotTop = adsenseSlots.downloadsTop();
  const slotMid = adsenseSlots.downloadsMid();
  const base = getSiteUrl();

  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${base}/descargas`,
    isPartOf: { '@type': 'WebSite', name: 'Contabilizalo.com', url: base },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: (admixFile ? 1 : 0) + rest.length,
      itemListElement: [
        ...(admixFile
          ? [
              {
                '@type': 'ListItem',
                position: 1,
                name: ADMIX_FEATURED.seoTitle,
                url: `${base}/descargas`,
              },
            ]
          : []),
        ...rest.slice(0, 49).map((r, i) => ({
          '@type': 'ListItem',
          position: (admixFile ? 2 : 1) + i,
          name: seoDownloadTitle(r),
          url: `${base}/${r.postSlug}`,
        })),
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />
      <div className="container-blog py-10">
        <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-gray-400">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <a href="/" className="hover:text-brand-600">
                Inicio
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-600">Descargas</li>
          </ol>
        </nav>

        <header className="mx-auto mb-10 max-w-3xl text-center">
          <p className="eyebrow">Recursos gratis</p>
          <h1 className="page-title mt-4">Descargar plantillas Excel gratis</h1>
          <p className="page-lead mx-auto">
            Empieza con <strong>ADMIX</strong> (inventarios con macros) o busca abajo recibo de
            caja, caja menor, PUC, egreso y cotización. Hay {excelCount} formatos listos: cada
            botón abre la versión recomendada y la clásica cuando aplica.
          </p>
        </header>

        {admixFile ? (
          <AdmixFeaturedDownload file={admixFile} />
        ) : null}

        {slotTop ? <AdSenseBanner adSlot={slotTop} /> : null}

        <section aria-labelledby="otras-descargas-heading" className="mt-10">
          <h2 id="otras-descargas-heading" className="section-title--ruled text-center sm:text-left">
            Formatos y plantillas Excel
          </h2>
          <p className="mt-3 text-center text-base text-slate-600 sm:text-left">
            Comprobantes, recibos, conciliaciones, nómina, macros y utilidades. No incluimos los
            Excel de acompañamiento de las clases.
          </p>
          <DownloadsGrid resources={rest} midAdSlot={slotMid} />
        </section>
      </div>
    </>
  );
}
