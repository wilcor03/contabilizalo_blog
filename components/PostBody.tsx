import type { ReactNode } from 'react';
import type { VideoEmbed, DownloadableFile } from '@/lib/sanity';
import { rewriteMediaUrlsInHtml } from '@/lib/mediaUrl';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { splitHtmlAfterNthParagraph } from '@/lib/splitHtmlAfterParagraphs';
import { resolvePostDownloads } from '@/lib/catalogDownload';
import { refreshUpdatedForYearHtml } from '@/lib/formatYear';
import { wrapPostTables } from '@/lib/wrapPostTables';
import { AdSenseInArticle } from '@/components/AdSense';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import YouTubeLiteEmbed from '@/components/YouTubeLiteEmbed';
import ArticleScheduledVideo from '@/components/ArticleScheduledVideo';
import { extractYouTubeId } from '@/lib/youtubeId';
import { isYoutubeVideoPublic } from '@/lib/youtubePublic';
import {
  isHistoricalDownloadSlug,
  isCourseLessonSlug,
  publicGuideShowsVideo,
} from '@/lib/contabilidadBasicaCourse';
import { isNominaLaboralLessonSlug } from '@/lib/nominaLaboralCourse';
import { isExcelCourseLessonSlug } from '@/lib/excelCourses';

interface PostBodyProps {
  html: string;
  videos?: VideoEmbed[];
  downloadableFiles?: DownloadableFile[];
  /** Slug del artículo (para resolver versiones del catálogo). */
  postSlug?: string;
  /** Categoría del artículo. El curso de contabilidad básica usa una nota de vigencia. */
  categorySlug?: string;
}

/**
 * HTML del cuerpo con in-article tras el 2.º párrafo y, si hay slot y ≥6 párrafos,
 * segundo in-article tras el 6.º párrafo (4 párrafos dentro del bloque posterior).
 */
function articleHtmlWithInArticleAds(bodyHtml: string): ReactNode {
  const midSlot = adsenseSlots.articleInContent();
  const midSlot2 = adsenseSlots.articleInContent2();

  if (!midSlot) {
    return <div className="post-body" dangerouslySetInnerHTML={{ __html: bodyHtml }} />;
  }

  const split2 = splitHtmlAfterNthParagraph(bodyHtml, 2);
  if (!split2) {
    return (
      <>
        <div className="post-body" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
        <AdSenseInArticle adSlot={midSlot} />
      </>
    );
  }

  const [before2, after2] = split2;

  let afterFirstAd: ReactNode;
  if (midSlot2) {
    const split6 = splitHtmlAfterNthParagraph(after2, 4);
    if (split6) {
      const [midRemainderBefore6, after6] = split6;
      afterFirstAd = (
        <>
          <div className="post-body" dangerouslySetInnerHTML={{ __html: midRemainderBefore6 }} />
          <AdSenseInArticle adSlot={midSlot2} />
          <div className="post-body" dangerouslySetInnerHTML={{ __html: after6 }} />
        </>
      );
    } else {
      afterFirstAd = <div className="post-body" dangerouslySetInnerHTML={{ __html: after2 }} />;
    }
  } else {
    afterFirstAd = <div className="post-body" dangerouslySetInnerHTML={{ __html: after2 }} />;
  }

  return (
    <>
      <div className="post-body" dangerouslySetInnerHTML={{ __html: before2 }} />
      <AdSenseInArticle adSlot={midSlot} />
      {afterFirstAd}
    </>
  );
}

/** Videos que la entrada suelta muestra al final. Las clases del curso los dejan en el reproductor. */
export function visibleArticleVideos(
  postSlug: string | undefined,
  videos: VideoEmbed[] | undefined,
): VideoEmbed[] {
  if (!videos?.length) return [];
  const courseArticle = Boolean(postSlug && isCourseLessonSlug(postSlug));
  const laboralGuide = Boolean(postSlug && isNominaLaboralLessonSlug(postSlug));
  const excelCourseGuide = Boolean(postSlug && isExcelCourseLessonSlug(postSlug));
  if (
    (courseArticle && postSlug && !publicGuideShowsVideo(postSlug)) ||
    laboralGuide ||
    excelCourseGuide
  ) {
    return [];
  }
  return videos.filter((video) => Boolean(video?.youtubeUrl?.trim()));
}

/**
 * Cuerpo del artículo: descarga con modal arriba (sin mandar a /descargas),
 * luego texto, video y repetición corta al final si hay recursos.
 */
export default async function PostBody({
  html,
  videos,
  downloadableFiles,
  postSlug,
  categorySlug,
}: PostBodyProps) {
  const bodyHtml = wrapPostTables(refreshUpdatedForYearHtml(rewriteMediaUrlsInHtml(html), postSlug));
  const courseArticle = Boolean(postSlug && isCourseLessonSlug(postSlug));
  const visibleVideos = visibleArticleVideos(postSlug, videos);
  const videoPublic = await Promise.all(
    visibleVideos.map(async (video) => {
      if (!video.awaitingPublic) return true;
      return isYoutubeVideoPublic(extractYouTubeId(video.youtubeUrl));
    }),
  );
  const waitingForVideo = visibleVideos.some(
    (video, index) => Boolean(video.awaitingPublic) && videoPublic[index] !== true,
  );
  const normativeVideo = Boolean(
    categorySlug &&
      [
        'contabilidad-basica',
        'guias-contabilidad',
        'curso-contabilidad-avanzada-gratis-colombia',
        'curso-nomina-y-laboral-gratis-en-video-online',
        'niif-para-pymes',
        'informacion-util',
      ].includes(categorySlug)
  );
  const downloads = resolvePostDownloads(postSlug, downloadableFiles, {
    forPublicArticle: true,
  });
  const historicalDownload =
    Boolean(postSlug && isHistoricalDownloadSlug(postSlug)) ||
    (downloads.length > 0 &&
      downloads.every((item) => /hist[oó]ric/i.test(`${item.title} ${item.linkTitle}`)));
  const singleFile = downloads.length === 1 && !downloads[0]?.versions?.length;
  const exampleDownload =
    postSlug === 'funcion-contar-y-contara-que-celdas-contienen-datos' ||
    postSlug === 'funcion-buscarh-busquedas-horizontales-como-buscarv' ||
    postSlug === 'uso-practico-de-funcion-buscarv-de-excel' ||
    postSlug === 'funcion-indice-encontrar-celda-de-interseccion-entre-fila-y-columna' ||
    postSlug === 'uso-de-la-funcion-indice-y-coincidir-combinadas-excel';
  const downloadHeading = historicalDownload
    ? 'Descargar el material histórico'
    : exampleDownload
      ? 'Descargar el ejemplo'
      : courseArticle && singleFile
        ? 'Descargar el archivo'
        : 'Descargar el formato';
  const downloadLead = historicalDownload
    ? 'El archivo se conserva como material histórico. El artículo indica qué se aplica hoy.'
    : exampleDownload
      ? postSlug === 'funcion-buscarh-busquedas-horizontales-como-buscarv'
        ? 'El archivo trae la coincidencia exacta y la tabla de comisiones. La descarga queda en esta misma página.'
        : postSlug === 'uso-practico-de-funcion-buscarv-de-excel'
          ? 'El archivo trae la búsqueda exacta, la comisión por tramos y las hojas de práctica. La descarga queda en esta misma página.'
          : postSlug === 'funcion-indice-encontrar-celda-de-interseccion-entre-fila-y-columna'
            ? 'El archivo trae la tabla de ventas y las cuatro tablas del uso avanzado. La descarga queda en esta misma página.'
            : postSlug === 'uso-de-la-funcion-indice-y-coincidir-combinadas-excel'
              ? 'El archivo trae la búsqueda por ID, el cruce con el encabezado y la hoja de práctica. La descarga queda en esta misma página.'
              : 'El ejemplo trae la tabla de ventas del video. La descarga queda en esta misma página.'
      : courseArticle && singleFile
        ? 'El archivo trae el ejemplo de este tema. La descarga queda en esta misma página.'
        : 'Pulsa el botón y elige la versión. La descarga queda en esta misma página.';

  return (
    <div>
      {downloads.length > 0 ? (
        <CatalogDownloadCta
          items={downloads}
          heading={downloadHeading}
          lead={downloadLead}
          className="mb-8"
        />
      ) : null}

      {articleHtmlWithInArticleAds(bodyHtml)}

      {visibleVideos && visibleVideos.length > 0 ? (
        <section id="video-guia" className="mt-10 scroll-mt-24">
          <h2 className="section-title--ruled mb-4">Video explicativo</h2>
          <p className="mb-5 text-base text-slate-600">
            {waitingForVideo
              ? 'El video todavía no está publicado. Cuando YouTube lo publique, aquí aparece el reproductor.'
              : normativeVideo
                ? 'Este video puede haber cambiado respecto a la norma actual. Si una cifra o un nombre no coincide, vale el artículo.'
                : 'El artículo explica el tema. El video muestra el mismo ejemplo. Si un paso no coincide con tu versión, vale el texto.'}{' '}
            {waitingForVideo ? null : 'Usa la barra del reproductor para pausar, adelantar o poner en pantalla completa.'}
          </p>
          <div className="space-y-6">
            {visibleVideos.map((video, index) => (
              <div key={video._key}>
                {video.title ? (
                  <h3 className="mb-2 font-display text-base font-semibold text-slate-800">
                    {video.title}
                  </h3>
                ) : null}
                {video.awaitingPublic && video.placeholderUrl ? (
                  <ArticleScheduledVideo
                    url={video.youtubeUrl}
                    title={video.title}
                    placeholderUrl={video.placeholderUrl}
                    placeholderAlt={video.placeholderAlt || 'Pronto estará publicado el video'}
                    publishLabel={video.publishLabel}
                    initiallyPublic={videoPublic[index] === true}
                  />
                ) : (
                  <YouTubeLiteEmbed url={video.youtubeUrl} title={video.title} />
                )}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {downloads.length > 0 ? (
        <div className="mt-10">
          <CatalogDownloadCta
            items={downloads}
            heading={historicalDownload ? 'Descargar de nuevo el material histórico' : 'Descargar de nuevo'}
            lead={
              historicalDownload
                ? 'El archivo se conserva como material histórico. La regla de hoy está en el artículo.'
                : 'Si ya viste el contenido, vuelve a abrir el modal aquí.'
            }
            showRepoLink
          />
        </div>
      ) : null}
    </div>
  );
}
