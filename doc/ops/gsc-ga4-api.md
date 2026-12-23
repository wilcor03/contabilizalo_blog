# API GSC + GA4 — hub multi-proyecto

Parte del [Metrics Hub](./metrics-hub.md). El núcleo es **agnóstico**: un mismo GCP (`dashboard-controller-back`) y un service account pueden leer varios sitios. Cada sitio es un **perfil** JSON.

## Modelo

```text
scripts/metrics/projects/
  _template.json          ← copia para un sitio nuevo
  contabilizalo.json      ← perfil Contabilizalo
  otro-cliente.json       ← futuro

tmp/metrics/
  contabilizalo/2026-12-15/...
  otro-cliente/2026-12-20/...
```

```powershell
python scripts/metrics/run_all.py --project contabilizalo
python scripts/metrics/run_all.py --project otro-cliente
```

## Setup único en GCP (compartido)

1. Proyecto GCP (ya: `dashboard-controller-back`).
2. Biblioteca → habilitar:
   - **Google Search Console API**
   - **Google Analytics Data API** (no la “Google Analytics API” antigua)

### Modo recomendado ahora: OAuth (tu usuario)

Si GA4/GSC rechazan el service account (“correo no coincide con ninguna cuenta de Google”), es un **retraso conocido** de Google. No hace falta esperar: usa tu usuario (ya eres propietario).

1. GCP → **Pantalla de consentimiento OAuth** → External → publica en modo prueba → añade tu Gmail como **usuario de prueba**.
2. **Credenciales → Crear credenciales → ID de cliente de OAuth → Aplicación de escritorio**.
3. Descarga el JSON → guárdalo como `secrets/metrics-oauth-client.json` (carpeta `secrets/` en el repo; está en `.gitignore`).
4. En PowerShell:
   ```powershell
   pip install -r scripts/requirements-metrics.txt
   python scripts/metrics/oauth_setup.py
   ```
   Scope GSC: `webmasters` (lectura **y** escritura: sitemaps). Si el token era solo `.readonly`, reautoriza:
   ```powershell
   python scripts/metrics/oauth_setup.py --only gsc
   ```
5. Se abre el navegador → autoriza → se guarda `secrets/metrics-oauth-token.json`.
6. Pull:
   ```powershell
   python scripts/metrics/run_all.py --project contabilizalo --label 2026-12-15
   ```
7. Reenviar sitemap (canónica apex):
   ```powershell
   python scripts/metrics/submit_sitemap.py --project contabilizalo
   ```

`METRICS_AUTH=auto` (default): si existe el token OAuth, lo usa. El SA queda para cuando Google lo acepte.

### Modo service account (cuando Google ya acepte el email)

3. IAM → Cuenta de servicio → `metrics-reader` (o similar).
4. Clave JSON → ruta en `METRICS_SA_KEY_PATH`.
5. Copia el email `…@….iam.gserviceaccount.com`
6. Añádelo en GSC (Restringido) y GA4 (Visor). Si falla, espera horas o usa OAuth arriba.
7. `METRICS_AUTH=sa` para forzar SA.

## Por cada sitio / marca

### A. Search Console
1. Propiedad del sitio → Usuarios → añade el email del SA → **Restringido**.
2. Anota `gsc_site_url`:
   - Dominio: `sc-domain:ejemplo.com`
   - URL: `https://ejemplo.com/`

### B. GA4
1. Admin → acceso a la propiedad → SA como **Visor**.
2. Property settings → **Property ID** (números).

### C. Perfil en el repo
Copia `_template.json` → `scripts/metrics/projects/<id>.json` y rellena `gsc_site_url`, `ga4_property_id`, `watch_paths` (opcional).

### D. Env compartido (`.env.local`)

```env
METRICS_SA_KEY_PATH=C:\Users\USUARIO\secrets\dashboard-metrics.json
METRICS_PROJECT=contabilizalo
```

Overrides opcionales por proyecto: `METRICS_CONTABILIZALO_GA4_PROPERTY_ID`, etc.

## Primer pull (Contabilizalo)

```powershell
pip install -r scripts/requirements-metrics.txt
python scripts/metrics/run_all.py --project contabilizalo --label 2026-12-15
```

Salida: `tmp/metrics/contabilizalo/2026-12-15/` (`report.md`, `dashboard.html`).

## UI futura

Los perfiles + snapshots por `project_id` permiten una interfaz de análisis multi-sitio más adelante (`/ops` u otra app). De momento: **solo datos** + HTML/Markdown local.
