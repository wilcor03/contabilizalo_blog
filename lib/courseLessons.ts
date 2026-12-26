import { getPostsBySlugs, type PostNavLite } from '@/lib/sanity';
import {
  courseLessonOrder,
  courseLessonPath,
  lessonStatus,
  lessonStatusLabel,
  sortByCourseOrder,
  type LessonStatus,
} from '@/lib/contabilidadBasicaCourse';
import { lessonSlugFromPublic } from '@/lib/courseLessonCatalog';

export interface CourseLessonItem {
  index: number;
  title: string;
  publicTitle: string;
  /** Slug de la clase en el curso. */
  slug: string;
  /** Slug público del artículo, el que ya posiciona. */
  publicSlug: string;
  href: string;
  articleHref: string;
  status: LessonStatus;
  statusLabel: string;
  hasVideo: boolean;
}

export async function getContabilidadBasicaLessons(): Promise<CourseLessonItem[]> {
  const posts = sortByCourseOrder(await getPostsBySlugs(courseLessonOrder()));
  return posts
    .filter((post): post is PostNavLite & { slug: { current: string } } =>
      Boolean(post.slug?.current)
    )
    .map((post, index) => {
      const publicSlug = post.slug.current;
      const status = lessonStatus(publicSlug);
      const publicTitle = post.title;
      const lessonSlug = lessonSlugFromPublic(publicSlug);
      return {
        index: index + 1,
        title: post.courseTitle?.trim() || publicTitle,
        publicTitle,
        slug: lessonSlug,
        publicSlug,
        href: courseLessonPath(publicSlug),
        articleHref: `/${publicSlug}`,
        status,
        statusLabel: lessonStatusLabel(status),
        hasVideo: Boolean(post.hasVideo),
      };
    });
}
