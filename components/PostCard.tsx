import type { Post } from '@/lib/sanity';
import OptimizedImage from './OptimizedImage';

interface PostCardProps {
  post: Post;
  /** En home: vista más ligera (sin fecha ni tiempo de lectura). */
  compact?: boolean;
}

/** Estimación ~200 palabras/min a partir del HTML del cuerpo. */
function estimateReadMinutes(post: Post): number {
  const raw = post.bodyHtml ?? '';
  const text = raw.replace(/<[^>]+>/g, ' ');
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const base = words > 0 ? words : 300;
  return Math.max(1, Math.ceil(base / 200));
}

/**
 * Tarjeta de vista previa de un artículo para listados (home, categoría).
 */
export default function PostCard({ post, compact = false }: PostCardProps) {
  const readMin = estimateReadMinutes(post);
  const hasDownloads =
    Array.isArray(post.downloadableFiles) && post.downloadableFiles.length > 0;

  const dateFormatted =
    !compact && post.publishedAt
      ? new Date(post.publishedAt).toLocaleDateString('es-CO', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : null;

  return (
    <article className="card flex flex-col">
      {post.featuredImage && (
        <a
          href={`/${post.slug.current}`}
          className="relative block aspect-video w-full overflow-hidden bg-slate-100"
        >
          <OptimizedImage
            image={post.featuredImage}
            alt={post.featuredImage.alt || post.title}
            fill
            objectFit="cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-center transition-opacity duration-300 hover:opacity-95"
          />
        </a>
      )}
      <div className="flex flex-1 flex-col p-5">
        {post.category && (
          <a
            href={`/categoria/${post.category.slug.current}`}
            className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-600 hover:text-brand-700"
          >
            {post.category.title}
          </a>
        )}
        <h2 className="mb-2 text-lg font-bold leading-snug text-gray-900">
          <a href={`/${post.slug.current}`} className="transition-colors hover:text-brand-700">
            {post.title}
          </a>
        </h2>
        {post.seoDescription && (
          <p className="line-clamp-3 flex-1 text-sm text-gray-500">{post.seoDescription}</p>
        )}
        {compact ? (
          hasDownloads ? (
            <div className="mt-3 flex items-center text-xs text-brand-600">
              <span
                className="inline-flex items-center gap-0.5"
                title="Incluye archivos descargables"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-3.5 w-3.5 shrink-0"
                  aria-hidden
                >
                  <path
                    fillRule="evenodd"
                    d="M10 3a.75.75 0 01.75.75v7.69l2.22-2.22a.75.75 0 111.06 1.06l-3.5 3.5a.75.75 0 01-1.06 0l-3.5-3.5a.75.75 0 111.06-1.06l2.22 2.22V3.75A.75.75 0 0110 3zm-3.75 11.75a.75.75 0 000 1.5h7.5a.75.75 0 000-1.5h-7.5z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="sr-only">Incluye descarga</span>
              </span>
            </div>
          ) : null
        ) : (
          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-400">
            {dateFormatted && <time dateTime={post.publishedAt}>{dateFormatted}</time>}
            {dateFormatted && post.author ? <span aria-hidden>·</span> : null}
            {post.author && <span>{post.author.name}</span>}
            {(dateFormatted || post.author) && <span aria-hidden>·</span>}
            <span>{readMin} min lectura</span>
            {hasDownloads ? (
              <>
                <span aria-hidden>·</span>
                <span
                  className="inline-flex items-center gap-0.5 text-brand-600"
                  title="Incluye archivos descargables"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 3a.75.75 0 01.75.75v7.69l2.22-2.22a.75.75 0 111.06 1.06l-3.5 3.5a.75.75 0 01-1.06 0l-3.5-3.5a.75.75 0 111.06-1.06l2.22 2.22V3.75A.75.75 0 0110 3zm-3.75 11.75a.75.75 0 000 1.5h7.5a.75.75 0 000-1.5h-7.5z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="sr-only">Incluye descarga</span>
                </span>
              </>
            ) : null}
          </div>
        )}
      </div>
    </article>
  );
}
