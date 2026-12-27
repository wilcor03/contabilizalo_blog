import { notFound, permanentRedirect } from 'next/navigation';
import { INVENTARIOS_EXCEL_LESSONS } from '@/lib/excelCourses';
import { decodeRouteSlug } from '@/lib/sanity';

interface LessonPageProps {
  params: { lesson: string };
}

export const revalidate = false;
export const dynamicParams = true;

export function generateStaticParams() {
  return INVENTARIOS_EXCEL_LESSONS.map((lesson) => ({ lesson }));
}

export default function InventariosExcelLessonPage({ params }: LessonPageProps) {
  const lesson = decodeRouteSlug(params.lesson);
  if (!(INVENTARIOS_EXCEL_LESSONS as readonly string[]).includes(lesson)) notFound();
  permanentRedirect(`/${lesson}`);
}
