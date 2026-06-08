import type { PostNavLite } from '@/lib/sanity';

interface CategoryArticleListProps {
  categoryTitle: string;
  categoryHref: string;
  items: PostNavLite[];
  currentSlug: string;
}

/**
 * Lista lateral de artículos del mismo curso/categoría (orden temario).
 */
export default function CategoryArticleList({
  categoryTitle,
  categoryHref,
  items,
  currentSlug,
}: CategoryArticleListProps) {
  if (items.length === 0) return null;

  return (
    <div className="category-course-menu rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
      <div className="mb-2 border-b border-gray-100 pb-2">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
          Temario
        </p>
        <a
          href={categoryHref}
          className="mt-0.5 block text-sm font-semibold leading-snug text-brand-700 hover:text-brand-800"
        >
          {categoryTitle}
        </a>
      </div>
      <ol
        className="category-course-menu__list max-h-[min(70vh,32rem)] space-y-0.5 overflow-y-auto overscroll-contain pr-1 text-sm"
        aria-label={`Artículos en ${categoryTitle}`}
      >
        {items.map((item, index) => {
          const slug = item.slug?.current;
          const isActive = slug === currentSlug;
          return (
            <li key={item._id}>
              <a
                href={slug ? `/${slug}` : '#'}
                className={`category-course-menu__item block rounded-lg px-2 py-2 leading-snug transition-colors
                  ${isActive
                    ? 'bg-brand-50 font-medium text-brand-900 ring-1 ring-brand-200'
                    : 'text-gray-700 hover:bg-slate-50 hover:text-brand-800'
                  }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="mr-1.5 tabular-nums text-xs text-gray-400">{index + 1}.</span>
                <span className="align-middle">{item.title}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
