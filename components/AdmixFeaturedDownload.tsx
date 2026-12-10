import type { DownloadResource } from '@/lib/sanity';
import { ADMIX_FEATURED } from '@/lib/navLabels';
import { ADMIX_GUIDE_VIDEOS, ADMIX_LANDING_PATH } from '@/lib/admixGuide';
import DownloadButton from '@/components/DownloadButton';
import AdmixHowToModal from '@/components/AdmixHowToModal';

interface AdmixFeaturedDownloadProps {
  file: DownloadResource;
}

/**
 * Bloque destacado de la plantilla ADMIX en /descargas.
 */
export default function AdmixFeaturedDownload({ file }: AdmixFeaturedDownloadProps) {
  const videoCount = ADMIX_GUIDE_VIDEOS.length;

  return (
    <section className="admix-featured mb-10" aria-labelledby="admix-featured-heading">
      <div className="admix-featured__glow" aria-hidden="true" />
      <div className="admix-featured__grid" aria-hidden="true" />

      <div className="admix-featured__inner">
        <div className="admix-featured__copy">
          <p className="admix-featured__eyebrow">
            <span className="admix-featured__dot" aria-hidden="true" />
            Destacado · {ADMIX_FEATURED.brand}
          </p>
          <h2 id="admix-featured-heading" className="admix-featured__title">
            {ADMIX_FEATURED.seoTitle}
          </h2>
          <p className="admix-featured__lead">{ADMIX_FEATURED.description}</p>

          <ul className="admix-featured__chips" aria-label="Incluye">
            <li>Kardex y existencias</li>
            <li>Movimientos</li>
            <li>{videoCount} videos guía</li>
          </ul>

          <div className="admix-featured__actions">
            <DownloadButton
              href={file.fileUrl}
              title={ADMIX_FEATURED.seoTitle}
              linkTitle="Descarga gratis plantilla Excel ADMIX control de inventarios"
              fileType={file.fileType}
              className="admix-featured__cta"
            >
              Descargar ADMIX →
            </DownloadButton>
            <AdmixHowToModal />
            <a href={ADMIX_LANDING_PATH} className="admix-featured__link">
              Ver planes FREE / PRO →
            </a>
            <a
              href={`/categoria/${ADMIX_FEATURED.categorySlug}`}
              className="admix-featured__link"
            >
              Inventarios en Excel
            </a>
          </div>
        </div>

        <aside className="admix-featured__panel" aria-hidden="false">
          <p className="admix-featured__brand">{ADMIX_FEATURED.brand}</p>
          <p className="admix-featured__panel-kicker">Plantilla Excel</p>
          <div className="admix-featured__stats">
            <div>
              <span className="admix-featured__stat-value">{videoCount}</span>
              <span className="admix-featured__stat-label">videos guía</span>
            </div>
            <div>
              <span className="admix-featured__stat-value">Gratis</span>
              <span className="admix-featured__stat-label">descarga</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
