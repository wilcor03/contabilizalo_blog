import type { Metadata } from 'next';
import { getAllDownloadResources } from '@/lib/sanity';
import { getSiteUrl } from '@/lib/siteUrl';
import { ADMIX_FEATURED } from '@/lib/navLabels';
import { ADMIX_LANDING_PATH } from '@/lib/admixGuide';
import { findCatalogEntryByPostSlug } from '@/lib/downloadsCatalog';
import {
  downloadResourceFromCatalog,
  filterStandaloneDownloads,
} from '@/lib/standaloneDownloads';
import AdmixLanding from '@/components/AdmixLanding';
import type { DownloadVersionOption } from '@/components/DownloadButton';

const PAGE_TITLE = 'ADMIX — Plantilla Excel control de inventarios';
const PAGE_DESCRIPTION =
  'Descarga gratis ADMIX FREE: kardex, entradas, salidas e informe en Excel. Compara con ADMIX PRO (próximamente): cuentas por cobrar, por pagar, más registros y reportes.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    'plantilla excel inventarios ADMIX',
    'descargar ADMIX inventarios excel',
    'kardex excel gratis',
    'control de inventarios excel',
    'ADMIX PRO cuentas por cobrar',
  ],
  alternates: {
    canonical: `${getSiteUrl()}${ADMIX_LANDING_PATH}`,
  },
  openGraph: {
    title: `${PAGE_TITLE} | Contabilizalo.com`,
    description: PAGE_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: `${getSiteUrl()}${ADMIX_LANDING_PATH}`,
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

export default async function AdmixPage() {
  const rawResources = await getAllDownloadResources();
  const allResources = filterStandaloneDownloads(rawResources);

  const catalog = findCatalogEntryByPostSlug(ADMIX_FEATURED.downloadPostSlug);

  // Prod (Sanity) puede no tener aún downloadableFiles del hub; el zip vive en /downloads.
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
    ) ||
    (catalog ? downloadResourceFromCatalog(catalog) : undefined);

  if (!admixFile) {
    return (
      <div className="container-blog py-16">
        <h1 className="page-title">ADMIX</h1>
        <p className="mt-4 text-slate-600">
          La plantilla estará disponible en breve.{' '}
          <a href="/descargas" className="font-medium text-brand-700 hover:underline">
            Ver descargas
          </a>
        </p>
      </div>
    );
  }
  const versions: DownloadVersionOption[] | undefined = catalog?.versions?.map((v) => ({
    id: v.id,
    version: v.version,
    label: v.label,
    description: v.description,
    fileUrl: v.fileUrl,
    title: ADMIX_FEATURED.seoTitle,
    linkTitle: v.linkTitle,
    fileType: v.fileType || admixFile.fileType,
    recommended: v.recommended,
    badge: v.badge,
  }));

  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'ADMIX FREE',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Windows, Excel',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'COP',
      availability: 'https://schema.org/InStock',
      url: `${getSiteUrl()}${ADMIX_LANDING_PATH}`,
    },
    description: PAGE_DESCRIPTION,
    url: `${getSiteUrl()}${ADMIX_LANDING_PATH}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
      />
      <AdmixLanding file={admixFile} versions={versions} />
    </>
  );
}
