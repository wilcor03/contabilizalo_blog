import type { Metadata } from 'next';
import type { Post, Category } from './sanity';
import { htmlToPlainText } from './sanitizeHtml';
import { getSiteUrl } from './siteUrl';
import { absolutizeAssetUrl } from './mediaUrl';
import { SITE_DEFAULT_DESCRIPTION } from './siteDefaultDescription';
import { categoryNavLabel } from './navLabels';
import { withFormatYear } from './formatYear';
import { DESCARGAS_CATEGORY_SLUG } from './downloadCategory';
import { findCatalogEntryByPostSlug } from './downloadsCatalog';

export { SITE_DEFAULT_DESCRIPTION };

const siteName = 'Contabilizalo.com';

const META_DESC_MAX = 160;

function trimMetaDescription(s: string, max = META_DESC_MAX): string {
  const t = s.trim().replace(/\s+/g, ' ');
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  const base = lastSpace > 40 ? cut.slice(0, lastSpace) : cut;
  return `${base.trimEnd()}…`;
}

function isDescargasPost(post: Post): boolean {
  return post.category?.slug?.current === DESCARGAS_CATEGORY_SLUG;
}

/** Hub Descargas o cualquier post enlazado en DOWNLOADS_CATALOG (año SEO evergreen). */
function usesFormatYearSeo(post: Post): boolean {
  return (
    isDescargasPost(post) || Boolean(findCatalogEntryByPostSlug(post.slug?.current))
  );
}

/**
 * Título único para `<title>` / OG: prioriza SEO del CMS; si no, enriquece con categoría o keyword.
 * En hub Descargas, sincroniza el año civil del servidor.
 */
export function resolvePostMetaTitle(post: Post): string {
  const seo = post.seoTitle?.trim();
  let title: string;
  if (seo) {
    title = seo;
  } else {
    const base = post.title?.trim() || 'Artículo';
    const cat = post.category?.title?.trim();
    if (cat && !base.toLowerCase().includes(cat.toLowerCase())) {
      title = `${base} — ${cat}`;
    } else {
      const kw = post.seoKeywords?.map((k) => k.trim()).filter(Boolean)[0];
      if (kw && !base.toLowerCase().includes(kw.toLowerCase())) {
        title = `${base} | ${kw}`;
      } else {
        title = base;
      }
    }
  }
  return usesFormatYearSeo(post) ? withFormatYear(title) : title;
}

/**
 * Meta description estable y distinta por URL cuando falta `seoDescription`.
 * En hub Descargas, sincroniza el año civil del servidor.
 */
export function resolvePostMetaDescription(post: Post): string {
  let raw = post.seoDescription?.trim() ?? '';
  if (raw.length >= 50) {
    const desc = trimMetaDescription(raw);
    return usesFormatYearSeo(post) ? withFormatYear(desc) : desc;
  }

  if (post.bodyHtml?.trim()) {
    try {
      const plain = htmlToPlainText(post.bodyHtml).trim();
      if (plain.length > 0) {
        const desc = trimMetaDescription(plain);
        return usesFormatYearSeo(post) ? withFormatYear(desc) : desc;
      }
    } catch {
      /* ignore */
    }
  }

  if (raw.length > 0) {
    const desc = trimMetaDescription(raw);
    return usesFormatYearSeo(post) ? withFormatYear(desc) : desc;
  }

  const cat = post.category?.title?.trim();
  if (cat) {
    const desc = trimMetaDescription(
      `Guía y recursos sobre ${cat} en ${siteName}: ${post.title?.trim() || 'artículo'}.`
    );
    return usesFormatYearSeo(post) ? withFormatYear(desc) : desc;
  }

  const title = post.title?.trim() || siteName;
  const desc = trimMetaDescription(`${title}. ${SITE_DEFAULT_DESCRIPTION}`);
  return usesFormatYearSeo(post) ? withFormatYear(desc) : desc;
}

function defaultOgImageUrl(): string {
  const base = getSiteUrl().replace(/\/$/, '');
  return `${base}/og-default.jpg`;
}

/**
 * Genera los metadatos completos para la página de un post individual.
 * Incluye Open Graph, Twitter Card y canonical.
 */
export function generatePostMetadata(post: Post): Metadata {
  const base = getSiteUrl();
  const canonicalUrl = `${base}/${post.slug?.current ?? ''}`;
  const title = resolvePostMetaTitle(post);
  const description = resolvePostMetaDescription(post);
  const keywords =
    usesFormatYearSeo(post) && post.seoKeywords?.length
      ? post.seoKeywords.map((k) => withFormatYear(k))
      : post.seoKeywords;

  let ogImage: string | undefined;
  if (post.featuredImage?.url) {
    ogImage = absolutizeAssetUrl(post.featuredImage.url) ?? undefined;
  }
  const ogImageFinal = ogImage ?? defaultOgImageUrl();

  return {
    title,
    description,
    keywords,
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
      images: [
        {
          url: ogImageFinal,
          width: post.featuredImage?.width || 1200,
          height: post.featuredImage?.height || 630,
          alt: post.featuredImage?.alt || title,
          type: 'image/jpeg',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageFinal],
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
  const displayTitle = categoryNavLabel(category);
  const title = category.seoTitle || displayTitle;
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
      images: [
        {
          url: '/og-default.jpg',
          width: 1200,
          height: 630,
          alt: `${category.title} — ${siteName}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-default.jpg'],
    },
  };
}

/**
 * Genera el JSON-LD de tipo Article para SEO estructurado.
 * Incluir en <script type="application/ld+json"> en la página del post.
 */
export function generateArticleJsonLd(post: Post): object {
  const base = getSiteUrl();
  const slug = post.slug?.current ?? '';
  const pageUrl = `${base}/${slug}`;
  const description = resolvePostMetaDescription(post);
  const logoUrl = `${base.replace(/\/$/, '')}/logocontabilizalo-300x82.png`;
  const fallbackImageUrl = defaultOgImageUrl();

  const primaryImage = post.featuredImage?.url
    ? {
        '@type': 'ImageObject',
        url: absolutizeAssetUrl(post.featuredImage.url) ?? post.featuredImage.url,
        contentUrl:
          absolutizeAssetUrl(post.featuredImage.url) ?? post.featuredImage.url,
        description: post.featuredImage.alt || post.title,
        width: post.featuredImage.width || 1200,
        height: post.featuredImage.height || 630,
        encodingFormat: 'image/jpeg',
      }
    : {
        '@type': 'ImageObject',
        url: fallbackImageUrl,
        contentUrl: fallbackImageUrl,
        description: post.title,
        width: 1200,
        height: 630,
        encodingFormat: 'image/jpeg',
      };

  const headline = resolvePostMetaTitle(post);

  const article: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    url: pageUrl,
    datePublished: post.publishedAt,
    dateModified: post._updatedAt || post.publishedAt,
    author: post.author
      ? { '@type': 'Person', name: post.author.name }
      : { '@type': 'Organization', name: siteName },
    publisher: {
      '@type': 'Organization',
      name: siteName,
      url: base,
      logo: {
        '@type': 'ImageObject',
        url: logoUrl,
        width: 300,
        height: 82,
      },
    },
    image: primaryImage,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
    inLanguage: 'es-CO',
  };

  if (post.category?.title) {
    article.articleSection = post.category.title;
  }

  const kwList =
    usesFormatYearSeo(post) && post.seoKeywords?.length
      ? post.seoKeywords.map((k) => withFormatYear(k))
      : post.seoKeywords;
  const kw = kwList?.filter(Boolean).join(', ');
  if (kw) {
    article.keywords = kw;
  }

  return article;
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
    name: resolvePostMetaTitle(post),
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

/** JSON-LD WebSite (home / identidad del sitio). */
export function generateWebSiteJsonLd(): object {
  const base = getSiteUrl();
  let host = 'contabilizalo.com';
  try {
    host = new URL(base).hostname;
  } catch {
    /* keep default */
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    url: base,
    inLanguage: 'es-CO',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `https://www.google.com/search?q={search_term_string}+site%3A${encodeURIComponent(host)}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

/** JSON-LD Organization (editor / marca). */
export function generateOrganizationJsonLd(): object {
  const base = getSiteUrl();
  const logoUrl = `${base.replace(/\/$/, '')}/logocontabilizalo-300x82.png`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteName,
    url: base,
    logo: {
      '@type': 'ImageObject',
      url: logoUrl,
      width: 300,
      height: 82,
    },
  };
}

/** BreadcrumbList para página de categoría: Inicio → Categoría. */
export function generateCategoryBreadcrumbJsonLd(category: Category): object {
  const base = getSiteUrl();
  const slug = category.slug?.current;
  const catUrl = slug ? `${base}/categoria/${slug}` : base;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: base,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: categoryNavLabel(category),
        item: catUrl,
      },
    ],
  };
}
