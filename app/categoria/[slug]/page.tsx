import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import {
  getCategoryBySlug,
  getPostsByCategory,
  getPostsInCategoryChronological,
  getAllCategories,
} from '@/lib/sanity';
import {
  generateBasicaMapItemListJsonLd,
  generateCategoryBreadcrumbJsonLd,
  generateCategoryMetadata,
} from '@/lib/seo';
import CategoryNav from '@/components/CategoryNav';
import CategoryDescription from '@/components/CategoryDescription';
import ExcelCategoryHub from '@/components/ExcelCategoryHub';
import ExcelCategoryLanding from '@/components/ExcelCategoryLanding';
import AdmixCategoryPromo from '@/components/AdmixCategoryPromo';
import ContabilidadBasicaHub from '@/components/ContabilidadBasicaHub';
import LaboralHub from '@/components/LaboralHub';
import PostCard from '@/components/PostCard';
import { AdSenseBanner, AdSenseMultiplex } from '@/components/AdSense';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { categoryNavLabel, EXCEL_BASICO_SLUG, INVENTARIOS_EXCEL_SLUG } from '@/lib/navLabels';
import {
  CONTABILIDAD_BASICA_MAP_PATH,
  CONTABILIDAD_BASICA_SLUG,
  GUIAS_CONTABILIDAD_SLUG,
  contabilidadBasicaHubLessons,
} from '@/lib/contabilidadBasicaCourse';
import { excelCategoryRedirect, excelHubRedirect } from '@/lib/excelCourses';
import { getExcelCategoryLanding } from '@/lib/excelCategoryLandings';
import { getContabilidadBasicaLessons } from '@/lib/courseLessons';
import { getNominaLaboralLessons } from '@/lib/nominaLaboralLessons';
import {
  NOMINA_LABORAL_SLUG,
  nominaLaboralHubLessons,
} from '@/lib/nominaLaboralCourse';
import { getSiteUrl } from '@/lib/siteUrl';
import { applyLaborTokensToPost } from '@/lib/laborIndicators';
import { overlayPostTitle } from '@/lib/gscWaveOverlays';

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
  if (params.slug === CONTABILIDAD_BASICA_SLUG) {
    permanentRedirect(CONTABILIDAD_BASICA_MAP_PATH);
  }
  const excelRedirect = excelCategoryRedirect(params.slug);
  if (excelRedirect) permanentRedirect(excelRedirect);

  const rawPage = Number.parseInt(String(searchParams?.page ?? '1'), 10);
  const page =
    Number.isFinite(rawPage) && rawPage >= 1 ? Math.min(Math.floor(rawPage), 10_000) : 1;
  const excelLanding = getExcelCategoryLanding(params.slug);
  if (excelLanding && page > 1) permanentRedirect(`/categoria/${params.slug}`);

  const showBasicaHub = params.slug === CONTABILIDAD_BASICA_SLUG;
  const showLaboralHub = params.slug === NOMINA_LABORAL_SLUG;
  const hiddenGuides = params.slug === GUIAS_CONTABILIDAD_SLUG;
  const [category, posts, excelPosts, allCategories, courseLessons, laboralLessons] = await Promise.all([
    getCategoryBySlug(params.slug),
    getPostsByCategory(params.slug, page),
    excelLanding ? getPostsInCategoryChronological(params.slug) : Promise.resolve([]),
    getAllCategories(),
    showBasicaHub ? getContabilidadBasicaLessons() : Promise.resolve([]),
    showLaboralHub ? getNominaLaboralLessons() : Promise.resolve([]),
  ]);

  if (!category?.slug?.current) {
    notFound();
  }

  const slotCategoryTop = adsenseSlots.categoryTop();
  const slotCategoryEnd = adsenseSlots.categoryEnd();

  const displayTitle = showBasicaHub
    ? 'Contabilidad, Excel y Tributaria'
    : showLaboralHub
      ? 'Laboral'
      : hiddenGuides
      ? 'Guías de contabilidad'
      : excelLanding
        ? excelLanding.h1
        : categoryNavLabel(category);
  const categoryBreadcrumbLd = JSON.stringify(
    generateCategoryBreadcrumbJsonLd(
      showBasicaHub || excelLanding ? { ...category, title: displayTitle } : category
    )
  );
  const showExcelHub = params.slug === EXCEL_BASICO_SLUG && page === 1 && !excelLanding;
  const showAdmixPromo = params.slug === INVENTARIOS_EXCEL_SLUG && page === 1;
  const siteUrl = getSiteUrl();
  const excelFaqLd = excelLanding
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: excelLanding.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      }
    : null;
  const excelListedPosts = excelPosts
    .filter((post) => post.slug?.current && !excelHubRedirect(post.slug.current))
    .map((post) => ({
      ...post,
      title: overlayPostTitle(post.slug?.current, post.title),
    }));
  const excelListLd = excelLanding
    ? {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: excelLanding.h1,
        description: excelLanding.lead,
        url: `${siteUrl}/categoria/${excelLanding.slug}`,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: excelListedPosts.length,
          itemListElement: excelListedPosts.map((post, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: post.courseTitle?.trim() || post.title,
            url: `${siteUrl}/${post.slug!.current}`,
          })),
        },
      }
    : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: categoryBreadcrumbLd }} />
      {showBasicaHub ? (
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
      ) : null}
      {excelFaqLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(excelFaqLd) }}
        />
      ) : null}
      {excelListLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(excelListLd) }}
        />
      ) : null}
      {showLaboralHub ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              generateBasicaMapItemListJsonLd(
                nominaLaboralHubLessons(laboralLessons).map((lesson) => ({
                  name: lesson.publicTitle,
                  url: `${getSiteUrl()}/${lesson.publicSlug}`,
                }))
              )
            ),
          }}
        />
      ) : null}
    <div className={`container-blog ${showBasicaHub || showLaboralHub || excelLanding ? 'py-6' : 'py-10'}`}>
      <nav aria-label="Ruta de navegación" className={`${showBasicaHub || showLaboralHub || excelLanding ? 'mb-4' : 'mb-6'} text-sm text-gray-400`}>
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

      {showBasicaHub ? (
        <ContabilidadBasicaHub lessons={courseLessons} />
      ) : showLaboralHub ? (
        <LaboralHub lessons={laboralLessons} />
      ) : excelLanding ? (
        <ExcelCategoryLanding landing={excelLanding} posts={excelListedPosts} />
      ) : hiddenGuides ? (
        <header className="mb-8 max-w-2xl">
          <p className="eyebrow mb-4">Guías</p>
          <h1 className="page-title mb-4">Guías de contabilidad, Excel y tributaria</h1>
          <p className="text-base leading-relaxed text-slate-600">
            Estas guías se recorren desde el mapa de temas.{' '}
            <a href={CONTABILIDAD_BASICA_MAP_PATH} className="font-medium text-brand-700 hover:underline">
              Abrir el mapa de contabilidad, Excel y tributaria
            </a>
            .
          </p>
        </header>
      ) : (
        <>
          <header className="mb-8">
            <p className="eyebrow mb-4">Categoría</p>
            <h1 className="page-title mb-4">{displayTitle}</h1>
            {category.description ? <CategoryDescription html={category.description} /> : null}
          </header>

          <div className="mb-8">
            <CategoryNav categories={allCategories} activeSlug={params.slug} />
          </div>
        </>
      )}

      {showExcelHub ? <ExcelCategoryHub /> : null}
      {showAdmixPromo ? <AdmixCategoryPromo /> : null}

      {slotCategoryTop && !showBasicaHub && !showLaboralHub && !hiddenGuides && !excelLanding ? (
        <AdSenseBanner adSlot={slotCategoryTop} />
      ) : null}

      {/* Grid de posts. El mapa, la categoría oculta y las portadas de Excel no listan el archivo inverso. */}
      {showBasicaHub || showLaboralHub || hiddenGuides || excelLanding ? null : posts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post._id} post={applyLaborTokensToPost(post)} />
          ))}
        </div>
      ) : showBasicaHub || showLaboralHub || hiddenGuides || excelLanding ? null : (
        <div className="text-center py-20 text-gray-400">
          <p>No hay artículos publicados en esta categoría todavía.</p>
        </div>
      )}

      {/* Paginación: 12 posts por página */}
      {!showBasicaHub && !showLaboralHub && !hiddenGuides && !excelLanding && (page > 1 || posts.length === 12) && (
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

      {showBasicaHub || showLaboralHub || excelLanding ? (
        <div className="mt-8">
          <CategoryNav categories={allCategories} activeSlug={params.slug} />
        </div>
      ) : null}

      {slotCategoryTop && (showBasicaHub || showLaboralHub || excelLanding) ? (
        <div className="mt-8">
          <AdSenseBanner adSlot={slotCategoryTop} />
        </div>
      ) : null}

      {slotCategoryEnd && !hiddenGuides ? <AdSenseMultiplex adSlot={slotCategoryEnd} /> : null}
    </div>
    </>
  );
}
