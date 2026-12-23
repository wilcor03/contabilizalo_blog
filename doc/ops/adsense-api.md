# AdSense Management API

Usa el **mismo** OAuth Desktop (`metrics-desktop`) que GSC/GA4.

## Setup (cuenta AdSense distinta de GSC/GA4)

Si AdSense está en **otro Gmail** que YouTube/GSC, usa un token **aparte** (no pises el de métricas):

1. GCP → Biblioteca → habilitar **AdSense Management API**
2. Consent → scope `adsense.readonly` (ya)
3. Autorizar **solo** AdSense con la cuenta publisher:
   ```powershell
   python scripts/metrics/oauth_setup.py --only adsense
   ```
   → guarda `secrets/adsense-token.json`
4. Pull:
   ```powershell
   python scripts/metrics/pull_adsense.py --project contabilizalo --label 2026-12-15
   ```

El token de GSC/GA4/YouTube (`metrics-oauth-token.json`) no se toca.
