import type { Metadata } from 'next';
import { getRecentPosts, getAllCategories } from '@/lib/sanity';
import CategoryNav from '@/components/CategoryNav';
import PostCard from '@/components/PostCard';
import FeaturedPost from '@/components/FeaturedPost';
import { AdSenseBanner } from '@/components/AdSense';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { getSiteUrl } from '@/lib/siteUrl';
import { absolutizeAssetUrl } from '@/lib/mediaUrl';

const siteUrl = getSiteUrl();

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getRecentPosts(1);
  const featured = posts[0];
  const ogImageUrl = featured?.featuredImage?.url;
  const absoluteOg = absolutizeAssetUrl(ogImageUrl);

  return {
    title: 'Blog de Contabilidad, Excel y NIIF | Contabilizalo.com',
    description:
      'Artículos prácticos sobre contabilidad, tributaria, NIIF, Excel y nómina para Colombia y Latinoamérica. Aprende con ejemplos reales.',
    alternates: { canonical: siteUrl },
    openGraph: {
      title: 'Blog de Contabilidad, Excel y NIIF | Contabilizalo.com',
      description:
        'Artículos prácticos sobre contabilidad, tributaria, NIIF, Excel y nómina para Colombia y Latinoamérica.',
      url: siteUrl,
      type: 'website',
      locale: 'es_CO',
      images:
        absoluteOg ?
          [
            {
              url: absoluteOg,
              width: 1200,
              height: 630,
              alt: featured?.title ?? 'Contabilizalo.com',
            },
          ]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Blog de Contabilidad, Excel y NIIF | Contabilizalo.com',
      images: absoluteOg ? [absoluteOg] : undefined,
    },
  };
}

export default async function HomePage() {
  const [posts, categories] = await Promise.all([
    getRecentPosts(13),
    getAllCategories(),
  ]);

  const list = posts ?? [];
  const featured = list[0];
  const grid1 = list.slice(1, 7);
  const grid2 = list.slice(7, 13);
  const slotHomeFeatured = adsenseSlots.homeFeatured();
  const slotHomeTop = adsenseSlots.homeTop();
  const slotHomeMid = adsenseSlots.homeMid();

  return (
    <div className="container-blog py-8 sm:py-10">
      <section className="mb-8 text-center sm:mb-10" aria-label="Introducción">
        <h1 className="mb-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
          Blog de Contabilidad
        </h1>
        <p className="mx-auto max-w-2xl text-base text-gray-500 sm:text-lg">
          Aprende contabilidad, NIIF, tributaria, Excel y nómina con artículos claros y ejemplos
          prácticos para Colombia y Latinoamérica.
        </p>
      </section>

      {featured ? <FeaturedPost post={featured} /> : null}

      {slotHomeFeatured ? <AdSenseBanner adSlot={slotHomeFeatured} /> : null}

      <div className="mb-8">
        <CategoryNav categories={categories ?? []} />
      </div>

      {list.length > 0 ? (
        <>
          {slotHomeTop ? <AdSenseBanner adSlot={slotHomeTop} /> : null}
          {grid1.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {grid1.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          ) : null}
          {slotHomeMid ? <AdSenseBanner adSlot={slotHomeMid} /> : null}
          {grid2.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {grid2.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          ) : null}
        </>
      ) : (
        <div className="py-20 text-center text-gray-400">
          <p className="text-lg">No hay artículos publicados todavía.</p>
          <p className="mt-2 text-sm">Vuelve pronto — estamos migrando el contenido.</p>
        </div>
      )}
    </div>
  );
}
