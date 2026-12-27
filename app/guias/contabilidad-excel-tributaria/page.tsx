import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getAllCategories, getCategoryBySlug } from '@/lib/sanity';
import {
  generateBasicaMapItemListJsonLd,
  generateCategoryBreadcrumbJsonLd,
  generateCategoryMetadata,
} from '@/lib/seo';
import CategoryNav from '@/components/CategoryNav';
import ContabilidadBasicaHub from '@/components/ContabilidadBasicaHub';
import { AdSenseBanner, AdSenseMultiplex } from '@/components/AdSense';
import { adsenseSlots } from '@/lib/adsenseSlots';
import {
  CONTABILIDAD_BASICA_SLUG,
  contabilidadBasicaHubLessons,
} from '@/lib/contabilidadBasicaCourse';
import { getContabilidadBasicaLessons } from '@/lib/courseLessons';
import { getSiteUrl } from '@/lib/siteUrl';

export const revalidate = false;

export async function generateMetadata(): Promise<Metadata> {
  const category = await getCategoryBySlug(CONTABILIDAD_BASICA_SLUG);
  if (!category) return { title: 'Contabilidad, Excel y Tributaria' };
  return generateCategoryMetadata(category);
}

export default async function ContabilidadGuiasPage() {
  const [category, allCategories, courseLessons] = await Promise.all([
    getCategoryBySlug(CONTABILIDAD_BASICA_SLUG),
    getAllCategories(),
    getContabilidadBasicaLessons(),
  ]);

  if (!category?.slug?.current) notFound();

  const slotCategoryTop = adsenseSlots.categoryTop();
  const slotCategoryEnd = adsenseSlots.categoryEnd();
  const displayTitle = 'Contabilidad, Excel y Tributaria';
  const categoryBreadcrumbLd = JSON.stringify(
    generateCategoryBreadcrumbJsonLd({ ...category, title: displayTitle })
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: categoryBreadcrumbLd }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateBasicaMapItemListJsonLd(
              contabilidadBasicaHubLessons(courseLessons).map((lesson) => ({
                name: lesson.publicTitle,
                url: `${getSiteUrl()}/${lesson.publicSlug}`,
              }))
            )
          ),
        }}
      />
      <div className="container-blog py-6">
        <nav aria-label="Ruta de navegación" className="mb-4 text-sm text-gray-400">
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

        <ContabilidadBasicaHub lessons={courseLessons} />

        <div className="mt-8">
          <CategoryNav categories={allCategories} activeSlug={CONTABILIDAD_BASICA_SLUG} />
        </div>

        {slotCategoryTop ? (
          <div className="mt-8">
            <AdSenseBanner adSlot={slotCategoryTop} />
          </div>
        ) : null}

        {slotCategoryEnd ? <AdSenseMultiplex adSlot={slotCategoryEnd} /> : null}
      </div>
    </>
  );
}
