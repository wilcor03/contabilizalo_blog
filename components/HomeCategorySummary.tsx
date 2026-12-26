import { ADMIX_LANDING_PATH } from '@/lib/admixGuide';
import { CONTABILIDAD_BASICA_COURSE_PATH } from '@/lib/contabilidadBasicaCourse';
import { EXCEL_MAP_PATH } from '@/lib/excelCourses';
import { NOMINA_LABORAL_COURSE_PATH } from '@/lib/nominaLaboralCourse';

const paths = [
  {
    href: '#cursos-gratis',
    title: 'Estudiar',
    text: 'Cursos gratis de contabilidad, nómina y Excel, con clases en orden.',
  },
  {
    href: '/consultas',
    title: 'Resolver una consulta',
    text: 'Salario mínimo, UVT, TRM, renta y los plazos que vencen.',
  },
  {
    href: '/descargas',
    title: 'Descargar una plantilla',
    text: 'Formatos de nómina, caja, retención e inventarios para abrir en Excel.',
  },
] as const;

const courses = [
  {
    href: CONTABILIDAD_BASICA_COURSE_PATH,
    title: 'Contabilidad, Excel y tributaria',
    text: 'Del registro y los soportes al cierre, con clases y ejemplos.',
  },
  {
    href: NOMINA_LABORAL_COURSE_PATH,
    title: 'Nómina y laboral',
    text: 'Contrato, salario, prestaciones, aportes y retención, con las cifras del año.',
  },
  {
    href: EXCEL_MAP_PATH,
    title: 'Excel',
    text: 'Cursos de Excel básico, avanzado e inventarios, más guías de funciones.',
  },
] as const;

const templates = [
  {
    href: '/formato-nomina-excel-gratis-colombia',
    title: 'Nómina en Excel',
    text: 'Liquidación mensual o quincenal, con aportes y provisiones.',
  },
  {
    href: '/formato-recibo-de-caja-excel-gratis',
    title: 'Recibo de caja',
    text: 'Comprobante de ingreso con consecutivo, tercero y forma de pago.',
  },
  {
    href: '/tabla-retencion-en-la-fuente-excel',
    title: 'Tabla de retención',
    text: 'Excel con UVT, bases y tarifas para calcular la retención.',
  },
  {
    href: ADMIX_LANDING_PATH,
    title: 'ADMIX inventarios',
    text: 'Kardex, entradas, salidas e informe. La versión FREE se descarga gratis.',
  },
] as const;

const tools = [
  {
    href: '/herramientas/digito-verificacion-nit',
    title: 'Dígito de verificación del NIT',
    text: 'Calcula el dígito de la casilla 6 del RUT.',
  },
  {
    href: '/herramientas/convertidor-uvt',
    title: 'Convertir UVT a pesos',
    text: 'Pasa UVT a pesos. La declaración de 2027 usa la UVT 2026.',
  },
  {
    href: '/herramientas/calendario-tributario',
    title: 'Calendario DIAN',
    text: 'Retención, IVA y renta según el NIT.',
  },
  {
    href: '/herramientas/puc',
    title: 'PUC online',
    text: 'Busca una cuenta por código o por nombre.',
  },
] as const;

function CardGrid({
  items,
}: {
  items: readonly { href: string; title: string; text: string }[];
}) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:border-sky-200 hover:shadow-md"
          >
            <span className="font-display text-base font-bold text-slate-900">{item.title}</span>
            <span className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Tres entradas del home: estudiar, consultar o descargar. */
export function HomePaths() {
  return (
    <section className="mb-12" aria-labelledby="home-paths-heading">
      <h2 id="home-paths-heading" className="home-section-title">
        Qué vienes a hacer
      </h2>
      <div className="mt-5">
        <CardGrid items={paths} />
      </div>
    </section>
  );
}

/**
 * Cursos, plantillas y herramientas del home.
 */
export default function HomeCategorySummary() {
  return (
    <>
      <section id="cursos-gratis" className="mb-12 scroll-mt-24" aria-labelledby="home-courses-heading">
        <h2 id="home-courses-heading" className="home-section-title">
          Cursos gratis
        </h2>
        <p className="mt-2 mb-5 max-w-2xl text-sm text-slate-600 sm:text-base">
          Entra por el tema y sigue las clases en orden.
        </p>
        <CardGrid items={courses} />
      </section>

      <section className="mb-12" aria-labelledby="home-templates-heading">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="home-templates-heading" className="home-section-title">
              Plantillas para usar hoy
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Formatos de trabajo. Un Excel de práctica no reemplaza la factura electrónica ni el
              envío a la DIAN.
            </p>
          </div>
          <a href="/descargas" className="text-sm font-semibold text-brand-700 hover:underline">
            Ver todas las descargas →
          </a>
        </div>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {templates.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:border-sky-200 hover:shadow-md"
              >
                <span className="font-display text-base font-bold text-slate-900">{item.title}</span>
                <span className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-12" aria-labelledby="home-tools-heading">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="home-tools-heading" className="home-section-title">
            Herramientas rápidas
          </h2>
          <a href="/herramientas" className="text-sm font-semibold text-brand-700 hover:underline">
            Todas las herramientas →
          </a>
        </div>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:border-sky-200 hover:shadow-md"
              >
                <span className="text-sm font-semibold text-slate-900">{item.title}</span>
                <span className="mt-1 text-sm leading-relaxed text-slate-600">{item.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
