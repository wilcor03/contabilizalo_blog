import { NextRequest, NextResponse } from 'next/server';
import { isYoutubeVideoPublic } from '@/lib/youtubePublic';

export const dynamic = 'force-dynamic';

const YOUTUBE_ID = /^[a-zA-Z0-9_-]{11}$/;

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get('id')?.trim() || '';
  if (!YOUTUBE_ID.test(id)) {
    return NextResponse.json({ public: false }, { status: 400 });
  }
  const isPublic = await isYoutubeVideoPublic(id);
  return NextResponse.json(
    { public: isPublic },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=300',
      },
    },
  );
}
