import type { Category } from '@/lib/sanity';

interface CategoryNavProps {
  categories: Category[];
  activeSlug?: string;
}

/**
 * Barra de navegación por categorías.
 * Muestra todas las categorías del blog con estilo de pills/tabs.
 */
export default function CategoryNav({ categories, activeSlug }: CategoryNavProps) {
  return (
    <nav aria-label="Categorías del blog" className="rounded-xl border border-gray-100 bg-white/90 p-3 shadow-sm sm:p-4">
      <div className="mb-2 flex flex-col gap-1 sm:mb-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Explorar por tema</p>
        <p className="hidden text-xs text-gray-400 sm:block">Desliza en móvil para ver todas</p>
      </div>
      <div className="-mx-1 overflow-x-auto pb-1 scrollbar-hide">
        <div className="flex min-w-min flex-nowrap gap-2 px-1">
          <a
            href="/"
            className={`shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors
            ${!activeSlug
              ? 'bg-brand-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Todos
          </a>
          {categories?.map((cat) => (
            <a
              key={cat._id}
              href={cat.slug?.current ? `/categoria/${cat.slug.current}` : '#'}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors
              ${activeSlug === cat.slug?.current
                ? 'bg-brand-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat.title}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
