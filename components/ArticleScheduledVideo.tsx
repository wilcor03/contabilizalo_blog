'use client';

import { useEffect, useState } from 'react';
import YouTubeLiteEmbed from '@/components/YouTubeLiteEmbed';
import { extractYouTubeId } from '@/lib/youtubeId';

export default function ArticleScheduledVideo({
  url,
  title,
  placeholderUrl,
  placeholderAlt,
  publishLabel,
  initiallyPublic,
}: {
  url: string;
  title?: string;
  placeholderUrl: string;
  placeholderAlt: string;
  publishLabel?: string;
  initiallyPublic: boolean;
}) {
  const [isPublic, setIsPublic] = useState(initiallyPublic);

  useEffect(() => {
    if (isPublic) return;
    const videoId = extractYouTubeId(url);
    if (!videoId) return;
    let cancelled = false;

    const check = async () => {
      try {
        const response = await fetch(`/api/youtube-public?id=${encodeURIComponent(videoId)}`, {
          cache: 'no-store',
        });
        if (!response.ok) return;
        const data = (await response.json()) as { public?: boolean };
        if (!cancelled && data.public) setIsPublic(true);
      } catch {
        // Si la consulta falla, se mantiene la imagen.
      }
    };

    void check();
    const timer = window.setInterval(() => {
      void check();
    }, 5 * 60 * 1000);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [isPublic, url]);

  if (isPublic) {
    return <YouTubeLiteEmbed url={url} title={title} />;
  }

  return (
    <figure className="overflow-hidden rounded-xl bg-slate-950 ring-1 ring-slate-200">
      {/* eslint-disable-next-line @next/next/no-img-element -- aviso local mientras el video no es público */}
      <img
        src={placeholderUrl}
        alt={placeholderAlt}
        width={1280}
        height={720}
        className="aspect-video h-auto w-full object-cover"
      />
      {publishLabel ? (
        <figcaption className="bg-slate-900 px-4 py-3 text-sm text-slate-200">{publishLabel}</figcaption>
      ) : null}
    </figure>
  );
}
