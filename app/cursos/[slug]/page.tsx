import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CourseDetail from '@/components/CourseDetail';
import { AdSenseBanner } from '@/components/AdSense';
import { adsenseSlots } from '@/lib/adsenseSlots';
import { courseJsonLd } from '@/lib/courseJsonLd';
import { UDEMY_COURSES, coursePath, getCourseBySlug } from '@/lib/udemyCourses';
import { getSiteUrl } from '@/lib/siteUrl';

type CoursePageProps = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return UDEMY_COURSES.map((course) => ({ slug: course.slug }));
}

export function generateMetadata({ params }: CoursePageProps): Metadata {
  const course = getCourseBySlug(params.slug);
  if (!course) return { title: 'Curso no encontrado', robots: { index: false, follow: false } };
  const url = `${getSiteUrl()}${coursePath(course.slug)}`;
  return {
    title: course.seoTitle,
    description: course.seoDescription,
    keywords: course.keywords,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title: `${course.seoTitle} | Contabilizalo.com`,
      description: course.seoDescription,
      type: 'website',
      locale: 'es_CO',
      url,
      images: [{ url: course.image, width: 1600, height: 900, alt: course.imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: course.seoTitle,
      description: course.seoDescription,
      images: [course.image],
    },
  };
}

export default function CoursePage({ params }: CoursePageProps) {
  const course = getCourseBySlug(params.slug);
  if (!course) notFound();
  const slot = adsenseSlots.categoryEnd();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd(course)) }}
      />
      <CourseDetail course={course} />
      {slot ? (
        <div className="container-blog pb-12">
          <AdSenseBanner adSlot={slot} />
        </div>
      ) : null}
    </>
  );
}
