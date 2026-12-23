import {
  COURSES_LANDING_PATH,
  UDEMY_COURSES,
  coursePath,
  type UdemyCourse,
} from '@/lib/udemyCourses';
import { getSiteUrl } from '@/lib/siteUrl';

const LANDING_TITLE = 'Cursos profesionales de contabilidad y Excel en Udemy';
const LANDING_DESCRIPTION =
  'Cursos profesionales en Udemy para contabilidad y Excel: sistema contable con macros, Power Pivot gratis, VBA, Power Query y web scraping.';

export const COURSES_LANDING_TITLE = LANDING_TITLE;
export const COURSES_LANDING_DESCRIPTION = LANDING_DESCRIPTION;

export const COURSES_LANDING_FAQ = [
  {
    q: '¿Qué curso de contabilidad y Excel me conviene?',
    a: 'Si quieres aprender contabilidad y dejarla funcionando en una hoja, el curso principal es Contabilidad + Excel con macros. Si tu tarea es limpiar datos y armar un tablero, el indicado es Excel, Power Query y Power Pivot.',
  },
  {
    q: '¿Hay un curso gratis?',
    a: 'Sí. El curso de introducción a Power Pivot y DAX dura poco más de una hora y Udemy lo ofrece gratis.',
  },
  {
    q: '¿Estos cursos profesionales dan certificado?',
    a: 'Al terminar, el certificado de finalización lo emite Udemy. Contabilizalo explica cada curso y te lleva a la ficha para inscribirte.',
  },
  {
    q: '¿Por qué el precio no aparece en esta página?',
    a: 'Udemy cambia el precio con sus promociones. El valor vigente, cuando el curso es de pago, se ve en la ficha de Udemy.',
  },
];

function ratingValue(course: UdemyCourse): number {
  return Number(course.rating.replace(',', '.'));
}

export function courseJsonLd(course: UdemyCourse) {
  const base = getSiteUrl();
  const url = `${base}${coursePath(course.slug)}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: course.h1,
      description: course.seoDescription,
      url,
      image: `${base}${course.image}`,
      inLanguage: 'es',
      educationalLevel: course.level,
      teaches: course.outcomes,
      provider: {
        '@type': 'Organization',
        name: 'Contabilizalo.com',
        sameAs: base,
      },
      isAccessibleForFree: course.free,
      offers: {
        '@type': 'Offer',
        category: course.free ? 'Free' : 'Paid',
        url,
        availability: 'https://schema.org/InStock',
        ...(course.free ? { price: '0', priceCurrency: 'USD' } : {}),
      },
      hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: 'online',
        courseWorkload: course.workload,
        inLanguage: 'es',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: ratingValue(course),
        ratingCount: course.ratingsCount,
        bestRating: 5,
        worstRating: 1,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: course.faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${base}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Cursos profesionales en Udemy',
          item: `${base}${COURSES_LANDING_PATH}`,
        },
        { '@type': 'ListItem', position: 3, name: course.h1, item: url },
      ],
    },
  ];
}

export function coursesLandingJsonLd() {
  const base = getSiteUrl();
  const url = `${base}${COURSES_LANDING_PATH}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: LANDING_TITLE,
      description: LANDING_DESCRIPTION,
      url,
      inLanguage: 'es-CO',
      isPartOf: { '@type': 'WebSite', name: 'Contabilizalo.com', url: base },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: UDEMY_COURSES.map((course, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${base}${coursePath(course.slug)}`,
          name: course.h1,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: COURSES_LANDING_FAQ.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${base}/` },
        { '@type': 'ListItem', position: 2, name: 'Cursos profesionales en Udemy', item: url },
      ],
    },
  ];
}
