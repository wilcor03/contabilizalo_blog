import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import NominaLaboralLessonPage from './[lesson]/page';
import { getNominaLaboralLessons } from '@/lib/nominaLaboralLessons';
import { NOMINA_LABORAL_COURSE_PATH } from '@/lib/nominaLaboralCourse';
import { getSiteUrl } from '@/lib/siteUrl';

export const revalidate = 86400;

export function generateMetadata(): Metadata {
  const url = `${getSiteUrl()}${NOMINA_LABORAL_COURSE_PATH}`;
  const title = 'Curso de nómina y laboral: empieza por la primera clase';
  const description =
    'Curso gratis de nómina y derecho laboral en Colombia. Cada clase avisa qué cambió en jornada, recargos, licencias y cifras.';
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | Contabilizalo.com`,
      description,
      type: 'website',
      locale: 'es_CO',
      url,
    },
  };
}

export default async function NominaLaboralCoursePage() {
  const lessons = await getNominaLaboralLessons();
  const first = lessons[0];
  if (!first) notFound();
  return <NominaLaboralLessonPage params={{ lesson: first.slug }} />;
}
