import {
  AUXILIO_2027,
  SMMLV_2027,
  UVT_2026,
  formatPesos,
} from '@/lib/laborIndicators';
import { formatTrmRate } from '@/lib/trm';

interface HomeIndicatorsStripProps {
  trmValor?: number | null;
}

const consultas = [
  {
    href: '/salario-minimo-2027',
    title: 'Salario mínimo 2027',
    detail: formatPesos(SMMLV_2027),
  },
  {
    href: '/auxilio-transporte-2027',
    title: 'Auxilio de transporte 2027',
    detail: formatPesos(AUXILIO_2027),
  },
  {
    href: '/valor-uvt-colombia',
    title: 'UVT 2026',
    detail: formatPesos(UVT_2026),
  },
  {
    href: '/cesantias-2026-consignacion',
    title: 'Cesantías 2026',
    detail: 'Consignar hasta el 15 de febrero',
  },
  {
    href: '/vencimientos-dian-enero-2027',
    title: 'Vencimientos DIAN',
    detail: 'Enero 2027, por dígito del NIT',
  },
] as const;

/**
 * Consultas de temporada. La TRM llega desde el home cuando hay dato.
 */
export default function HomeIndicatorsStrip({ trmValor }: HomeIndicatorsStripProps) {
  const items = [
    ...consultas.slice(0, 3),
    {
      href: '/trm-dolar-hoy',
      title: 'TRM de hoy',
      detail: trmValor ? `$${formatTrmRate(trmValor)}` : 'Valor oficial del dólar',
    },
    ...consultas.slice(3),
  ];

  return (
    <section className="mb-12" aria-labelledby="home-consultas-heading">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="home-consultas-heading" className="home-section-title">
            Consultas de esta temporada
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Cifras y plazos que se buscan ahora. El mínimo 2027 rige desde el 1 de enero.
          </p>
        </div>
        <a href="/consultas" className="text-sm font-semibold text-brand-700 hover:underline">
          Todas las consultas →
        </a>
      </div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white px-4 py-4 shadow-sm transition hover:border-sky-200 hover:shadow-md"
            >
              <span className="text-sm font-semibold text-slate-900">{item.title}</span>
              <span className="mt-1 text-sm text-slate-600">{item.detail}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
