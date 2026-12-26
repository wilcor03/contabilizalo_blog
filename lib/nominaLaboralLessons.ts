import { getPostsBySlugs, type PostNavLite } from '@/lib/sanity';
import type { CourseLessonItem } from '@/lib/courseLessons';
import {
  lessonStatusLabel,
  nominaLaboralLessonOrder,
  nominaLaboralLessonPath,
  nominaLaboralLessonStatus,
} from '@/lib/nominaLaboralCourse';
import { nominaLaboralLessonSlugFromPublic } from '@/lib/nominaLaboralLessonCatalog';

export async function getNominaLaboralLessons(): Promise<CourseLessonItem[]> {
  const order = nominaLaboralLessonOrder();
  const posts = await getPostsBySlugs(order);
  const bySlug = new Map(
    posts
      .filter((post): post is PostNavLite & { slug: { current: string } } => Boolean(post.slug?.current))
      .map((post) => [post.slug.current, post])
  );
  return order
    .map((publicSlug) => bySlug.get(publicSlug))
    .filter((post): post is PostNavLite & { slug: { current: string } } => Boolean(post))
    .map((post, index) => {
      const publicSlug = post.slug.current;
      const status = nominaLaboralLessonStatus(publicSlug);
      const publicTitle = post.title;
      const lessonSlug = nominaLaboralLessonSlugFromPublic(publicSlug);
      return {
        index: index + 1,
        title: post.courseTitle?.trim() || publicTitle,
        publicTitle,
        slug: lessonSlug,
        publicSlug,
        href: nominaLaboralLessonPath(publicSlug),
        articleHref: `/${publicSlug}`,
        status,
        statusLabel: lessonStatusLabel(status),
        hasVideo: Boolean(post.hasVideo),
      };
    });
}
