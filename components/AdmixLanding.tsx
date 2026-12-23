import DownloadButton from '@/components/DownloadButton';
import AdmixHowToModal from '@/components/AdmixHowToModal';
import AdmixProWaitlistForm from '@/components/AdmixProWaitlistForm';
import {
  ADMIX_COURSE,
  ADMIX_FREE_FEATURES,
  ADMIX_GUIDE_VIDEOS,
  ADMIX_PRO_FEATURES,
} from '@/lib/admixGuide';
import { ADMIX_FEATURED } from '@/lib/navLabels';
import type { DownloadResource } from '@/lib/sanity';
import type { DownloadVersionOption } from '@/components/DownloadButton';

interface AdmixLandingProps {
  file: DownloadResource;
  versions?: DownloadVersionOption[];
}

/**
 * Landing de producto ADMIX: FREE (descarga) vs PRO (próximamente).
 */
export default function AdmixLanding({ file, versions }: AdmixLandingProps) {
  return (
    <div className="admix-landing">
      <section className="admix-landing__hero" aria-labelledby="admix-hero-heading">
        <div className="admix-landing__hero-glow" aria-hidden="true" />
        <div className="admix-landing__hero-grid" aria-hidden="true" />
        <div className="container-blog relative z-[1] py-14 sm:py-20">
          <p className="admix-landing__eyebrow">
            <span className="admix-landing__dot" aria-hidden="true" />
            Contabilizalo · Plantilla Excel
          </p>
          <h1 id="admix-hero-heading" className="admix-landing__brand">
            {ADMIX_FEATURED.brand}
          </h1>
          <p className="admix-landing__tagline">
            Control de inventarios en Excel: kardex, movimientos e informe — gratis hoy; PRO en camino.
          </p>
          <p className="admix-landing__lead">
            ADMIX FREE 2.0.0 te deja practicar y operar un inventario valorizado con promedio ponderado.
            Compara con PRO y descarga la versión gratuita cuando quieras.
          </p>
          <div className="admix-landing__hero-actions">
            <DownloadButton
              href={file.fileUrl}
              title={ADMIX_FEATURED.seoTitle}
              linkTitle="Descarga gratis plantilla Excel ADMIX control de inventarios"
              fileType={file.fileType}
              className="admix-landing__cta-primary"
              versions={versions}
            >
              Descargar ADMIX FREE →
            </DownloadButton>
            <AdmixHowToModal />
            <a href={`#planes`} className="admix-landing__cta-ghost">
              Comparar FREE y PRO
            </a>
          </div>
          <p className="admix-landing__lead mt-4">
            La guía del formato está en{' '}
            <a
              href={`/${ADMIX_FEATURED.downloadPostSlug}`}
              className="font-semibold underline-offset-2 hover:underline"
            >
              Plantilla ADMIX control de inventarios en Excel
            </a>
            .{' '}
            <a href="/descargas" className="font-medium underline-offset-2 hover:underline">
              Ver todos los formatos
            </a>
            .
          </p>
        </div>
      </section>

      <section className="container-blog py-12 sm:py-16" aria-labelledby="admix-free-heading">
        <p className="eyebrow mb-3">Versión gratuita</p>
        <h2 id="admix-free-heading" className="page-title text-2xl sm:text-3xl">
          Qué puedes hacer con ADMIX FREE
        </h2>
        <p className="mt-3 max-w-2xl text-slate-600">
          Pensada para el curso de inventarios, talleres y negocios que necesitan un kardex serio sin
          suscripción.
        </p>
        <ul className="admix-landing__feature-grid mt-8">
          {ADMIX_FREE_FEATURES.map((item) => (
            <li key={item} className="admix-landing__feature">
              <span className="admix-landing__check" aria-hidden="true">
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="planes"
        className="border-y border-slate-200/80 bg-slate-50/80 py-12 sm:py-16"
        aria-labelledby="admix-plans-heading"
      >
        <div className="container-blog">
          <p className="eyebrow mb-3">Planes</p>
          <h2 id="admix-plans-heading" className="page-title text-2xl sm:text-3xl">
            FREE ahora · PRO próximamente
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Misma base de inventarios; PRO sumará cartera, más capacidad y una interfaz pensada para uso
            diario intensivo.
          </p>

          <div className="admix-landing__plans mt-10">
            <article className="admix-landing__plan admix-landing__plan--free">
              <header>
                <p className="admix-landing__plan-badge">Disponible</p>
                <h3 className="admix-landing__plan-title">ADMIX FREE</h3>
                <p className="admix-landing__plan-price">
                  $0 <span>descarga</span>
                </p>
                <p className="admix-landing__plan-desc">
                  Inventarios, kardex e informe con promedio ponderado. Ideal para aprender y operar en
                  pequeño.
                </p>
              </header>
              <ul className="admix-landing__plan-list">
                {ADMIX_FREE_FEATURES.slice(0, 6).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <DownloadButton
                href={file.fileUrl}
                title={ADMIX_FEATURED.seoTitle}
                linkTitle="Descarga gratis plantilla Excel ADMIX control de inventarios"
                fileType={file.fileType}
                className="admix-landing__plan-cta"
                versions={versions}
              >
                Descargar FREE →
              </DownloadButton>
            </article>

            <article className="admix-landing__plan admix-landing__plan--pro">
              <header>
                <p className="admix-landing__plan-badge admix-landing__plan-badge--soon">Próximamente</p>
                <h3 className="admix-landing__plan-title">ADMIX PRO</h3>
                <p className="admix-landing__plan-price admix-landing__plan-price--muted">
                  Pronto <span>aviso en el sitio</span>
                </p>
                <p className="admix-landing__plan-desc">
                  Extiende ADMIX hacia cartera y operación contable ligera, con más registros y reportes.
                </p>
              </header>
              <ul className="admix-landing__plan-list">
                {ADMIX_PRO_FEATURES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a href="#lista-pro" className="admix-landing__plan-cta admix-landing__plan-cta--pro-wait">
                Avísame del lanzamiento →
              </a>
            </article>
          </div>
        </div>
      </section>

      <AdmixProWaitlistForm />

      <section className="container-blog py-12 sm:py-16" aria-labelledby="admix-videos-heading">
        <p className="eyebrow mb-3">Guía en video</p>
        <h2 id="admix-videos-heading" className="page-title text-2xl sm:text-3xl">
          Cómo manejar la plantilla
        </h2>
        <p className="mt-3 max-w-2xl text-slate-600">
          Los mismos enlaces que encuentras dentro de ADMIX. Ábrelos aquí o desde el botón «Cómo
          utilizar» en descargas.
        </p>
        <ol className="mt-8 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {ADMIX_GUIDE_VIDEOS.map((v, i) => (
            <li key={v.youtubeUrl}>
              <a
                href={v.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-4 px-4 py-4 transition hover:bg-sky-50/80 sm:px-5"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xs font-bold text-brand-800">
                  {i + 1}
                </span>
                <span>
                  <span className="font-display font-semibold text-slate-900">{v.title}</span>
                  <span className="mt-0.5 block text-sm text-slate-500">{v.description}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-blog pb-16 sm:pb-20" aria-labelledby="admix-course-heading">
        <div className="overflow-hidden rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-6 sm:p-8">
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-800">
            Complemento recomendado
          </p>
          <h2 id="admix-course-heading" className="mt-2 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
            {ADMIX_COURSE.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {ADMIX_COURSE.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={`/categoria/${ADMIX_COURSE.categorySlug}`}
              className="inline-flex items-center rounded-xl bg-emerald-700 px-4 py-2.5 font-display text-sm font-bold text-white transition hover:bg-emerald-800"
            >
              Ver curso en el sitio →
            </a>
            <a
              href={ADMIX_COURSE.playlistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-xl border border-emerald-300 bg-white px-4 py-2.5 font-display text-sm font-semibold text-emerald-900 transition hover:border-emerald-500"
            >
              Playlist en YouTube
            </a>
          </div>
        </div>
        <p className="mt-8 text-sm text-slate-500">
          ADMIX es una plantilla educativa y operativa en Excel. No reemplaza software de facturación
          electrónica DIAN ni un ERP completo. Revisa siempre tus políticas internas y la normativa
          aplicable.
        </p>
      </section>
    </div>
  );
}
