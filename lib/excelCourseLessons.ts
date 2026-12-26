import { getPostsBySlugs, type PostNavLite } from '@/lib/sanity';
import { overlayPostTitle } from '@/lib/gscWaveOverlays';
import type { CourseLessonItem } from '@/lib/courseLessons';
import { lessonStatusLabel } from '@/lib/contabilidadBasicaCourse';
import {
  EXCEL_COURSES,
  excelLessonPath,
  type ExcelCourseId,
} from '@/lib/excelCourses';

export async function getExcelCourseLessons(courseId: ExcelCourseId): Promise<CourseLessonItem[]> {
  const course = EXCEL_COURSES[courseId];
  const posts = await getPostsBySlugs([...course.lessonSlugs]);
  const bySlug = new Map(
    posts
      .filter((post): post is PostNavLite & { slug: { current: string } } => Boolean(post.slug?.current))
      .map((post) => [post.slug.current, post])
  );

  return course.lessonSlugs.flatMap((publicSlug, index) => {
    const post = bySlug.get(publicSlug);
    if (!post) return [];
    const publicTitle = overlayPostTitle(publicSlug, post.title);
    return [
      {
        index: index + 1,
        title: post.courseTitle?.trim() || publicTitle,
        publicTitle,
        slug: publicSlug,
        publicSlug,
        href: excelLessonPath(courseId, publicSlug),
        articleHref: `/${publicSlug}`,
        status: course.status,
        statusLabel: lessonStatusLabel(course.status),
        hasVideo: Boolean(post.hasVideo),
      },
    ];
  });
}
