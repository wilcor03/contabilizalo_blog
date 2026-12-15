# Plan maestro Contabilizalo — SEO, tráfico y AdSense

Plan vivo de crecimiento de la marca **Contabilizalo**: tráfico de calidad, SEO e ingresos AdSense primero; YouTube y redes después.  
**Canónica:** `https://contabilizalo.com` (apex). `www` redirige al apex.

**Última actualización:** 2026-12-15.

## Principios

- Una URL canónica por intención de búsqueda; variantes de query en FAQ/H2 (evitar doorways / thin content — [Google Spam policies](https://developers.google.com/search/docs/essentials/spam-policies), [Helpful content](https://developers.google.com/search/blog/2022/08/helpful-content-update)).
- AdSense: sesiones útiles + estructura (H2, párrafos, CTA descarga) + CLS estable (slots con `min-height` ~250px).
- Decisiones con métricas: GSC, GA4, CWV, PageSpeed.
- Web = hub; YouTube/redes = embudo al hub, descargas, herramientas y ADMIX.
- Cifras normativas: ver [`checklist-cambio-de-ano.md`](./checklist-cambio-de-ano.md).

```mermaid
flowchart LR
  metrics[GSC_GA_CWV]
  site[Sitio_SEO_AdSense]
  content[Contenido_hub_FAQ]
  yt[YouTube]
  social[IG_FB_TikTok]
  metrics --> site --> content
  content --> yt
  content --> social
  yt --> site
  social --> site
```

## Etapas

| Orden | Etapa | Estado |
| --- | --- | --- |
| 1 | **Etapa 1** — Técnico SEO + quick wins CTR | Hecho (oleada 1 + middleware) |
| 2 | **Etapa 0** — Ritual de medición continuo | [`plan-medicion.md`](./ops/plan-medicion.md) + `ritual.py` |
| 3 | **Etapa 2** — Oleadas de contenido existente (GSC Consultas) | Oleada 2 en curso (6 URLs) |
| 4 | **Etapa 3** — Contenido nuevo / herramientas (sin clones) | Backlog `doc/herramientas/` |
| 5 | **Etapa 4–5** — YouTube + IG/FB/TikTok | Spike APIs / IA vídeo |

### Etapa 0 — Medición (Metrics Hub)

- **Ritual operativo:** [`doc/ops/plan-medicion.md`](./ops/plan-medicion.md) (semanal / +14d / mensual).
- **Meta 6m AdSense web:** [`doc/ops/meta-adsense-6m.md`](./ops/meta-adsense-6m.md) ($40) + Calendar [`calendar-api.md`](./ops/calendar-api.md).
- **Backlog de acción:** [`doc/ops/backlog-crecimiento.md`](./ops/backlog-crecimiento.md) (desde picos AdSense + calendario).
- Visión APIs: [`doc/ops/metrics-hub.md`](./ops/metrics-hub.md) (Looker + `/ops` + scripts).
- GSC+GA4 SA: [`doc/ops/gsc-ga4-api.md`](./ops/gsc-ga4-api.md) → `run_all.py` → `tmp/metrics/` + `dashboard.html` + `ritual.md`.
- AdSense OAuth: [`doc/ops/adsense-api.md`](./ops/adsense-api.md) · historia: `analyze_adsense_history.py --publish-doc`.
- YouTube: [`doc/ops/youtube-api.md`](./ops/youtube-api.md).
- Redes: UTM → GA4 primero; APIs Meta/TikTok en Etapa 5.
- Baseline oleada 1: [`doc/ops/baseline-oleada1.md`](./ops/baseline-oleada1.md).
- CWV: lab OK en home; campo GSC manda; no matar in-article por lab local.

### Etapa 1 — Técnico + AdSense

1. Redirect 301 `www` → apex ([`middleware.ts`](../middleware.ts)).
2. `NEXT_PUBLIC_SITE_URL=https://contabilizalo.com`.
3. Quick wins informe IA (alta impresión / bajo CTR) — misma URL, mejor lead/FAQ/CTA.

### Etapa 2 — Contenido existente

Oleadas de 5–10 URLs (impresiones altas, posición 8–20 o CTR bajo): respuesta arriba, FAQ, enlaces internos, checklist de año.

### Etapa 3 — Contenido nuevo

Nueva URL solo si cambia el ángulo o el activo. Hubs pocket + FAQ para long-tail. Ideación: Trends, PAA, SERP, norma DIAN + huecos vs GSC.

### Etapa 4 — YouTube

Inventario + YouTube Data API; plantilla título/descripción con link canónico; spike motores IA (guion aquí; voz/vídeo CapCut/Descript/HeyGen/etc.).

### Etapa 5 — Redes

Calendario editorial; borradores en repo; Meta/TikTok o Buffer; UTM; aprobación humana las primeras semanas.

## Oleada 1 (2026-12-15)

| Ítem | Acción |
| --- | --- |
| Canónica | Middleware www → apex |
| Contenido | 5 URLs del informe IA Generativa |
| Ops | Ritual GSC documentado |
| Siguiente | Export **Consultas** Search (web) 90 días → Etapa 2 |

### URLs oleada 1

1. `/rangos-en-excel-filas-y-columnas`
2. `/como-registrar-una-devolucion-en-entrada-en-kardex`
3. `/26-como-contabilizar-un-prestamo-a-un-empleado`
4. `/30-reembolso-de-caja-menor-y-su-contabilizacion`
5. `/43-todo-sobre-contabilizacion-y-pago-de-la-seguridad-social-y-operadores-de-pila`

Nota: `/descarga-gratis-plantilla-excel-avanzada-control-inventario` → `/admix` (redirect). Alinear YouTube/citas con `/admix`.

## Referencias

- [`checklist-cambio-de-ano.md`](./checklist-cambio-de-ano.md)
- [`herramientas/BACKLOG.md`](./herramientas/BACKLOG.md)
- [`adsense.md`](./adsense.md)
- [`formatos/pendientes.md`](./formatos/pendientes.md)
