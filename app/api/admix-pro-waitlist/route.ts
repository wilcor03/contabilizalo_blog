import { mkdir, appendFile } from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

type WaitlistBody = {
  name?: string;
  email?: string;
  whatsapp?: string;
  company?: string;
  interest?: string;
  consent?: boolean | string;
  website?: string; // honeypot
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

/** Envía el lead a Gmail vía Web3Forms (access key en env). */
async function forwardWeb3Forms(payload: Record<string, unknown>): Promise<boolean> {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) return false;

  const res = await fetch(WEB3FORMS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `ADMIX PRO — lista de espera: ${payload.name}`,
      from_name: 'Contabilizalo ADMIX',
      name: payload.name,
      email: payload.email,
      whatsapp: payload.whatsapp || '—',
      company: payload.company || '—',
      interest: payload.interest || '—',
      product: payload.product,
      source: payload.source,
      createdAt: payload.createdAt,
      message: [
        `Lead ADMIX PRO`,
        `Nombre: ${payload.name}`,
        `Email: ${payload.email}`,
        `WhatsApp: ${payload.whatsapp || '—'}`,
        `Empresa: ${payload.company || '—'}`,
        `Interés: ${payload.interest || '—'}`,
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

async function forwardWebhook(payload: Record<string, unknown>): Promise<boolean> {
  const url = process.env.ADMIX_PRO_WAITLIST_WEBHOOK_URL?.trim();
  if (!url) return false;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(`Webhook HTTP ${res.status}`);
  }
  return true;
}

async function notifyResend(payload: Record<string, unknown>): Promise<boolean> {
  const key = process.env.RESEND_API_KEY?.trim();
  const to = process.env.ADMIX_PRO_WAITLIST_NOTIFY_EMAIL?.trim();
  if (!key || !to) return false;
  const from = process.env.ADMIX_PRO_WAITLIST_FROM_EMAIL?.trim() || 'ADMIX <onboarding@resend.dev>';
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `ADMIX PRO waitlist — ${payload.name}`,
      text: [
        `Nombre: ${payload.name}`,
        `Email: ${payload.email}`,
        `WhatsApp: ${payload.whatsapp || '—'}`,
        `Empresa: ${payload.company || '—'}`,
        `Interés: ${payload.interest || '—'}`,
        `Fecha: ${payload.createdAt}`,
      ].join('\n'),
    }),
  });
  if (!res.ok) {
    const t = await res.text().catch(() => '');
    throw new Error(`Resend HTTP ${res.status} ${t}`);
  }
  return true;
}

async function appendLocal(payload: Record<string, unknown>): Promise<boolean> {
  const dir = path.join(process.cwd(), 'data', 'leads');
  await mkdir(dir, { recursive: true });
  await appendFile(
    path.join(dir, 'admix-pro-waitlist.jsonl'),
    `${JSON.stringify(payload)}\n`,
    'utf8'
  );
  return true;
}

export async function POST(req: Request) {
  let body: WaitlistBody;
  try {
    body = (await req.json()) as WaitlistBody;
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON inválido' }, { status: 400 });
  }

  if (clean(body.website, 80)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 160).toLowerCase();
  const whatsapp = clean(body.whatsapp, 40);
  const company = clean(body.company, 120);
  const interest = clean(body.interest, 500);
  const consent = asBool(body.consent);

  if (name.length < 2) {
    return NextResponse.json({ ok: false, error: 'Indica tu nombre' }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: 'Email no válido' }, { status: 400 });
  }
  if (!consent) {
    return NextResponse.json(
      { ok: false, error: 'Debes autorizar el contacto sobre ADMIX PRO' },
      { status: 400 }
    );
  }

  const payload = {
    source: 'admix-landing',
    product: 'ADMIX_PRO',
    name,
    email,
    whatsapp,
    company,
    interest,
    createdAt: new Date().toISOString(),
  };

  const sinks: string[] = [];
  const errors: string[] = [];

  try {
    if (await forwardWeb3Forms(payload)) sinks.push('web3forms');
  } catch (e) {
    errors.push(`web3forms: ${e instanceof Error ? e.message : String(e)}`);
  }

  try {
    if (await forwardWebhook(payload)) sinks.push('webhook');
  } catch (e) {
    errors.push(`webhook: ${e instanceof Error ? e.message : String(e)}`);
  }

  try {
    if (await notifyResend(payload)) sinks.push('resend');
  } catch (e) {
    errors.push(`resend: ${e instanceof Error ? e.message : String(e)}`);
  }

  try {
    if (await appendLocal(payload)) sinks.push('file');
  } catch (e) {
    errors.push(`file: ${e instanceof Error ? e.message : String(e)}`);
  }

  if (sinks.length === 0) {
    console.error('[admix-pro-waitlist] no sink', payload, errors);
    return NextResponse.json(
      {
        ok: false,
        error:
          'No pudimos guardar tu solicitud ahora. Escríbenos por WhatsApp o reintenta en unos minutos.',
      },
      { status: 503 }
    );
  }

  if (errors.length) {
    console.warn('[admix-pro-waitlist] partial', sinks, errors);
  }

  return NextResponse.json({ ok: true, sinks });
}
