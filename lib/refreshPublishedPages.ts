import { revalidatePath } from 'next/cache';
import { sanityClient } from '@/lib/sanity';
import {
  CONTABILIDAD_BASICA_COURSE_PATH,
  CONTABILIDAD_BASICA_MAP_PATH,
  courseLessonPath,
  isCourseLessonSlug,
} from '@/lib/contabilidadBasicaCourse';
import {
  NOMINA_LABORAL_COURSE_PATH,
  isNominaLaboralLessonSlug,
  nominaLaboralLessonPath,
} from '@/lib/nominaLaboralCourse';

const DOWNLOADS_CATEGORY = 'descargas';

function useLocalBlogData(): boolean {
  return process.env.NEXT_PUBLIC_BLOG_DATA_SOURCE === 'local';
}

function addCategoryPaths(paths: Set<string>, slug: string, lastPage: number) {
  paths.add(`/categoria/${slug}`);
  for (let page = 2; page <= lastPage; page += 1) {
    paths.add(`/categoria/${slug}/pagina/${page}`);
  }
}

async function categoryLastPage(slug: string): Promise<number> {
  if (useLocalBlogData()) {
    const { getCategoryPaginatedSitemapPagesLocal } = await import('@/lib/local-blog-data');
    const pages = await getCategoryPaginatedSitemapPagesLocal(12);
    return pages
      .filter((item) => item.slug === slug)
      .reduce((max, item) => Math.max(max, item.page), 1);
  }

  const total = await sanityClient.fetch<number>(
    `count(*[_type == "post" && status == "publish" && category->slug.current == $slug])`,
    { slug },
    { next: { revalidate: 0 } }
  );
  return Math.max(1, Math.ceil((total || 0) / 12));
}

async function lookupPostCategory(slug: string): Promise<string | null> {
  if (useLocalBlogData()) {
    const { getPostBySlugLocal } = await import('@/lib/local-blog-data');
    const post = await getPostBySlugLocal(slug);
    return post?.category?.slug?.current ?? null;
  }

  const row = await sanityClient.fetch<{ categorySlug?: string } | null>(
    `*[_type == "post" && slug.current == $slug][0]{ "categorySlug": category->slug.current }`,
    { slug },
    { next: { revalidate: 0 } }
  );
  return row?.categorySlug ?? null;
}

async function downloadSlugs(): Promise<string[]> {
  if (useLocalBlogData()) {
    const { getAllPostsForSitemapLocal } = await import('@/lib/local-blog-data');
    const { getPostBySlugLocal } = await import('@/lib/local-blog-data');
    const posts = await getAllPostsForSitemapLocal();
    const slugs: string[] = [];
    for (const post of posts) {
      const full = await getPostBySlugLocal(post.slug);
      if (full?.category?.slug?.current === DOWNLOADS_CATEGORY) slugs.push(post.slug);
    }
    return slugs;
  }

  return sanityClient.fetch<string[]>(
    `*[_type == "post" && status == "publish" && category->slug.current == $category].slug.current`,
    { category: DOWNLOADS_CATEGORY },
    { next: { revalidate: 0 } }
  );
}

function applyPaths(paths: Set<string>): string[] {
  const list = [...paths];
  for (const path of list) revalidatePath(path);
  return list;
}

/** Refresca el artículo, su categoría, el home y el sitemap. No toca el resto del sitio. */
export async function refreshPublishedPost(
  slug: string,
  categorySlug?: string | null
): Promise<string[]> {
  const clean = slug.trim().replace(/^\/+|\/+$/g, '');
  if (!clean || clean.includes('/') || clean.includes('..')) {
    throw new Error('slug inválido');
  }

  const paths = new Set<string>([`/${clean}`, '/', '/sitemap.xml']);
  if (isCourseLessonSlug(clean)) {
    paths.add(courseLessonPath(clean));
    paths.add(CONTABILIDAD_BASICA_COURSE_PATH);
    paths.add(CONTABILIDAD_BASICA_MAP_PATH);
  }
  if (isNominaLaboralLessonSlug(clean)) {
    paths.add(nominaLaboralLessonPath(clean));
    paths.add(NOMINA_LABORAL_COURSE_PATH);
  }

  const category = categorySlug?.trim() || (await lookupPostCategory(clean));
  if (category) {
    addCategoryPaths(paths, category, await categoryLastPage(category));
    if (category === DOWNLOADS_CATEGORY) {
      paths.add('/descargas');
      paths.add('/admix');
    }
  }

  return applyPaths(paths);
}

/** El menú de categorías vive en el layout: un cambio de categoría sí recorre el sitio. */
export async function refreshPublishedCategory(slug: string): Promise<string[]> {
  const clean = slug.trim().replace(/^\/+|\/+$/g, '');
  if (!clean || clean.includes('/') || clean.includes('..')) {
    throw new Error('categoría inválida');
  }
  revalidatePath('/', 'layout');
  const paths = new Set<string>(['/', '/sitemap.xml']);
  addCategoryPaths(paths, clean, await categoryLastPage(clean));
  return ['layout:/', ...applyPaths(paths)];
}

export function refreshPaths(rawPaths: string[]): string[] {
  const paths = new Set<string>();
  for (const raw of rawPaths) {
    const path = raw.trim();
    if (!path.startsWith('/') || path.startsWith('//') || path.includes('..')) continue;
    paths.add(path.split('?')[0] || '/');
  }
  return applyPaths(paths);
}

/** El año SEO se calcula al generar el HTML. El 1 de enero hay que refrescar estas páginas. */
export async function refreshFormatYearPages(): Promise<string[]> {
  const paths = new Set<string>(['/', '/descargas', '/sitemap.xml']);
  const lastPage = await categoryLastPage(DOWNLOADS_CATEGORY);
  addCategoryPaths(paths, DOWNLOADS_CATEGORY, lastPage);
  for (const slug of await downloadSlugs()) {
    if (slug) paths.add(`/${slug}`);
  }
  return applyPaths(paths);
}
