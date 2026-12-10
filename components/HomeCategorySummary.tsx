import type { Category } from '@/lib/sanity';
import { htmlToPlainText } from '@/lib/sanitizeHtml';
import { categoryNavLabel } from '@/lib/navLabels';

interface HomeCategorySummaryProps {
  categories: Category[];
}

const FALLBACK_EXCERPT = 'Artículos y recursos prácticos en esta categoría.';

function excerptFor(cat: Category): string {
  const raw = cat.seoDescription?.trim() || cat.description?.trim();
  if (!raw) return FALLBACK_EXCERPT;
  const plain = htmlToPlainText(raw);
  return plain.length > 0 ? plain : FALLBACK_EXCERPT;
}

/**
 * Mapa amigable del sitio: tarjetas por categoría con resumen corto.
 */
export default function HomeCategorySummary({ categories }: HomeCategorySummaryProps) {
  const sorted = [...categories].sort((a, b) =>
    categoryNavLabel(a).localeCompare(categoryNavLabel(b), 'es')
  );

  if (sorted.length === 0) return null;

  return (
    <section
      className="mb-14 sm:mb-16"
      aria-labelledby="home-category-summary-heading"
    >
      <h2 id="home-category-summary-heading" className="home-section-title">
        Qué puedes estudiar
      </h2>
      <p className="mx-auto mb-8 max-w-2xl text-center text-sm text-slate-600 sm:text-base">
        Elige un tema para ver todos los artículos y lecciones de esa área.
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {sorted.map((cat) => {
          const href = cat.slug?.current ? `/categoria/${cat.slug.current}` : '#';
          const excerpt = excerptFor(cat);
          const label = categoryNavLabel(cat);
          return (
            <article
              key={cat._id}
              className="flex flex-col rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <h3 className="text-base font-semibold leading-snug text-slate-900">
                <a href={href} className="hover:text-brand-700" title={label}>
                  {label}
                </a>
              </h3>
              <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
                {excerpt}
              </p>
              <a
                href={href}
                className="mt-4 inline-flex text-sm font-medium text-brand-600 hover:text-brand-800"
              >
                Ver artículos →
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
