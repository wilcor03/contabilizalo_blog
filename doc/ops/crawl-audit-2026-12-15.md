# Auditoría de rastreo — 2026-12-15

## Hallazgos

| Chequeo | Estado | Detalle |
| --- | --- | --- |
| Apex `contabilizalo.com` | 308 → www | Vercel: `contabilizalo.com -> www.contabilizalo.com (308)` |
| www | 200 OK | Sirve el sitio |
| `robots.txt` | OK / mismatch | `Host: contabilizalo.com` + sitemap apex, pero el host vivo es www |
| `sitemap.xml` | URLs apex | Incluye `/valor-uvt-colombia`, herramientas, posts |
| GSC páginas 90d | **Split** | **188 URLs www** vs **92 apex** (duplicación / señal dividida) |

## Sample HTTP (live)

- `GET /` apex → 308 Location www
- `GET /` www → 200
- Sitemap y robots declaran canónica apex (alineado al objetivo, no al redirect actual)

## GSC — alto potencial / mal CTR (90d)

Prioridad (impresiones altas + CTR bajo o pos 8–20):

1. `/contabilizacion-de-gastos-por-publicidad-y-propaganda` — 3267 imp, CTR 0.18%
2. `/8-contabilizacion-gastos-del-registro-mercantil` — 2229 imp, CTR 0.18%
3. `/33-como-se-contabilizan-los-sobrantes-en-caja` — 2016 imp, CTR 0.25%
4. `/como-se-contabiliza-el-pago-del-ica-Imp-Industria-y-comercio` — 1516 imp, CTR 0.46%
5. `/rangos-en-excel-filas-y-columnas` — 1489 imp, CTR 0.07% (oleada 1)
6. `/sumarsiconjunto-sumar-con-multiples-condiciones-en-excel` — 1310 imp, CTR 0.53%
7. `/9-contabilizacion-de-gastos-pagados-por-anticipado` — 820 imp, CTR 0.24%
8. `/formato-recibo-de-caja-menor` — 5698 imp, CTR 4.88%, pos 8.7 (ya convierte; reforzar descarga)

Evitar optimizar como artículo: `/uploads/files/...xls` (activo legacy).

## Correlación AdSense (cliff)

Semanas **2026-W21…W23** ≈ $0 y ~0 PV → ventana fuerte de caída (candidato outage).  
Tendencia 90d tempranos vs tardíos: earnings −74%, CTR proxy −35% → erosión AI + cliffs.

## Acción canónica — HECHO 2026-12-15

Con `VERCEL_TOKEN` en `.env.local` + `scripts/fix-vercel-apex-canonical.mjs`:

- `contabilizalo.com` → **200** (primario)
- `www.contabilizalo.com` → **301** → `https://contabilizalo.com/`
- Env Production: `FORCE_APEX_REDIRECT=1` + redeploy (middleware respaldo)

**GSC sitemap (2026-12-15):**
- Reenviado vía API: `python scripts/metrics/submit_sitemap.py`
- Feed: `https://contabilizalo.com/sitemap.xml` (pending, 0 errors)
- Eliminado sitemap legacy `http://www.contabilizalo.com/sitemap/xml` (2016)

OAuth: scope GSC `webmasters` (escritura). Reauth: `python scripts/metrics/oauth_setup.py --only gsc`
