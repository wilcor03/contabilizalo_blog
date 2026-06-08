import type { PostNavLite } from '@/lib/sanity';

interface ArticleNavProps {
  categoryTitle?: string;
  prev: PostNavLite | null;
  next: PostNavLite | null;
}

/**
 * Navegación anterior / siguiente dentro del temario de la categoría (orden cronológico).
 */
export default function ArticleNav({ categoryTitle, prev, next }: ArticleNavProps) {
  if (!prev && !next) return null;

  return (
    <nav
      className="mt-12 border-t border-gray-200 bg-white/90 py-6"
      aria-label="Navegación entre artículos del curso"
    >
      {categoryTitle ? (
        <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wide text-gray-500">
          {categoryTitle}
        </p>
      ) : null}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch sm:justify-between sm:gap-4">
        <div className="min-w-0 flex-1 sm:max-w-[48%]">
          {prev ? (
            <a
              href={`/${prev.slug.current}`}
              className="flex min-h-[4.5rem] flex-col rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-left shadow-sm transition-colors hover:border-brand-400 hover:bg-brand-50/80"
            >
              <span className="text-xs font-medium text-gray-500">← Artículo anterior</span>
              <span className="mt-1 line-clamp-2 text-sm font-semibold text-gray-900">{prev.title}</span>
            </a>
          ) : (
            <span className="hidden min-h-[4.5rem] sm:block" aria-hidden />
          )}
        </div>
        <div className="min-w-0 flex-1 text-right sm:max-w-[48%]">
          {next ? (
            <a
              href={`/${next.slug.current}`}
              className="flex min-h-[4.5rem] flex-col rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-right shadow-sm transition-colors hover:border-brand-400 hover:bg-brand-50/80 sm:ml-auto"
            >
              <span className="text-xs font-medium text-gray-500">Siguiente artículo →</span>
              <span className="mt-1 line-clamp-2 text-sm font-semibold text-gray-900">{next.title}</span>
            </a>
          ) : (
            <span className="hidden min-h-[4.5rem] sm:block" aria-hidden />
          )}
        </div>
      </div>
    </nav>
  );
}
