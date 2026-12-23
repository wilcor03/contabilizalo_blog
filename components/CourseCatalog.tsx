import Image from 'next/image';
import Link from 'next/link';
import CourseFaq from '@/components/CourseFaq';
import { COURSES_LANDING_FAQ } from '@/lib/courseJsonLd';
import { UDEMY_COURSES, coursePath, type UdemyCourse } from '@/lib/udemyCourses';

function priceLabel(course: UdemyCourse) {
  return course.free ? 'Gratis en Udemy' : 'De pago · el precio lo muestra Udemy';
}

function CourseCard({ course }: { course: UdemyCourse }) {
  return (
    <article className={`course-card${course.featured ? ' course-card--featured' : ''}`}>
      <Link href={coursePath(course.slug)} className="course-card__media">
        <Image
          src={course.image}
          alt={course.imageAlt}
          width={1600}
          height={900}
          className="course-card__image"
        />
      </Link>
      <div className="course-card__body">
        <div className="course-card__topline">
          <p className="course-card__eyebrow">{course.eyebrow}</p>
          {course.free ? <span className="course-badge course-badge--free">Gratis</span> : null}
        </div>
        <h3 className="course-card__title">
          <Link href={coursePath(course.slug)}>{course.h1}</Link>
        </h3>
        <p className="course-card__promise">{course.promise}</p>
        <p className="course-card__meta">
          {course.rating} · {course.ratingsCount} valoraciones · {course.hours}
        </p>
        <p className="course-card__price">{priceLabel(course)}</p>
        <div className="course-card__actions">
          <Link href={coursePath(course.slug)} className="course-card__ghost">
            Ver el curso
          </Link>
          <a
            href={course.udemyUrl}
            className="course-card__cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            {course.free ? 'Entrar gratis en Udemy' : 'Ver en Udemy'}
          </a>
        </div>
      </div>
    </article>
  );
}

export default function CourseCatalog() {
  const featured = UDEMY_COURSES.find((course) => course.featured)!;
  const free = UDEMY_COURSES.find((course) => course.free)!;
  const rest = UDEMY_COURSES.filter((course) => !course.featured && !course.free);

  return (
    <div className="course-landing">
      <section className="course-landing__hero" aria-labelledby="courses-hero-heading">
        <div className="container-blog course-landing__hero-grid">
          <div>
            <p className="course-landing__eyebrow">Cursos profesionales en Udemy</p>
            <h1 id="courses-hero-heading" className="course-landing__title">
              Cursos profesionales de contabilidad y Excel
            </h1>
            <p className="course-landing__lead">
              Cursos en Udemy para llevar la contabilidad, automatizar una hoja o limpiar datos
              para un informe. Empieza por el que resuelve tu tarea de hoy.
            </p>
            <div className="course-landing__hero-actions">
              <Link href={coursePath(featured.slug)} className="course-landing__cta">
                Ver el curso principal
              </Link>
              <a href="#cursos" className="course-landing__ghost">
                Ver todos los cursos
              </a>
            </div>
            <p className="course-landing__note">
              El certificado de finalización lo emite Udemy cuando terminas el curso. El precio
              vigente, si el curso es de pago, aparece en la ficha de Udemy.
            </p>
          </div>
          <Image
            src="/cursos/landing-cursos.jpg"
            alt="Cursos de contabilidad y Excel de Contabilizalo en Udemy"
            width={1600}
            height={900}
            priority
            className="course-landing__hero-image"
          />
        </div>
      </section>

      <section className="container-blog py-12 sm:py-16" aria-labelledby="featured-course-heading">
        <p className="eyebrow mb-3">Para este sitio</p>
        <h2 id="featured-course-heading" className="page-title text-2xl sm:text-3xl">
          Curso de contabilidad y Excel con macros
        </h2>
        <div className="mt-8">
          <CourseCard course={featured} />
        </div>
      </section>

      <section className="border-y border-slate-200/80 bg-slate-50/80 py-12 sm:py-16" aria-labelledby="free-course-heading">
        <div className="container-blog">
          <p className="eyebrow mb-3">Para empezar hoy</p>
          <h2 id="free-course-heading" className="page-title text-2xl sm:text-3xl">
            Curso gratis de Power Pivot y DAX
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Si quieres probar la forma de enseñar antes de pagar un curso, este es el indicado.
            Dura poco más de una hora y Udemy lo ofrece gratis.
          </p>
          <div className="mt-8">
            <CourseCard course={free} />
          </div>
        </div>
      </section>

      <section id="cursos" className="container-blog py-12 sm:py-16" aria-labelledby="all-courses-heading">
        <p className="eyebrow mb-3">Catálogo</p>
        <h2 id="all-courses-heading" className="page-title text-2xl sm:text-3xl">
          Los demás cursos
        </h2>
        <div className="course-landing__grid mt-8">
          {rest.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
        <p className="mt-10 text-sm text-slate-500">
          Los cursos se dictan en Udemy. Contabilizalo explica cada uno aquí y te lleva a la
          ficha para inscribirte.
        </p>
      </section>

      <section className="border-t border-slate-200/80 bg-slate-50/80 py-12 sm:py-16">
        <div className="container-blog">
          <CourseFaq items={COURSES_LANDING_FAQ} heading="Preguntas sobre estos cursos en Udemy" />
        </div>
      </section>
    </div>
  );
}
