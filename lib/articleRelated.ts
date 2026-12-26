import { companionsForSlug, type CompanionArticle } from '@/lib/articleCompanions';
import { publicCategoryHref } from '@/lib/contabilidadBasicaCourse';
import { getExcelCategoryLanding } from '@/lib/excelCategoryLandings';
import { excelClassCourseForSlug, excelCourseHubForCategory } from '@/lib/excelClassCourseLinks';
import {
  EXCEL_LOOSE_GROUPS,
  EXCEL_MAP_PATH,
  INVENTARIOS_EXCEL_CATEGORY_SLUG,
  EXCEL_MASTERS_CATEGORY_SLUG,
  isExcelCategorySlug,
} from '@/lib/excelCourses';
import type { PostNavLite } from '@/lib/sanity';

export const RELATED_ARTICLE_LIMIT = 5;

export interface RelatedTopicHub {
  href: string;
  label: string;
}

function nearbySiblings(slugs: readonly string[], current: string): string[] {
  const index = slugs.indexOf(current);
  if (index < 0) return [];
  return slugs
    .map((slug, i) => ({ slug, i, dist: Math.abs(i - index) }))
    .filter((item) => item.slug !== current)
    .sort((a, b) => a.dist - b.dist || a.i - b.i)
    .slice(0, RELATED_ARTICLE_LIMIT)
    .sort((a, b) => a.i - b.i)
    .map((item) => item.slug);
}

function groupSiblings(
  groups: readonly { slugs: readonly string[] }[],
  current: string
): string[] | undefined {
  for (const group of groups) {
    if (group.slugs.includes(current)) return nearbySiblings(group.slugs, current);
  }
  return undefined;
}

function landingGroupSiblings(categorySlug: string, current: string): string[] | undefined {
  const landing = getExcelCategoryLanding(categorySlug);
  if (!landing) return undefined;
  return groupSiblings(landing.groups, current);
}

/** Slugs de artículos del mismo tema, sin el artículo actual. Máximo 5. */
export function relatedArticleSlugs(slug: string): string[] {
  const loose = groupSiblings(EXCEL_LOOSE_GROUPS, slug);
  if (loose) return loose;

  const inventariosLanding = getExcelCategoryLanding(INVENTARIOS_EXCEL_CATEGORY_SLUG);
  const admixGroup = inventariosLanding?.groups.find((group) => group.id === 'admix');
  if (admixGroup?.slugs.includes(slug)) return nearbySiblings(admixGroup.slugs, slug);

  const masters = landingGroupSiblings(EXCEL_MASTERS_CATEGORY_SLUG, slug);
  if (masters) return masters;

  const curated: string[] = [];
  for (const article of companionsForSlug(slug).articles) {
    const relatedSlug = article.href.replace(/^\//, '');
    if (!relatedSlug || relatedSlug === slug || curated.includes(relatedSlug)) continue;
    curated.push(relatedSlug);
    if (curated.length >= RELATED_ARTICLE_LIMIT) break;
  }
  return curated;
}

export function relatedArticlesFromPosts(
  slugs: string[],
  posts: PostNavLite[]
): CompanionArticle[] {
  const bySlug = new Map(
    posts
      .filter((post) => post.slug?.current)
      .map((post) => [post.slug.current, post] as const)
  );
  const articles: CompanionArticle[] = [];
  for (const slug of slugs) {
    const post = bySlug.get(slug);
    if (!post) continue;
    articles.push({ href: `/${slug}`, title: post.title });
  }
  return articles;
}

export function relatedTopicHub(
  categorySlug: string | undefined,
  categoryTitle: string | undefined,
  slug?: string
): RelatedTopicHub | undefined {
  const classCourse = excelClassCourseForSlug(slug);
  if (classCourse) {
    return { href: classCourse.href, label: classCourse.title };
  }
  const currentCourse = excelCourseHubForCategory(categorySlug);
  if (currentCourse) {
    return { href: currentCourse.href, label: currentCourse.title };
  }
  const landing = getExcelCategoryLanding(categorySlug);
  if (landing) {
    return { href: `/categoria/${landing.slug}`, label: landing.h1 };
  }
  if (categorySlug) {
    const href = publicCategoryHref(categorySlug);
    if (href) return { href, label: categoryTitle || 'Ver la categoría' };
  }
  if (isExcelCategorySlug(categorySlug)) {
    return { href: EXCEL_MAP_PATH, label: 'Todas las guías de Excel' };
  }
  return undefined;
}
