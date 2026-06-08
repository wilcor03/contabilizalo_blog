import type { Metadata } from 'next';
import type { Post, Category } from './sanity';
import { htmlToPlainText } from './sanitizeHtml';
import { getSiteUrl } from './siteUrl';
import { absolutizeAssetUrl } from './mediaUrl';

const siteName = 'Contabilizalo.com';

/**
 * Genera los metadatos completos para la página de un post individual.
 * Incluye Open Graph, Twitter Card y canonical.
 */
export function generatePostMetadata(post: Post): Metadata {
  const base = getSiteUrl();
  const canonicalUrl = `${base}/${post.slug?.current ?? ''}`;
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || '';

  // Imagen OG: featured image del post o placeholder por defecto
  let ogImage: string | undefined;
  if (post.featuredImage?.url) {
    ogImage = absolutizeAssetUrl(post.featuredImage.url);
  }

  return {
    title,
    description,
    keywords: post.seoKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      title,
      description,
      url: canonicalUrl,
      siteName,
      locale: 'es_CO',
      publishedTime: post.publishedAt,
      modifiedTime: post._updatedAt,
      authors: post.author ? [post.author.name] : undefined,
      images: ogImage
        ? [{ url: ogImage, width: 1200, height: 630, alt: title }]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

/**
 * Genera los metadatos para la página de una categoría.
 */
export function generateCategoryMetadata(category: Category): Metadata {
  const base = getSiteUrl();
  const slug = category.slug?.current;
  const canonicalUrl = slug ? `${base}/categoria/${slug}` : base;
  const title = category.seoTitle || `${category.title} | Contabilizalo.com`;
  let raw = category.seoDescription?.trim() ?? '';
  if (!raw && category.description?.trim()) {
    try {
      raw = htmlToPlainText(category.description);
    } catch {
      raw = '';
    }
  }
  const description = raw.slice(0, 320);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      title,
      description,
      url: canonicalUrl,
      siteName,
      locale: 'es_CO',
    },
  };
}

/**
 * Genera el JSON-LD de tipo Article para SEO estructurado.
 * Incluir en <script type="application/ld+json"> en la página del post.
 */
export function generateArticleJsonLd(post: Post): object {
  const base = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.seoDescription || '',
    url: `${base}/${post.slug?.current ?? ''}`,
    datePublished: post.publishedAt,
    dateModified: post._updatedAt || post.publishedAt,
    author: post.author
      ? { '@type': 'Person', name: post.author.name }
      : { '@type': 'Organization', name: siteName },
    publisher: {
      '@type': 'Organization',
      name: siteName,
      url: base,
    },
    image: post.featuredImage?.url
      ? {
          '@type': 'ImageObject',
          url: absolutizeAssetUrl(post.featuredImage.url) ?? post.featuredImage.url,
          description: post.featuredImage.alt || post.title,
        }
      : undefined,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${base}/${post.slug?.current ?? ''}`,
    },
    inLanguage: 'es-CO',
    keywords: post.seoKeywords?.join(', '),
  };
}

/**
 * Genera el JSON-LD de BreadcrumbList para un post.
 */
export function generateBreadcrumbJsonLd(post: Post): object {
  const base = getSiteUrl();
  const items: { name: string; item: string }[] = [{ name: 'Inicio', item: base }];

  if (post.category?.slug?.current) {
    items.push({
      name: post.category.title,
      item: `${base}/categoria/${post.category.slug.current}`,
    });
  }

  items.push({
    name: post.title,
    item: `${base}/${post.slug?.current ?? ''}`,
  });

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.item,
    })),
  };
}
