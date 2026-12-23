# YouTube Data API

## Setup (recomendado: mismo OAuth)

1. GCP → Biblioteca → habilitar **YouTube Data API v3**
2. Auth Platform → **Acceso a los datos** → añadir:
   `https://www.googleapis.com/auth/youtube.readonly`
3. Reautorizar:
   ```powershell
   python scripts/metrics/oauth_setup.py
   ```
4. Pull (detecta el canal de la cuenta):
   ```powershell
   python scripts/metrics/pull_youtube.py --project contabilizalo --label 2026-12-15
   ```

## Alternativa API key

`YOUTUBE_API_KEY` + `youtube_channel_id` en el perfil JSON (sin OAuth YouTube).

## Analytics + ingresos (RPM / estimatedRevenue)

1. GCP → habilitar **YouTube Analytics API**  
   https://console.developers.google.com/apis/api/youtubeanalytics.googleapis.com/overview
2. Consent → scopes:
   - `yt-analytics.readonly`
   - `yt-analytics-monetary.readonly` (ingresos)
3. Autorizar con la cuenta **dueña del canal**:
   ```powershell
   python scripts/metrics/oauth_setup.py --only youtube-analytics
   ```
4. Pull 90d + informe:
   ```powershell
   python scripts/metrics/pull_youtube_analytics.py --project contabilizalo --days 90 --publish-doc
   ```

Salida: `tmp/metrics/.../report-youtube-analytics.md` y `doc/ops/report-youtube-analytics-latest.md`.

## Contenido ↔ sitio

Cada vídeo nuevo → URL apex `https://contabilizalo.com/...` (no www; inventarios → `/admix`).
