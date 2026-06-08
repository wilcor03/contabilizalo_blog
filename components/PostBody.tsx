import type { ReactNode } from 'react';
import type { VideoEmbed, DownloadableFile } from '@/lib/sanity';
import { resolveMediaUrl, rewriteMediaUrlsInHtml } from '@/lib/mediaUrl';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { splitHtmlAfterNthParagraph } from '@/lib/splitHtmlAfterParagraphs';
import { AdSenseInArticle } from '@/components/AdSense';

interface PostBodyProps {
  html: string;
  videos?: VideoEmbed[];
  downloadableFiles?: DownloadableFile[];
}

const FILE_ICONS: Record<string, string> = {
  pdf: '📄',
  excel: '📊',
  ppt: '📑',
  txt: '📝',
  word: '📃',
  zip: '🗜️',
};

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
 * Renderiza el cuerpo HTML de un artículo migrado desde Laravel/Summernote.
 */
export default function PostBody({ html, videos, downloadableFiles }: PostBodyProps) {
  const bodyHtml = rewriteMediaUrlsInHtml(html);

  return (
    <div>
      {articleHtmlWithInArticleAds(bodyHtml)}

      {videos && videos.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b border-gray-200">
            Videos relacionados
          </h2>
          <div className="space-y-6">
            {videos.map((video) => (
              <div key={video._key}>
                {video.title && (
                  <h3 className="text-base font-semibold text-gray-700 mb-2">{video.title}</h3>
                )}
                <YouTubeEmbed url={video.youtubeUrl} title={video.title} />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {downloadableFiles && downloadableFiles.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b border-gray-200">
            Recursos descargables
          </h2>
          <ul className="space-y-3">
            {downloadableFiles.map((file) => (
              <li key={file._key}>
                <a
                  href={resolveMediaUrl(file.fileUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-lg border border-gray-200
                             hover:border-brand-500 hover:bg-brand-50 transition-colors group"
                >
                  <span className="text-2xl" aria-hidden="true">
                    {FILE_ICONS[file.fileType] ?? '📁'}
                  </span>
                  <div>
                    <span className="font-medium text-gray-800 group-hover:text-brand-700">
                      {file.title}
                    </span>
                    <span className="ml-2 text-xs text-gray-400 uppercase">{file.fileType}</span>
                  </div>
                  <span className="ml-auto text-xs text-brand-600 font-medium">Descargar →</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

function YouTubeEmbed({ url, title }: { url: string; title?: string }) {
  const videoId = extractYouTubeId(url);
  if (!videoId) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className="text-brand-600 underline">
        Ver video
      </a>
    );
  }

  return (
    <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
      <iframe
        className="absolute inset-0 w-full h-full rounded-lg"
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title || 'Video de YouTube'}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}

function extractYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}
