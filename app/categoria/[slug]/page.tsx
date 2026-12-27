import type { Metadata } from 'next';
import { getAllCategories } from '@/lib/sanity';
import { CategoryRoute, categoryMetadata } from '../CategoryRoute';

interface CategoryPageProps {
  params: { slug: string };
}

/** Página 1 de la categoría. Sin `searchParams`, para poder guardarla en caché. */
export const revalidate = false;
export const dynamicParams = true;

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories
    .filter((cat) => Boolean(cat.slug?.current))
    .map((cat) => ({ slug: cat.slug.current }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  return categoryMetadata(params.slug);
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  return <CategoryRoute slug={params.slug} page={1} />;
}
