# Facebook Page API (Contabilizalo)

Publicar / comprobar acceso a la Página **Contabilizalo.com** vía Graph API + System User.

## IDs

| Recurso | Valor |
| --- | --- |
| Página | Contabilizalo.com · `559714470714981` |
| Instagram | @contabilizaloacademy · `17841447855497880` |
| Business | Negocio de Wilmer Cordoba · `354358581803996` |
| App (Publisher) | Contabilizalo Publisher · `1158737377068472` |
| System user | `contabilizalo-api` |

## Auth (local)

1. Token de System User (app **Contabilizalo Publisher**, permisos `pages_*`) en un archivo **fuera de git**.
2. En `.env.local`:

```env
FACEBOOK_PAGE_TOKEN_PATH=C:\Users\USUARIO\secrets\facebook-page-token.txt
FACEBOOK_PAGE_ID=559714470714981
```

`secrets/` del repo y `.env*` están en `.gitignore`. No pegues el token en chat ni en Vercel hasta que haga falta un endpoint server-side.

## Script

Validar (dry-run):

```powershell
python scripts/metrics/facebook_publish.py
```

Publicar feed (foto):

```powershell
python scripts/metrics/facebook_publish.py --apply --image doc/ops/facebook/fb-smmlv-2027-square.jpg --message "Texto" --link "https://contabilizalo.com/salario-minimo-2027"
```

Publicar historia (9:16):

```powershell
python scripts/metrics/facebook_publish.py --apply --story --image doc/ops/facebook/fb-smmlv-2027-story-1080x1920.jpg
```

Pack SMMLV 2027: [`facebook/fb-smmlv-2027-caption.md`](./facebook/fb-smmlv-2027-caption.md).

## Notas

- La app legacy **ConTabilizalo** (`1554582124798835`, tipo Ninguno) no listaba permisos para System User; usar **Contabilizalo Publisher**.
- `/me/accounts` vacío con OAuth de usuario es habitual si la Página nació en Business Suite; el System User evita ese hueco.
- App Review solo hace falta si terceros (no admins) usan la app.
