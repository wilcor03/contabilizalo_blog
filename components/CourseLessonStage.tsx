'use client';

import { useCallback, useEffect, useState } from 'react';
import YouTubeLiteEmbed from '@/components/YouTubeLiteEmbed';
import {
  clearCoursePlayNext,
  readCoursePlayNext,
  readCourseProgress,
  writeCourseProgress,
  type CourseProgressId,
} from '@/components/CourseTemario';
import {
  lessonStatusLabel,
  VIDEO_MAY_DIFFER,
  type LessonStatus,
} from '@/lib/contabilidadBasicaCourse';

const STATUS_CLASS = {
  vigente: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  cambio: 'bg-amber-50 text-amber-900 ring-amber-200',
  historico: 'bg-slate-100 text-slate-700 ring-slate-200',
} as const;

export interface CourseVideoNote {
  lead: string;
  points: readonly string[];
}

type CourseNote = string | CourseVideoNote;

function noteLead(note: CourseNote): string {
  return typeof note === 'string' ? note : note.lead;
}

function notePoints(note: CourseNote): readonly string[] {
  return typeof note === 'string' ? [] : note.points;
}

function CourseNoteBody({ note }: { note: CourseNote }) {
  const points = notePoints(note);
  return (
    <>
      <p className="text-sm leading-relaxed text-slate-700">{noteLead(note)}</p>
      {points.length > 0 ? (
        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-slate-700">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      ) : null}
    </>
  );
}

interface CourseLessonStageProps {
  slug: string;
  title: string;
  status: LessonStatus;
  note: CourseNote;
  videoUrl?: string;
  videoTitle?: string;
  course?: CourseProgressId;
  trackVisit?: boolean;
  /** Si es falso, el video se abre sin el aviso previo. Contabilidad y laboral lo dejan activo. */
  startNotice?: boolean;
}

export default function CourseLessonStage({
  slug,
  title,
  status,
  note,
  videoUrl,
  videoTitle,
  course = 'contabilidad',
  trackVisit = true,
  startNotice = true,
}: CourseLessonStageProps) {
  const [armed, setArmed] = useState(!startNotice);
  const [autoPlay, setAutoPlay] = useState(false);
  const hasVideo = Boolean(videoUrl);

  useEffect(() => {
    const progress = readCourseProgress(course);
    const alreadySeen = progress.completed.includes(slug);
    const pendingHref = readCoursePlayNext();
    const here = decodeURIComponent(window.location.pathname);
    const continueHere =
      Boolean(pendingHref) && decodeURIComponent(pendingHref || '') === here;
    setArmed(!startNotice || alreadySeen);
    setAutoPlay(!startNotice && continueHere);
    if (trackVisit || alreadySeen) {
      writeCourseProgress({ ...progress, lastSlug: slug }, course);
    }
    const clearTimer = window.setTimeout(() => {
      if (continueHere) clearCoursePlayNext();
    }, 0);
    return () => window.clearTimeout(clearTimer);
  }, [slug, course, trackVisit, startNotice]);

  const markComplete = useCallback(() => {
    const progress = readCourseProgress(course);
    const completed = progress.completed.includes(slug)
      ? progress.completed
      : [...progress.completed, slug];
    writeCourseProgress({ completed, lastSlug: slug }, course);
  }, [slug, course]);

  const handleEnded = useCallback(() => {
    markComplete();
  }, [markComplete]);

  const startClass = () => {
    const progress = readCourseProgress(course);
    writeCourseProgress({ ...progress, lastSlug: slug }, course);
    setArmed(true);
    setAutoPlay(true);
  };

  return (
    <div className="space-y-4">
      {startNotice || !hasVideo ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            {startNotice ? (
              <span
                className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${STATUS_CLASS[status]}`}
              >
                {lessonStatusLabel(status)}
              </span>
            ) : null}
            {hasVideo ? null : (
              <p className="text-sm font-semibold text-slate-900">Clase en texto</p>
            )}
          </div>
          {hasVideo || !startNotice ? null : (
            <div className="mt-2">
              <CourseNoteBody note={note} />
            </div>
          )}
        </div>
      ) : null}

      {hasVideo && videoUrl ? (
        <div className="relative">
          <YouTubeLiteEmbed
            url={videoUrl}
            title={videoTitle || title}
            onEnded={handleEnded}
            active={armed}
            autoPlay={autoPlay}
            priorityPoster
          />
          {startNotice && !armed ? (
            <div className="mt-3 sm:absolute sm:inset-0 sm:z-10 sm:mt-0 sm:flex sm:items-center sm:justify-center sm:rounded-lg sm:bg-slate-950/55 sm:p-5">
              <div className="flex w-full max-w-xl flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-lg sm:max-h-full sm:border-0 sm:bg-white/95 sm:p-5">
                <p className="shrink-0 text-sm font-semibold leading-snug text-slate-900">
                  {VIDEO_MAY_DIFFER}
                </p>
                <div className="mt-2 sm:min-h-0 sm:overflow-y-auto sm:overscroll-contain sm:pr-1">
                  <CourseNoteBody note={note} />
                </div>
                <button
                  type="button"
                  className="btn-primary mt-3 w-full shrink-0 justify-center py-3 text-base"
                  onClick={startClass}
                >
                  Ver la clase
                </button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

    </div>
  );
}
