import { notFound, redirect } from 'next/navigation';
import CourseLessonStage from '@/components/CourseLessonStage';
import ShareBar from '@/components/ShareBar';
import CourseContinueCta from '@/components/CourseContinueCta';
import CourseLessonNav from '@/components/CourseLessonNav';
import CourseTemario from '@/components/CourseTemario';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import { AdSenseBanner } from '@/components/AdSense';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { resolvePostDownloads } from '@/lib/catalogDownload';
import { getExcelCourseLessons } from '@/lib/excelCourseLessons';
import {
  EXCEL_COURSES,
  EXCEL_MAP_PATH,
  excelLessonPath,
  withExcelLessonVideo,
  type ExcelCourseId,
} from '@/lib/excelCourses';
import { decodeRouteSlug, getPostBySlug } from '@/lib/sanity';
import { rewriteMediaUrlsInHtml } from '@/lib/mediaUrl';
import { refreshUpdatedForYearHtml } from '@/lib/formatYear';
import { generateArticleJsonLd, generateFaqJsonLdFromHtml, generateLessonVideoJsonLd } from '@/lib/seo';
import { applyGscWaveToPost } from '@/lib/gscWaveOverlays';
import { getSiteUrl } from '@/lib/siteUrl';

export async function ExcelCourseLessonView({
  courseId,
  lesson,
}: {
  courseId: ExcelCourseId;
  lesson: string;
}) {
  const course = EXCEL_COURSES[courseId];
  lesson = decodeRouteSlug(lesson);
  if (!(course.lessonSlugs as readonly string[]).includes(lesson)) notFound();

  const [rawPost, lessons] = await Promise.all([
    getPostBySlug(lesson),
    getExcelCourseLessons(courseId),
  ]);
  if (!rawPost) notFound();
  const post = withExcelLessonVideo(lesson, applyGscWaveToPost(rawPost));

  const index = lessons.findIndex((item) => item.slug === lesson);
  if (index === -1) notFound();
  if (lesson !== lessons[index]!.slug) redirect(excelLessonPath(courseId, lesson));

  const current = lessons[index]!;
  const prev = index > 0 ? lessons[index - 1] : null;
  const next = index < lessons.length - 1 ? lessons[index + 1] : null;
  const video = post.videos?.find((item) => Boolean(item?.youtubeUrl?.trim()));
  const downloads = resolvePostDownloads(lesson, post.downloadableFiles, {
    courseLesson: true,
  });
  const bodySource = post.bodyHtml?.trim() || '';
  const bodyHtml = bodySource
    ? refreshUpdatedForYearHtml(rewriteMediaUrlsInHtml(bodySource))
    : '';
  const heading = post.title || current.title;
  const slot = adsenseSlots.articleBottom();
  const lessonUrl = `${getSiteUrl()}${current.href}`;
  const videoLd = generateLessonVideoJsonLd({
    name: video?.title || heading,
    description: post.seoDescription?.trim() || `${course.label}: ${heading}.`,
    pageUrl: lessonUrl,
    youtubeUrl: video?.youtubeUrl,
    publishedAt: post.publishedAt,
  });
  const faqLd = generateFaqJsonLdFromHtml(bodyHtml);
  const articleLd = generateArticleJsonLd(post);

  return (
    <div className="container-blog py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      {videoLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoLd) }} />
      ) : null}
      {faqLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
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
            <a href={EXCEL_MAP_PATH} className="hover:text-brand-600">
              Excel
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <a href={course.path} className="hover:text-brand-600">
              {course.label}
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
            <CourseContinueCta
              lessons={lessons}
              currentHref={current.href}
              course={course.progressId}
            />
          ) : null}

          <CourseLessonStage
            slug={lesson}
            title={heading}
            status={course.status}
            note="Esta clase se sigue con el texto y los archivos."
            videoUrl={video?.youtubeUrl}
            videoTitle={video?.title}
            course={course.progressId}
            trackVisit={index !== 0}
            startNotice={false}
          />

          <ShareBar
            title={heading}
            url={current.href}
            lead="Pásale esta clase a un compañero"
          />

          <CourseLessonNav prev={prev} next={next} courseHref={course.path} />

          {downloads.length > 0 ? (
            <div className="mt-8">
              <CatalogDownloadCta
                items={downloads}
                heading="Descargar el formato"
                lead="Pulsa el botón para descargar el archivo de esta clase."
              />
            </div>
          ) : null}

          {bodyHtml ? (
            <div className="post-body mt-8" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
          ) : (
            <p className="mt-8 text-sm text-slate-600">El texto de esta clase no está disponible.</p>
          )}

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
              <CourseTemario lessons={lessons} currentSlug={lesson} course={course.progressId} />
            </div>
          </details>
          <div className="hidden lg:sticky lg:top-24 lg:block">
            <CourseTemario lessons={lessons} currentSlug={lesson} course={course.progressId} />
          </div>
        </aside>
      </div>
    </div>
  );
}

export async function excelCourseMetadata(courseId: ExcelCourseId, lesson?: string) {
  const course = EXCEL_COURSES[courseId];
  if (!lesson) {
    const url = `${getSiteUrl()}${course.path}`;
    return {
      title: course.seoTitle,
      description: course.seoDescription,
      alternates: { canonical: url },
      openGraph: {
        title: `${course.seoTitle} | Contabilizalo.com`,
        description: course.seoDescription,
        type: 'website' as const,
        locale: 'es_CO',
        url,
      },
    };
  }
  lesson = decodeRouteSlug(lesson);
  const post = await getPostBySlug(lesson);
  if (!post || !(course.lessonSlugs as readonly string[]).includes(lesson)) {
    return { title: 'Clase no encontrada', robots: { index: false, follow: false } };
  }
  const lessonUrl = `${getSiteUrl()}${excelLessonPath(courseId, lesson)}`;
  const title = `${post.courseTitle?.trim() || post.title} · ${course.label}`;
  return {
    title,
    description: `Clase de ${course.label}: ${post.title}.`,
    alternates: { canonical: lessonUrl },
    openGraph: {
      title,
      description: `Clase de ${course.label}: ${post.title}.`,
      url: lessonUrl,
      type: 'article' as const,
      locale: 'es_CO',
    },
  };
}
