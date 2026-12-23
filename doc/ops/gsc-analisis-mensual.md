# Ritual mensual — Google Search Console

Objetivo: priorizar SEO y AdSense con **métricas reales**, sin fabricar URLs clon.

**Preferido (API):** [`gsc-ga4-api.md`](./gsc-ga4-api.md) → `python scripts/metrics/run_all.py` → `tmp/metrics/`.

**Fallback manual:** carpeta `tmp/gsc/` (gitignored).

## Cada mes (día fijo, p. ej. día 1)

### Con API

```powershell
python scripts/metrics/run_all.py --baseline 2026-12-15
```

Revisa `tmp/metrics/<fecha>/report.md` o pásalo al chat.

### Sin API (CSV)

1. Entra a [Google Search Console](https://search.google.com/search-console) → propiedad Contabilizalo.
2. **Rendimiento** → últimos **28 días** y/o **3 meses**.
3. Exporta CSV/Excel:
   - **Consultas** → `tmp/gsc/YYYY-MM-consultas.csv`
   - **Páginas** → `tmp/gsc/YYYY-MM-paginas.csv`
   - Opcional: **Funciones de IA generativa** → `tmp/gsc/YYYY-MM-ai-features.xlsx`
4. Opcional: Core Web Vitals → `tmp/gsc/YYYY-MM-cwv.zip`
5. En el chat de Cursor: *«Analiza tmp/gsc/YYYY-MM-*.csv y propone oleada de optimización»*.

## Qué mirar (checklist)

| Señal | Acción típica |
| --- | --- |
| Impresiones altas + CTR bajo | Mejorar title, meta, H1, lead AIO, FAQ en **la misma URL** |
| Posición media 8–20 | Ampliar respuesta, tablas, enlaces internos |
| Varias URLs misma query | Consolidar (canonical / redirect / unificar contenido) |
| Query sin página buena | Etapa 3: hub nuevo o sección FAQ (no 5 clones) |
| www vs apex en el export | Verificar middleware 301 + `NEXT_PUBLIC_SITE_URL` en Vercel |
| CWV CLS | Revisar ads / imágenes ([`doc/adsense.md`](../adsense.md)) |

## Separar usos de GSC

| Informe | Sirve para |
| --- | --- |
| Consultas / Páginas (Search web) | Optimizar y priorizar **contenido existente**; detectar huecos |
| IA generativa | CTR de citas/AI Overviews; mejorar snippets y respuesta arriba |
| Solo GSC | **No** alcanza para inventar todo el contenido nuevo → Trends, PAA, norma, competencia |

## Tras el análisis

1. Anotar oleada (5–10 URLs) en [`doc/plan-maestro-crecimiento.md`](../plan-maestro-crecimiento.md).
2. Implementar en Agent mode.
3. No activar Auto-optimización agresiva de AdSense si CLS sigue en “necesitan mejora”.

## Siguiente dato pedido (Etapa 2)

Export **Consultas** de búsqueda web (no solo IA), 90 días, a `tmp/gsc/` para priorizar la siguiente oleada de contenido.
