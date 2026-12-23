import type { Metadata } from 'next';
import CourseCatalog from '@/components/CourseCatalog';
import { AdSenseBanner } from '@/components/AdSense';
import { adsenseSlots } from '@/lib/adsenseSlots';
import {
  COURSES_LANDING_DESCRIPTION,
  COURSES_LANDING_TITLE,
  coursesLandingJsonLd,
} from '@/lib/courseJsonLd';
import { COURSES_LANDING_PATH } from '@/lib/udemyCourses';
import { getSiteUrl } from '@/lib/siteUrl';

const canonical = `${getSiteUrl()}${COURSES_LANDING_PATH}`;

export const metadata: Metadata = {
  title: COURSES_LANDING_TITLE,
  description: COURSES_LANDING_DESCRIPTION,
  keywords: [
    'cursos profesionales udemy',
    'cursos de contabilidad udemy',
    'curso contabilidad excel',
    'curso excel udemy',
    'curso power pivot gratis',
    'cursos de excel en udemy',
  ],
  alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: {
    title: `${COURSES_LANDING_TITLE} | Contabilizalo.com`,
    description: COURSES_LANDING_DESCRIPTION,
    type: 'website',
    locale: 'es_CO',
    url: canonical,
    images: [{ url: '/cursos/landing-cursos.jpg', width: 1600, height: 900, alt: COURSES_LANDING_TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: COURSES_LANDING_TITLE,
    description: COURSES_LANDING_DESCRIPTION,
    images: ['/cursos/landing-cursos.jpg'],
  },
};

export default function CoursesLandingPage() {
  const slot = adsenseSlots.categoryEnd();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(coursesLandingJsonLd()) }}
      />
      <CourseCatalog />
      {slot ? (
        <div className="container-blog pb-12">
          <AdSenseBanner adSlot={slot} />
        </div>
      ) : null}
    </>
  );
}
