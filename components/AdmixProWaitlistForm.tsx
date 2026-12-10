'use client';

import { useState, type FormEvent } from 'react';
import { ADMIX_PRO_FEATURES } from '@/lib/admixGuide';

type Status = 'idle' | 'loading' | 'ok' | 'error';

/**
 * Captura leads interesados en el lanzamiento de ADMIX PRO.
 */
export default function AdmixProWaitlistForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setMessage('');
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get('name') || ''),
      email: String(fd.get('email') || ''),
      whatsapp: String(fd.get('whatsapp') || ''),
      company: String(fd.get('company') || ''),
      interest: String(fd.get('interest') || ''),
      consent: fd.get('consent') === 'on',
      website: String(fd.get('website') || ''),
    };

    try {
      const res = await fetch('/api/admix-pro-waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus('error');
        setMessage(data.error || 'No se pudo enviar. Intenta de nuevo.');
        return;
      }
      setStatus('ok');
      setMessage('Listo. Te avisaremos cuando ADMIX PRO esté disponible.');
      e.currentTarget.reset();
    } catch {
      setStatus('error');
      setMessage('Error de red. Revisa tu conexión e intenta otra vez.');
    }
  }

  return (
    <section
      id="lista-pro"
      className="border-y border-slate-200/80 bg-slate-900 py-12 text-white sm:py-16"
      aria-labelledby="admix-waitlist-heading"
    >
      <div className="container-blog grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-amber-200/90">
            Lanzamiento PRO
          </p>
          <h2 id="admix-waitlist-heading" className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            ¿Quieres que te avisemos de ADMIX PRO?
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-sky-100/85 sm:text-base">
            Déjanos tus datos y te contactamos cuando abra la lista de acceso. PRO incluirá, entre otras:
          </p>
          <ul className="mt-5 list-disc space-y-1.5 pl-5 text-sm text-sky-50/90">
            {ADMIX_PRO_FEATURES.slice(0, 5).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-2xl border border-white/15 bg-white/5 p-5 shadow-inner backdrop-blur-sm sm:p-6"
          noValidate
        >
          {/* Honeypot */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            className="absolute left-[-9999px] h-0 w-0 opacity-0"
            aria-hidden="true"
          />

          <div className="space-y-3">
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-sky-100">Nombre</span>
              <input
                name="name"
                required
                minLength={2}
                className="w-full rounded-xl border border-white/20 bg-slate-950/40 px-3 py-2.5 text-white outline-none ring-sky-400 placeholder:text-slate-400 focus:ring-2"
                placeholder="Tu nombre"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-sky-100">Email</span>
              <input
                name="email"
                type="email"
                required
                className="w-full rounded-xl border border-white/20 bg-slate-950/40 px-3 py-2.5 text-white outline-none ring-sky-400 placeholder:text-slate-400 focus:ring-2"
                placeholder="correo@empresa.com"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-sky-100">WhatsApp (opcional)</span>
              <input
                name="whatsapp"
                className="w-full rounded-xl border border-white/20 bg-slate-950/40 px-3 py-2.5 text-white outline-none ring-sky-400 placeholder:text-slate-400 focus:ring-2"
                placeholder="57 300 000 0000"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-sky-100">Empresa / negocio (opcional)</span>
              <input
                name="company"
                className="w-full rounded-xl border border-white/20 bg-slate-950/40 px-3 py-2.5 text-white outline-none ring-sky-400 placeholder:text-slate-400 focus:ring-2"
                placeholder="Nombre comercial"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-sky-100">¿Qué te interesa más de PRO?</span>
              <textarea
                name="interest"
                rows={3}
                className="w-full resize-y rounded-xl border border-white/20 bg-slate-950/40 px-3 py-2.5 text-white outline-none ring-sky-400 placeholder:text-slate-400 focus:ring-2"
                placeholder="Ej. cuentas por cobrar, más registros, reportes…"
              />
            </label>
            <label className="flex items-start gap-2 text-xs leading-relaxed text-sky-100/90">
              <input name="consent" type="checkbox" required className="mt-0.5 rounded border-white/30" />
              <span>
                Autorizo a Contabilizalo a contactarme sobre el lanzamiento de ADMIX PRO y novedades
                relacionadas. Puedo darme de baja cuando quiera.
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-amber-400 px-4 py-3 font-display text-sm font-bold text-slate-900 transition hover:bg-amber-300 disabled:cursor-wait disabled:opacity-70"
          >
            {status === 'loading' ? 'Enviando…' : 'Quiero el aviso de PRO'}
          </button>

          {message ?
            <p
              className={`mt-3 text-sm ${status === 'ok' ? 'text-emerald-300' : 'text-rose-300'}`}
              role="status"
            >
              {message}
            </p>
          : null}
        </form>
      </div>
    </section>
  );
}
