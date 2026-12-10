import type { ReactNode } from 'react';
import type { VideoEmbed, DownloadableFile } from '@/lib/sanity';
import { rewriteMediaUrlsInHtml } from '@/lib/mediaUrl';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { splitHtmlAfterNthParagraph } from '@/lib/splitHtmlAfterParagraphs';
import { resolvePostDownloads } from '@/lib/catalogDownload';
import { refreshUpdatedForYearHtml } from '@/lib/formatYear';
import { AdSenseInArticle } from '@/components/AdSense';
import CatalogDownloadCta from '@/components/CatalogDownloadCta';
import YouTubeLiteEmbed from '@/components/YouTubeLiteEmbed';

interface PostBodyProps {
  html: string;
  videos?: VideoEmbed[];
  downloadableFiles?: DownloadableFile[];
  /** Slug del artículo (para resolver versiones del catálogo). */
  postSlug?: string;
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

/**
 * Cuerpo del artículo: descarga con modal arriba (sin mandar a /descargas),
 * luego texto, video y repetición corta al final si hay recursos.
 */
export default function PostBody({ html, videos, downloadableFiles, postSlug }: PostBodyProps) {
  const bodyHtml = refreshUpdatedForYearHtml(rewriteMediaUrlsInHtml(html));
  const downloads = resolvePostDownloads(postSlug, downloadableFiles);

  return (
    <div>
      {downloads.length > 0 ? (
        <CatalogDownloadCta
          items={downloads}
          heading="Descargar el formato"
          lead="Pulsa el botón y elige la versión. La descarga queda en esta misma página."
          className="mb-8"
        />
      ) : null}

      {articleHtmlWithInArticleAds(bodyHtml)}

      {videos && videos.length > 0 ? (
        <section id="video-guia" className="mt-10 scroll-mt-24">
          <h2 className="section-title--ruled mb-4">Video: cómo diligenciarlo</h2>
          <p className="mb-5 text-base text-slate-600">
            Mira el video y luego descarga el formato arriba (o el bloque de al final). Usa la
            barra del reproductor para pausar, adelantar o poner en pantalla completa.
          </p>
          <div className="space-y-6">
            {videos.map((video) => (
              <div key={video._key}>
                {video.title ? (
                  <h3 className="mb-2 font-display text-base font-semibold text-slate-800">
                    {video.title}
                  </h3>
                ) : null}
                <YouTubeLiteEmbed url={video.youtubeUrl} title={video.title} />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {downloads.length > 0 ? (
        <div className="mt-10">
          <CatalogDownloadCta
            items={downloads}
            heading="Descargar de nuevo"
            lead="Si ya viste el contenido, vuelve a abrir el modal aquí."
            showRepoLink
          />
        </div>
      ) : null}
    </div>
  );
}
