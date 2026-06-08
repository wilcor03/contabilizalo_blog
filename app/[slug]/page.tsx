import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  getPostBySlug,
  getAllPostSlugs,
} from '@/lib/sanity';
import {
  generatePostMetadata,
  generateArticleJsonLd,
  generateBreadcrumbJsonLd,
} from '@/lib/seo';
import OptimizedImage from '@/components/OptimizedImage';
import PostBody from '@/components/PostBody';
import { AdSenseBanner, AdSenseMultiplex, AdSenseSidebar } from '@/components/AdSense';
import { adsenseSlots } from '@/lib/adsenseSlots';

interface PostPageProps {
  params: { slug: string };
}

// Pre-renderizar todos los slugs en build time (SSG completo)
export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map(({ slug }) => ({ slug }));
}

// Metadata dinámica por post
export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: 'Artículo no encontrado' };
  return generatePostMetadata(post);
}

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const slotArticleTop = adsenseSlots.articleTop();
  const slotArticleBottom = adsenseSlots.articleBottom();
  const slotArticleEnd = adsenseSlots.articleEnd();
  const slotSidebar = adsenseSlots.sidebar();

  const publishedFormatted = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('es-CO', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  return (
    <>
      {/* JSON-LD estructurado */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateArticleJsonLd(post)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbJsonLd(post)),
        }}
      />

      <div className="container-blog py-8">
        <div
          className={
            slotSidebar ?
              'mx-auto lg:grid lg:max-w-5xl lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10'
            : 'mx-auto max-w-3xl'
          }
        >
          <div className="min-w-0 max-w-3xl mx-auto lg:mx-0 lg:max-w-none">

          {/* Breadcrumb */}
          <nav aria-label="Ruta de navegación" className="text-sm text-gray-400 mb-6">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><a href="/" className="hover:text-brand-600">Inicio</a></li>
              {post.category && (
                <>
                  <li aria-hidden="true">/</li>
                  <li>
                    <a
                      href={`/categoria/${post.category.slug.current}`}
                      className="hover:text-brand-600"
                    >
                      {post.category.title}
                    </a>
                  </li>
                </>
              )}
              <li aria-hidden="true">/</li>
              <li className="text-gray-600 truncate max-w-xs">{post.title}</li>
            </ol>
          </nav>

          {/* Header del artículo */}
          <header className="mb-8">
            {post.category && (
              <a
                href={`/categoria/${post.category.slug.current}`}
                className="inline-block text-xs font-bold text-brand-600 uppercase tracking-widest mb-3
                           hover:text-brand-700"
              >
                {post.category.title}
              </a>
            )}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              {publishedFormatted && (
                <time dateTime={post.publishedAt}>{publishedFormatted}</time>
              )}
              {post.author && (
                <span>por <strong className="text-gray-600">{post.author.name}</strong></span>
              )}
            </div>
          </header>

          {/* Imagen destacada */}
          {post.featuredImage && (
            <div className="mb-8 overflow-hidden rounded-xl bg-gray-50 ring-1 ring-gray-100">
              <OptimizedImage
                image={post.featuredImage}
                alt={post.featuredImage.alt || post.title}
                width={800}
                height={450}
                priority
                objectFit="contain"
                className="w-full"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div>
          )}

          {slotArticleTop ? <AdSenseBanner adSlot={slotArticleTop} /> : null}

          {/* Cuerpo del artículo */}
          {post.bodyHtml ? (
            <PostBody
              html={post.bodyHtml}
              videos={post.videos}
              downloadableFiles={post.downloadableFiles}
            />
          ) : (
            <p className="text-gray-400 italic">Contenido no disponible.</p>
          )}

          {slotArticleBottom ? <AdSenseBanner adSlot={slotArticleBottom} /> : null}

          {/* Posts relacionados */}
          {post.relatedPosts && post.relatedPosts.length > 0 && (
            <section className="mt-12 pt-8 border-t border-gray-200">
              <h2 className="text-xl font-bold text-gray-800 mb-5">Artículos relacionados</h2>
              <ul className="space-y-3">
                {post.relatedPosts.map((related) => (
                  <li key={related._id}>
                    <a
                      href={`/${related.slug.current}`}
                      className="text-brand-700 hover:text-brand-800 font-medium hover:underline"
                    >
                      → {related.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {slotArticleEnd ? <AdSenseMultiplex adSlot={slotArticleEnd} /> : null}
          </div>

          {slotSidebar ? (
            <aside className="hidden lg:block w-[300px] shrink-0" aria-label="Publicidad lateral">
              <div className="sticky top-24">
                <AdSenseSidebar adSlot={slotSidebar} />
              </div>
            </aside>
          ) : null}
        </div>
      </div>
    </>
  );
}
