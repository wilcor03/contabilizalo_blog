import type { Metadata } from 'next';
import { AdSenseBanner } from '@/components/AdSense';
import HomeCategorySummary, { HomePaths } from '@/components/HomeCategorySummary';
import HomeHero from '@/components/HomeHero';
import HomeIndicatorsStrip from '@/components/HomeIndicatorsStrip';
import PostCard from '@/components/PostCard';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { HOME_READING_SLUGS } from '@/lib/homeReading';
import { getPublishedPostsBySlugs } from '@/lib/sanity';
import { applyLaborTokensToPost } from '@/lib/laborIndicators';
import { generateOrganizationJsonLd, generateWebSiteJsonLd } from '@/lib/seo';
import { fetchTrmSnapshot } from '@/lib/trm';

const HOME_DESCRIPTION =
  'Aprende contabilidad y Excel con cursos en vídeo, plantillas y artículos prácticos para Colombia y Latinoamérica.';

export const metadata: Metadata = {
  title: { absolute: 'Contabilizalo.com — Aprende Contabilidad y Excel' },
  description: HOME_DESCRIPTION,
  keywords: [
    'contabilidad',
    'contabilidad Colombia',
    'Excel contable',
    'NIIF',
    'nómina',
    'tributaria',
    'cursos de contabilidad',
    'plantillas Excel',
  ],
  openGraph: {
    title: 'Contabilizalo.com — Aprende Contabilidad y Excel',
    description: HOME_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    siteName: 'Contabilizalo.com',
    images: [
      {
        url: '/logocontabilizalo-300x82.png',
        width: 300,
        height: 82,
        alt: 'Contabilizalo.com',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contabilizalo.com — Aprende Contabilidad y Excel',
    description: HOME_DESCRIPTION,
    images: ['/logocontabilizalo-300x82.png'],
  },
};

export default async function HomePage() {
  const [reading, trm] = await Promise.all([
    getPublishedPostsBySlugs([...HOME_READING_SLUGS]),
    fetchTrmSnapshot(1),
  ]);
  const posts = reading.map((post) => applyLaborTokensToPost(post));
  const grid1 = posts.slice(0, 3);
  const grid2 = posts.slice(3, 6);

  const slotHomeFeatured = adsenseSlots.homeFeatured();
  const slotHomeTop = adsenseSlots.homeTop();
  const slotHomeMid = adsenseSlots.homeMid();

  const webSiteLd = JSON.stringify(generateWebSiteJsonLd());
  const organizationLd = JSON.stringify(generateOrganizationJsonLd());

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: webSiteLd }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationLd }} />
      <div className="container-blog py-8 sm:py-12">
        <HomeHero />
        <HomePaths />

        {slotHomeFeatured ? <AdSenseBanner adSlot={slotHomeFeatured} /> : null}

        <HomeIndicatorsStrip trmValor={trm.current?.valor ?? null} />
        <HomeCategorySummary />

        {posts.length > 0 ? (
          <section
            id="ultimos-articulos"
            className="mb-10"
            aria-labelledby="ultimos-articulos-heading"
          >
            {slotHomeTop ? <AdSenseBanner adSlot={slotHomeTop} /> : null}
            <h2 id="ultimos-articulos-heading" className="home-section-title">
              Para leer ahora
            </h2>
            <p className="mt-2 mb-6 max-w-2xl text-sm text-slate-600 sm:text-base">
              IVA de enero, cesantías, el cierre y las cuentas que más se consultan.
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {grid1.map((post) => (
                <PostCard key={post._id} post={post} compact />
              ))}
            </div>

            {grid2.length > 0 && slotHomeMid ? <AdSenseBanner adSlot={slotHomeMid} /> : null}

            {grid2.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {grid2.map((post) => (
                  <PostCard key={post._id} post={post} compact />
                ))}
              </div>
            ) : null}
          </section>
        ) : (
          <p className="text-center text-gray-500">No hay artículos publicados todavía.</p>
        )}
      </div>
    </>
  );
}
