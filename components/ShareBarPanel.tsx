'use client';

import { useEffect, useId, useState, type ReactNode } from 'react';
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
  /** Frase visible encima de los botones. */
  lead?: string;
  className?: string;
}

const actionClass =
  'inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2';

function Icon({ children, className = 'h-3.5 w-3.5' }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true" fill="currentColor">
      {children}
    </svg>
  );
}

function Mark({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span className={`inline-flex h-6 w-6 items-center justify-center rounded-md ${className}`}>
      {children}
    </span>
  );
}

function WhatsAppIcon() {
  return (
    <Icon className="h-4 w-4">
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.4-1.41a10 10 0 0 0 4.64 1.18h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2zm5.76 14.13c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.79-4.2-4.93-4.39-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.35.26-.28.57-.35.76-.35h.55c.17 0 .41-.07.64.49.24.58.81 2 .88 2.14.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.3.38-.42.51-.14.14-.28.29-.12.56.16.28.71 1.17 1.53 1.9 1.05.93 1.94 1.22 2.21 1.36.28.14.44.12.6-.07.17-.19.7-.81.89-1.09.19-.28.37-.23.64-.14.26.1 1.66.78 1.95.92.28.14.47.21.54.33.07.12.07.68-.17 1.36z" />
    </Icon>
  );
}

function FacebookIcon() {
  return (
    <Icon>
      <path d="M13.6 21v-7.1h2.4l.36-2.78h-2.76V9.35c0-.8.22-1.35 1.38-1.35h1.47V5.52c-.25-.03-1.13-.11-2.15-.11-2.13 0-3.58 1.3-3.58 3.68v2.03H8.4V13.9h2.32V21h2.88z" />
    </Icon>
  );
}

function LinkIcon() {
  return (
    <Icon className="h-4 w-4">
      <path d="M10.6 13.4a3.5 3.5 0 0 1 0-5l2.1-2.1a3.5 3.5 0 1 1 5 5l-1 1-.1.1-1.5-1.5 1-1a1.5 1.5 0 1 0-2.1-2.1l-2.1 2.1a1.5 1.5 0 0 0 0 2.1l.4.4-1.7 1.2zm2.8-2.8a3.5 3.5 0 0 1 0 5l-2.1 2.1a3.5 3.5 0 1 1-5-5l1-1 .1-.1 1.5 1.5-1 1a1.5 1.5 0 1 0 2.1 2.1l2.1-2.1a1.5 1.5 0 0 0 0-2.1l-.4-.4 1.7-1.2z" />
    </Icon>
  );
}

function CheckIcon() {
  return (
    <Icon className="h-4 w-4">
      <path d="M9.2 16.6 4.8 12.2l1.4-1.4 3 3 8-8 1.4 1.4z" />
    </Icon>
  );
}

function MailIcon() {
  return (
    <Icon className="h-4 w-4">
      <path d="M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5v-11zm1.7.3 6.3 4.4 6.3-4.4H5.7zM18 9.1l-5.5 3.8a1 1 0 0 1-1.1 0L6 9.1V17h12V9.1z" />
    </Icon>
  );
}

function ShareIcon() {
  return (
    <Icon className="h-4 w-4">
      <path d="M15.5 4.5a2.5 2.5 0 1 1 .1 3.6L9.8 11a2.6 2.6 0 0 1 0 2l5.8 2.9a2.5 2.5 0 1 1-.7 1.8l-5.9-3a2.5 2.5 0 1 1 0-5.4l5.9-3a2.5 2.5 0 0 1 .6-1.8z" />
    </Icon>
  );
}

function TelegramIcon() {
  return (
    <Icon>
      <path d="M20.6 4.5 3.8 10.9c-1.1.4-1.1 1.1-.2 1.4l4.3 1.3 1.6 5c.2.6.1.8.7.8.5 0 .7-.2 1-.5l2.3-2.2 4.5 3.3c.8.5 1.4.2 1.6-.8l2.9-13.6c.3-1.2-.4-1.7-1.3-1.1zM9.3 13.5l8.4-5.3c.4-.3.8-.1.5.2l-6.9 6.2-.3 2.8-1.7-3.9z" />
    </Icon>
  );
}

function LinkedInIcon() {
  return (
    <Icon>
      <path d="M6.2 9.1H3.8V20h2.4V9.1zM5 4.2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM20.2 20h-2.4v-5.5c0-1.5-.5-2.5-1.8-2.5-1 0-1.5.7-1.8 1.3-.1.2-.1.6-.1.9V20h-2.4s0-9.7 0-10.9h2.4v1.5c.4-.7 1.3-1.7 3.2-1.7 2.3 0 4 1.5 4 4.8V20z" />
    </Icon>
  );
}

function XIcon() {
  return (
    <Icon>
      <path d="M4.2 4h4l3.9 5.3L16.6 4H19.6l-6 6.9L19.8 20h-4l-4.3-5.8L7.4 20H4.4l6.4-7.4L4.2 4z" />
    </Icon>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`h-4 w-4 text-slate-500 transition ${open ? 'rotate-180' : ''}`}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M5 7.5 10 12.5 15 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ShareBarPanel({
  title,
  url,
  text,
  lead = 'Comparte esta página',
  className = '',
}: ShareBarProps) {
  const moreId = useId();
  const [copied, setCopied] = useState(false);
  const [nativeShare, setNativeShare] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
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
    setNativeShare(typeof navigator.share === 'function');
  }, [url]);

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
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
  const emailHref = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${message}\n\n${shareUrl}`)}`;
  const telegramHref = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(message)}`;
  const linkedinHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
  const xHref = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(message)}`;

  const copyButton = (visibility: string) => (
    <button type="button" className={`${actionClass} ${visibility}`} onClick={() => void copyLink()}>
      {copied ? <CheckIcon /> : <LinkIcon />}
      {copied ? 'Enlace copiado' : 'Copiar enlace'}
    </button>
  );

  return (
    <section
      className={`mt-6 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:p-5 ${className}`.trim()}
      aria-label="Compartir"
    >
      <p className="font-display text-sm font-bold tracking-tight text-slate-900">{lead}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {nativeShare ? (
          <button
            type="button"
            className={`${actionClass} md:hidden`}
            onClick={() => void shareNative()}
          >
            <ShareIcon />
            Compartir
          </button>
        ) : null}

        <a
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#128C7E] px-3.5 text-sm font-semibold text-white shadow-sm shadow-emerald-900/10 transition hover:bg-[#0f7669] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => mark('whatsapp')}
        >
          <WhatsAppIcon />
          Enviar por WhatsApp
        </a>

        <a
          className={`${actionClass} hidden md:inline-flex`}
          href={facebookHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => mark('facebook')}
        >
          <Mark className="bg-[#1877F2] text-white">
            <FacebookIcon />
          </Mark>
          Facebook
        </a>
        {copyButton('hidden md:inline-flex')}
        <a
          className={`${actionClass} hidden md:inline-flex`}
          href={emailHref}
          onClick={() => mark('email')}
        >
          <MailIcon />
          Correo
        </a>

        <button
          type="button"
          className={actionClass}
          aria-expanded={moreOpen}
          aria-controls={moreId}
          onClick={() => setMoreOpen((open) => !open)}
        >
          {moreOpen ? 'Cerrar' : 'Más'}
          <ChevronIcon open={moreOpen} />
        </button>
      </div>

      {moreOpen ? (
        <div id={moreId} className="mt-3 border-t border-slate-100 pt-3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
            Otras opciones
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <a
              className={`${actionClass} md:hidden`}
              href={facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => mark('facebook')}
            >
              <Mark className="bg-[#1877F2] text-white">
                <FacebookIcon />
              </Mark>
              Facebook
            </a>
            {copyButton('md:hidden')}
            <a
              className={`${actionClass} md:hidden`}
              href={emailHref}
              onClick={() => mark('email')}
            >
              <MailIcon />
              Correo
            </a>
            <a
              className={actionClass}
              href={telegramHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => mark('telegram')}
            >
              <Mark className="bg-[#229ED9] text-white">
                <TelegramIcon />
              </Mark>
              Telegram
            </a>
            <a
              className={actionClass}
              href={linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => mark('linkedin')}
            >
              <Mark className="bg-[#0A66C2] text-white">
                <LinkedInIcon />
              </Mark>
              LinkedIn
            </a>
            <a
              className={actionClass}
              href={xHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Compartir en X"
              onClick={() => mark('x')}
            >
              <Mark className="bg-slate-900 text-white">
                <XIcon />
              </Mark>
              X
            </a>
          </div>
        </div>
      ) : null}
    </section>
  );
}
