import type { Post } from '@/lib/sanity';
import { publicCategoryHref } from '@/lib/contabilidadBasicaCourse';
import OptimizedImage from './OptimizedImage';

interface FeaturedPostProps {
  post: Post;
}

/**
 * Artículo destacado en el home: prioriza imagen + CTA para LCP y engagement.
 */
export default function FeaturedPost({ post }: FeaturedPostProps) {
  const href = `/${post.slug.current}`;
  const excerpt =
    post.seoDescription?.trim() ||
    'Artículo destacado: contabilidad, NIIF, Excel y más para Colombia y Latinoamérica.';

  return (
    <section
      className={`featured-post mb-10 ${!post.featuredImage ? 'lg:flex-col' : ''}`}
      aria-labelledby="featured-post-heading"
    >
      {post.featuredImage ? (
        <a href={href} className="featured-post__media group block shrink-0 bg-slate-100">
          <OptimizedImage
            image={post.featuredImage}
            alt={post.featuredImage.alt || post.title}
            fill
            priority
            quality={75}
            objectFit="cover"
            className="object-[center_30%] transition-opacity duration-300 group-hover:opacity-95"
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
        </a>
      ) : null}
      <div
        className={`featured-post__content ${!post.featuredImage ? 'lg:max-w-none' : ''}`}
      >
        {post.category && (
          <a
            href={publicCategoryHref(post.category.slug.current) ?? `/categoria/${post.category.slug.current}`}
            className="eyebrow mb-4 hover:border-brand-300 hover:bg-sky-100"
          >
            {post.category.slug.current === 'guias-contabilidad'
              ? 'Contabilidad, Excel y Tributaria'
              : post.category.title}
          </a>
        )}
        <h2
          id="featured-post-heading"
          className="font-display text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
        >
          <a href={href} className="hover:text-brand-700 transition-colors">
            {post.title}
          </a>
        </h2>
        <p className="mt-4 max-w-prose line-clamp-3 text-base leading-relaxed text-slate-600 sm:text-lg">
          {excerpt}
        </p>
        <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a href={href} className="btn-primary">
            Leer artículo →
          </a>
          <a
            href="#ultimos-articulos"
            className="text-sm font-medium text-brand-600 underline-offset-2 hover:text-brand-800 hover:underline"
          >
            Ver todos los artículos
          </a>
        </div>
      </div>
    </section>
  );
}
