'use client';

import { useMemo, useState, type FormEvent } from 'react';
import {
  CALENDARIO_META,
  TAXPAYER_PROFILES,
  defaultProfiles,
  formatDueDateEs,
  queryCalendar,
  type ObligationKind,
} from '@/lib/herramientas/calendario-tributario';
import { submitWeb3Forms } from '@/lib/web3formsClient';

type AlertStatus = 'idle' | 'loading' | 'ok' | 'error';

/**
 * App web: NIT + obligaciones → vencimientos DIAN.
 * Núcleo en `lib/herramientas/calendario-tributario.ts`.
 */
export default function CalendarioTributarioApp() {
  const [nit, setNit] = useState('');
  const [profiles, setProfiles] = useState<ObligationKind[]>(() => defaultProfiles());
  const [alertStatus, setAlertStatus] = useState<AlertStatus>('idle');
  const [alertMsg, setAlertMsg] = useState('');

  const result = useMemo(
    () => queryCalendar({ nitRaw: nit, profiles }),
    [nit, profiles]
  );

  function toggleProfile(id: ObligationKind) {
    setProfiles((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  async function onAlertSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setAlertStatus('loading');
    setAlertMsg('');
    const fd = new FormData(form);
    const email = String(fd.get('email') || '').trim();
    const whatsapp = String(fd.get('whatsapp') || '').trim();
    const website = String(fd.get('website') || '');
    const consent = fd.get('consent') === 'on';
    const lastDigit = result.ok ? result.lastDigit : null;
    const profilesLabel = profiles.join(', ') || '—';

    if (!consent) {
      setAlertStatus('error');
      setAlertMsg('Debes autorizar el contacto sobre las alertas');
      return;
    }

    try {
      // Web3Forms free: solo desde el navegador (server-side en Vercel → 403).
      const web3 = await submitWeb3Forms({
        website,
        subject: `Calendario alertas — lista de espera: ${email}`,
        from_name: 'Contabilizalo Calendario',
        name: email,
        email,
        whatsapp: whatsapp || '—',
        nit: nit || '—',
        lastDigit: lastDigit ?? '—',
        profiles: profilesLabel,
        product: 'CALENDARIO_ALERTAS',
        source: 'calendario-tributario',
        message: [
          'Lead: alertas calendario tributario',
          `Email: ${email}`,
          `WhatsApp: ${whatsapp || '—'}`,
          `NIT: ${nit || '—'}`,
          `Último dígito: ${lastDigit ?? '—'}`,
          `Perfiles: ${profilesLabel}`,
        ].join('\n'),
      });
      if (!web3.ok) {
        setAlertStatus('error');
        setAlertMsg(web3.error);
        return;
      }
      setAlertStatus('ok');
      setAlertMsg('Listo. Te avisaremos cuando las alertas (app / membresía) estén disponibles.');
      form.reset();
    } catch {
      setAlertStatus('error');
      setAlertMsg('Error de red. Revisa tu conexión.');
    }
  }

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-2xl border-2 border-brand-300 bg-gradient-to-br from-sky-50 via-white to-white shadow-md ring-1 ring-brand-100">
        <div className="border-b border-brand-200/80 bg-brand-600 px-5 py-4 text-white sm:px-7">
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-sky-100">
            Calendario DIAN {CALENDARIO_META.year}
          </p>
          <p className="mt-1 font-display text-lg font-bold tracking-tight sm:text-xl">
            Introduce tu NIT y marca qué obligaciones te aplican
          </p>
          <p className="mt-1 text-sm text-sky-100/95">
            Usamos el último dígito del NIT (sin DV), como en el calendario oficial DIAN.
          </p>
        </div>

        <div className="p-5 sm:p-7">
          <label htmlFor="cal-nit" className="block font-display text-base font-bold text-slate-900">
            NIT o cédula (sin dígito de verificación)
          </label>
          <input
            id="cal-nit"
            inputMode="numeric"
            autoComplete="off"
            placeholder="Ej. 900123456"
            value={nit}
            onChange={(e) => setNit(e.target.value)}
            className="mt-3 w-full rounded-xl border-2 border-brand-300 bg-white px-4 py-3.5 font-mono text-lg text-slate-900 outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-500/25"
          />

          <p className="mt-5 text-sm font-semibold text-slate-800">¿Qué debes declarar? (según tu RUT)</p>
          <ul className="mt-3 space-y-2">
            {TAXPAYER_PROFILES.map((p) => {
              const on = profiles.includes(p.id);
              return (
                <li key={p.id}>
                  <label className="flex cursor-pointer gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 hover:border-brand-300">
                    <input
                      type="checkbox"
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                      checked={on}
                      onChange={() => toggleProfile(p.id)}
                    />
                    <span>
                      <span className="block text-sm font-semibold text-slate-900">{p.label}</span>
                      <span className="mt-0.5 block text-xs text-slate-500">{p.hint}</span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 rounded-xl border border-slate-100 bg-slate-50 px-4 py-4" aria-live="polite">
            {!result.ok ? (
              <p className="text-sm font-medium text-slate-600">{result.message}</p>
            ) : (
              <>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Último dígito del NIT
                </p>
                <p className="mt-1 font-display text-4xl font-extrabold text-slate-900">
                  {result.lastDigit}
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  Próximos vencimientos:{' '}
                  <strong>{result.upcoming.length}</strong>
                  {result.upcoming[0]
                    ? ` · el más cercano: ${formatDueDateEs(result.upcoming[0].dueDate)}`
                    : ' · no hay pendientes en esta lista'}
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {result.ok && result.upcoming.length > 0 ? (
        <section>
          <h2 className="section-title--ruled">Próximos vencimientos</h2>
          <ul className="mt-4 space-y-3">
            {result.upcoming.map((d) => (
              <li
                key={d.id}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                  {formatDueDateEs(d.dueDate)}
                </p>
                <p className="mt-1 font-display text-base font-bold text-slate-900">{d.tax}</p>
                <p className="text-sm text-slate-600">{d.periodLabel}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {result.ok && result.past.length > 0 ? (
        <details className="rounded-xl border border-slate-200 bg-white">
          <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-slate-800">
            Vencimientos ya pasados en este calendario ({result.past.length})
          </summary>
          <ul className="space-y-2 border-t border-slate-100 px-4 py-3">
            {result.past.map((d) => (
              <li key={d.id} className="text-sm text-slate-600">
                <span className="font-medium text-slate-800">{formatDueDateEs(d.dueDate)}</span>
                {' — '}
                {d.tax}: {d.periodLabel}
              </li>
            ))}
          </ul>
        </details>
      ) : null}

      <p className="text-xs text-slate-500">
        Fuente:{' '}
        <a
          href={CALENDARIO_META.sourceUrl}
          className="font-medium text-brand-700 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {CALENDARIO_META.sourceLabel}
        </a>
        . Revisado {CALENDARIO_META.reviewedAt}. {CALENDARIO_META.decreeNote} Orientativo: confirma
        siempre en DIAN si hubo comunicados o cambios.
      </p>

      <section
        id="alertas"
        className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-slate-900 via-brand-900 to-slate-900 p-5 text-white sm:p-7"
      >
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-amber-200/90">
          Próximamente · App + membresía
        </p>
        <h2 className="mt-2 font-display text-xl font-bold tracking-tight">
          ¿Quieres que te avisemos antes de cada vencimiento?
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-sky-100/90">
          Estamos preparando alertas por WhatsApp/email y una app. La consulta web seguirá gratis;
          las notificaciones serán una membresía económica. Déjanos tu correo para la lista de
          espera.
        </p>
        <form onSubmit={onAlertSubmit} className="mt-5 grid gap-3 sm:grid-cols-2">
          <input
            type="email"
            name="email"
            required
            placeholder="Tu correo"
            className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-sky-200/70 outline-none focus:border-amber-300"
          />
          <input
            type="tel"
            name="whatsapp"
            placeholder="WhatsApp (opcional)"
            className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-sky-200/70 outline-none focus:border-amber-300"
          />
          {/* honeypot */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden
          />
          <label className="flex items-start gap-2 text-xs text-sky-100/90 sm:col-span-2">
            <input type="checkbox" name="consent" required className="mt-0.5" />
            Acepto que Contabilizalo me contacte sobre el lanzamiento de alertas del calendario
            (puedo darme de baja).
          </label>
          <button
            type="submit"
            disabled={alertStatus === 'loading'}
            className="rounded-xl bg-amber-300 px-4 py-3 text-sm font-bold text-slate-900 transition hover:bg-amber-200 disabled:opacity-60 sm:col-span-2 sm:w-fit"
          >
            {alertStatus === 'loading' ? 'Enviando…' : 'Quiero enterarme →'}
          </button>
          {alertMsg ? (
            <p
              className={`text-sm sm:col-span-2 ${
                alertStatus === 'ok' ? 'text-emerald-200' : 'text-amber-100'
              }`}
            >
              {alertMsg}
            </p>
          ) : null}
        </form>
      </section>
    </div>
  );
}
