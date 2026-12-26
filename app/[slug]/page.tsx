import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import {
  getPostBySlug,
  getAllPostSlugs,
  getPostsBySlugs,
  getAdjacentPostsInCategory,
  decodeRouteSlug,
} from '@/lib/sanity';
import {
  generatePostMetadata,
  generateArticleJsonLd,
  generateBreadcrumbJsonLd,
  generateGuideFaqJsonLd,
  generateFaqJsonLdFromHtml,
  generateLessonVideoJsonLd,
} from '@/lib/seo';
import OptimizedImage from '@/components/OptimizedImage';
import ShareBar from '@/components/ShareBar';
import PostBody, { visibleArticleVideos } from '@/components/PostBody';
import ArticleNav from '@/components/ArticleNav';
import ArticleCompanions from '@/components/ArticleCompanions';
import {
  COMPANION_ARTICLE_LIMIT,
  companionsForSlug,
  type CompanionArticle,
} from '@/lib/articleCompanions';
import ArticleRelatedRail from '@/components/ArticleRelatedRail';
import DownloadsCategoryRail from '@/components/DownloadsCategoryRail';
import AdmixArticleCta from '@/components/AdmixArticleCta';
import CourseArticleCta from '@/components/CourseArticleCta';
import CourseFreeCta from '@/components/CourseFreeCta';
import CursoContabilidadLandingCta from '@/components/CursoContabilidadLandingCta';
import CursoLaboralLandingCta from '@/components/CursoLaboralLandingCta';
import {
  CONTABILIDAD_BASICA_MAP_PATH,
  GUIAS_CONTABILIDAD_SLUG,
  isCourseLessonSlug,
  publicCategoryHref,
} from '@/lib/contabilidadBasicaCourse';
import {
  EXCEL_MAP_PATH,
  EXCEL_MASTERS_CATEGORY_SLUG,
  excelCourseForSlug,
  excelCoursePathForSlug,
  excelHubRedirect,
  isExcelCourseLessonSlug,
} from '@/lib/excelCourses';
import { ExcelCourseLessonView } from '@/components/ExcelCourseLessonView';
import { getExcelCategoryLanding } from '@/lib/excelCategoryLandings';
import {
  relatedArticleSlugs,
  relatedArticlesFromPosts,
  relatedTopicHub,
} from '@/lib/articleRelated';
import {
  isNominaLaboralLessonSlug,
  nominaLaboralLessonPath,
  NOMINA_LABORAL_LANDING_SLUG,
} from '@/lib/nominaLaboralCourse';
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
import { applyLaborTokensToPost } from '@/lib/laborIndicators';
import { getSiteUrl } from '@/lib/siteUrl';
import { extractYouTubeId } from '@/lib/youtubeId';
import { isYoutubeVideoPublic } from '@/lib/youtubePublic';

/** Anterior / siguiente solo en categorías de curso, donde el orden sigue el temario. */
const COURSE_CATEGORY_ARTICLE_NAV = new Set([
  'curso-de-excel-gratis',
  'curso-de-excel-avanzado-gratis',
  'curso-control-inventarios-en-excel',
  'excel-macros-relax-online',
  'curso-wordpress-desde-cero',
  'envivo-excel-masters-pro-01',
  'curso-nomina-y-laboral-gratis-en-video-online',
  'curso-contabilidad-avanzada-gratis-colombia',
]);

function categoryKeepsArticleNav(categorySlug: string | undefined): boolean {
  return Boolean(categorySlug && COURSE_CATEGORY_ARTICLE_NAV.has(categorySlug));
}

interface PostPageProps {
  params: { slug: string };
}

function withLaborTokens<T extends { title?: string; seoTitle?: string; seoDescription?: string; bodyHtml?: string; slug?: { current?: string } }>(
  post: T
): T {
  if (!isNominaLaboralLessonSlug(post.slug?.current)) return post;
  return applyLaborTokensToPost(post);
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
  const raw = await getPostBySlug(decodeRouteSlug(params.slug));
  if (!raw) return { title: 'Artículo no encontrado' };
  return generatePostMetadata(withLaborTokens(applyGscWaveToPost(raw)));
}

export default async function PostPage({ params }: PostPageProps) {
  const slug = decodeRouteSlug(params.slug);
  const hubRedirect = excelHubRedirect(slug);
  if (hubRedirect) permanentRedirect(hubRedirect);
  const excelCourse = excelCourseForSlug(slug);
  if (excelCourse) {
    return <ExcelCourseLessonView courseId={excelCourse.id} lesson={slug} />;
  }
  const raw = await getPostBySlug(slug);

  if (!raw) {
    notFound();
  }

  const post = withLaborTokens(applyGscWaveToPost(raw));

  const categorySlug = post.category?.slug?.current;
  const isDownloadsHub = categorySlug === DESCARGAS_CATEGORY_SLUG;
  const isBasicaArticle =
    categorySlug === GUIAS_CONTABILIDAD_SLUG || isCourseLessonSlug(slug);
  const isCursoGratisLanding = slug === 'curso-de-contabilidad-gratis';
  const isLaboralArticle = isNominaLaboralLessonSlug(slug);
  const isLaboralLanding = slug === NOMINA_LABORAL_LANDING_SLUG;
  const isExcelCourseArticle = isExcelCourseLessonSlug(slug);
  const excelLessonHref = excelCoursePathForSlug(slug);
  const isInventariosCourse = categorySlug === INVENTARIOS_EXCEL_SLUG;
  const showAdmixCta = isInventariosCourse;
  const admixCtaWithDownload = slug !== ADMIX_LEGACY_DOWNLOAD_SLUG;
  const displayTitle =
    isDownloadsHub || Boolean(findCatalogEntryByPostSlug(slug))
      ? withFormatYear(post.title, slug)
      : post.title;
  const showBasicaCourseAccess = isBasicaArticle && !isCursoGratisLanding;
  const showLaboralCourseAccess = isLaboralArticle && !isLaboralLanding;
  const showExcelCourseAccess = isExcelCourseArticle && Boolean(excelLessonHref);
  const showLooseRail =
    Boolean(post.category) &&
    !isDownloadsHub &&
    !isBasicaArticle &&
    !isLaboralArticle &&
    !isExcelCourseArticle;
  const relatedSlugs = showLooseRail ? relatedArticleSlugs(slug) : [];
  const showArticleNav =
    categoryKeepsArticleNav(categorySlug) &&
    !isBasicaArticle &&
    !isLaboralArticle &&
    !isExcelCourseArticle;
  const [adjacent, relatedPosts] = await Promise.all([
    showArticleNav && categorySlug
      ? getAdjacentPostsInCategory(slug, categorySlug)
      : Promise.resolve({ prev: null, next: null } as const),
    relatedSlugs.length > 0 ? getPostsBySlugs(relatedSlugs) : Promise.resolve([]),
  ]);
  const relatedArticles = relatedArticlesFromPosts(relatedSlugs, relatedPosts);
  const relatedHub = showLooseRail
    ? relatedTopicHub(categorySlug, post.category?.title, slug)
    : undefined;

  const pageVideos = visibleArticleVideos(slug, post.videos);
  const pageVideo = pageVideos[0];
  const pageVideoReady = pageVideo
    ? !pageVideo.awaitingPublic ||
      (await isYoutubeVideoPublic(extractYouTubeId(pageVideo.youtubeUrl)))
    : false;
  const videoLd =
    pageVideo && pageVideoReady
      ? generateLessonVideoJsonLd({
          name: pageVideo.title || displayTitle,
          description: post.seoDescription?.trim() || displayTitle,
          pageUrl: `${getSiteUrl()}/${slug}`,
          youtubeUrl: pageVideo.youtubeUrl,
          publishedAt: post.publishedAt,
        })
      : null;
  const faqLd =
    generateGuideFaqJsonLd(post) ??
    ((slug === 'funcion-contar-y-contara-que-celdas-contienen-datos' ||
      slug === 'funcion-buscarh-busquedas-horizontales-como-buscarv' ||
      slug === 'uso-practico-de-funcion-buscarv-de-excel' ||
      slug === 'funcion-indice-encontrar-celda-de-interseccion-entre-fila-y-columna' ||
      slug === 'uso-de-la-funcion-indice-y-coincidir-combinadas-excel' ||
      slug === 'funcion-elegir-seleccionar-datos-aleatorios-con-excel' ||
      slug === 'convertir-xml-a-excel' ||
      slug === 'consolidar-libro-diario-sedes-power-query' ||
      slug === 'unir-archivos-excel-txt-access-power-query' ||
      slug === 'formato-contrato-laboral-word' ||
      slug === 'formato-contrato-trabajador-independiente-word' ||
      slug === ADMIX_LEGACY_DOWNLOAD_SLUG ||
      categorySlug === EXCEL_MASTERS_CATEGORY_SLUG)
      ? generateFaqJsonLdFromHtml(post.bodyHtml)
      : null);

  const slotArticleTop = adsenseSlots.articleTop();
  const slotArticleBottom = adsenseSlots.articleBottom();
  const slotArticleEnd = adsenseSlots.articleEnd();
  const slotSidebar = adsenseSlots.sidebar();

  const showCourseRail =
    isDownloadsHub ||
    showBasicaCourseAccess ||
    showLaboralCourseAccess ||
    showExcelCourseAccess ||
    showLooseRail ||
    Boolean(slotSidebar);
  const legacyHubEntry = findCatalogEntryByLegacySlug(slug);
  const curated = companionsForSlug(slug);
  const companionArticles: CompanionArticle[] = [];
  const seenCompanions = new Set<string>([`/${slug}`]);
  if (!showLooseRail) {
    for (const article of curated.articles) {
      if (seenCompanions.has(article.href)) continue;
      seenCompanions.add(article.href);
      companionArticles.push(article);
    }
    for (const related of post.relatedPosts ?? []) {
      const href = `/${related.slug.current}`;
      if (seenCompanions.has(href)) continue;
      seenCompanions.add(href);
      companionArticles.push({ href, title: related.title });
      if (companionArticles.length >= COMPANION_ARTICLE_LIMIT) break;
    }
  }
  const companionTools = curated.tools;
  const bottomArticles = showLooseRail
    ? relatedArticles
    : companionArticles.slice(0, COMPANION_ARTICLE_LIMIT);

  const shareLead =
    categorySlug === DESCARGAS_CATEGORY_SLUG
      ? 'Pásale este formato a quien lo necesite'
      : isLaboralArticle
        ? 'Comparte esta página'
        : categorySlug?.startsWith('curso-') ||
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
      {videoLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(videoLd),
          }}
        />
      ) : null}
      {faqLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqLd),
          }}
        />
      ) : null}

      <div className="container-blog py-8">
        <div
          className={
            showCourseRail ?
              'mx-auto lg:grid lg:max-w-5xl lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-8'
            : 'mx-auto max-w-3xl'
          }
        >
          <div className="min-w-0 max-w-3xl mx-auto lg:mx-0 lg:max-w-none">

          {isBasicaArticle ? (
            <p className="mb-4">
              <a
                href={CONTABILIDAD_BASICA_MAP_PATH}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline"
              >
                <span aria-hidden="true">←</span>
                Volver al mapa de contabilidad, Excel y tributaria
              </a>
            </p>
          ) : null}

          {isExcelCourseArticle || categorySlug === 'curso-de-excel-gratis' || categorySlug === 'curso-de-excel-avanzado-gratis' || categorySlug === 'excel-macros-relax-online' || categorySlug === 'envivo-excel-masters-pro-01' || categorySlug === 'curso-control-inventarios-en-excel' || slug === 'funciones-y-y-o-aplicar-varias-condiciones-en-una-formula-excel' ? (
            <p className="mb-4">
              <a
                href={EXCEL_MAP_PATH}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline"
              >
                <span aria-hidden="true">←</span>
                Volver a los artículos de Excel
              </a>
            </p>
          ) : null}

          {/* Breadcrumb */}
          <nav aria-label="Ruta de navegación" className="text-sm text-gray-400 mb-6">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><a href="/" className="hover:text-brand-600">Inicio</a></li>
              {isBasicaArticle ? (
                <>
                  <li aria-hidden="true">/</li>
                  <li>
                    <a href={CONTABILIDAD_BASICA_MAP_PATH} className="hover:text-brand-600">
                      Contabilidad, Excel y Tributaria
                    </a>
                  </li>
                </>
              ) : post.category ? (
                <>
                  <li aria-hidden="true">/</li>
                  <li>
                    <a
                      href={publicCategoryHref(post.category.slug.current) ?? `/categoria/${post.category.slug.current}`}
                      className="hover:text-brand-600"
                    >
                      {getExcelCategoryLanding(post.category.slug.current)?.h1 || post.category.title}
                    </a>
                  </li>
                </>
              ) : null}
              <li aria-hidden="true">/</li>
              <li className="text-gray-600 truncate max-w-xs">{displayTitle}</li>
            </ol>
          </nav>

          {/* Header del artículo */}
          <header className="mb-8">
            {isBasicaArticle ? (
              <a
                href={CONTABILIDAD_BASICA_MAP_PATH}
                className="eyebrow mb-4 transition hover:border-brand-300 hover:bg-sky-100 hover:text-brand-800"
              >
                Contabilidad, Excel y Tributaria
              </a>
            ) : post.category ? (
              <a
                href={publicCategoryHref(post.category.slug.current) ?? `/categoria/${post.category.slug.current}`}
                className="eyebrow mb-4 transition hover:border-brand-300 hover:bg-sky-100 hover:text-brand-800"
              >
                {publicCategoryHref(post.category.slug.current) === EXCEL_MAP_PATH
                  ? 'Excel'
                  : post.category.title}
              </a>
            ) : null}
            <h1 className="page-title">{displayTitle}</h1>
            {visibleArticleVideos(slug, post.videos).length > 0 ? (
              <p className="mt-4">
                <a
                  href="#video-guia"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-display text-sm font-semibold text-slate-800 shadow-sm transition hover:border-brand-400 hover:text-brand-800 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
                >
                  <span
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-[10px] text-white"
                    aria-hidden
                  >
                    ▶
                  </span>
                  Ver video explicativo
                </a>
              </p>
            ) : null}
          </header>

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

          <ShareBar
            title={displayTitle}
            url={`${getSiteUrl()}/${slug}`}
            lead={shareLead}
            className="mb-8 mt-0"
          />

          {isCursoGratisLanding ? <CursoContabilidadLandingCta /> : null}

          {isLaboralLanding ? <CursoLaboralLandingCta /> : null}

          {slotArticleTop ? <AdSenseBanner adSlot={slotArticleTop} /> : null}

          {legacyHubEntry ? <LegacyHubBridge entry={legacyHubEntry} /> : null}

          {showAdmixCta ? <AdmixArticleCta withDownload={admixCtaWithDownload} /> : null}

          {/* Cuerpo del artículo */}
          {post.bodyHtml ? (
            <PostBody
              html={post.bodyHtml}
              videos={post.videos}
              downloadableFiles={post.downloadableFiles}
              postSlug={slug}
              categorySlug={categorySlug}
            />
          ) : (
            <p className="text-gray-400 italic">Contenido no disponible.</p>
          )}

          {showAdmixCta ? <AdmixArticleCta /> : null}

          {isDownloadsHub ? (
            <DownloadsCategoryRail currentSlug={slug} mobile />
          ) : null}

          <ArticleCompanions
            articles={bottomArticles}
            tools={companionTools}
            hideArticlesFromLg={showLooseRail}
          />

          {showBasicaCourseAccess ? (
            <div className="lg:hidden">
              <CourseFreeCta
                slug={slug}
                hasDownload={Boolean(post.downloadableFiles?.length)}
              />
            </div>
          ) : null}

          {showLaboralCourseAccess ? (
            <div className="lg:hidden">
              <CourseFreeCta
                slug={slug}
                href={nominaLaboralLessonPath(slug)}
                hasDownload={Boolean(post.downloadableFiles?.length)}
              />
            </div>
          ) : null}

          {showExcelCourseAccess && excelLessonHref ? (
            <div className="lg:hidden">
              <CourseFreeCta
                slug={slug}
                href={excelLessonHref}
                hasDownload={Boolean(post.downloadableFiles?.length)}
              />
            </div>
          ) : null}

          {(isBasicaArticle && !isCursoGratisLanding) || isLaboralArticle || isExcelCourseArticle ? null : (
            <CourseArticleCta slug={slug} />
          )}

          {slotArticleBottom ? <AdSenseBanner adSlot={slotArticleBottom} /> : null}

          {showArticleNav ? (
            <ArticleNav
              categoryTitle={post.category?.title}
              prev={adjacent.prev}
              next={adjacent.next}
            />
          ) : null}

          {slotArticleEnd ? <AdSenseMultiplex adSlot={slotArticleEnd} /> : null}
          </div>

          {showCourseRail ? (
            <aside
              className="hidden w-[280px] shrink-0 lg:block"
              aria-label={
                isDownloadsHub
                  ? 'Formatos relacionados y publicidad'
                  : showBasicaCourseAccess
                    ? 'Ejemplo práctico y publicidad'
                    : showLooseRail
                      ? 'Artículos relacionados y publicidad'
                      : 'Curso y publicidad'
              }
            >
              <div className="sticky top-24 space-y-6">
                {isDownloadsHub ? (
                  <DownloadsCategoryRail currentSlug={slug} />
                ) : showBasicaCourseAccess ? (
                  <CourseFreeCta
                    slug={slug}
                    hasDownload={Boolean(post.downloadableFiles?.length)}
                  />
                ) : showLaboralCourseAccess ? (
                  <CourseFreeCta
                    slug={slug}
                    href={nominaLaboralLessonPath(slug)}
                    hasDownload={Boolean(post.downloadableFiles?.length)}
                  />
                ) : showExcelCourseAccess && excelLessonHref ? (
                  <CourseFreeCta
                    slug={slug}
                    href={excelLessonHref}
                    hasDownload={Boolean(post.downloadableFiles?.length)}
                  />
                ) : showLooseRail ? (
                  <ArticleRelatedRail articles={relatedArticles} hub={relatedHub} />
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
