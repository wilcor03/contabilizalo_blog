# Metrics Hub Contabilizalo — seguimiento continuo

Objetivo: **una capa de medición multi-proyecto** (SEO, AdSense, YouTube, redes) — no atada solo a Contabilizalo. Cada sitio es un perfil en `scripts/metrics/projects/*.json`. Contabilizalo es el primero; la UI de análisis agnóstica puede venir después sobre los mismos snapshots.

Hay **dos capas** que se complementan:

| Capa | Para qué | Dónde |
| --- | --- | --- |
| **A — Looker Studio (vivo)** | Gráficas diarias GSC / GA4 / AdSense / YouTube | Google, en tu cuenta |
| **B — Hub Contabilizalo (acción)** | Baselines, oleadas, CTR bajo, Δ post-cambio, checklist | Repo: scripts + `/ops/metricas` |

Looker no prioriza “qué artículo editar mañana”. El hub del repo sí.

## Mapa de APIs (auth real)

Tabla completa y priorización: [`apis-disponibilidad.md`](./apis-disponibilidad.md).

| Fuente | ¿API? | Auth | Notas |
| --- | --- | --- | --- |
| **Search Console** | Sí | Service account (lectura) | Ya: `scripts/metrics/pull_gsc.py` |
| **GA4** | Sí | Service account Visor | Ya: `scripts/metrics/pull_ga4.py` |
| **AdSense** | Sí (Management API v2) | **OAuth usuario** (no service account) | Ingresos; también Looker |
| **YouTube** | Sí (Data + Analytics) | API key / OAuth Analytics | Data script listo; Analytics vía Looker/OAuth |
| **Meta (IG/FB)** | Sí (Graph) | App Meta + OAuth (+ review si aplica) | IG = Professional; atajo UTM→GA4 |
| **TikTok** | Limitado | App + OAuth + review difícil | Preferir UTM→GA4 |
| **PageSpeed / CWV** | Sí / GSC | API key o CSV | Opcional en informe mensual |

Regla: **secretos solo en máquina local / CI privado**. El front público no llama a AdSense ni GSC.

## Fases de implementación

### Fase 1 — Medición web (ahora)

1. Setup SA: [`gsc-ga4-api.md`](./gsc-ga4-api.md).
2. `python scripts/metrics/run_all.py --label 2026-12-15` (baseline oleada 1).
3. Abrir `tmp/metrics/<fecha>/dashboard.html` o `/ops/metricas` en local.
4. Conectar **Looker Studio** a GSC + GA4 (conectores nativos, 30–60 min).

### Fase 2 — Dinero (AdSense)

1. GCP: activar **AdSense Management API**.
2. OAuth “Desktop / Installed app” → un login → guardar `adsense-token.json` en `secrets/`.
3. `python scripts/metrics/pull_adsense.py` → earnings por día / URL si el reporte lo permite.
4. Añadir scorecard AdSense en Looker + en el dashboard local.

### Fase 3 — YouTube

1. YouTube Data API (canal Contabilizalo / ADMIX).
2. Inventario vídeos + links canónicos al hub (evitar URLs pre-redirect).
3. YouTube Analytics API (OAuth) para CTR / retención cuando haga falta.
4. Cada vídeo nuevo → URL apex del sitio.

### Fase 4 — Redes

1. Primero medir con **UTM** (`utm_source=instagram|facebook|tiktok`) en GA4 (ya en plan maestro Etapa 5).
2. Luego APIs Meta/TikTok o Buffer/Later para programar; el hub solo muestra embudo GA4 + top posts.

## Interfaz `/ops/metricas`

- Ruta **no enlazada** en el menú público.
- Protegida con cookie + `OPS_DASHBOARD_SECRET` (middleware).
- En **local**: lee el último snapshot de `tmp/metrics/` vía API.
- En **Vercel**: muestra guía + enlace a Looker / último `report.md` si subes un resumen sanitizado (opcional); **no** embebe claves.

## Ritual semanal / mensual

Detalle y KPIs: [`plan-medicion.md`](./plan-medicion.md). Acciones: [`backlog-crecimiento.md`](./backlog-crecimiento.md).

| Ritmo | Acción |
| --- | --- |
| Semanal (10–15 min) | `run_all.py --with-adsense` → `ritual.md` + Looker |
| Quincenal post-oleada | `run_all.py --baseline 2026-12-15` → Δ `watch_paths` |
| Mensual | `analyze_adsense_history.py --publish-doc` + oleada 5–10 URLs + ventana estacional |

```powershell
python scripts/metrics/run_all.py --project contabilizalo --with-adsense
python scripts/metrics/ritual.py --project contabilizalo --write
```

## Seguridad

- `secrets/`, tokens OAuth y JSON SA → gitignored.
- No subir `tmp/metrics/` con datos sensibles a GitHub público.
- `/ops/*` sin indexar (`noindex`) y con secreto fuerte.

## Siguiente paso práctico (tú)

1. Completar SA GSC+GA4 ([`gsc-ga4-api.md`](./gsc-ga4-api.md)).
2. Crear un informe Looker Studio vacío y conectar Search Console + GA4.
3. Cuando quieras AdSense en el hub: avisar y hacemos el flujo OAuth de un solo uso.
