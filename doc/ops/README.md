# Operaciones de medición (Contabilizalo)

- [`plan-medicion.md`](./plan-medicion.md) — **ritual** semanal / quincenal / mensual + KPIs.
- [`meta-adsense-6m.md`](./meta-adsense-6m.md) — **meta $40** AdSense web (6 meses) + hitos.
- [`review-schedule.json`](./review-schedule.json) — fechas máquina → Google Calendar.
- [`calendar-api.md`](./calendar-api.md) — OAuth Calendar + `publish_review_calendar.py`.
- [`yt-packaging-lote1.md`](./yt-packaging-lote1.md) — packaging tops YT + API.
- [`report-youtube-search-terms-latest.md`](./report-youtube-search-terms-latest.md) — base Search terms antes de retitular.
- [`backlog-crecimiento.md`](./backlog-crecimiento.md) — acciones priorizadas (AdSense + calendario + CWV).
- [`metrics-hub.md`](./metrics-hub.md) — hub GSC/GA4/AdSense/YouTube/redes + Looker + `/ops`.
- [`apis-disponibilidad.md`](./apis-disponibilidad.md) — qué APIs se pueden conectar (y con qué fricción).
- [`gsc-ga4-api.md`](./gsc-ga4-api.md) — service account GSC + GA4.
- [`adsense-api.md`](./adsense-api.md) — OAuth AdSense.
- [`youtube-api.md`](./youtube-api.md) — YouTube Data API.
- [`gsc-analisis-mensual.md`](./gsc-analisis-mensual.md) — ritual CSV si no hay API.
- [`SIGUIENTE-OLEADA.md`](./SIGUIENTE-OLEADA.md) — Etapa 2 (pedido de datos).
- [`OLEADA-2.md`](./OLEADA-2.md) — lote actual desde GSC real.
- [`investigacion-competencia-2026-12.md`](./investigacion-competencia-2026-12.md) — competencia, demanda propia y huecos de consulta.
- [`keywords-variantes-2026-12-23.md`](./keywords-variantes-2026-12-23.md) — variantes validadas en Google Colombia sin cookies.
- [`baseline-oleada1.md`](./baseline-oleada1.md) — punto de partida 2026-12-15.
- [`report-adsense-history-2026-12-15.md`](./report-adsense-history-2026-12-15.md) — picos/valles AdSense ~16m.
- [`report-adsense-history-latest.md`](./report-adsense-history-latest.md) — alias del último `--publish-doc`.
- [`crawl-audit-2026-12-15.md`](./crawl-audit-2026-12-15.md) — canónica www/apex + GSC.
- [`cwv-audit-2026-12-15.md`](./cwv-audit-2026-12-15.md) — Core Web Vitals lab.
- [`interactive-backlog-2026-12-15.md`](./interactive-backlog-2026-12-15.md) — tools anti-zero-click.
- Plan vivo: [`../plan-maestro-crecimiento.md`](../plan-maestro-crecimiento.md).

**Comandos:** `python scripts/metrics/run_all.py --with-adsense` · `python scripts/metrics/ritual.py --write` · `python scripts/metrics/analyze_adsense_history.py --publish-doc` · `python scripts/metrics/publish_review_calendar.py --apply` · `python scripts/metrics/keyword_variants.py --all`

UI: `/ops/metricas` (secreto `OPS_DASHBOARD_SECRET`). Snapshots: `tmp/metrics/`.
