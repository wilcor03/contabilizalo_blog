'use client';

import { useEffect, useRef, useState } from 'react';
import type { CourseLessonItem } from '@/lib/courseLessons';
import { CONTABILIDAD_BASICA_PROGRESS_KEY } from '@/lib/contabilidadBasicaCourse';
import { lessonSlugFromPublic } from '@/lib/courseLessonCatalog';
import { NOMINA_LABORAL_PROGRESS_KEY } from '@/lib/nominaLaboralCourse';
import { nominaLaboralLessonSlugFromPublic } from '@/lib/nominaLaboralLessonCatalog';
import {
  EXCEL_AVANZADO_PROGRESS_KEY,
  EXCEL_BASICO_PROGRESS_KEY,
  INVENTARIOS_EXCEL_PROGRESS_KEY,
} from '@/lib/excelCourses';

function identitySlug(slug: string) {
  return slug;
}

export type CourseProgressId = 'contabilidad' | 'nomina' | 'excel' | 'excel-avanzado' | 'inventarios';

export const COURSE_PROGRESS_EVENT = 'contabilizalo-curso-progress';
const COURSE_PLAY_NEXT_KEY = 'contabilizalo-curso-play-next';

export function markCoursePlayNext(href: string) {
  if (typeof window === 'undefined') return;
  window.sessionStorage.setItem(COURSE_PLAY_NEXT_KEY, href);
}

export function readCoursePlayNext(): string | null {
  if (typeof window === 'undefined') return null;
  return window.sessionStorage.getItem(COURSE_PLAY_NEXT_KEY);
}

export function clearCoursePlayNext() {
  if (typeof window === 'undefined') return;
  window.sessionStorage.removeItem(COURSE_PLAY_NEXT_KEY);
}

function ProgressRing({ done, total }: { done: number; total: number }) {
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const ratio = total > 0 ? Math.min(1, done / total) : 0;
  const percent = Math.round(ratio * 100);
  return (
    <div
      className="relative h-14 w-14 shrink-0"
      role="img"
      aria-label={`${percent}% del curso, ${done} de ${total} clases vistas`}
    >
      <svg viewBox="0 0 40 40" className="h-14 w-14 -rotate-90" aria-hidden>
        <circle cx="20" cy="20" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="3.5" />
        <circle
          cx="20"
          cy="20"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - ratio)}
          className="text-brand-700 transition-[stroke-dashoffset]"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[11px] font-semibold tabular-nums tracking-tight text-slate-800">
        {percent}%
      </span>
    </div>
  );
}

function progressConfig(course: CourseProgressId = 'contabilidad') {
  if (course === 'nomina') {
    return {
      key: NOMINA_LABORAL_PROGRESS_KEY,
      mapSlug: nominaLaboralLessonSlugFromPublic,
    };
  }
  if (course === 'excel') {
    return { key: EXCEL_BASICO_PROGRESS_KEY, mapSlug: identitySlug };
  }
  if (course === 'excel-avanzado') {
    return { key: EXCEL_AVANZADO_PROGRESS_KEY, mapSlug: identitySlug };
  }
  if (course === 'inventarios') {
    return { key: INVENTARIOS_EXCEL_PROGRESS_KEY, mapSlug: identitySlug };
  }
  return {
    key: CONTABILIDAD_BASICA_PROGRESS_KEY,
    mapSlug: lessonSlugFromPublic,
  };
}

const STATUS_CLASS = {
  vigente: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  cambio: 'bg-amber-50 text-amber-900 ring-amber-200',
  historico: 'bg-slate-100 text-slate-700 ring-slate-200',
} as const;

function LessonMediaIcon({ hasVideo }: { hasVideo: boolean }) {
  const label = hasVideo ? 'Clase en video' : 'Clase en texto';
  return (
    <span
      className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center ${
        hasVideo ? 'text-brand-700' : 'text-slate-500'
      }`}
      title={label}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden
      >
        {hasVideo ? (
          <>
            <rect x="3.5" y="6" width="13" height="12" rx="2" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.2 20.5 8v8l-4-2.2" />
          </>
        ) : (
          <>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M7 4h7l5 5v11H7V4zm7 0v5h5"
            />
            <path strokeLinecap="round" d="M9.5 13h5M9.5 16h3.5" />
          </>
        )}
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}

export function readCourseProgress(
  course: CourseProgressId = 'contabilidad'
): { completed: string[]; lastSlug: string | null } {
  if (typeof window === 'undefined') return { completed: [], lastSlug: null };
  const { key, mapSlug } = progressConfig(course);
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return { completed: [], lastSlug: null };
    const parsed = JSON.parse(raw) as { completed?: string[]; lastSlug?: string | null };
    const completed = Array.isArray(parsed.completed)
      ? parsed.completed.map((slug) => mapSlug(slug))
      : [];
    const lastSlug = parsed.lastSlug ? mapSlug(parsed.lastSlug) : null;
    return { completed, lastSlug };
  } catch {
    return { completed: [], lastSlug: null };
  }
}

export function writeCourseProgress(
  next: { completed: string[]; lastSlug: string | null },
  course: CourseProgressId = 'contabilidad'
) {
  window.localStorage.setItem(progressConfig(course).key, JSON.stringify(next));
  window.dispatchEvent(new Event(COURSE_PROGRESS_EVENT));
}

export default function CourseTemario({
  lessons,
  currentSlug,
  compact = false,
  course = 'contabilidad',
}: {
  lessons: CourseLessonItem[];
  currentSlug?: string;
  compact?: boolean;
  course?: CourseProgressId;
}) {
  const [completed, setCompleted] = useState<string[]>([]);
  const listRef = useRef<HTMLOListElement>(null);
  const activeRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const sync = () => {
      setCompleted(readCourseProgress(course).completed);
    };
    sync();
    window.addEventListener(COURSE_PROGRESS_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(COURSE_PROGRESS_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [currentSlug, course]);

  useEffect(() => {
    const list = listRef.current;
    const item = activeRef.current;
    if (!list || !item) return;
    const listBox = list.getBoundingClientRect();
    const itemBox = item.getBoundingClientRect();
    if (itemBox.top < listBox.top || itemBox.bottom > listBox.bottom) {
      list.scrollTop += itemBox.top - listBox.top - 8;
    }
  }, [currentSlug, completed.length]);

  const seen = lessons.filter((lesson) => completed.includes(lesson.slug)).length;

  return (
    <nav aria-label="Temario del curso" className="rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-100 px-4 py-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Temario</p>
            <p className="mt-0.5 text-sm font-semibold text-slate-800">
              {seen} de {lessons.length} clases vistas
            </p>
          </div>
          <ProgressRing done={seen} total={lessons.length} />
        </div>
      </div>
      <ol
        ref={listRef}
        className={`overflow-y-auto overscroll-contain ${
          compact ? 'max-h-[min(62vh,34rem)]' : 'max-h-[min(70vh,36rem)]'
        }`}
      >
        {lessons.map((lesson) => {
          const active = lesson.slug === currentSlug;
          const done = completed.includes(lesson.slug);
          return (
            <li key={lesson.slug} className="border-b border-slate-100 last:border-b-0">
              <a
                ref={active ? activeRef : undefined}
                href={lesson.href}
                className={`hover:bg-slate-50 ${
                  compact
                    ? 'flex items-start justify-between gap-3 px-3 py-1.5'
                    : 'flex flex-col gap-1 px-4 py-2.5'
                } ${active ? 'border-l-4 border-brand-700 bg-sky-50' : 'border-l-4 border-transparent'}`}
                aria-current={active ? 'page' : undefined}
              >
                <span className="flex min-w-0 items-start gap-1.5">
                  <LessonMediaIcon hasVideo={lesson.hasVideo} />
                  <span className={`${compact ? 'text-[13px] leading-snug' : 'text-sm'} font-medium text-slate-800`}>
                    <span className="mr-2 tabular-nums text-slate-400">{lesson.index}.</span>
                    {lesson.title}
                    {done ? (
                      <span className="ml-2 inline-flex align-middle text-emerald-700" title="Clase vista">
                        <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden>
                          <path
                            fillRule="evenodd"
                            d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.2 7.2a1 1 0 0 1-1.4 0L3.3 9.1a1 1 0 1 1 1.4-1.4l3.4 3.4 6.5-6.5a1 1 0 0 1 1.4 0Z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="sr-only">Clase vista</span>
                      </span>
                    ) : null}
                  </span>
                </span>
                <span
                  className={`inline-flex w-fit shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${STATUS_CLASS[lesson.status]}`}
                >
                  {lesson.statusLabel}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
