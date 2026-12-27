import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';
import { CONTENT_REVALIDATE } from './contentCache';

/** Si es `local`, los datos salen de `public/data/*.json` (ver scripts/build_public_data.py). */
function useLocalBlogData(): boolean {
  return process.env.NEXT_PUBLIC_BLOG_DATA_SOURCE === 'local';
}

// ---------------------------------------------------------------------------
// Sanity client
// ---------------------------------------------------------------------------

/** Sanity solo permite a-z, 0-9 y guiones en projectId. */
const rawProjectId = (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? '').trim();
const SANITY_PROJECT_ID =
  /^[a-z0-9-]+$/.test(rawProjectId) && rawProjectId.length > 0
    ? rawProjectId
    : 'configure-your-sanity-id';

export const sanityClient = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? '2024-01-01',
  useCdn: true,
});

/** Evita tumbar la app en dev si el proyecto/dataset aún no existen. */
async function sanityFetch<T>(
  fallback: T,
  query: string,
  params?: Record<string, unknown>,
  options?: { next?: { revalidate?: number | false } }
): Promise<T> {
  try {
    const result = await sanityClient.fetch<T>(query, params ?? {}, options ?? {});
    if (result === undefined || result === null) {
      return fallback;
    }
    return result;
  } catch {
    return fallback;
  }
}

// ---------------------------------------------------------------------------
// Image URL builder
// ---------------------------------------------------------------------------

const builder = imageUrlBuilder(sanityClient);

export function urlForImage(source: SanityImageSource) {
  return builder.image(source);
}

// ---------------------------------------------------------------------------
// TypeScript types (alineados con el schema Sanity)
// ---------------------------------------------------------------------------

export interface SanitySlug {
  _type: 'slug';
  current: string;
}

export interface SanityImageField {
  _type: 'image';
  asset?: { _ref: string; _type: 'reference' };
  alt?: string;
  url?: string; // para imágenes migradas con URL directa
  /** Dimensiones intrínsecas (portadas OG 1200×630, etc.) — ayudan CLS/SEO. */
  width?: number;
  height?: number;
}

export interface VideoEmbed {
  _key: string;
  title: string;
  youtubeUrl: string;
  /** El video ya tiene id, pero sigue privado o programado. */
  awaitingPublic?: boolean;
  placeholderUrl?: string;
  placeholderAlt?: string;
  publishLabel?: string;
}

export interface DownloadableFile {
  _key: string;
  title: string;
  fileUrl: string;
  fileType: 'pdf' | 'excel' | 'ppt' | 'txt' | 'word' | 'zip';
  downloads?: number;
}

export interface Category {
  _id: string;
  title: string;
  slug: SanitySlug;
  description?: string;
  seoTitle?: string;
  seoDescription?: string;
}

export interface Author {
  _id: string;
  name: string;
}

export interface Post {
  _id: string;
  legacyId?: number;
  title: string;
  slug: SanitySlug;
  status: 'publish' | 'draft';
  publishedAt?: string;
  _updatedAt?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  category?: Category;
  author?: Author;
  featuredImage?: SanityImageField;
  bodyHtml?: string;
  /** Notas cortas bajo el video de la clase. El artículo público sigue en bodyHtml. */
  courseNotesHtml?: string;
  /** Cuerpo de la clase para el alumno. */
  courseBodyHtml?: string;
  courseTitle?: string;
  courseSeoTitle?: string;
  courseSeoDescription?: string;
  videos?: VideoEmbed[];
  downloadableFiles?: DownloadableFile[];
  relatedPosts?: Post[];
}

/** Post mínimo para navegación temario (orden cronológico en categoría). */
export type PostNavLite = Pick<Post, '_id' | 'title' | 'slug' | 'courseTitle'> & {
  /** True si el post tiene al menos un video de YouTube. */
  hasVideo?: boolean;
};

// ---------------------------------------------------------------------------
// GROQ queries
// ---------------------------------------------------------------------------

const POST_FIELDS = `
  _id,
  legacyId,
  title,
  slug,
  status,
  publishedAt,
  _updatedAt,
  seoTitle,
  seoDescription,
  seoKeywords,
  "category": category->{_id, title, slug},
  "author": author->{_id, name},
  featuredImage,
  bodyHtml,
  courseNotesHtml,
  courseBodyHtml,
  courseTitle,
  courseSeoTitle,
  courseSeoDescription,
  videos,
  downloadableFiles,
  "relatedPosts": relatedPosts[]->{_id, title, slug, featuredImage}
`;

const CATEGORY_FIELDS = `
  _id, title, slug, description, seoTitle, seoDescription
`;

/** Obtiene todos los slugs de posts publicados (para generateStaticParams). */
export async function getAllPostSlugs(): Promise<{ slug: string }[]> {
  if (useLocalBlogData()) {
    const { getAllPostSlugsLocal } = await import('./local-blog-data');
    return getAllPostSlugsLocal();
  }
  return sanityFetch(
    [],
    `*[_type == "post" && status == "publish"]{ "slug": slug.current }`,
    {},
    { next: { revalidate: CONTENT_REVALIDATE } }
  );
}

/** El parámetro de ruta puede llegar percent-encoded cuando el slug tiene tilde. */
export function decodeRouteSlug(slug: string): string {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

/** Obtiene un post completo por slug. */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  const decoded = decodeRouteSlug(slug);
  if (useLocalBlogData()) {
    const { getPostBySlugLocal } = await import('./local-blog-data');
    return getPostBySlugLocal(decoded);
  }
  return sanityFetch(
    null,
    `*[_type == "post" && slug.current == $slug && status == "publish"][0]{ ${POST_FIELDS} }`,
    { slug: decoded },
    { next: { revalidate: CONTENT_REVALIDATE } }
  );
}

/** Obtiene los posts más recientes para la home. */
export async function getRecentPosts(limit = 12): Promise<Post[]> {
  if (useLocalBlogData()) {
    const { getRecentPostsLocal } = await import('./local-blog-data');
    return getRecentPostsLocal(limit);
  }
  return sanityFetch(
    [],
    `*[_type == "post" && status == "publish"] | order(publishedAt desc) [0...$limit]{
      ${POST_FIELDS}
    }`,
    { limit },
    { next: { revalidate: CONTENT_REVALIDATE } }
  );
}

/** Obtiene posts de una categoría por slug. */
export async function getPostsByCategory(categorySlug: string, page = 1, perPage = 12): Promise<Post[]> {
  if (useLocalBlogData()) {
    const { getPostsByCategoryLocal } = await import('./local-blog-data');
    return getPostsByCategoryLocal(categorySlug, page, perPage);
  }
  const offset = (page - 1) * perPage;
  return sanityFetch(
    [],
    `*[_type == "post" && status == "publish" && category->slug.current == $categorySlug]
     | order(publishedAt desc) [$offset...$end]{
       ${POST_FIELDS}
     }`,
    { categorySlug, offset, end: offset + perPage },
    { next: { revalidate: CONTENT_REVALIDATE } }
  );
}

/** Obtiene todas las categorías. */
export async function getAllCategories(): Promise<Category[]> {
  if (useLocalBlogData()) {
    const { getAllCategoriesLocal } = await import('./local-blog-data');
    return getAllCategoriesLocal();
  }
  return sanityFetch(
    [],
    `*[_type == "category"] | order(title asc){ ${CATEGORY_FIELDS}, _updatedAt }`,
    {},
    { next: { revalidate: CONTENT_REVALIDATE } }
  );
}

/** Obtiene una categoría por slug. */
export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  if (useLocalBlogData()) {
    const { getCategoryBySlugLocal } = await import('./local-blog-data');
    return getCategoryBySlugLocal(slug);
  }
  return sanityFetch(
    null,
    `*[_type == "category" && slug.current == $slug][0]{ ${CATEGORY_FIELDS}, _updatedAt }`,
    { slug },
    { next: { revalidate: CONTENT_REVALIDATE } }
  );
}

/** Posts publicados, en el mismo orden de la lista de slugs. Omite los que no existan. */
export async function getPublishedPostsBySlugs(slugs: string[]): Promise<Post[]> {
  if (!slugs.length) return [];
  if (useLocalBlogData()) {
    const { getPublishedPostsBySlugsLocal } = await import('./local-blog-data');
    return getPublishedPostsBySlugsLocal(slugs);
  }
  const posts = await sanityFetch<Post[]>(
    [],
    `*[_type == "post" && status == "publish" && slug.current in $slugs]{
      ${POST_FIELDS}
    }`,
    { slugs },
    { next: { revalidate: CONTENT_REVALIDATE } }
  );
  const bySlug = new Map(
    posts.filter((post) => post.slug?.current).map((post) => [post.slug.current, post])
  );
  return slugs.map((slug) => bySlug.get(slug)).filter((post): post is Post => Boolean(post));
}

/** Posts publicados cuyos slugs están en la lista. El orden no se garantiza. */
export async function getPostsBySlugs(slugs: string[]): Promise<PostNavLite[]> {
  if (!slugs.length) return [];
  if (useLocalBlogData()) {
    const { getPostsBySlugsLocal } = await import('./local-blog-data');
    return getPostsBySlugsLocal(slugs);
  }
  return sanityFetch(
    [],
    `*[_type == "post" && status == "publish" && slug.current in $slugs]{
      _id, title, slug, courseTitle,
      "hasVideo": count(videos[defined(youtubeUrl) && youtubeUrl != ""]) > 0
    }`,
    { slugs },
    { next: { revalidate: CONTENT_REVALIDATE } }
  );
}

/** Posts publicados de una categoría, orden temario: más antiguos primero (publishedAt asc). */
export async function getPostsInCategoryChronological(
  categorySlug: string
): Promise<PostNavLite[]> {
  if (useLocalBlogData()) {
    const { getPostsInCategoryChronologicalLocal } = await import('./local-blog-data');
    return getPostsInCategoryChronologicalLocal(categorySlug);
  }
  return sanityFetch(
    [],
    `*[_type == "post" && status == "publish" && category->slug.current == $categorySlug]
     | order(publishedAt asc, title asc) {
       _id, title, slug, courseTitle,
       "hasVideo": count(videos[defined(youtubeUrl) && youtubeUrl != ""]) > 0
     }`,
    { categorySlug },
    { next: { revalidate: CONTENT_REVALIDATE } }
  );
}

/** Anterior y siguiente en el temario de la categoría (mismo orden que getPostsInCategoryChronological). */
export async function getAdjacentPostsInCategory(
  currentSlug: string,
  categorySlug: string
): Promise<{ prev: PostNavLite | null; next: PostNavLite | null }> {
  const list = await getPostsInCategoryChronological(categorySlug);
  const decoded = decodeRouteSlug(currentSlug);
  const idx = list.findIndex((p) => p.slug?.current === decoded);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? list[idx - 1]! : null,
    next: idx < list.length - 1 ? list[idx + 1]! : null,
  };
}

/** Archivo descargable enriquecido con el post de origen (página /descargas). */
export interface DownloadResource {
  key: string;
  title: string;
  fileUrl: string;
  fileType: DownloadableFile['fileType'];
  postTitle: string;
  postSlug: string;
  categoryTitle?: string;
  categorySlug?: string;
}

/** Video de guía (p. ej. plantilla ADMIX). */
export interface GuideVideo {
  title: string;
  postSlug: string;
  postTitle: string;
  youtubeUrl: string;
}

/** Lista todos los archivos descargables publicados (para /descargas). */
export async function getAllDownloadResources(): Promise<DownloadResource[]> {
  if (useLocalBlogData()) {
    const { getAllDownloadResourcesLocal } = await import('./local-blog-data');
    return getAllDownloadResourcesLocal();
  }
  const rows = await sanityFetch(
    [] as {
      _id: string;
      title: string;
      slug?: string;
      categoryTitle?: string;
      categorySlug?: string;
      downloadableFiles?: DownloadableFile[];
    }[],
    `*[_type == "post" && status == "publish" && count(downloadableFiles) > 0]{
      _id,
      title,
      "slug": slug.current,
      "categoryTitle": category->title,
      "categorySlug": category->slug.current,
      downloadableFiles
    }`,
    {},
    { next: { revalidate: CONTENT_REVALIDATE } }
  );

  const out: DownloadResource[] = [];
  for (const post of rows) {
    if (!post.slug || !post.downloadableFiles?.length) continue;
    for (const file of post.downloadableFiles) {
      if (!file?.fileUrl) continue;
      out.push({
        key: `${post._id}-${file._key}`,
        title: file.title || post.title,
        fileUrl: file.fileUrl,
        fileType: file.fileType || 'excel',
        postTitle: post.title,
        postSlug: post.slug,
        categoryTitle: post.categoryTitle,
        categorySlug: post.categorySlug,
      });
    }
  }
  return out;
}

/** Videos de la categoría de inventarios (guía ADMIX / cómo utilizar). */
export async function getInventoryGuideVideos(): Promise<GuideVideo[]> {
  if (useLocalBlogData()) {
    const { getInventoryGuideVideosLocal } = await import('./local-blog-data');
    return getInventoryGuideVideosLocal();
  }
  const rows = await sanityFetch(
    [] as {
      title: string;
      slug?: string;
      videos?: { title?: string; youtubeUrl?: string }[];
    }[],
    `*[_type == "post" && status == "publish" && category->slug.current == "curso-control-inventarios-en-excel"] | order(publishedAt asc) {
      title,
      "slug": slug.current,
      videos
    }`,
    {},
    { next: { revalidate: CONTENT_REVALIDATE } }
  );
  const out: GuideVideo[] = [];
  for (const post of rows) {
    if (!post.slug) continue;
    for (const v of post.videos ?? []) {
      if (!v?.title || !v.youtubeUrl) continue;
      out.push({
        title: v.title,
        postSlug: post.slug,
        postTitle: post.title,
        youtubeUrl: v.youtubeUrl,
      });
    }
  }
  return out;
}

/** Obtiene todos los posts para el sitemap. */
export async function getAllPostsForSitemap(): Promise<{ slug: string; updatedAt: string }[]> {
  if (useLocalBlogData()) {
    const { getAllPostsForSitemapLocal } = await import('./local-blog-data');
    return getAllPostsForSitemapLocal();
  }
  return sanityFetch(
    [],
    `*[_type == "post" && status == "publish"]{
      "slug": slug.current,
      "updatedAt": _updatedAt,
      _id
    }`,
    {},
    { next: { revalidate: CONTENT_REVALIDATE } }
  );
}

const CATEGORY_SITEMAP_PER_PAGE = 12;

/**
 * URLs adicionales de categorías paginadas (`/pagina/2`…), alineado con `getPostsByCategory(..., perPage)`.
 */
export async function getCategoryPaginatedSitemapPages(): Promise<{ slug: string; page: number }[]> {
  if (useLocalBlogData()) {
    const { getCategoryPaginatedSitemapPagesLocal } = await import('./local-blog-data');
    const pages = await getCategoryPaginatedSitemapPagesLocal(CATEGORY_SITEMAP_PER_PAGE);
    return pages.filter(
      (item) =>
        item.slug !== 'contabilidad-basica' &&
        item.slug !== 'guias-contabilidad' &&
        item.slug !== 'curso-contabilidad-avanzada-gratis-colombia' &&
        item.slug !== 'curso-nomina-y-laboral-gratis-en-video-online'
    );
  }
  const rows = await sanityFetch(
    [] as { slug: string; total: number }[],
    `*[_type == "category" && defined(slug.current)]{
      "slug": slug.current,
      "total": count(*[_type == "post" && status == "publish" && category._ref == ^._id]),
      _id
    }`,
    {},
    { next: { revalidate: CONTENT_REVALIDATE } }
  );
  const out: { slug: string; page: number }[] = [];
  for (const row of rows) {
    if (!row.slug || row.total <= CATEGORY_SITEMAP_PER_PAGE) continue;
    const maxPage = Math.ceil(row.total / CATEGORY_SITEMAP_PER_PAGE);
    for (let page = 2; page <= maxPage; page++) {
      out.push({ slug: row.slug, page });
    }
  }
  return out.filter(
    (item) =>
      item.slug !== 'contabilidad-basica' &&
      item.slug !== 'guias-contabilidad' &&
      item.slug !== 'curso-contabilidad-avanzada-gratis-colombia' &&
      item.slug !== 'curso-nomina-y-laboral-gratis-en-video-online'
  );
}
