import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import CourseLessonStage from '@/components/CourseLessonStage';
import ShareBar from '@/components/ShareBar';
import CourseContinueCta from '@/components/CourseContinueCta';
import CourseChangeSummary from '@/components/CourseChangeSummary';
import CourseLessonNav from '@/components/CourseLessonNav';
import CourseTemario from '@/components/CourseTemario';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import { AdSenseBanner } from '@/components/AdSense';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { resolvePostDownloads } from '@/lib/catalogDownload';
import { getNominaLaboralLessons } from '@/lib/nominaLaboralLessons';
import { getPostBySlug } from '@/lib/sanity';
import { rewriteMediaUrlsInHtml } from '@/lib/mediaUrl';
import { refreshUpdatedForYearHtml } from '@/lib/formatYear';
import {
  NOMINA_LABORAL_COURSE_PATH,
  isNominaLaboralHistoricalSlug,
  isNominaLaboralLessonRouteSlug,
  nominaLaboralLessonPath,
  nominaLaboralLessonStatus,
  nominaLaboralPublicSlugForRoute,
  nominaLaboralVideoNote,
} from '@/lib/nominaLaboralCourse';
import { nominaLaboralLessonSlugFromPublic } from '@/lib/nominaLaboralLessonCatalog';
import { courseChangeHeading } from '@/lib/contabilidadBasicaCourse';
import { applyLaborTokens } from '@/lib/laborIndicators';
import { withReformaNotice } from '@/lib/reformaNotices';
import { generateLessonVideoJsonLd } from '@/lib/seo';
import { getSiteUrl } from '@/lib/siteUrl';

interface LessonPageProps {
  params: { lesson: string };
}

export const revalidate = false;
export const dynamicParams = true;

export async function generateStaticParams() {
  const lessons = await getNominaLaboralLessons();
  return lessons.map((lesson) => ({ lesson: lesson.slug }));
}

function resolveLesson(routeSlug: string): { publicSlug: string; lessonSlug: string } | null {
  if (!isNominaLaboralLessonRouteSlug(routeSlug)) return null;
  const publicSlug = nominaLaboralPublicSlugForRoute(routeSlug);
  if (!publicSlug) return null;
  return { publicSlug, lessonSlug: nominaLaboralLessonSlugFromPublic(publicSlug) };
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const resolved = resolveLesson(params.lesson);
  const post = resolved ? await getPostBySlug(resolved.publicSlug) : null;
  if (!post || !resolved) {
    return { title: 'Clase no encontrada', robots: { index: false, follow: false } };
  }
  const lessonUrl = `${getSiteUrl()}${nominaLaboralLessonPath(resolved.publicSlug)}`;
  const title =
    post.courseSeoTitle?.trim() ||
    `${post.courseTitle?.trim() || post.title} · Clase del curso`;
  const description =
    post.courseSeoDescription?.trim() ||
    `Clase del curso de nómina y laboral: ${post.courseTitle?.trim() || post.title}. Video, ejemplo y qué cambió.`;
  return {
    title,
    description,
    alternates: { canonical: lessonUrl },
    openGraph: {
      title,
      description,
      url: lessonUrl,
      type: 'article',
      locale: 'es_CO',
    },
  };
}

export default async function NominaLaboralLessonPage({ params }: LessonPageProps) {
  const resolved = resolveLesson(params.lesson);
  if (!resolved) notFound();
  if (params.lesson !== resolved.lessonSlug) {
    redirect(nominaLaboralLessonPath(resolved.publicSlug));
  }

  const [post, lessons] = await Promise.all([
    getPostBySlug(resolved.publicSlug),
    getNominaLaboralLessons(),
  ]);

  if (!post) notFound();

  const index = lessons.findIndex((lesson) => lesson.slug === resolved.lessonSlug);
  if (index === -1) notFound();

  const current = lessons[index]!;
  const prev = index > 0 ? lessons[index - 1] : null;
  const next = index < lessons.length - 1 ? lessons[index + 1] : null;
  const video = post.videos?.find((item) => Boolean(item?.youtubeUrl?.trim()));
  const downloads = resolvePostDownloads(resolved.publicSlug, post.downloadableFiles, {
    courseLesson: true,
  });
  const historical = isNominaLaboralHistoricalSlug(resolved.publicSlug);
  const hasCourseFile = downloads.some((item) => Boolean(item.courseFile));
  const status = nominaLaboralLessonStatus(resolved.publicSlug);
  const videoNote = nominaLaboralVideoNote(resolved.publicSlug);
  const changeLead = video?.youtubeUrl
    ? applyLaborTokens(videoNote.lead)
    : 'Esta clase se sigue con el texto y los archivos.';
  const changePoints = video?.youtubeUrl
    ? videoNote.points.map((point) => applyLaborTokens(point))
    : [];
  const bodySource = post.courseBodyHtml?.trim() || '';
  const bodyHtml = bodySource
    ? withReformaNotice(
        resolved.publicSlug,
        refreshUpdatedForYearHtml(rewriteMediaUrlsInHtml(bodySource))
      )
    : withReformaNotice(resolved.publicSlug, '');
  const heading = post.courseTitle?.trim() || current.title;
  const slot = adsenseSlots.articleBottom();
  const lessonUrl = `${getSiteUrl()}${nominaLaboralLessonPath(resolved.publicSlug)}`;
  const videoLd = generateLessonVideoJsonLd({
    name: video?.title || heading,
    description:
      post.courseSeoDescription?.trim() ||
      `Clase del curso de nómina y laboral: ${heading}.`,
    pageUrl: lessonUrl,
    youtubeUrl: video?.youtubeUrl,
    publishedAt: post.publishedAt,
  });

  return (
    <div className="container-blog py-8">
      {videoLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoLd) }} />
      ) : null}
      <nav aria-label="Ruta de navegación" className="mb-6 text-sm text-gray-400">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <a href="/" className="hover:text-brand-600">
              Inicio
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <a href={NOMINA_LABORAL_COURSE_PATH} className="hover:text-brand-600">
              Curso de nómina y laboral
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li className="truncate text-gray-600">
            Clase {current.index} de {lessons.length}
          </li>
        </ol>
      </nav>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-8">
        <div className="min-w-0">
          <p className="eyebrow mb-4">
            Clase {current.index} de {lessons.length}
          </p>
          <h1 className="page-title mb-6">{heading}</h1>

          {index === 0 ? (
            <CourseContinueCta lessons={lessons} course="nomina" currentHref={current.href} />
          ) : null}

          <CourseLessonStage
            slug={resolved.lessonSlug}
            title={heading}
            status={status}
            note={{ lead: changeLead, points: changePoints }}
            videoUrl={video?.youtubeUrl}
            videoTitle={video?.title}
            course="nomina"
            trackVisit={index !== 0}
          />

          <ShareBar
            title={heading}
            url={nominaLaboralLessonPath(resolved.publicSlug)}
            lead="Pásale esta clase a un compañero"
          />

          <CourseLessonNav
            prev={prev}
            next={next}
            courseHref={NOMINA_LABORAL_COURSE_PATH}
          />

          {downloads.length > 0 ? (
            <div className="mt-8">
              <CatalogDownloadCta
                items={downloads}
                heading={historical ? 'Descargar el material de la clase' : 'Descargar el formato'}
                lead={
                  historical
                    ? 'El archivo corresponde a esta clase. La regla de hoy está en la explicación.'
                    : hasCourseFile
                      ? 'El botón principal baja el formato actual. Si sigues la clase, usa el archivo del curso.'
                      : 'Pulsa el botón para descargar el archivo de esta clase.'
                }
              />
            </div>
          ) : null}

          <CourseChangeSummary
            heading={video?.youtubeUrl ? courseChangeHeading(status) : 'Cómo seguir esta clase'}
            lead={changeLead}
            points={changePoints}
            guideHref={`/${resolved.publicSlug}`}
            guideTitle={post.title}
          />

          {bodyHtml ? (
            <div className="post-body mt-8" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
          ) : (
            <p className="mt-8 text-sm text-slate-600">El texto de esta clase se está actualizando.</p>
          )}

          <p className="mt-6 text-sm text-slate-600">
            Lectura aparte, para quien llega por la búsqueda:{' '}
            <a href={`/${resolved.publicSlug}`} className="font-medium text-brand-700 hover:underline">
              {post.title}
            </a>
            .
          </p>

          {slot ? (
            <div className="mt-10">
              <AdSenseBanner adSlot={slot} />
            </div>
          ) : null}
        </div>

        <aside className="mt-8 lg:mt-0">
          <details className="lg:hidden">
            <summary className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800">
              Clase {current.index} de {lessons.length}: {current.title}
            </summary>
            <div className="mt-3">
              <CourseTemario lessons={lessons} currentSlug={resolved.lessonSlug} course="nomina" />
            </div>
          </details>
          <div className="hidden lg:sticky lg:top-24 lg:block">
            <CourseTemario lessons={lessons} currentSlug={resolved.lessonSlug} course="nomina" />
          </div>
        </aside>
      </div>
    </div>
  );
}
