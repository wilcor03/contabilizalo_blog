import type { CompanionArticle } from '@/lib/articleCompanions';
import type { RelatedTopicHub } from '@/lib/articleRelated';

interface ArticleRelatedRailProps {
  articles: CompanionArticle[];
  hub?: RelatedTopicHub;
}

/**
 * Columna de una entrada suelta: artículos del mismo tema y portada del curso o categoría.
 */
export default function ArticleRelatedRail({ articles, hub }: ArticleRelatedRailProps) {
  if (articles.length === 0 && !hub) return null;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
      {articles.length > 0 ? (
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
            Artículos relacionados
          </p>
          <ul className="mt-2 space-y-0.5 text-sm" aria-label="Artículos relacionados">
            {articles.map((article) => (
              <li key={article.href}>
                <a
                  href={article.href}
                  className="block rounded-lg px-2 py-2 leading-snug text-gray-700 transition-colors hover:bg-slate-50 hover:text-brand-800"
                >
                  {article.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {hub ? (
        <a
          href={hub.href}
          className={`block text-sm font-semibold leading-snug text-brand-700 hover:text-brand-800 ${
            articles.length > 0 ? 'mt-3 border-t border-gray-100 pt-3' : ''
          }`}
        >
          {hub.label}
        </a>
      ) : null}
    </div>
  );
}
