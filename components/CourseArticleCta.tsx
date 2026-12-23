import Link from 'next/link';
import { courseHrefForArticle } from '@/lib/courseArticleLinks';
import { COURSES_LANDING_PATH, getCourseBySlug } from '@/lib/udemyCourses';

export default function CourseArticleCta({ slug }: { slug: string }) {
  const href = courseHrefForArticle(slug);
  if (!href) return null;

  const courseSlug = href.startsWith('/cursos/') && href !== COURSES_LANDING_PATH ? href.slice('/cursos/'.length) : '';
  const course = courseSlug ? getCourseBySlug(courseSlug) : undefined;
  const title = course ? course.h1 : 'Cursos profesionales de contabilidad y Excel en Udemy';
  const detail = course
    ? course.promise
    : 'Contabilidad con Excel, Power Pivot gratis, macros, Power Query y web scraping.';

  return (
    <aside className="course-article-cta" aria-label="Curso relacionado">
      <p className="course-article-cta__eyebrow">Curso profesional en Udemy</p>
      <p className="course-article-cta__title">
        <Link href={href}>{title}</Link>
      </p>
      <p className="course-article-cta__text">{detail}</p>
      <p className="course-article-cta__note">
        La inscripción se hace en Udemy. Al terminar, Udemy emite el certificado de finalización.
      </p>
      <Link href={href} className="course-card__cta">
        Ver el curso
      </Link>
    </aside>
  );
}
