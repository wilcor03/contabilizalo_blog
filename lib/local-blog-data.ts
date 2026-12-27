import 'server-only';

import fs from 'fs/promises';
import path from 'path';

import type { Category, DownloadResource, GuideVideo, Post, PostNavLite } from './sanity';
import { INVENTARIOS_EXCEL_SLUG } from './navLabels';

const DATA_DIR = path.join(process.cwd(), 'public', 'data');

let postsCache: Post[] | null = null;
let categoriesCache: Category[] | null = null;
let postsMtimeMs = 0;
let categoriesMtimeMs = 0;

async function readPosts(): Promise<Post[]> {
  const file = path.join(DATA_DIR, 'posts.json');
  // En dev, recargar si cambió posts.json (artículos nuevos sin reiniciar).
  if (process.env.NODE_ENV !== 'production') {
    const { mtimeMs } = await fs.stat(file);
    if (!postsCache || mtimeMs !== postsMtimeMs) {
      const raw = await fs.readFile(file, 'utf-8');
      postsCache = JSON.parse(raw) as Post[];
      postsMtimeMs = mtimeMs;
    }
    return postsCache!;
  }
  if (postsCache) return postsCache;
  const raw = await fs.readFile(file, 'utf-8');
  postsCache = JSON.parse(raw) as Post[];
  return postsCache;
}

async function readCategories(): Promise<Category[]> {
  const file = path.join(DATA_DIR, 'categories.json');
  if (process.env.NODE_ENV !== 'production') {
    const { mtimeMs } = await fs.stat(file);
    if (!categoriesCache || mtimeMs !== categoriesMtimeMs) {
      const raw = await fs.readFile(file, 'utf-8');
      categoriesCache = JSON.parse(raw) as Category[];
      categoriesMtimeMs = mtimeMs;
    }
    return categoriesCache!;
  }
  if (categoriesCache) return categoriesCache;
  const raw = await fs.readFile(file, 'utf-8');
  categoriesCache = JSON.parse(raw) as Category[];
  return categoriesCache;
}

function parseDate(s: string | undefined): number {
  if (!s) return 0;
  const t = Date.parse(s);
  return Number.isNaN(t) ? 0 : t;
}

export async function getRecentPostsLocal(limit = 12): Promise<Post[]> {
  const posts = await readPosts();
  return posts
    .filter((p) => p.status === 'publish')
    .sort((a, b) => parseDate(b.publishedAt) - parseDate(a.publishedAt))
    .slice(0, limit);
}

export async function getPostBySlugLocal(slug: string): Promise<Post | null> {
  const posts = await readPosts();
  return (
    posts.find((p) => p.status === 'publish' && p.slug?.current === slug) ?? null
  );
}

export async function getAllCategoriesLocal(): Promise<Category[]> {
  const cats = await readCategories();
  return [...cats].sort((a, b) => (a.title ?? '').localeCompare(b.title ?? ''));
}

export async function getCategoryBySlugLocal(slug: string): Promise<Category | null> {
  const cats = await readCategories();
  return cats.find((c) => c.slug?.current === slug) ?? null;
}

export async function getPostsByCategoryLocal(
  categorySlug: string,
  page = 1,
  perPage = 12
): Promise<Post[]> {
  const posts = await readPosts();
  const filtered = posts
    .filter(
      (p) =>
        p.status === 'publish' && p.category?.slug?.current === categorySlug
    )
    .sort((a, b) => parseDate(b.publishedAt) - parseDate(a.publishedAt));
  const offset = (page - 1) * perPage;
  return filtered.slice(offset, offset + perPage);
}

export async function getPublishedPostsBySlugsLocal(slugs: string[]): Promise<Post[]> {
  const wanted = new Set(slugs);
  const posts = await readPosts();
  const found = posts.filter(
    (p) => p.status === 'publish' && p.slug?.current && wanted.has(p.slug.current)
  );
  const bySlug = new Map(found.map((p) => [p.slug.current, p]));
  return slugs.map((slug) => bySlug.get(slug)).filter((p): p is Post => Boolean(p));
}

export async function getPostsBySlugsLocal(slugs: string[]): Promise<PostNavLite[]> {
  const wanted = new Set(slugs);
  const posts = await readPosts();
  return posts
    .filter((p) => p.status === 'publish' && p.slug?.current && wanted.has(p.slug.current))
    .map((p) => ({
      _id: p._id,
      title: p.title,
      courseTitle: p.courseTitle,
      slug: p.slug,
      hasVideo: Boolean(p.videos?.some((video) => Boolean(video?.youtubeUrl))),
    }));
}

/** Misma categoría, orden temario (más antiguos primero), solo campos de navegación. */
export async function getPostsInCategoryChronologicalLocal(
  categorySlug: string
): Promise<PostNavLite[]> {
  const posts = await readPosts();
  return posts
    .filter((p) => p.status === 'publish' && p.category?.slug?.current === categorySlug)
    .sort((a, b) => {
      const da = parseDate(a.publishedAt);
      const db = parseDate(b.publishedAt);
      if (da !== db) return da - db;
      const la = a.legacyId ?? 0;
      const lb = b.legacyId ?? 0;
      if (la !== lb) return la - lb;
      return (a.title ?? '').localeCompare(b.title ?? '', 'es');
    })
    .map((p) => ({
      _id: p._id,
      title: p.title,
      courseTitle: p.courseTitle,
      slug: p.slug,
      hasVideo: Boolean(p.videos?.some((video) => Boolean(video?.youtubeUrl))),
    }));
}

export async function getAllPostSlugsLocal(): Promise<{ slug: string }[]> {
  const posts = await readPosts();
  return posts
    .filter((p) => p.status === 'publish' && p.slug?.current)
    .map((p) => ({ slug: p.slug.current }));
}

export async function getAllPostsForSitemapLocal(): Promise<
  { slug: string; updatedAt: string }[]
> {
  const posts = await readPosts();
  return posts
    .filter((p) => p.status === 'publish' && p.slug?.current)
    .map((p) => ({
      slug: p.slug.current,
      updatedAt: p._updatedAt ?? p.publishedAt ?? new Date().toISOString(),
    }));
}

export async function getInventoryGuideVideosLocal(): Promise<GuideVideo[]> {
  const posts = await readPosts();
  const inv = posts
    .filter(
      (p) =>
        p.status === 'publish' && p.category?.slug?.current === INVENTARIOS_EXCEL_SLUG
    )
    .sort((a, b) => parseDate(a.publishedAt) - parseDate(b.publishedAt));

  const out: GuideVideo[] = [];
  for (const post of inv) {
    if (!post.slug?.current) continue;
    for (const v of post.videos ?? []) {
      if (!v?.title || !v.youtubeUrl) continue;
      out.push({
        title: v.title,
        postSlug: post.slug.current,
        postTitle: post.title,
        youtubeUrl: v.youtubeUrl,
      });
    }
  }
  return out;
}

export async function getAllDownloadResourcesLocal(): Promise<DownloadResource[]> {
  const posts = await readPosts();
  const out: DownloadResource[] = [];
  for (const post of posts) {
    if (post.status !== 'publish' || !post.slug?.current) continue;
    if (!post.downloadableFiles?.length) continue;
    for (const file of post.downloadableFiles) {
      if (!file?.fileUrl) continue;
      out.push({
        key: `${post._id}-${file._key}`,
        title: file.title || post.title,
        fileUrl: file.fileUrl,
        fileType: file.fileType || 'excel',
        postTitle: post.title,
        postSlug: post.slug.current,
        categoryTitle: post.category?.title,
        categorySlug: post.category?.slug?.current,
      });
    }
  }
  return out;
}

/** Páginas de listado de categoría con `/pagina/n` (n ≥ 2) para el sitemap. */
export async function getCategoryPaginatedSitemapPagesLocal(
  perPage: number
): Promise<{ slug: string; page: number }[]> {
  const posts = await readPosts();
  const byCat = new Map<string, number>();
  for (const p of posts) {
    if (p.status !== 'publish') continue;
    const s = p.category?.slug?.current;
    if (!s) continue;
    byCat.set(s, (byCat.get(s) ?? 0) + 1);
  }
  const out: { slug: string; page: number }[] = [];
  for (const [slug, total] of byCat) {
    if (total <= perPage) continue;
    const maxPage = Math.ceil(total / perPage);
    for (let page = 2; page <= maxPage; page++) {
      out.push({ slug, page });
    }
  }
  return out;
}

export type { Category, Post, PostNavLite };
