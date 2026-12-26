import { notFound, permanentRedirect } from 'next/navigation';
import { EXCEL_BASICO_LESSONS } from '@/lib/excelCourses';
import { decodeRouteSlug } from '@/lib/sanity';

interface LessonPageProps {
  params: { lesson: string };
}

export const revalidate = 86400;
export const dynamicParams = true;

export function generateStaticParams() {
  return EXCEL_BASICO_LESSONS.map((lesson) => ({ lesson }));
}

export default function ExcelBasicoLessonPage({ params }: LessonPageProps) {
  const lesson = decodeRouteSlug(params.lesson);
  if (!(EXCEL_BASICO_LESSONS as readonly string[]).includes(lesson)) notFound();
  permanentRedirect(`/${lesson}`);
}
