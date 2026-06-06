'use client';

import { useEffect, useRef } from 'react';

interface AdSenseProps {
  adSlot: string;
  adFormat?: 'auto' | 'rectangle' | 'vertical' | 'horizontal';
  fullWidthResponsive?: boolean;
  className?: string;
}

const adSenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

/** Carga el script global de AdSense una sola vez (sin `next/script` → evita `data-nscript` y avisos de Google). */
let scriptLoadPromise: Promise<void> | null = null;

function loadAdsByGoogleScript(client: string): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();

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
 * Unidad de anuncio. El `push` solo corre en el cliente tras montar el `<ins>`.
 * Sin `next/script` en el init para no inyectar atributos que AdSense rechaza.
 */
export default function AdSense({
  adSlot,
  adFormat = 'auto',
  fullWidthResponsive = true,
  className = '',
}: AdSenseProps) {
  const insRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    if (!adSenseClient || !insRef.current) return;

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
          // Slot inválido o ancho insuficiente: no romper la página
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [adSlot, adFormat, fullWidthResponsive]);

  if (!adSenseClient) {
    return null;
  }

  return (
    <ins
      ref={insRef}
      className={`adsbygoogle ${className}`.trim()}
      style={{ display: 'block' }}
      data-ad-client={adSenseClient}
      data-ad-slot={adSlot}
      data-ad-format={adFormat}
      data-full-width-responsive={fullWidthResponsive ? 'true' : 'false'}
    />
  );
}

/** Clases del contenedor banner (único string → evita desajuste SSR/hidratación). */
const AD_BANNER_WRAPPER_CLASS = 'ad-slot my-8 w-full min-w-0';

/**
 * Bloque horizontal en flujo de lectura. `auto` + responsive se adapta mejor a anchos ~200–400px que `horizontal`.
 */
export function AdSenseBanner({ adSlot }: { adSlot: string }) {
  return (
    <div className={AD_BANNER_WRAPPER_CLASS} aria-label="Publicidad">
      <AdSense adSlot={adSlot} adFormat="auto" fullWidthResponsive className="w-full max-w-2xl mx-auto" />
    </div>
  );
}

export function AdSenseSidebar({ adSlot }: { adSlot: string }) {
  return (
    <aside className="w-full min-w-0" aria-label="Publicidad">
      <AdSense adSlot={adSlot} adFormat="rectangle" className="w-full" />
    </aside>
  );
}
