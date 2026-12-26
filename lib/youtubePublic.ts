const YOUTUBE_ID = /^[a-zA-Z0-9_-]{11}$/;

/** True solo si YouTube entrega la ficha pública del video. Privado o programado responde error. */
export async function isYoutubeVideoPublic(videoId: string | null | undefined): Promise<boolean> {
  if (!videoId || !YOUTUBE_ID.test(videoId)) return false;
  const url = `https://www.youtube.com/oembed?url=${encodeURIComponent(
    `https://www.youtube.com/watch?v=${videoId}`,
  )}&format=json`;
  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      next: { revalidate: 120 },
    });
    return response.ok;
  } catch {
    return false;
  }
}
