import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ContabilidadBasicaLessonPage from './[lesson]/page';
import { getContabilidadBasicaLessons } from '@/lib/courseLessons';
import { CONTABILIDAD_BASICA_COURSE_PATH } from '@/lib/contabilidadBasicaCourse';
import { getSiteUrl } from '@/lib/siteUrl';

export const revalidate = false;

export function generateMetadata(): Metadata {
  const url = `${getSiteUrl()}${CONTABILIDAD_BASICA_COURSE_PATH}`;
  const title = 'Curso de contabilidad, Excel y tributaria: empieza por la primera clase';
  const description =
    'Curso gratis de contabilidad, Excel y tributaria. Clases con video, de los conceptos al cierre y a los formularios. Cada clase avisa qué cambió.';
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

export default async function ContabilidadBasicaCoursePage() {
  const lessons = await getContabilidadBasicaLessons();
  const first = lessons[0];
  if (!first) notFound();
  return <ContabilidadBasicaLessonPage params={{ lesson: first.slug }} />;
}
