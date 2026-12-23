# Oleada 2 — desde GSC real (2026-12-15)

Fuente: `tmp/metrics/contabilizalo/2026-12-15/report.md` + refresh 90d en `2026-12-15-recovery/`.

**Estado:** overlays SEO en [`lib/gscWaveOverlays.ts`](../../lib/gscWaveOverlays.ts) aplicados en render (`app/[slug]/page.tsx`) + `posts.json` local. Sin `SANITY_API_TOKEN` de escritura; cuando haya token: `node scripts/push-wave2-to-sanity.mjs`.

## Criterio
Alta impresión + CTR bajo o posición 8–20, **misma URL** (sin doorways). Prioridad AdSense: páginas con tráfico útil.

## URLs a optimizar (lote)

| # | Path | Imp. | CTR | Nota |
| --- | --- | --- | --- | --- |
| 1 | `/contabilizacion-de-gastos-por-publicidad-y-propaganda` | 1565 | 0.26% | Title/lead/FAQ |
| 2 | `/33-como-se-contabilizan-los-sobrantes-en-caja` | 1110 | 0.27% | Idem |
| 3 | `/sumarsiconjunto-sumar-con-multiples-condiciones-en-excel` | 1044 | 0.48% | Excel + CTA herramientas |
| 4 | `/8-contabilizacion-gastos-del-registro-mercantil` | 1002 | 0% | Title/lead urgente |
| 5 | `/como-liquidar-y-diligenciar-el-formulario-300-de-iva-paso-a-paso` | 1012 | 1.48% | Pos ~9; reforzar respuesta |
| 6 | `/9-contabilizacion-de-gastos-pagados-por-anticipado` | 537 | 0.19% | Idem |

**Ya en oleada 1** (solo medir, no re-editar ahora): préstamo empleado, reembolso caja, rangos Excel, kardex devolución, PILA.

**No tocar como “artículo”:** URLs `/uploads/files/...xls` (activo viejo); preferir redirect/hub descargas aparte.

## Suite APIs (paralelo)
1. Habilitar **AdSense Management API** + **YouTube Data API v3**
2. Consent → scopes `adsense.readonly` + `youtube.readonly`
3. `python scripts/metrics/oauth_setup.py` (reautoriza suite)
4. `python scripts/metrics/run_all.py --project contabilizalo --with-adsense --with-youtube`

FB/IG/TikTok: UTM → GA4 (sin API por ahora).
