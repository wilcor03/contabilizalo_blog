import 'server-only';

import fs from 'fs/promises';
import path from 'path';

import type { Category, Post, PostNavLite } from './sanity';

const DATA_DIR = path.join(process.cwd(), 'public', 'data');

let postsCache: Post[] | null = null;
let categoriesCache: Category[] | null = null;

async function readPosts(): Promise<Post[]> {
  if (postsCache) return postsCache;
  const file = path.join(DATA_DIR, 'posts.json');
  const raw = await fs.readFile(file, 'utf-8');
  postsCache = JSON.parse(raw) as Post[];
  return postsCache;
}

async function readCategories(): Promise<Category[]> {
  if (categoriesCache) return categoriesCache;
  const file = path.join(DATA_DIR, 'categories.json');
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
    .map((p) => ({ _id: p._id, title: p.title, slug: p.slug }));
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

/** Páginas de listado de categoría con `?page=n` (n ≥ 2) para el sitemap. */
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
