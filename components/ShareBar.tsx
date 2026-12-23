'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';
import type { ShareBarProps } from '@/components/ShareBarPanel';

/**
 * Carga el bloque de redes después del primer pintado, cuando el hueco
 * se acerca a la pantalla. El contenido de la página no espera este chunk.
 */
export default function ShareBar(props: ShareBarProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [Panel, setPanel] = useState<ComponentType<ShareBarProps> | null>(null);
  const lead = props.lead ?? 'Comparte esta página';

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    let started = false;

    const loadPanel = () => {
      const run = (attempt: number) => {
        void import('@/components/ShareBarPanel')
          .then((mod) => {
            if (!cancelled) setPanel(() => mod.default);
          })
          .catch(() => {
            if (cancelled || attempt >= 1) return;
            timeoutId = window.setTimeout(() => run(attempt + 1), 400);
          });
      };
      run(0);
    };

    const schedule = () => {
      if (started || cancelled) return;
      started = true;
      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(loadPanel, { timeout: 1800 });
      } else {
        timeoutId = window.setTimeout(loadPanel, 250);
      }
    };

    if (typeof IntersectionObserver !== 'function') {
      schedule();
      return () => {
        cancelled = true;
        if (idleId != null) window.cancelIdleCallback(idleId);
        if (timeoutId != null) window.clearTimeout(timeoutId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          schedule();
        }
      },
      { rootMargin: '280px 0px' },
    );
    observer.observe(host);

    return () => {
      cancelled = true;
      observer.disconnect();
      if (idleId != null) window.cancelIdleCallback(idleId);
      if (timeoutId != null) window.clearTimeout(timeoutId);
    };
  }, []);

  if (Panel) return <Panel {...props} />;

  return (
    <div
      ref={hostRef}
      className={`mt-6 min-h-[6.5rem] rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-5 ${props.className ?? ''}`.trim()}
      aria-hidden="true"
    >
      <p className="font-display text-sm font-bold tracking-tight text-slate-900">{lead}</p>
      <div className="mt-3 h-10" />
    </div>
  );
}
