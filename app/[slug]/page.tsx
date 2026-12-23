import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  getPostBySlug,
  getAllPostSlugs,
  getPostsInCategoryChronological,
  getAdjacentPostsInCategory,
} from '@/lib/sanity';
import {
  generatePostMetadata,
  generateArticleJsonLd,
  generateBreadcrumbJsonLd,
} from '@/lib/seo';
import OptimizedImage from '@/components/OptimizedImage';
import ShareBar from '@/components/ShareBar';
import PostBody from '@/components/PostBody';
import ArticleNav from '@/components/ArticleNav';
import CategoryArticleList from '@/components/CategoryArticleList';
import DownloadsCategoryRail from '@/components/DownloadsCategoryRail';
import AdmixArticleCta from '@/components/AdmixArticleCta';
import CourseArticleCta from '@/components/CourseArticleCta';
import { AdSenseBanner, AdSenseMultiplex, AdSenseSidebar } from '@/components/AdSense';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { DESCARGAS_CATEGORY_SLUG } from '@/lib/downloadCategory';
import LegacyHubBridge from '@/components/LegacyHubBridge';
import {
  findCatalogEntryByLegacySlug,
  findCatalogEntryByPostSlug,
} from '@/lib/downloadsCatalog';
import { withFormatYear } from '@/lib/formatYear';
import { INVENTARIOS_EXCEL_SLUG } from '@/lib/navLabels';
import { ADMIX_LEGACY_DOWNLOAD_SLUG } from '@/lib/admixGuide';
import { applyGscWaveToPost } from '@/lib/gscWaveOverlays';
import { getSiteUrl } from '@/lib/siteUrl';

interface PostPageProps {
  params: { slug: string };
}

/** Renueva HTML al menos cada día (año SEO de descargas sin redeploy manual). */
export const revalidate = 86400;

// Pre-renderizar todos los slugs en build time (SSG completo)
export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map(({ slug }) => ({ slug }));
}

// Metadata dinámica por post
export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const raw = await getPostBySlug(params.slug);
  if (!raw) return { title: 'Artículo no encontrado' };
  return generatePostMetadata(applyGscWaveToPost(raw));
}

export default async function PostPage({ params }: PostPageProps) {
  const raw = await getPostBySlug(params.slug);

  if (!raw) {
    notFound();
  }

  const post = applyGscWaveToPost(raw);

  const categorySlug = post.category?.slug?.current;
  const [coursePosts, adjacent] =
    categorySlug ?
      await Promise.all([
        getPostsInCategoryChronological(categorySlug),
        getAdjacentPostsInCategory(params.slug, categorySlug),
      ])
    : [[], { prev: null, next: null } as const];

  const slotArticleTop = adsenseSlots.articleTop();
  const slotArticleBottom = adsenseSlots.articleBottom();
  const slotArticleEnd = adsenseSlots.articleEnd();
  const slotSidebar = adsenseSlots.sidebar();

  const isDownloadsHub = categorySlug === DESCARGAS_CATEGORY_SLUG;
  const isInventariosCourse = categorySlug === INVENTARIOS_EXCEL_SLUG;
  const showAdmixCta =
    isInventariosCourse && params.slug !== ADMIX_LEGACY_DOWNLOAD_SLUG;
  const displayTitle =
    isDownloadsHub || Boolean(findCatalogEntryByPostSlug(params.slug))
      ? withFormatYear(post.title)
      : post.title;
  const showCourseRail =
    isDownloadsHub ||
    Boolean(post.category && coursePosts.length > 0) ||
    Boolean(slotSidebar);
  const legacyHubEntry = findCatalogEntryByLegacySlug(params.slug);
  const shareLead =
    categorySlug === DESCARGAS_CATEGORY_SLUG
      ? 'Pásale este formato a quien lo necesite'
      : categorySlug?.startsWith('curso-') ||
          categorySlug === 'contabilidad-basica' ||
          categorySlug === 'excel-macros-relax-online' ||
          categorySlug === 'envivo-excel-masters-pro-01' ||
          categorySlug === 'niif-para-pymes'
        ? 'Pásale esta clase a un compañero'
        : 'Comparte esta página';

  return (
    <>
      {/* JSON-LD estructurado */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateArticleJsonLd(post)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbJsonLd(post)),
        }}
      />

      <div className="container-blog py-8">
        <div
          className={
            showCourseRail ?
              'mx-auto lg:grid lg:max-w-5xl lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-8'
            : 'mx-auto max-w-3xl'
          }
        >
          <div className="min-w-0 max-w-3xl mx-auto lg:mx-0 lg:max-w-none">

          {/* Breadcrumb */}
          <nav aria-label="Ruta de navegación" className="text-sm text-gray-400 mb-6">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><a href="/" className="hover:text-brand-600">Inicio</a></li>
              {post.category && (
                <>
                  <li aria-hidden="true">/</li>
                  <li>
                    <a
                      href={`/categoria/${post.category.slug.current}`}
                      className="hover:text-brand-600"
                    >
                      {post.category.title}
                    </a>
                  </li>
                </>
              )}
              <li aria-hidden="true">/</li>
              <li className="text-gray-600 truncate max-w-xs">{displayTitle}</li>
            </ol>
          </nav>

          {/* Header del artículo */}
          <header className="mb-8">
            {post.category && (
              <a
                href={`/categoria/${post.category.slug.current}`}
                className="eyebrow mb-4 transition hover:border-brand-300 hover:bg-sky-100 hover:text-brand-800"
              >
                {post.category.title}
              </a>
            )}
            <h1 className="page-title">{displayTitle}</h1>
          </header>

          {isDownloadsHub ? <DownloadsCategoryRail currentSlug={params.slug} collapsible /> : null}

          {/* Imagen destacada (LCP): priority + sizes acotados; next sirve AVIF/WebP */}
          {post.featuredImage && (
            <div className="mb-8 aspect-[1200/630] overflow-hidden rounded-2xl bg-slate-100 shadow-sm ring-1 ring-slate-200/80">
              <OptimizedImage
                image={post.featuredImage}
                alt={post.featuredImage.alt || displayTitle}
                width={post.featuredImage.width || 1200}
                height={post.featuredImage.height || 630}
                priority
                quality={75}
                objectFit="cover"
                className="h-full w-full"
                sizes="(max-width: 768px) 100vw, min(800px, 92vw)"
              />
            </div>
          )}

          {slotArticleTop ? <AdSenseBanner adSlot={slotArticleTop} /> : null}

          {legacyHubEntry ? <LegacyHubBridge entry={legacyHubEntry} /> : null}

          {showAdmixCta ? <AdmixArticleCta withDownload /> : null}

          {/* Cuerpo del artículo */}
          {post.bodyHtml ? (
            <PostBody
              html={post.bodyHtml}
              videos={post.videos}
              downloadableFiles={post.downloadableFiles}
              postSlug={params.slug}
            />
          ) : (
            <p className="text-gray-400 italic">Contenido no disponible.</p>
          )}

          {showAdmixCta ? <AdmixArticleCta /> : null}

          <CourseArticleCta slug={params.slug} />

          {slotArticleBottom ? <AdSenseBanner adSlot={slotArticleBottom} /> : null}

          <ShareBar
            title={displayTitle}
            url={`${getSiteUrl()}/${params.slug}`}
            lead={shareLead}
          />

          <ArticleNav
            categoryTitle={post.category?.title}
            prev={adjacent.prev}
            next={adjacent.next}
          />

          {/* Posts relacionados */}
          {post.relatedPosts && post.relatedPosts.length > 0 && (
            <section className="mt-12 pt-8 border-t border-gray-200">
              <h2 className="section-title--ruled mb-5">Artículos relacionados</h2>
              <ul className="space-y-3">
                {post.relatedPosts.map((related) => (
                  <li key={related._id}>
                    <a
                      href={`/${related.slug.current}`}
                      className="text-brand-700 hover:text-brand-800 font-medium hover:underline"
                    >
                      → {related.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {slotArticleEnd ? <AdSenseMultiplex adSlot={slotArticleEnd} /> : null}
          </div>

          {showCourseRail ? (
            <aside
              className="hidden w-[280px] shrink-0 lg:block"
              aria-label={
                isDownloadsHub ? 'Formatos disponibles y publicidad' : 'Temario de la categoría y publicidad'
              }
            >
              <div className="sticky top-24 space-y-6">
                {isDownloadsHub ? (
                  <DownloadsCategoryRail currentSlug={params.slug} />
                ) : post.category && coursePosts.length > 0 ? (
                  <CategoryArticleList
                    categoryTitle={post.category.title}
                    categoryHref={`/categoria/${post.category.slug.current}`}
                    items={coursePosts}
                    currentSlug={params.slug}
                  />
                ) : null}
                {slotSidebar ? <AdSenseSidebar adSlot={slotSidebar} /> : null}
              </div>
            </aside>
          ) : null}
        </div>
      </div>
    </>
  );
}
