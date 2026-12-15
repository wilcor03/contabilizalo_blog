import type { Metadata } from 'next';
import { AdSenseBanner } from '@/components/AdSense';
import CategoryNav from '@/components/CategoryNav';
import FeaturedPost from '@/components/FeaturedPost';
import HomeCategorySummary from '@/components/HomeCategorySummary';
import HomeHero from '@/components/HomeHero';
import HomeIndicatorsStrip from '@/components/HomeIndicatorsStrip';
import PostCard from '@/components/PostCard';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { getAllCategories, getRecentPosts } from '@/lib/sanity';
import { generateOrganizationJsonLd, generateWebSiteJsonLd } from '@/lib/seo';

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
  const [categories, posts] = await Promise.all([getAllCategories(), getRecentPosts(13)]);

  const featured = posts[0];
  const list = posts.slice(1);
  const grid1 = list.slice(0, 6);
  const grid2 = list.slice(6, 12);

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
      <HomeIndicatorsStrip />
      <HomeCategorySummary categories={categories ?? []} />

      {featured ? <FeaturedPost post={featured} /> : null}

      {slotHomeFeatured ? <AdSenseBanner adSlot={slotHomeFeatured} /> : null}

      <div className="mb-8">
        <CategoryNav categories={categories ?? []} />
      </div>

      {list.length > 0 ? (
        <>
          {slotHomeTop ? <AdSenseBanner adSlot={slotHomeTop} /> : null}

          <section
            id="ultimos-articulos"
            className="mb-10"
            aria-labelledby="ultimos-articulos-heading"
          >
            <h2 id="ultimos-articulos-heading" className="home-section-title">
              Últimos artículos
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {grid1.map((post) => (
                <PostCard key={post._id} post={post} compact />
              ))}
            </div>

            {slotHomeMid ? <AdSenseBanner adSlot={slotHomeMid} /> : null}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {grid2.map((post) => (
                <PostCard key={post._id} post={post} compact />
              ))}
            </div>
          </section>
        </>
      ) : (
        <p className="text-center text-gray-500">No hay artículos publicados todavía.</p>
      )}
    </div>
    </>
  );
}
