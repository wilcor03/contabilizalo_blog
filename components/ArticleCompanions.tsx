import type { CompanionArticle } from '@/lib/articleCompanions';
import type { HerramientaItem } from '@/lib/herramientas/catalog';

interface ArticleCompanionsProps {
  articles: CompanionArticle[];
  tools: HerramientaItem[];
  /** En escritorio los relacionados ya están en la columna; en móvil se muestran aquí. */
  hideArticlesFromLg?: boolean;
}

export default function ArticleCompanions({
  articles,
  tools,
  hideArticlesFromLg = false,
}: ArticleCompanionsProps) {
  if (articles.length === 0 && tools.length === 0) return null;

  const hideArticlesOnDesktop = hideArticlesFromLg && articles.length > 0;
  if (hideArticlesOnDesktop && tools.length === 0) {
    return (
      <section
        className="mt-12 border-t border-slate-200 pt-8 lg:hidden"
        aria-label="Artículos relacionados"
      >
        <RelatedArticles articles={articles} />
      </section>
    );
  }

  return (
    <section className="mt-12 border-t border-slate-200 pt-8" aria-label="Casos y herramientas de este tema">
      {articles.length > 0 ? (
        <div className={hideArticlesOnDesktop ? 'lg:hidden' : undefined}>
          <RelatedArticles articles={articles} />
        </div>
      ) : null}

      {tools.length > 0 ? (
        <div className={articles.length > 0 && !hideArticlesOnDesktop ? 'mt-8' : undefined}>
          <h2 className="section-title--ruled">Herramientas de este tema</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Herramientas para repetir el cálculo de esta guía.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {tools.map((tool) => (
              <li key={tool.href}>
                <a
                  href={tool.href}
                  className="block rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand-300 hover:shadow-sm"
                >
                  <span className="font-display text-base font-semibold text-slate-900">
                    {tool.title}
                  </span>
                  <p className="mt-1 text-sm text-slate-600">{tool.description}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

function RelatedArticles({ articles }: { articles: CompanionArticle[] }) {
  return (
    <>
      <h2 className="section-title--ruled">Artículos relacionados</h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        Otros artículos del mismo tema, para seguir el caso.
      </p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {articles.map((article) => (
          <li key={article.href}>
            <a
              href={article.href}
              className="block rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand-300 hover:shadow-sm"
            >
              <span className="font-display text-base font-semibold text-slate-900">
                {article.title}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
