import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

type Body = {
  email?: string;
  whatsapp?: string;
  nit?: string;
  lastDigit?: number | null;
  profiles?: string[];
  consent?: boolean | string;
  website?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

function clean(s: unknown, max = 200): string {
  return String(s ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function asBool(v: unknown): boolean {
  return v === true || v === 'true' || v === 'on' || v === '1';
}

async function forwardWeb3Forms(payload: Record<string, unknown>): Promise<boolean> {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) return false;

  const profiles = Array.isArray(payload.profiles) ? payload.profiles.join(', ') : '—';

  const res = await fetch(WEB3FORMS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `Calendario alertas — lista de espera: ${payload.email}`,
      from_name: 'Contabilizalo Calendario',
      email: payload.email,
      name: payload.email,
      whatsapp: payload.whatsapp || '—',
      nit: payload.nit || '—',
      lastDigit: payload.lastDigit ?? '—',
      profiles,
      product: payload.product,
      source: payload.source,
      createdAt: payload.createdAt,
      message: [
        'Lead: alertas calendario tributario',
        `Email: ${payload.email}`,
        `WhatsApp: ${payload.whatsapp || '—'}`,
        `NIT: ${payload.nit || '—'}`,
        `Último dígito: ${payload.lastDigit ?? '—'}`,
        `Perfiles: ${profiles}`,
        `Fecha: ${payload.createdAt}`,
      ].join('\n'),
    }),
  });

  const data = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
  if (!res.ok || data.success === false) {
    throw new Error(data.message || `Web3Forms HTTP ${res.status}`);
  }
  return true;
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON inválido' }, { status: 400 });
  }

  if (clean(body.website, 80)) {
    return NextResponse.json({ ok: true });
  }

  const email = clean(body.email, 160).toLowerCase();
  const whatsapp = clean(body.whatsapp, 40);
  const nit = clean(body.nit, 32).replace(/\D/g, '');
  const consent = asBool(body.consent);
  const profiles = Array.isArray(body.profiles)
    ? body.profiles.map((p) => clean(p, 40)).filter(Boolean).slice(0, 12)
    : [];

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: 'Email no válido' }, { status: 400 });
  }
  if (!consent) {
    return NextResponse.json(
      { ok: false, error: 'Debes autorizar el contacto sobre las alertas' },
      { status: 400 }
    );
  }

  const payload = {
    source: 'calendario-tributario',
    product: 'CALENDARIO_ALERTAS',
    email,
    whatsapp,
    nit,
    lastDigit: typeof body.lastDigit === 'number' ? body.lastDigit : null,
    profiles,
    createdAt: new Date().toISOString(),
  };

  const sinks: string[] = [];
  const errors: string[] = [];

  try {
    if (await forwardWeb3Forms(payload)) sinks.push('web3forms');
  } catch (e) {
    errors.push(`web3forms: ${e instanceof Error ? e.message : String(e)}`);
  }

  const webhook = process.env.CALENDARIO_ALERTAS_WEBHOOK_URL?.trim();
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) sinks.push('webhook');
    } catch (e) {
      errors.push(`webhook: ${e instanceof Error ? e.message : String(e)}`);
    }
  }

  try {
    const dir = path.join(process.cwd(), 'data', 'leads');
    await mkdir(dir, { recursive: true });
    await appendFile(
      path.join(dir, 'calendario-alertas-waitlist.jsonl'),
      `${JSON.stringify(payload)}\n`,
      'utf8'
    );
    sinks.push('file');
  } catch (e) {
    errors.push(`file: ${e instanceof Error ? e.message : String(e)}`);
  }

  if (sinks.length === 0) {
    console.error('[calendario-alertas-waitlist] no sink', payload, errors);
    return NextResponse.json(
      {
        ok: false,
        error:
          'No pudimos guardar tu solicitud ahora. Reintenta en unos minutos.',
      },
      { status: 503 }
    );
  }

  if (errors.length) {
    console.warn('[calendario-alertas-waitlist] partial', sinks, errors);
  }

  return NextResponse.json({ ok: true, sinks });
}
