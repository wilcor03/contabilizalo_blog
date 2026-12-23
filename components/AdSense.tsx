'use client';

import { useEffect, useRef } from 'react';
import { isAllowedSiteHost } from '@/lib/canonicalHost';

export type AdSenseLayout = 'display' | 'in-article' | 'multiplex' | 'sidebar';

interface AdSenseProps {
  adSlot: string;
  /** display: banner responsive; in-article: fluid nativo; multiplex: autorelaxed; sidebar: display responsive en columna estrecha */
  layout?: AdSenseLayout;
  className?: string;
}

const adSenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

/** Carga el script global de AdSense una sola vez */
let scriptLoadPromise: Promise<void> | null = null;

function loadAdsByGoogleScript(client: string): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (!isAllowedSiteHost(window.location.hostname)) return Promise.resolve();

  if (document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')) {
    return Promise.resolve();
  }

  if (!scriptLoadPromise) {
    scriptLoadPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
      script.crossOrigin = 'anonymous';
      script.onload = () => resolve();
      script.onerror = () => {
        scriptLoadPromise = null;
        reject(new Error('No se pudo cargar el script de AdSense'));
      };
      document.head.appendChild(script);
    });
  }

  return scriptLoadPromise;
}

/**
 * Unidad de anuncio. Un `push` por `<ins>` montado.
 * @see https://support.google.com/adsense/answer/9274522 (In-article)
 * @see https://support.google.com/adsense/answer/9189566 (Multiplex / autorelaxed)
 */
export default function AdSense({ adSlot, layout = 'display', className = '' }: AdSenseProps) {
  const insRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    if (!adSenseClient || !insRef.current) return;
    if (!isAllowedSiteHost(window.location.hostname)) return;

    let cancelled = false;
    let didPush = false;

    loadAdsByGoogleScript(adSenseClient)
      .then(() => {
        if (cancelled || !insRef.current || didPush) return;
        try {
          const w = window as Window & { adsbygoogle?: Record<string, unknown>[] };
          w.adsbygoogle = w.adsbygoogle || [];
          w.adsbygoogle.push({});
          didPush = true;
        } catch {
          // Slot inválido o contenedor estrecho
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [adSlot, layout]);

  if (!adSenseClient) {
    return null;
  }

  const baseClass = `adsbygoogle ${className}`.trim();

  if (layout === 'in-article') {
    return (
      <ins
        ref={insRef}
        className={baseClass}
        style={{ display: 'block', textAlign: 'center' }}
        data-ad-client={adSenseClient}
        data-ad-slot={adSlot}
        data-ad-layout="in-article"
        data-ad-format="fluid"
      />
    );
  }

  if (layout === 'multiplex') {
    return (
      <ins
        ref={insRef}
        className={baseClass}
        style={{ display: 'block' }}
        data-ad-client={adSenseClient}
        data-ad-slot={adSlot}
        data-ad-format="autorelaxed"
      />
    );
  }

  if (layout === 'sidebar') {
    /* Misma firma que la unidad “display” en columna lateral (p. ej. NEW_blog-sidebar-display). */
    return (
      <ins
        ref={insRef}
        className={baseClass}
        style={{ display: 'block' }}
        data-ad-client={adSenseClient}
        data-ad-slot={adSlot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    );
  }

  return (
    <ins
      ref={insRef}
      className={baseClass}
      style={{ display: 'block' }}
      data-ad-client={adSenseClient}
      data-ad-slot={adSlot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}

const AD_BANNER_WRAPPER_CLASS = 'ad-slot my-8 w-full min-w-0';

/** Display responsive en flujo de lectura (home, categoría, entre bloques). */
export function AdSenseBanner({ adSlot }: { adSlot: string }) {
  return (
    <div
      className={AD_BANNER_WRAPPER_CLASS}
      aria-label="Publicidad"
      style={{ minHeight: 250 }}
    >
      <AdSense adSlot={adSlot} layout="display" className="w-full max-w-3xl mx-auto" />
    </div>
  );
}

/** In-article: integración con el texto (recomendado tras varios párrafos). */
export function AdSenseInArticle({ adSlot }: { adSlot: string }) {
  return (
    <div
      className="ad-slot--inline my-8 w-full min-w-0 max-w-3xl mx-auto"
      aria-label="Publicidad"
      style={{ minHeight: 250 }}
    >
      <AdSense adSlot={adSlot} layout="in-article" className="w-full" />
    </div>
  );
}

/** Multiplex: fin de lectura / grid nativo (AdSense). */
export function AdSenseMultiplex({ adSlot }: { adSlot: string }) {
  return (
    <div
      className={AD_BANNER_WRAPPER_CLASS}
      aria-label="Publicidad"
      style={{ minHeight: 250 }}
    >
      <AdSense adSlot={adSlot} layout="multiplex" className="w-full max-w-3xl mx-auto" />
    </div>
  );
}

/** Sidebar desktop: display responsive en columna ~300px; sticky vía el padre en la página. */
export function AdSenseSidebar({ adSlot }: { adSlot: string }) {
  return (
    <div
      className="ad-slot ad-slot--sidebar my-6 w-full min-w-0"
      aria-label="Publicidad"
      style={{ minHeight: 250 }}
    >
      <AdSense adSlot={adSlot} layout="sidebar" className="w-full" />
    </div>
  );
}
