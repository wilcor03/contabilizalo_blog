import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { promises as fs } from 'fs';
import path from 'path';

const COOKIE = 'ops_dashboard';

function authorized(cookieVal: string | undefined): boolean {
  const expected = process.env.OPS_DASHBOARD_SECRET?.trim();
  if (!expected) return false;
  return cookieVal === expected;
}

export async function GET() {
  const jar = cookies();
  if (!authorized(jar.get(COOKIE)?.value)) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }

  const projectId = (process.env.METRICS_PROJECT || 'contabilizalo').trim();
  const root = path.join(process.cwd(), 'tmp', 'metrics', projectId);
  try {
    const entries = await fs.readdir(root, { withFileTypes: true });
    const dirs = entries
      .filter((e) => e.isDirectory() && /^\d{4}-\d{2}-\d{2}/.test(e.name))
      .map((e) => e.name)
      .sort();
    const latest = dirs.at(-1);
    if (!latest) {
      return NextResponse.json({
        ok: true,
        projectId,
        latest: null,
        message:
          'Sin snapshots. En local: python scripts/metrics/run_all.py --project ' +
          projectId,
      });
    }

    const snap = path.join(root, latest);
    const metaRaw = await fs.readFile(path.join(snap, 'meta.json'), 'utf8').catch(() => '{}');
    const meta = JSON.parse(metaRaw) as Record<string, unknown>;
    const has = {
      gsc: await exists(path.join(snap, 'gsc-pages.csv')),
      ga4: await exists(path.join(snap, 'ga4-overview.json')),
      adsense:
        (await exists(path.join(snap, 'adsense-daily.csv'))) ||
        (await exists(path.join(snap, 'adsense-daily-long.csv'))),
      youtube: await exists(path.join(snap, 'youtube-videos.csv')),
      report: await exists(path.join(snap, 'report.md')),
      dashboard: await exists(path.join(snap, 'dashboard.html')),
      ritual: await exists(path.join(snap, 'ritual-status.json')),
    };

    let watchPaths: string[] = [];
    try {
      const profilePath = path.join(
        process.cwd(),
        'scripts',
        'metrics',
        'projects',
        `${projectId}.json`,
      );
      const profile = JSON.parse(await fs.readFile(profilePath, 'utf8')) as {
        watch_paths?: string[];
      };
      watchPaths = profile.watch_paths || [];
    } catch {
      watchPaths = [];
    }

    let ritual: Record<string, unknown> | null = null;
    try {
      const ritualRaw = await fs.readFile(path.join(snap, 'ritual-status.json'), 'utf8');
      ritual = JSON.parse(ritualRaw) as Record<string, unknown>;
    } catch {
      ritual = null;
    }

    return NextResponse.json({
      ok: true,
      projectId,
      latest,
      meta,
      has,
      wave1: watchPaths,
      ritual,
    });
  } catch {
    return NextResponse.json({
      ok: true,
      projectId,
      latest: null,
      message:
        'Carpeta tmp/metrics no disponible aquí (normal en Vercel). Snapshots locales por proyecto.',
      has: {},
      wave1: [],
    });
  }
}

async function exists(p: string): Promise<boolean> {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}
