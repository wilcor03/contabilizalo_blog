'use client';

import {
  useCallback,
  useId,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { formatTrmRate } from '@/lib/trm';

export interface TrmChartPoint {
  date: string;
  value: number;
}

interface TrmTrendChartProps {
  /** Puntos en orden cronológico (más antiguo → más reciente). */
  points: TrmChartPoint[];
  className?: string;
}

const W = 640;
const H = 220;
const PAD_L = 52;
const PAD_R = 16;
const PAD_T = 16;
const PAD_B = 36;

function shortDay(isoDay: string): string {
  if (!isoDay) return '';
  const d = new Date(`${isoDay}T12:00:00`);
  if (Number.isNaN(d.getTime())) return isoDay.slice(5);
  return d.toLocaleDateString('es-CO', { day: 'numeric', month: 'short' });
}

function fullDay(isoDay: string): string {
  if (!isoDay) return '—';
  const d = new Date(`${isoDay}T12:00:00`);
  if (Number.isNaN(d.getTime())) return isoDay;
  return d.toLocaleDateString('es-CO', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Gráfico SVG de tendencia TRM con tooltip al pasar el mouse / tocar.
 */
export default function TrmTrendChart({ points, className = '' }: TrmTrendChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const gradientId = useId().replace(/:/g, '');
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const plot = useMemo(() => {
    if (points.length < 2) return null;

    const plotW = W - PAD_L - PAD_R;
    const plotH = H - PAD_T - PAD_B;
    const values = points.map((p) => p.value);
    const minV = Math.min(...values);
    const maxV = Math.max(...values);
    const span = Math.max(maxV - minV, 1);
    const yMin = minV - span * 0.08;
    const yMax = maxV + span * 0.08;
    const ySpan = yMax - yMin;

    const coords = points.map((p, i) => {
      const x = PAD_L + (i / (points.length - 1)) * plotW;
      const y = PAD_T + (1 - (p.value - yMin) / ySpan) * plotH;
      return { x, y, ...p };
    });

    const lineD = coords
      .map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(' ');
    const areaD = `${lineD} L${coords[coords.length - 1].x.toFixed(1)} ${(PAD_T + plotH).toFixed(1)} L${coords[0].x.toFixed(1)} ${(PAD_T + plotH).toFixed(1)} Z`;

    const first = points[0];
    const last = points[points.length - 1];
    const periodDelta = last.value - first.value;
    const periodPct = first.value ? (periodDelta / first.value) * 100 : 0;

    return {
      plotW,
      plotH,
      minV,
      maxV,
      yMin,
      yMax,
      ySpan,
      coords,
      lineD,
      areaD,
      first,
      last,
      periodDelta,
      periodPct,
      yTicks: [yMin, (yMin + yMax) / 2, yMax],
      xLabelIdx: [0, Math.floor((points.length - 1) / 2), points.length - 1],
    };
  }, [points]);

  const pickIndex = useCallback(
    (clientX: number) => {
      const svg = svgRef.current;
      if (!svg || !plot) return null;
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0) return null;
      const svgX = ((clientX - rect.left) / rect.width) * W;
      let best = 0;
      let bestDist = Infinity;
      for (let i = 0; i < plot.coords.length; i++) {
        const d = Math.abs(plot.coords[i].x - svgX);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      }
      return best;
    },
    [plot]
  );

  const onPointerMove = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      const idx = pickIndex(e.clientX);
      if (idx != null) setActiveIdx(idx);
    },
    [pickIndex]
  );

  const onPointerLeave = useCallback(() => {
    setActiveIdx(null);
  }, []);

  if (!plot) return null;

  const {
    coords,
    lineD,
    areaD,
    first,
    last,
    periodDelta,
    periodPct,
    minV,
    maxV,
    yMin,
    ySpan,
    yTicks,
    xLabelIdx,
    plotH,
  } = plot;

  const rising = periodDelta > 0;
  const active = activeIdx != null ? coords[activeIdx] : null;
  const tooltipLeftPct = active ? (active.x / W) * 100 : 0;

  return (
    <figure className={className}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <figcaption className="font-display text-base font-semibold text-slate-900">
            Tendencia TRM
          </figcaption>
          <p className="mt-0.5 text-sm text-slate-500">
            {shortDay(first.date)} → {shortDay(last.date)} · {points.length} registros
          </p>
        </div>
        <p className="text-sm text-slate-600">
          En el periodo:{' '}
          <span
            className={
              periodDelta === 0
                ? 'font-semibold text-slate-700'
                : rising
                  ? 'font-semibold text-rose-700'
                  : 'font-semibold text-emerald-700'
            }
          >
            {periodDelta > 0 ? '+' : ''}
            {formatTrmRate(periodDelta)} ({periodPct > 0 ? '+' : ''}
            {periodPct.toFixed(2)}%)
          </span>
        </p>
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-gradient-to-b from-slate-50/80 to-white p-3 sm:p-4">
        <div className="relative min-w-[280px]">
          {active ? (
            <div
              className="pointer-events-none absolute z-10 -translate-x-1/2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-left shadow-md"
              style={{
                left: `${Math.min(Math.max(tooltipLeftPct, 14), 86)}%`,
                top: 4,
              }}
              role="status"
            >
              <p className="text-xs font-medium text-slate-500">{fullDay(active.date)}</p>
              <p className="mt-0.5 font-display text-sm font-bold text-slate-900">
                ${formatTrmRate(active.value)}{' '}
                <span className="text-xs font-semibold text-slate-500">COP</span>
              </p>
            </div>
          ) : (
            <p className="pointer-events-none absolute left-1 top-1 z-10 hidden text-xs text-slate-400 sm:block">
              Pasa el mouse para ver el valor
            </p>
          )}

          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Gráfico interactivo de la TRM desde ${first.date} hasta ${last.date}. Mínimo ${formatTrmRate(minV)}, máximo ${formatTrmRate(maxV)}.`}
            className="h-auto w-full touch-pan-y cursor-crosshair"
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            onPointerDown={onPointerMove}
          >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {yTicks.map((v) => {
            const y = PAD_T + (1 - (v - yMin) / ySpan) * plotH;
            return (
              <g key={v}>
                <line
                  x1={PAD_L}
                  x2={W - PAD_R}
                  y1={y}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeDasharray="4 4"
                />
                <text
                  x={PAD_L - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-400"
                  fontSize="11"
                >
                  {formatTrmRate(v)}
                </text>
              </g>
            );
          })}

          <path d={areaD} fill={`url(#${gradientId})`} />
          <path
            d={lineD}
            fill="none"
            stroke="#0284c7"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Zona interactiva (captura pointer sobre todo el plot) */}
          <rect
            x={PAD_L}
            y={PAD_T}
            width={W - PAD_L - PAD_R}
            height={plotH}
            fill="transparent"
          />

          {active ? (
            <g aria-hidden>
              <line
                x1={active.x}
                x2={active.x}
                y1={PAD_T}
                y2={PAD_T + plotH}
                stroke="#94a3b8"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle
                cx={active.x}
                cy={active.y}
                r="6"
                fill="#0369a1"
                stroke="#fff"
                strokeWidth="2.5"
              />
            </g>
          ) : (
            <circle
              cx={coords[coords.length - 1].x}
              cy={coords[coords.length - 1].y}
              r="4.5"
              fill="#0369a1"
              stroke="#fff"
              strokeWidth="2"
            />
          )}

          {xLabelIdx.map((i) => (
            <text
              key={`x-${i}`}
              x={coords[i].x}
              y={H - 10}
              textAnchor={i === 0 ? 'start' : i === points.length - 1 ? 'end' : 'middle'}
              className="fill-slate-500"
              fontSize="11"
            >
              {shortDay(points[i].date)}
            </text>
          ))}
          </svg>
        </div>
      </div>

      <p className="mt-2 text-xs text-slate-500">
        Máx. ${formatTrmRate(maxV)} · Mín. ${formatTrmRate(minV)} · Fuente: datos.gov.co
      </p>
    </figure>
  );
}
