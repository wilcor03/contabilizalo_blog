# Meta AdSense web — 6 meses

**Ámbito:** solo Google AdSense del **sitio** (contabilizalo.com). **No** incluye AdSense/YouTube.

| Campo | Valor |
| --- | --- |
| Ventana | **2026-12-15 → 2027-06-15** |
| Meta total (base) | **$40** earnings estimados en el semestre |
| Rango aceptable | $35–45 (éxito) · &lt;$28 = revisar plan · &gt;$55 = escenario alto |
| Run-rate objetivo al cierre | **~$8/mes** (vs ~$4/mes en sep–nov 2026) |
| Baseline | Últimos 90d ≈ **$12** (~$0.13/día) · jun–nov 2026 ≈ **$20.5** |

## Hitos de sondeo

| Fecha | Tipo | Qué mirar | Semáforo |
| --- | --- | --- | --- |
| **2026-12-29** | +14d oleadas | GSC Δ watch_paths; AdSense 7d ≠ cliff | Clicks ↑ o estables |
| **2027-01-12** | +28d oleadas | CTR oleada 2; earnings ene (SMMLV) | Mes ene rumbo ≥ $5–6 |
| **2027-01-26** | Mensual | `analyze_adsense_history` + ritual | Acum. desde 15-dic en track |
| **2027-02-09** | Quincenal | Tools UVT en GSC; in-article units | Sin regresión RPM in-article |
| **2027-02-23** | Mensual | Oleada 3 candidatas si hace falta | Run-rate ≥ $6/mes |
| **2027-03-16** | Mitad de meta | Acumulado ~$15–20; renta/topes | Ajustar backlog P0 |
| **2027-03-30** | Quincenal | Renta PN tráfico | |
| **2027-04-13** | Mensual + renta | Plazos declaración | Run-rate ≥ $7–8 |
| **2027-04-27** | Quincenal | Δ vs baseline recovery | |
| **2027-05-18** | Mensual | Mayo suele enfriar; no paniquear | |
| **2027-06-01** | Pre-cierre | Proyección a 15-jun | |
| **2027-06-15** | **Cierre meta** | Total semestre vs $40 | Cumple / no |

Ritual **semanal** (10–15 min, lunes): ver Google Calendar serie *Contabilizalo — ritual métricas*.

## Comandos en cada revisión

```powershell
python scripts/metrics/run_all.py --project contabilizalo --with-adsense --baseline 2026-12-15
python scripts/metrics/ritual.py --write
```

Mensual (hitos “Mensual” / cierre):

```powershell
python scripts/metrics/analyze_adsense_history.py --publish-doc
```

## Calendario

- Definición máquina: [`review-schedule.json`](./review-schedule.json)
- Publicar / actualizar eventos:
  ```powershell
  python scripts/metrics/oauth_setup.py --only calendar
  python scripts/metrics/publish_review_calendar.py --apply
  ```
- Doc API: [`calendar-api.md`](./calendar-api.md)

## Fuentes

- Proyección: historial AdSense web ago-2025→dic-2026 + optimizaciones dic-2026.
- Plan operativo: [`plan-medicion.md`](./plan-medicion.md) · [`backlog-crecimiento.md`](./backlog-crecimiento.md)
