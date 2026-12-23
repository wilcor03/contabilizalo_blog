'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { isAllowedSiteHost } from '@/lib/canonicalHost';

const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();

/** Carga AdSense solo en contabilizalo.com o en desarrollo local. */
export default function AdSenseScript() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setAllowed(isAllowedSiteHost(window.location.hostname));
  }, []);

  if (!ADSENSE_CLIENT || !allowed) return null;

  return (
    <Script
      id="adsense-adsbygoogle"
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(ADSENSE_CLIENT)}`}
      crossOrigin="anonymous"
    />
  );
}
