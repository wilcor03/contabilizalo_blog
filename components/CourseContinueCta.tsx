'use client';

import { useEffect, useState } from 'react';
import type { CourseLessonItem } from '@/lib/courseLessons';
import { readCourseProgress, type CourseProgressId } from '@/components/CourseTemario';

export default function CourseContinueCta({
  lessons,
  course = 'contabilidad',
  currentHref,
}: {
  lessons: CourseLessonItem[];
  course?: CourseProgressId;
  currentHref: string;
}) {
  const [href, setHref] = useState<string | null>(null);
  const [title, setTitle] = useState('');

  useEffect(() => {
    const progress = readCourseProgress(course);
    const last = lessons.find((lesson) => lesson.slug === progress.lastSlug);
    const pending = lessons.find((lesson) => !progress.completed.includes(lesson.slug));
    const resume = last ?? (progress.completed.length > 0 ? pending : undefined);
    if (!resume || resume.href === currentHref) {
      setHref(null);
      setTitle('');
      return;
    }
    setHref(resume.href);
    setTitle(resume.title);
  }, [lessons, course, currentHref]);

  if (!href) return null;

  return (
    <p className="mb-6 text-sm text-slate-600">
      Quedaste en {title}.{' '}
      <a href={href} className="font-semibold text-brand-700 hover:underline">
        Continuar el curso
      </a>
    </p>
  );
}
