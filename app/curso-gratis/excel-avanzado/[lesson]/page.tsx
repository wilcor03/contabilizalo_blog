import { notFound, permanentRedirect } from 'next/navigation';
import { EXCEL_AVANZADO_LESSONS } from '@/lib/excelCourses';
import { decodeRouteSlug } from '@/lib/sanity';

interface LessonPageProps {
  params: { lesson: string };
}

export const revalidate = 86400;
export const dynamicParams = true;

export function generateStaticParams() {
  return EXCEL_AVANZADO_LESSONS.map((lesson) => ({ lesson }));
}

export default function ExcelAvanzadoLessonPage({ params }: LessonPageProps) {
  const lesson = decodeRouteSlug(params.lesson);
  if (!(EXCEL_AVANZADO_LESSONS as readonly string[]).includes(lesson)) notFound();
  permanentRedirect(`/${lesson}`);
}
