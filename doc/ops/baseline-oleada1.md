# Baseline oleada 1 — 2026-12-15

Fecha de cambios SEO (5 URLs informe IA + canónica apex). Usar como referencia al medir efecto.

## URLs

1. `/rangos-en-excel-filas-y-columnas`
2. `/como-registrar-una-devolucion-en-entrada-en-kardex`
3. `/26-como-contabilizar-un-prestamo-a-un-empleado`
4. `/30-reembolso-de-caja-menor-y-su-contabilizacion`
5. `/43-todo-sobre-contabilizacion-y-pago-de-la-seguridad-social-y-operadores-de-pila`

También: middleware `www` → apex + `NEXT_PUBLIC_SITE_URL=https://contabilizalo.com`.

## Cómo fijar el baseline

Cuando el service account esté listo ([`gsc-ga4-api.md`](./gsc-ga4-api.md)):

```powershell
pip install -r scripts/requirements-metrics.txt
python scripts/metrics/run_all.py --label 2026-12-15
```

Eso crea `tmp/metrics/2026-12-15/` (GSC ~28 días hasta hoy−3).

## Cómo medir efecto después

```powershell
python scripts/metrics/run_all.py --baseline 2026-12-15
```

El `report.md` del snapshot nuevo incluye la tabla **Oleada 1 — seguimiento** con Δ clicks / CTR / posición.

Recomendado: primer control a **+14 días** y otro a **+28 días** (latencia GSC).
