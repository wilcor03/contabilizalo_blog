# Plan de medición continuo — Contabilizalo

Objetivo: **decidir qué editar / publicar con datos**, no con intuición.  
Complementa Looker (gráficas vivas) con el hub del repo (acción).

**Docs hermanos:** [`meta-adsense-6m.md`](./meta-adsense-6m.md) (meta $40) · [`backlog-crecimiento.md`](./backlog-crecimiento.md) · [`metrics-hub.md`](./metrics-hub.md) · [`calendar-api.md`](./calendar-api.md)

## KPIs (norte)

| KPI | Fuente | Señal buena | Señal mala |
| --- | --- | --- | --- |
| Clicks orgánicos (28d) | GSC | ↑ vs baseline oleada | ↓ >15% sin cliff de crawl |
| CTR páginas watch | GSC | ↑ tras title/lead | Imp ↑ y CTR plano |
| Sesiones / vistas | GA4 | estable o ↑ | caída alineada a cliffs AdSense |
| Earnings est. (7d / 28d) | AdSense | ↑ o estable tras erosión | cliff ≤ −30% vs MA28 |
| In-article RPM | AdSense units | sigue #1 en 90d | cae bajo sidebar sin causa |
| CLS / LCP campo | GSC Experiencia | “Buena” URL/grupo | “Mala” → diferir ads, no quitar in-article a ciegas |

Latencia GSC: **2–3 días**. Efecto de un cambio de contenido: mirar a **+14 / +28 días**.

## Ritmo

### Semanal (10–15 min)

```powershell
python scripts/metrics/run_all.py --project contabilizalo --with-adsense
python scripts/metrics/ritual.py --project contabilizalo --write
```

1. Abrir `tmp/metrics/contabilizalo/<fecha>/ritual.md` + `report.md`.
2. Looker: clics GSC, sesiones, earnings 7d.
3. Si `ritual` marca ✗ frescura o fuentes → re-pull; no inventar oleada sin snapshot.

### Quincenal post-oleada (15–20 min)

```powershell
python scripts/metrics/run_all.py --label YYYY-MM-DD --with-adsense --baseline 2026-12-15
```

1. Δ en `watch_paths` (oleada 1/2 + tools UVT).
2. Si CTR/clicks no se mueven a +28d → siguiente lote, no reescribir la misma URL otra vez.

### Mensual (30–45 min)

```powershell
python scripts/metrics/analyze_adsense_history.py --project contabilizalo --publish-doc
python scripts/metrics/run_all.py --with-adsense --with-youtube
python scripts/metrics/ritual.py --write
```

1. Actualizar [`backlog-crecimiento.md`](./backlog-crecimiento.md) (marcar Hecho / Mover).
2. Elegir **5–10 URLs** del `report.md` → nueva oleada (`OLEADA-N.md`).
3. Revisar ventana estacional del mes (SMMLV / renta / UVT).
4. GSC → Experiencia → CWV (campo). PSI lab solo como diagnóstico.
5. Cliffs AdSense: cruzar con cobertura GSC / uptime (¿tráfico 0 o solo RPM?).

## Decisiones automáticas (reglas)

| Si ves… | Entonces… |
| --- | --- |
| Imp altas + CTR &lt; 3% | Oleada title/H1/lead/FAQ (misma URL) |
| Posición 8–20 + Imp decentes | Idem + enlaces internos |
| Earnings ↓ y PV ≈ 0 | Priorizar crawl/canónica/indexación, no ads |
| Earnings ↓ y PV estable | Revisar Auto Ads / unidades; no matar in-article |
| Tool nueva &lt;28d | Solo vigilar; no juzgar SEO aún |
| CLS campo malo | Reservar altura / diferir ads under-fold (ver CWV audit) |

## Comandos de referencia

| Acción | Comando |
| --- | --- |
| Pull + informe + dashboard | `python scripts/metrics/run_all.py --with-adsense` |
| Solo checklist ritual | `python scripts/metrics/ritual.py --write` |
| Historia picos/valles + doc | `python scripts/metrics/analyze_adsense_history.py --publish-doc` |
| Panel local | `/ops/metricas` (con `OPS_DASHBOARD_SECRET`) |
| Baseline oleada 2 | label en `scripts/metrics/projects/contabilizalo.json` → `baselines.oleada2` |

## Baseline actual

| Nombre | Label snapshot | Uso |
| --- | --- | --- |
| oleada1 / oleada2 | `2026-12-15` | Δ CTR/clicks post-overlays |
| recovery | `2026-12-15-recovery` | Post canónica apex + tools UVT |

Al abrir una oleada 3: crea label `YYYY-MM-DD-oleada3`, anótalo en el JSON del proyecto y en `OLEADA-3.md`.
