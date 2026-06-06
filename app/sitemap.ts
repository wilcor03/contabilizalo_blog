import type { MetadataRoute } from 'next';
import { getAllPostsForSitemap, getAllCategories } from '@/lib/sanity';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://contabilizalo.com';

/**
 * Sitemap automático de Next.js 14.
 * Incluye: home, posts individuales y páginas de categorías.
 * Se regenera automáticamente en cada build (o con ISR si se configura revalidate).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories] = await Promise.all([
    getAllPostsForSitemap(),
    getAllCategories(),
  ]);

  const safePosts = posts ?? [];
  const safeCategories = categories ?? [];

  const postUrls: MetadataRoute.Sitemap = safePosts.map((post) => ({
    url: `${siteUrl}/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const categoryUrls: MetadataRoute.Sitemap = safeCategories.map((cat) => ({
    url: `${siteUrl}/categoria/${cat.slug.current}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    ...categoryUrls,
    ...postUrls,
  ];
}
