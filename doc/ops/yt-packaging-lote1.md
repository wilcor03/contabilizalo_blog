# YouTube packaging — lote 1 (v3, con base Search)

Descripciones largas + capítulos. **Títulos** solo donde hay evidencia de YT Search (90d).  
Evidencia: [`report-youtube-search-terms-latest.md`](./report-youtube-search-terms-latest.md)  
JSON: [`yt-packaging-lote1.json`](./yt-packaging-lote1.json)

## Aplicar por API

```powershell
# Dry-run
python scripts/metrics/youtube_update_packaging.py

# Solo títulos con applyTitle=true + desc/tags/capítulos
python scripts/metrics/youtube_update_packaging.py --apply

# Forzar también títulos sin evidencia (no recomendado)
python scripts/metrics/youtube_update_packaging.py --apply --force-titles
```

## Matriz título (evidencia Search)

| # | ID | ¿Cambiar título? | Título propuesto | Evidencia |
| ---: | --- | --- | --- | --- |
| 1 | `pDWBtoPf1xY` | SÍ | Cómo poner contraseña a un archivo de Excel | YT Search #1: «como poner contraseña a un archivo de excel» (96% Search) |
| 2 | `8t4N5X79jkI` | SÍ | Cómo separar datos de una celda en Excel (texto en columnas) | YT Search #1+#2: separar datos de una celda / texto en columnas (84% Search) |
| 3 | `Jcfzt_Cw6pw` | SÍ | Plantilla de inventario en Excel gratis (ADMIX) | YT Search #1: «plantilla de inventario en excel gratis» (88% Search); desbloquear va en descripción |
| 4 | `KlGfKsz5xGQ` | SÍ | Nómina 2026 Colombia — curso gratis en video | YT Search: «nomina», «nomina 2026 colombia», «nomina 2026» (83% Search) |
| 5 | `DIeHlsWMZZQ` | SÍ | Cómo desbloquear macros en Excel (riesgo de seguridad) | YT Search #1+#2: desbloquear macros / mensaje Microsoft bloqueó ejecución (81% Search) |
| 6 | `c8SmyZrLkHE` | SÍ | Clasificación de las empresas (contabilidad) | YT Search: «clasificacion de las empresas» (solo 8% Search → bajo impacto; opcional) |
| 7 | `ERObuaQ2fuo` | SÍ | Qué es la cuenta T en contabilidad | YT Search: «cuenta t» (pocas vistas Search; título limpio OK) |
| 8 | `EPgV5mNoWew` | NO | Cómo diligenciar el formulario 300 de IVA DIAN (paso a paso) | SIN término Search API pese a 66% Search (umbral/privacidad). Título propuesto = limpieza del actual; aplicar solo si aceptas hipótesis. |
| 9 | `0zlGzKh-SD0` | SÍ | Qué son las sociedades comerciales en Colombia | YT Search: «sociedades comerciales en colombia» |
| 10 | `EPcdRqyKivg` | NO | Integrar HTML con Excel (Script Lab) — Excel con superpoderes | SIN término Search API (44% Search). No retitular hasta tener query. |
| 11 | `QRnzxWO6uok` | SÍ | Curso de contabilidad gratis desde cero | YT Search: «curso contabilidad» / «curso de contabilidad desde cero» |
| 12 | `1VFhL052RzI` | NO | Qué pagos constituyen salario según la ley (Colombia) | SIN término Search API (4% Search). Bajo impacto; no priorizar retítulo. |
| 13 | `p7v6RjcSKQs` | NO | Quiénes deben aplicar NIIF en Colombia (grupos 1, 2 y 3) | SIN término Search API. Mantener título actual hasta tener query. |
| 14 | `qyS7R_yhV1Q` | NO | Provisión de cartera: qué es y tipos (contabilidad) | SIN término Search API pese a 81% Search. No retitular a ciegas; limpia numeración «61-» solo con OK tuyo. |
| 15 | `WRcYWbKafTg` | NO | Cuentas contables: qué son y cómo se clasifican | SIN término Search API (2% Search). Bajo impacto. |

## Notas

- `applyTitle=NO`: se puede actualizar descripción/capítulos/tags **sin** retitular.
- Form 300 / provisión tienen alto % Search pero la API no devolvió términos (umbral) → no retitular a ciegas.
- Capítulos HTML/NIIF son aproximados por bloques.
