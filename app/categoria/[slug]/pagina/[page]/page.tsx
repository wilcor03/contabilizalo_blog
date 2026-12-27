import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { getCategoryPaginatedSitemapPages } from '@/lib/sanity';
import { CategoryRoute, categoryMetadata } from '../../../CategoryRoute';

interface CategoryPagedProps {
  params: { slug: string; page: string };
}

export const revalidate = false;
export const dynamicParams = true;

export async function generateStaticParams() {
  const pages = await getCategoryPaginatedSitemapPages();
  return pages.map(({ slug, page }) => ({ slug, page: String(page) }));
}

export async function generateMetadata({ params }: CategoryPagedProps): Promise<Metadata> {
  return categoryMetadata(params.slug);
}

export default async function CategoryPagedPage({ params }: CategoryPagedProps) {
  const page = Number.parseInt(params.page, 10);
  if (!Number.isInteger(page) || String(page) !== params.page || page < 2 || page > 10_000) {
    if (page === 1) permanentRedirect(`/categoria/${params.slug}`);
    notFound();
  }
  return <CategoryRoute slug={params.slug} page={page} />;
}
