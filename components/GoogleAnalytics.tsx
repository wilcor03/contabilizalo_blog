'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { isAllowedSiteHost } from '@/lib/canonicalHost';

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

/**
 * Google Analytics 4 (gtag). Solo carga si `NEXT_PUBLIC_GA_MEASUREMENT_ID` está definido (ej. G-XXXXXXXX).
 */
export default function GoogleAnalytics() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setAllowed(isAllowedSiteHost(window.location.hostname));
  }, []);

  if (!GA_ID || !allowed) return null;

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(GA_ID)});
`}
      </Script>
    </>
  );
}
