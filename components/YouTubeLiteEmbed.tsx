'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { extractYouTubeId } from '@/lib/youtubeId';

function formatTime(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return '0:00';
  const s = Math.floor(totalSeconds);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, '0')}`;
}

type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  destroy: () => void;
};

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement | string,
        opts: {
          videoId: string;
          width?: string | number;
          height?: string | number;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (e: { target: YTPlayer }) => void;
            onStateChange?: (e: { data: number; target: YTPlayer }) => void;
          };
        }
      ) => YTPlayer;
      PlayerState?: { PLAYING: number; PAUSED: number; ENDED: number; BUFFERING: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<void> | null = null;

function loadYouTubeApi(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.YT?.Player) return Promise.resolve();
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    if (!document.querySelector('script[data-yt-api]')) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.dataset.ytApi = '1';
      document.body.appendChild(tag);
    }
    const check = window.setInterval(() => {
      if (window.YT?.Player) {
        window.clearInterval(check);
        resolve();
      }
    }, 50);
  });

  return ytApiPromise;
}

/**
 * Reproductor YouTube con barra propia siempre visible:
 * play/pausa, −10s / +10s, seek y pantalla completa.
 */
export default function YouTubeLiteEmbed({
  url,
  title,
  onEnded,
  active = true,
  autoPlay = false,
  priorityPoster = false,
}: {
  url: string;
  title?: string;
  onEnded?: () => void;
  /** Si es falso, solo se muestra la miniatura. YouTube se carga al activar el reproductor. */
  active?: boolean;
  autoPlay?: boolean;
  priorityPoster?: boolean;
}) {
  const videoId = extractYouTubeId(url);
  const reactId = useId();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const pollRef = useRef<number | null>(null);
  const onEndedRef = useRef(onEnded);
  onEndedRef.current = onEnded;
  const autoPlayRef = useRef(autoPlay);
  autoPlayRef.current = autoPlay;

  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [apiError, setApiError] = useState(false);
  const [thumbBroken, setThumbBroken] = useState(false);
  const [thumbIndex, setThumbIndex] = useState(0);

  const stopPoll = () => {
    if (pollRef.current != null) {
      window.clearInterval(pollRef.current);
      pollRef.current = null;
    }
  };

  const startPoll = useCallback((player: YTPlayer) => {
    stopPoll();
    pollRef.current = window.setInterval(() => {
      try {
        setCurrent(player.getCurrentTime() || 0);
        const d = player.getDuration() || 0;
        if (d > 0) setDuration(d);
      } catch {
        /* player destruido */
      }
    }, 400);
  }, []);

  useEffect(() => {
    setThumbBroken(false);
    setThumbIndex(0);
  }, [videoId]);

  useEffect(() => {
    if (!videoId || !active) return;
    let cancelled = false;
    const host = hostRef.current;
    if (!host) return;

    // Nodo fresco: YT.Player reemplaza el elemento; Strict Mode lo destruye al remount.
    host.innerHTML = '';
    const mount = document.createElement('div');
    mount.className = 'absolute inset-0 h-full w-full';
    host.appendChild(mount);

    loadYouTubeApi()
      .then(() => {
        if (cancelled || !window.YT?.Player) {
          if (!cancelled) setApiError(true);
          return;
        }
        playerRef.current = new window.YT.Player(mount, {
          videoId,
          width: '100%',
          height: '100%',
          playerVars: {
            controls: 0,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            fs: 0,
            iv_load_policy: 3,
            disablekb: 0,
          },
          events: {
            onReady: (e) => {
              if (cancelled) return;
              playerRef.current = e.target;
              setReady(true);
              try {
                setDuration(e.target.getDuration() || 0);
              } catch {
                /* ignore */
              }
              startPoll(e.target);
              if (autoPlayRef.current) {
                try {
                  e.target.playVideo();
                } catch {
                  /* el navegador puede bloquear la reproducción */
                }
              }
            },
            onStateChange: (e) => {
              const playingState = window.YT?.PlayerState?.PLAYING ?? 1;
              const pausedState = window.YT?.PlayerState?.PAUSED ?? 2;
              const endedState = window.YT?.PlayerState?.ENDED ?? 0;
              if (e.data === playingState) setPlaying(true);
              if (e.data === pausedState || e.data === endedState) setPlaying(false);
              if (e.data === endedState) onEndedRef.current?.();
            },
          },
        });
      })
      .catch(() => {
        if (!cancelled) setApiError(true);
      });

    return () => {
      cancelled = true;
      stopPoll();
      try {
        playerRef.current?.destroy();
      } catch {
        /* ignore */
      }
      playerRef.current = null;
    };
  }, [videoId, startPoll, active]);

  useEffect(() => {
    if (!autoPlay || !ready) return;
    try {
      playerRef.current?.playVideo();
    } catch {
      /* el navegador puede bloquear la reproducción */
    }
  }, [autoPlay, ready]);

  const togglePlay = () => {
    const p = playerRef.current;
    if (!p) return;
    if (playing) p.pauseVideo();
    else p.playVideo();
  };

  const seekBy = (delta: number) => {
    const p = playerRef.current;
    if (!p) return;
    const next = Math.max(0, Math.min((p.getCurrentTime() || 0) + delta, p.getDuration() || 0));
    p.seekTo(next, true);
    setCurrent(next);
  };

  const onSeek = (value: number) => {
    const p = playerRef.current;
    if (!p) return;
    p.seekTo(value, true);
    setCurrent(value);
  };

  const toggleFullscreen = () => {
    const node = rootRef.current;
    if (!node) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void node.requestFullscreen?.();
    }
  };

  if (!videoId) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className="text-brand-600 underline">
        Ver video
      </a>
    );
  }

  const label = title || 'Video de YouTube';
  const seekId = `yt-seek-${reactId.replace(/:/g, '')}`;
  // maxresdefault es 1280×720. mqdefault (320×180) se ve pixelada al estirarla al reproductor.
  const thumbNames = ['maxresdefault', 'sddefault', 'hqdefault', 'mqdefault'] as const;
  const thumbSrc = `https://i.ytimg.com/vi/${videoId}/${thumbNames[thumbIndex]}.jpg`;
  const showPoster = !playing;
  const onThumbError = () => {
    if (thumbIndex < thumbNames.length - 1) setThumbIndex((index) => index + 1);
    else setThumbBroken(true);
  };
  const onThumbLoad = (event: { currentTarget: HTMLImageElement }) => {
    // YouTube a veces responde maxres con un placeholder chico en vez de 404.
    if (event.currentTarget.naturalWidth > 0 && event.currentTarget.naturalWidth < 640) {
      onThumbError();
    }
  };

  if (apiError) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-slate-900 ring-1 ring-gray-200">
            {!thumbBroken ? (
              // eslint-disable-next-line @next/next/no-img-element -- CDN YouTube; poster del video
              <img
                src={thumbSrc}
                alt=""
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
                onError={onThumbError}
                onLoad={onThumbLoad}
              />
            ) : (
              <div
                className="absolute inset-0 bg-gradient-to-br from-slate-800 via-sky-900 to-slate-900"
                aria-hidden
              />
            )}
        <iframe
          className="absolute inset-0 h-full w-full border-0"
          src={`https://www.youtube.com/embed/${videoId}?controls=1&fs=1&playsinline=1&rel=0`}
          title={label}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  const progress = duration > 0 ? (current / duration) * 100 : 0;

  return (
    <div
      ref={rootRef}
      className="overflow-hidden rounded-lg bg-slate-950 ring-1 ring-gray-200"
    >
      <div className="relative aspect-video w-full bg-slate-900">
        <div ref={hostRef} className="absolute inset-0 h-full w-full" title={label} />

        {showPoster ? (
          <button
            type="button"
            onClick={() => {
              if (ready) togglePlay();
            }}
            disabled={!ready}
            className="absolute inset-0 z-[1] block w-full overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-inset disabled:cursor-wait"
            aria-label={
              !active
                ? label
                : ready
                  ? `Reproducir: ${label}`
                  : `Cargando video: ${label}`
            }
          >
            {!thumbBroken ? (
              // eslint-disable-next-line @next/next/no-img-element -- CDN YouTube; poster del video
              <img
                src={thumbSrc}
                alt=""
                width={1280}
                height={720}
                loading={priorityPoster ? 'eager' : 'lazy'}
                fetchPriority={priorityPoster ? 'high' : 'auto'}
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
                onError={onThumbError}
                onLoad={onThumbLoad}
              />
            ) : (
              <div
                className="absolute inset-0 bg-gradient-to-br from-slate-700 via-sky-900 to-slate-900"
                aria-hidden
              />
            )}
            <span className="absolute inset-0 bg-slate-900/25" aria-hidden />
            <span
              className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-sky-600 text-white shadow-lg"
              aria-hidden
            >
              <svg viewBox="0 0 24 24" className="ml-0.5 h-7 w-7 fill-current">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            {active && !ready ? (
              <span className="absolute bottom-3 left-3 rounded bg-black/55 px-2 py-1 text-xs text-white/90">
                Cargando video…
              </span>
            ) : null}
          </button>
        ) : null}
      </div>

      <div className="flex flex-col gap-2 bg-slate-900 px-3 py-2.5 text-white">
        <label className="sr-only" htmlFor={seekId}>
          Posición del video
        </label>
        <input
          id={seekId}
          type="range"
          min={0}
          max={Math.max(duration, 1)}
          step={0.1}
          value={Math.min(current, duration || 0)}
          disabled={!ready || duration <= 0}
          onChange={(e) => onSeek(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-700 accent-sky-500 disabled:opacity-50"
          style={{
            background: `linear-gradient(to right, #0284c7 ${progress}%, #334155 ${progress}%)`,
          }}
          aria-valuetext={`${formatTime(current)} de ${formatTime(duration)}`}
        />

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => seekBy(-10)}
            disabled={!ready}
            className="rounded-md px-2 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10 disabled:opacity-40"
            aria-label="Retroceder 10 segundos"
          >
            −10s
          </button>
          <button
            type="button"
            onClick={togglePlay}
            disabled={!ready}
            className="inline-flex h-9 min-w-[2.5rem] items-center justify-center rounded-md bg-sky-600 px-3 text-sm font-bold hover:bg-sky-500 disabled:opacity-40"
            aria-label={playing ? 'Pausar' : 'Reproducir'}
          >
            {playing ? '❚❚' : '▶'}
          </button>
          <button
            type="button"
            onClick={() => seekBy(10)}
            disabled={!ready}
            className="rounded-md px-2 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10 disabled:opacity-40"
            aria-label="Adelantar 10 segundos"
          >
            +10s
          </button>

          <span className="ml-1 tabular-nums text-xs text-white/70 sm:text-sm">
            {formatTime(current)} / {formatTime(duration)}
          </span>

          <button
            type="button"
            onClick={toggleFullscreen}
            disabled={!ready}
            className="ml-auto rounded-md px-2 py-1.5 text-xs font-semibold text-white/90 hover:bg-white/10 disabled:opacity-40"
            aria-label="Pantalla completa"
          >
            Pantalla completa
          </button>
        </div>
      </div>
    </div>
  );
}
