import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getCategoryBySlug, getPostsByCategory, getAllCategories } from '@/lib/sanity';
import { generateCategoryBreadcrumbJsonLd, generateCategoryMetadata } from '@/lib/seo';
import CategoryNav from '@/components/CategoryNav';
import CategoryDescription from '@/components/CategoryDescription';
import ExcelCategoryHub from '@/components/ExcelCategoryHub';
import AdmixCategoryPromo from '@/components/AdmixCategoryPromo';
import PostCard from '@/components/PostCard';
import { AdSenseBanner, AdSenseMultiplex } from '@/components/AdSense';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { categoryNavLabel, EXCEL_BASICO_SLUG, INVENTARIOS_EXCEL_SLUG } from '@/lib/navLabels';

interface CategoryPageProps {
  params: { slug: string };
  searchParams: { page?: string };
}

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories
    .filter((cat) => Boolean(cat.slug?.current))
    .map((cat) => ({ slug: cat.slug.current }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = await getCategoryBySlug(params.slug);
  if (!category) return { title: 'Categoría no encontrada' };
  return generateCategoryMetadata(category);
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const rawPage = Number.parseInt(String(searchParams?.page ?? '1'), 10);
  const page =
    Number.isFinite(rawPage) && rawPage >= 1 ? Math.min(Math.floor(rawPage), 10_000) : 1;

  const [category, posts, allCategories] = await Promise.all([
    getCategoryBySlug(params.slug),
    getPostsByCategory(params.slug, page),
    getAllCategories(),
  ]);

  if (!category?.slug?.current) {
    notFound();
  }

  const slotCategoryTop = adsenseSlots.categoryTop();
  const slotCategoryEnd = adsenseSlots.categoryEnd();

  const displayTitle = categoryNavLabel(category);
  const categoryBreadcrumbLd = JSON.stringify(generateCategoryBreadcrumbJsonLd(category));
  const showExcelHub = params.slug === EXCEL_BASICO_SLUG && page === 1;
  const showAdmixPromo = params.slug === INVENTARIOS_EXCEL_SLUG && page === 1;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: categoryBreadcrumbLd }} />
    <div className="container-blog py-10">
      <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-gray-400">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <a href="/" className="hover:text-brand-600">
              Inicio
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li className="truncate text-gray-600">{displayTitle}</li>
        </ol>
      </nav>

      {/* Header de categoría */}
      <header className="mb-8">
        <p className="eyebrow mb-4">Categoría</p>
        <h1 className="page-title mb-4">{displayTitle}</h1>
        {category.description && (
          <CategoryDescription html={category.description} />
        )}
      </header>

      {/* Navegación de todas las categorías */}
      <div className="mb-8">
        <CategoryNav categories={allCategories} activeSlug={params.slug} />
      </div>

      {showExcelHub ? <ExcelCategoryHub /> : null}
      {showAdmixPromo ? <AdmixCategoryPromo /> : null}

      {slotCategoryTop ? <AdSenseBanner adSlot={slotCategoryTop} /> : null}

      {/* Grid de posts */}
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-400">
          <p>No hay artículos publicados en esta categoría todavía.</p>
        </div>
      )}

      {/* Paginación: 12 posts por página */}
      {(page > 1 || posts.length === 12) && (
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {page > 1 ? (
            <a
              href={page === 2 ? `/categoria/${params.slug}` : `/categoria/${params.slug}?page=${page - 1}`}
              className="btn-primary"
            >
              ← Anterior
            </a>
          ) : null}
          {posts.length === 12 ? (
            <a href={`/categoria/${params.slug}?page=${page + 1}`} className="btn-primary">
              Siguiente →
            </a>
          ) : null}
        </div>
      )}

      {slotCategoryEnd ? <AdSenseMultiplex adSlot={slotCategoryEnd} /> : null}
    </div>
    </>
  );
}
