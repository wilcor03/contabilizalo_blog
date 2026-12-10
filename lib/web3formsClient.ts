/**
 * Web3Forms desde el navegador (plan gratis).
 * El plan free bloquea llamadas server-side (403) salvo whitelist Pro.
 * La access key es pública por diseño: docs.web3forms.com
 */

export const WEB3FORMS_SUBMIT_URL = 'https://api.web3forms.com/submit';

export function web3formsAccessKey(): string {
  return (process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '').trim();
}

type Web3Result = { ok: true } | { ok: false; error: string };

type Web3Response = {
  success?: boolean;
  message?: string;
  body?: { message?: string };
};

/**
 * Envía campos a Web3Forms. `website` / `botcheck` = honeypot (éxito silencioso).
 */
export async function submitWeb3Forms(
  fields: Record<string, string | number | boolean | null | undefined>
): Promise<Web3Result> {
  if (String(fields.website || '').trim() || fields.botcheck === true || fields.botcheck === 'true') {
    return { ok: true };
  }

  const access_key = web3formsAccessKey();
  if (!access_key) {
    return {
      ok: false,
      error: 'Formulario no configurado aún. Escríbenos por WhatsApp o reintenta más tarde.',
    };
  }

  const body: Record<string, string> = { access_key };
  for (const [k, v] of Object.entries(fields)) {
    if (k === 'website' || k === 'botcheck' || k === 'consent') continue;
    if (v === undefined || v === null) continue;
    body[k] = String(v);
  }

  const res = await fetch(WEB3FORMS_SUBMIT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });

  const data = (await res.json().catch(() => ({}))) as Web3Response;
  if (!res.ok || data.success === false) {
    const msg =
      data.message ||
      data.body?.message ||
      (res.status === 403
        ? 'Web3Forms rechazó el envío. Revisa la access key.'
        : 'No pudimos guardar tu solicitud ahora. Reintenta en unos minutos.');
    return { ok: false, error: msg };
  }

  return { ok: true };
}
