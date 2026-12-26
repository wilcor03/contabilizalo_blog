'use client';

import { useEffect, useState, type ReactNode } from 'react';
import {
  canonicalShareUrl,
  shareMessage,
  trackShare,
  type ShareNetwork,
} from '@/lib/share';

export interface ShareBarProps {
  title: string;
  /** Ruta o URL canónica. Si falta, usa la página actual sin query. */
  url?: string;
  /** Texto del mensaje. Si falta, usa el título. */
  text?: string;
  /** Frase visible del bloque. */
  lead?: string;
  className?: string;
  /** En el modal de descarga solo van WhatsApp y copiar enlace. */
  mode?: 'page' | 'download';
}

const actionClass =
  'inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-brand-300 hover:bg-white hover:text-brand-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2';

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true" fill="currentColor">
      {children}
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <Icon>
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.4-1.41a10 10 0 0 0 4.64 1.18h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2zm5.76 14.13c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.79-4.2-4.93-4.39-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.35.26-.28.57-.35.76-.35h.55c.17 0 .41-.07.64.49.24.58.81 2 .88 2.14.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.3.38-.42.51-.14.14-.28.29-.12.56.16.28.71 1.17 1.53 1.9 1.05.93 1.94 1.22 2.21 1.36.28.14.44.12.6-.07.17-.19.7-.81.89-1.09.19-.28.37-.23.64-.14.26.1 1.66.78 1.95.92.28.14.47.21.54.33.07.12.07.68-.17 1.36z" />
    </Icon>
  );
}

function LinkIcon() {
  return (
    <Icon>
      <path d="M10.6 13.4a3.5 3.5 0 0 1 0-5l2.1-2.1a3.5 3.5 0 1 1 5 5l-1 1-.1.1-1.5-1.5 1-1a1.5 1.5 0 1 0-2.1-2.1l-2.1 2.1a1.5 1.5 0 0 0 0 2.1l.4.4-1.7 1.2zm2.8-2.8a3.5 3.5 0 0 1 0 5l-2.1 2.1a3.5 3.5 0 1 1-5-5l1-1 .1-.1 1.5 1.5-1 1a1.5 1.5 0 1 0 2.1 2.1l2.1-2.1a1.5 1.5 0 0 0 0-2.1l-.4-.4 1.7-1.2z" />
    </Icon>
  );
}

function CheckIcon() {
  return (
    <Icon>
      <path d="M9.2 16.6 4.8 12.2l1.4-1.4 3 3 8-8 1.4 1.4z" />
    </Icon>
  );
}

function ShareIcon() {
  return (
    <Icon>
      <path d="M15.5 4.5a2.5 2.5 0 1 1 .1 3.6L9.8 11a2.6 2.6 0 0 1 0 2l5.8 2.9a2.5 2.5 0 1 1-.7 1.8l-5.9-3a2.5 2.5 0 1 1 0-5.4l5.9-3a2.5 2.5 0 0 1 .6-1.8z" />
    </Icon>
  );
}

/**
 * Bloque visible para enviar la página por WhatsApp o copiar el enlace.
 * En el teléfono, si el navegador lo permite, también abre la hoja del sistema.
 */
export default function ShareBar({
  title,
  url,
  text,
  lead = 'Comparte esta página',
  className = '',
  mode = 'page',
}: ShareBarProps) {
  const [copied, setCopied] = useState(false);
  const [nativeShare, setNativeShare] = useState(false);
  const [shareUrl, setShareUrl] = useState(() => canonicalShareUrl(url));

  const message = shareMessage(title, text);
  const path = (() => {
    try {
      return new URL(shareUrl).pathname;
    } catch {
      return shareUrl;
    }
  })();

  useEffect(() => {
    setShareUrl(canonicalShareUrl(url));
    setNativeShare(mode === 'page' && typeof navigator.share === 'function');
  }, [url, mode]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const mark = (method: ShareNetwork) => {
    trackShare({ method, path });
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      mark('copy');
    } catch {
      const area = document.createElement('textarea');
      area.value = shareUrl;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
      setCopied(true);
      mark('copy');
    }
  };

  const shareNative = async () => {
    try {
      await navigator.share({ title, text: message, url: shareUrl });
      mark('native');
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${message} ${shareUrl}`)}`;

  return (
    <section
      className={`mt-4 rounded-2xl border border-sky-100 bg-sky-50/80 p-4 sm:p-5 ${className}`.trim()}
      aria-label={lead}
    >
      <p className="font-display text-sm font-bold tracking-tight text-slate-900">{lead}</p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <a
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#128C7E] px-4 text-sm font-semibold text-white shadow-sm shadow-emerald-900/10 transition hover:bg-[#0f7669] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 sm:min-w-[11.5rem]"
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => mark('whatsapp')}
        >
          <WhatsAppIcon />
          Enviar por WhatsApp
        </a>
        <button type="button" className={actionClass} onClick={() => void copyLink()}>
          {copied ? <CheckIcon /> : <LinkIcon />}
          {copied ? 'Enlace copiado' : 'Copiar enlace'}
        </button>
        {nativeShare ? (
          <button type="button" className={actionClass} onClick={() => void shareNative()}>
            <ShareIcon />
            Más opciones
          </button>
        ) : null}
      </div>
    </section>
  );
}
