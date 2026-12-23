# Google Calendar — revisiones Contabilizalo

Publica el cronograma de [`review-schedule.json`](./review-schedule.json) / [`meta-adsense-6m.md`](./meta-adsense-6m.md) en tu calendario personal/trabajo.

## Setup (una vez)

1. GCP (proyecto OAuth Desktop, id `315474030546`):
   - [Habilitar Google Calendar API](https://console.developers.google.com/apis/api/calendar-json.googleapis.com/overview?project=315474030546) → **Enable**
   - Pantalla de consentimiento → scope  
     `https://www.googleapis.com/auth/calendar.events`
2. Autorizar (token **aparte**, no pisa GSC/AdSense):

```powershell
python scripts/metrics/oauth_setup.py --only calendar
```

→ guarda `secrets/calendar-token.json` (**ya hecho** si viste `OK → secrets/calendar-token.json`)

3. Dry-run y publicar:

```powershell
python scripts/metrics/publish_review_calendar.py
python scripts/metrics/publish_review_calendar.py --apply
```

Opciones útiles:

- `--calendar primary` (default) u otro calendarId
- `--replace` borra eventos previos con el mismo `extendedProperties.private.contabilizalo_schedule=1` y vuelve a crear

## Plan B sin API (importar .ics)

```powershell
python scripts/metrics/export_review_ics.py
```

Archivo: [`contabilizalo-revisiones.ics`](./contabilizalo-revisiones.ics)  
Google Calendar → engranaje → **Importar** → elegir el `.ics`.

## Qué se crea

- Serie **semanal** (lunes 09:00 Bogotá): ritual 15 min hasta 2027-06-15
- **12 hitos** de sondeo (+14d, +28d, mensuales, mitad y cierre de meta)

Los eventos llevan en la descripción los comandos `run_all` / `ritual` / `analyze_adsense_history`.
