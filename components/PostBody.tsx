import type { VideoEmbed, DownloadableFile } from '@/lib/sanity';
import { resolveMediaUrl, rewriteMediaUrlsInHtml } from '@/lib/mediaUrl';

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
 * Renderiza el cuerpo HTML de un artículo migrado desde Laravel/Summernote.
 * - El HTML ya fue saneado por el ETL (bleach) antes de guardarse en Sanity.
 * - Muestra videos YouTube embebidos y archivos descargables al final.
 */
export default function PostBody({ html, videos, downloadableFiles }: PostBodyProps) {
  const bodyHtml = rewriteMediaUrlsInHtml(html);

  return (
    <div>
      {/* Contenido principal del artículo */}
      <div
        className="post-body"
        dangerouslySetInnerHTML={{ __html: bodyHtml }}
      />

      {/* Videos YouTube */}
      {videos && videos.length > 0 && (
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
      )}

      {/* Archivos descargables */}
      {downloadableFiles && downloadableFiles.length > 0 && (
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
      )}
    </div>
  );
}

/**
 * Embed responsivo de YouTube que extrae el video ID de múltiples formatos de URL.
 */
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
