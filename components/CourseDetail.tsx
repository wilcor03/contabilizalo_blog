import Image from 'next/image';
import Link from 'next/link';
import CourseFaq from '@/components/CourseFaq';
import {
  COURSES_LANDING_PATH,
  coursePath,
  getCourseBySlug,
  type UdemyCourse,
} from '@/lib/udemyCourses';

export default function CourseDetail({ course }: { course: UdemyCourse }) {
  const related = course.related
    .map((slug) => getCourseBySlug(slug))
    .filter((item): item is UdemyCourse => Boolean(item));

  return (
    <article className="course-detail">
      <nav className="container-blog course-detail__crumb" aria-label="Ruta de navegación">
        <ol>
          <li>
            <Link href="/">Inicio</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={COURSES_LANDING_PATH}>Cursos profesionales en Udemy</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>{course.shortTitle}</li>
        </ol>
      </nav>
      <section className="course-landing__hero" aria-labelledby="course-heading">
        <div className="container-blog course-landing__hero-grid">
          <div>
            <p className="course-landing__eyebrow">
              <Link href={COURSES_LANDING_PATH}>Cursos profesionales en Udemy</Link> · {course.eyebrow}
              {course.free ? <span className="course-badge course-badge--free">Gratis</span> : null}
            </p>
            <h1 id="course-heading" className="course-landing__title">
              {course.h1}
            </h1>
            <p className="course-detail__official">En Udemy: {course.title}</p>
            <p className="course-landing__lead">{course.promise}</p>
            <p className="course-detail__meta">
              {course.rating} · {course.ratingsCount} valoraciones
              {course.students ? ` · ${course.students.toLocaleString('es-CO')} estudiantes` : ''}
              {' · '}
              {course.hours} · {course.lectures} clases · {course.level}
            </p>
            <div className="course-landing__hero-actions">
              <a
                href={course.udemyUrl}
                className="course-landing__cta"
                target="_blank"
                rel="noopener noreferrer"
              >
                {course.free ? 'Entrar gratis en Udemy' : 'Inscribirme en Udemy'}
              </a>
              <Link href={COURSES_LANDING_PATH} className="course-landing__ghost">
                Ver todos los cursos
              </Link>
            </div>
            <p className="course-landing__note">
              {course.free
                ? 'Udemy marca este curso como gratis. '
                : 'El precio vigente lo muestra Udemy, porque cambia con sus promociones. '}
              Al terminar, Udemy emite el certificado de finalización.
            </p>
          </div>
          <Image
            src={course.image}
            alt={course.imageAlt}
            width={1600}
            height={900}
            priority
            className="course-landing__hero-image"
          />
        </div>
      </section>

      <section className="container-blog py-12 sm:py-16">
        <h2 className="page-title text-2xl sm:text-3xl">Qué problema resuelve</h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">{course.problem}</p>
        <h2 className="page-title mt-10 text-2xl sm:text-3xl">Un ejemplo de trabajo</h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700">{course.example}</p>
      </section>

      <section className="border-y border-slate-200/80 bg-slate-50/80 py-12 sm:py-16">
        <div className="container-blog course-detail__split">
          <div>
            <h2 className="page-title text-2xl">Para quién es</h2>
            <ul className="course-detail__list">
              {course.forWho.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="page-title text-2xl">Qué te llevas</h2>
            <ul className="course-detail__list">
              {course.outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-blog py-12 sm:py-16" aria-labelledby="syllabus-heading">
        <h2 id="syllabus-heading" className="page-title text-2xl sm:text-3xl">
          Cómo avanza el curso
        </h2>
        <ol className="course-detail__syllabus">
          {course.syllabus.map((step, index) => (
            <li key={step.title}>
              <span>{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="course-detail__close">
          <a
            href={course.udemyUrl}
            className="course-landing__cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            {course.free ? 'Entrar gratis en Udemy' : 'Ver el curso en Udemy'}
          </a>
          {course.slug !== 'contabilidad-excel-macros' ? (
            <Link href={coursePath('contabilidad-excel-macros')} className="course-card__ghost">
              Ver el curso de contabilidad y Excel
            </Link>
          ) : null}
        </div>
      </section>

      <section className="border-t border-slate-200/80 bg-slate-50/80 py-12 sm:py-16">
        <div className="container-blog">
          <CourseFaq items={course.faq} />
        </div>
      </section>

      {related.length > 0 ? (
        <section className="container-blog py-12 sm:py-16" aria-labelledby="related-courses-heading">
          <h2 id="related-courses-heading" className="page-title text-2xl sm:text-3xl">
            Otros cursos profesionales en Udemy
          </h2>
          <ul className="course-detail__related">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={coursePath(item.slug)}>{item.h1}</Link>
                <p>{item.promise}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
