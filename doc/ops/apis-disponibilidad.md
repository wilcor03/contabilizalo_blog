# Disponibilidad de APIs / informes dinámicos (Contabilizalo)

Verificación práctica: qué se puede conectar al Metrics Hub o a Looker Studio, y con qué fricción.

| Fuente | ¿API / informe dinámico? | Auth | Looker Studio | Script en repo | Fricción | Requisito clave |
| --- | --- | --- | --- | --- | --- | --- |
| **GSC** | Sí | Service account | Sí (conector nativo) | Sí (`pull_gsc.py`) | Baja | Añadir SA como usuario en la propiedad |
| **Google Analytics (GA4)** | Sí | Service account Visor | Sí | Sí (`pull_ga4.py`) | Baja | Property ID numérico + Visor al SA |
| **Google AdSense** | Sí | OAuth **usuario** (no SA) | Sí (conector) | Sí (`pull_adsense.py`) | Media | Login dueño AdSense + refresh token |
| **YouTube** | Sí (2 niveles) | API key (Data) / OAuth (Analytics) | Sí (YouTube Analytics) | Parcial (`pull_youtube.py` Data) | Baja–media | Canal propio; Analytics = OAuth |
| **Facebook** | Sí (Graph + Page Insights) | App Meta + System User | No nativo fiable | Sí (`facebook_publish.py`) | Media | Página + app Business + token System User; doc [`facebook-api.md`](./facebook-api.md) |
| **Instagram** | Sí (Insights) | App Meta + OAuth | No nativo fiable | No aún | Alta | Cuenta **Professional** (Business/Creator); no personal |
| **TikTok** | Limitado | App TikTok + OAuth + review | No nativo | No aún | Muy alta | Display API tras aprobación; no es “analytics de negocio” completo |

## Detalle por plataforma

### GSC — listo para hub
Search Analytics API: consultas, páginas, CTR, posición. Ideal para oleadas SEO.  
Doc: [`gsc-ga4-api.md`](./gsc-ga4-api.md).

### GA4 — listo para hub
Data API: sesiones, usuarios, rutas, país. Cruza con GSC para ver tráfico útil.  
Mismo setup SA. Measurement ID del sitio (`G-…`) ≠ Property ID de la API.

### AdSense — viable
Management API v2: earnings estimados, impresiones, clics.  
**No** service account para publishers normales → OAuth una vez.  
Alternativa cero código: conector AdSense en Looker Studio.  
Doc: [`adsense-api.md`](./adsense-api.md).

### YouTube — viable en dos pasos
1. **Data API** (API key): lista de vídeos, vistas públicas → ya hay script.  
2. **Analytics API** (OAuth): CTR miniatura, retención, fuentes de tráfico → Looker o script futuro.  
Doc: [`youtube-api.md`](./youtube-api.md).

### Facebook — publicación lista (System User)
Page feed vía Graph API + System User (`contabilizalo-api` / app Contabilizalo Publisher).  
Doc: [`facebook-api.md`](./facebook-api.md). Script: `python scripts/metrics/facebook_publish.py`.

**Atajo sin API:** UTM en links (`utm_source=facebook`) medidos en GA4.

### Instagram — posible si es Professional
Insights solo en cuentas Business/Creator (no personales).  
App Meta + permisos `instagram_*` / `instagram_business_*`.  
&lt;100 followers: métricas incompletas.  
**Atajo:** UTM `utm_source=instagram` → GA4.

### TikTok — el más difícil
Display API: perfil + lista de vídeos del usuario que autorizó la app (OAuth).  
Requiere Login Kit + aprobación de producto; las guidelines suelen rechazar apps “solo uso personal”.  
Analytics demográficos / serie temporal de negocio: no es el Display API básico.  
**Atajo recomendado ahora:** UTM `utm_source=tiktok` → GA4 + export manual de TikTok Analytics si hace falta.

## Resumen para Contabilizalo

| Prioridad | Fuentes | Motivo |
| --- | --- | --- |
| **1 — Conectar ya** | GSC, GA4 | Directo al SEO/AdSense del sitio; SA ya documentado |
| **2 — Enseguida** | AdSense, YouTube | Dinero + embudo vídeo; OAuth / Looker |
| **3 — Después** | Facebook, Instagram | Solo si hay Page + IG Professional y tiempo para Meta App |
| **4 — Diferir API** | TikTok | Usar UTM + GA4; API solo si el embudo TikTok justifica la review |

Hub: [`metrics-hub.md`](./metrics-hub.md).
