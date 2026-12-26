'use client';

import { markCoursePlayNext } from '@/components/CourseTemario';

interface CourseLessonLink {
  href: string;
  title: string;
  index?: number;
}

function LessonStep({
  lesson,
  direction,
}: {
  lesson: CourseLessonLink;
  direction: 'prev' | 'next';
}) {
  const isNext = direction === 'next';
  return (
    <a
      href={lesson.href}
      title={lesson.title}
      onClick={() => {
        if (isNext) markCoursePlayNext(lesson.href);
      }}
      className={
        isNext
          ? 'group flex h-full min-w-0 items-center gap-3 rounded-xl bg-brand-600 px-3 py-3 text-white shadow-sm shadow-brand-600/20 transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2'
          : 'group flex h-full min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2'
      }
    >
      {isNext ? null : (
        <span
          aria-hidden
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-base text-slate-600 group-hover:bg-brand-50 group-hover:text-brand-700"
        >
          ←
        </span>
      )}
      <span className={`min-w-0 flex-1 ${isNext ? 'text-right' : ''}`}>
        <span
          className={`block text-[11px] font-semibold uppercase tracking-[0.12em] ${
            isNext ? 'text-sky-100' : 'text-slate-500'
          }`}
        >
          {isNext ? 'Clase siguiente' : 'Clase anterior'}
        </span>
        <span className="mt-0.5 block text-sm font-semibold leading-snug">
          {lesson.title}
        </span>
        {lesson.index ? (
          <span className={`mt-0.5 block text-xs ${isNext ? 'text-sky-100' : 'text-slate-500'}`}>
            Clase {lesson.index}
          </span>
        ) : null}
      </span>
      {isNext ? (
        <span
          aria-hidden
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-base"
        >
          →
        </span>
      ) : null}
    </a>
  );
}

export default function CourseLessonNav({
  prev,
  next,
  courseHref,
}: {
  prev?: CourseLessonLink | null;
  next?: CourseLessonLink | null;
  courseHref: string;
}) {
  return (
    <nav
      className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
      aria-label="Clase anterior y siguiente"
    >
      {prev ? (
        <LessonStep lesson={prev} direction="prev" />
      ) : (
        <p className="flex h-full min-h-[4.5rem] items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-600">
          <span
            aria-hidden
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-slate-500 ring-1 ring-slate-200"
          >
            1
          </span>
          <span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
              Inicio del curso
            </span>
            <span className="mt-0.5 block text-sm font-semibold text-slate-700">
              Esta es la primera clase
            </span>
          </span>
        </p>
      )}
      {next ? (
        <LessonStep lesson={next} direction="next" />
      ) : (
        <a
          href={courseHref}
          className="group flex h-full min-w-0 items-center gap-3 rounded-xl bg-brand-600 px-3 py-3 text-white shadow-sm shadow-brand-600/20 transition hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
        >
          <span className="min-w-0 flex-1 text-right">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-sky-100">
              Fin del curso
            </span>
            <span className="mt-0.5 block text-sm font-semibold leading-snug">
              Volver al inicio
            </span>
          </span>
          <span
            aria-hidden
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-base"
          >
            →
          </span>
        </a>
      )}
    </nav>
  );
}
