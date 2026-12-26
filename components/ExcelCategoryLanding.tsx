import type { PostNavLite } from '@/lib/sanity';
import type { ExcelCategoryLanding as ExcelCategoryLandingData } from '@/lib/excelCategoryLandings';

interface ExcelCategoryLandingProps {
  landing: ExcelCategoryLandingData;
  posts: PostNavLite[];
}

function titleOf(post: PostNavLite): string {
  return post.courseTitle?.trim() || post.title;
}

export default function ExcelCategoryLanding({ landing, posts }: ExcelCategoryLandingProps) {
  const bySlug = new Map(
    posts
      .filter((post) => post.slug?.current)
      .map((post) => [post.slug!.current as string, post])
  );
  const used = new Set<string>();
  const groups = landing.groups
    .map((group) => {
      const items = group.slugs.flatMap((slug) => {
        const post = bySlug.get(slug);
        if (!post) return [];
        used.add(slug);
        return [post];
      });
      return { ...group, items };
    })
    .filter((group) => group.items.length > 0);
  const rest = posts.filter((post) => post.slug?.current && !used.has(post.slug.current));

  return (
    <div className="space-y-8">
      <header className="max-w-3xl">
        <p className="eyebrow mb-3">{landing.kicker}</p>
        <h1 className="page-title">{landing.h1}</h1>
        <p className="page-lead">{landing.lead}</p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">{landing.note}</p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a href={landing.startHref} className="btn-primary">
            {landing.startLabel}
          </a>
          <a href="#temario-excel" className="text-sm font-semibold text-brand-700 hover:underline">
            Ver el temario
          </a>
        </div>
        <nav aria-label="Temas de esta categoría" className="mt-4 flex flex-wrap gap-2">
          {groups.map((group) => (
            <a
              key={group.id}
              href={`#tema-${group.id}`}
              className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-sky-50 hover:text-brand-700"
            >
              {group.title}
            </a>
          ))}
        </nav>
      </header>

      <section id="temario-excel" aria-labelledby="temario-excel-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 id="temario-excel-heading" className="section-title--ruled">
            Temario
          </h2>
          <p className="text-sm text-slate-500">
            {posts.length} {landing.kicker === 'Curso gratis' ? 'clases' : 'clases y guías'}
          </p>
        </div>
        <div className="grid gap-3 lg:grid-cols-2">
          {groups.map((group) => (
            <section
              key={group.id}
              id={`tema-${group.id}`}
              className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              aria-labelledby={`tema-${group.id}-heading`}
            >
              <h3 id={`tema-${group.id}-heading`} className="font-display text-base font-bold text-slate-900">
                {group.title}
              </h3>
              <ol className="mt-3 space-y-1.5">
                {group.items.map((post, index) => (
                  <li key={post.slug!.current}>
                    <a
                      href={`/${post.slug!.current}`}
                      className="block text-sm leading-snug text-slate-700 hover:text-brand-700 hover:underline"
                    >
                      <span className="mr-1.5 tabular-nums text-slate-400">{index + 1}.</span>
                      {titleOf(post)}
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
        {rest.length > 0 ? (
          <section className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="font-display text-base font-bold text-slate-900">Otras guías de esta categoría</h3>
            <ul className="mt-3 space-y-1.5">
              {rest.map((post) => (
                <li key={post.slug!.current}>
                  <a
                    href={`/${post.slug!.current}`}
                    className="text-sm text-slate-700 hover:text-brand-700 hover:underline"
                  >
                    {titleOf(post)}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </section>

      <section aria-labelledby="faq-excel-heading" className="max-w-3xl">
        <h2 id="faq-excel-heading" className="section-title--ruled">
          Preguntas frecuentes
        </h2>
        <dl className="mt-4 space-y-4">
          {landing.faq.map((item) => (
            <div key={item.question}>
              <dt className="font-semibold text-slate-900">{item.question}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-600">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <nav aria-label="Cursos y guías relacionadas" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        {landing.related.map((item) => (
          <a key={item.href} href={item.href} className="font-medium text-brand-700 hover:underline">
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
