# Formato: `tabla-retencion-fuente`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `tabla-retencion-fuente` |
| Label UI | Tabla de retención en la fuente Excel |
| Artículo slug | `tabla-retencion-en-la-fuente-excel` |
| Categoría artículo | `publicaciones-contabilizalo` (también card en `/descargas`) |
| Intención SEO principal | descargar tabla retención en la fuente Excel [año] actualizada |
| Prioridad tráfico | alta |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 2.0 | `/downloads/ConTabilizalo_TABLA_RETENCION_FUENTE_V2.xlsx` | Contabilizalo |
| DIAN (complemento) | `/downloads/DIAN_Tabla_comparativa_tarifas_RTF_mayo_2026.xlsx` | Oficial Comunicado 070 |
| Script build | `scripts/build-tabla-retencion-v2.py` | Excel + DIAN + post |

## Propósito para el usuario

- Quién lo usa: PyME, contador, estudiante, agente retenedor.
- Qué problema resuelve: consulta rápida de bases/tarifas en pesos del año + art. 383.
- Qué **no** es: no sustituye software de retención ni asesoría personalizada.

## Normativa / referencias (con fecha de revisión)

| Tema | Norma / fuente | Fecha revisión | Notas |
| --- | --- | --- | --- |
| UVT 2026 | Res. DIAN 000238/2025 → $52.374 | 2026-12-09 | Vigente |
| Bases compras/servicios | Decreto 572/2025 | 2026-12-09 | Desde 1/07/2026 (y 1/01–7/05) |
| Suspensión mayo 2026 | Comunicado DIAN 070 + Excel ZIP | 2026-12-09 | 8/05–30/06: bases 27/4 UVT |
| Salarios | Art. 383 ET | 2026-12-09 | Rangos en UVT fijos |
| UVT 2027 | Proyecto DIAN 25/11/2026 → $55.673 | 2026-12-09 | **No definitiva** al revisar |

## Estructura del Excel (hojas)

1. Instrucciones (UVT editable vigente + proyectada)
2. Conceptos_2026
3. Art383_Salarios_2026
4. Cronologia_2026
5. Proyeccion_2027 (marcada no vigente)

## Checklist al pasar a 2027 (definitivo)

- [ ] Confirmar resolución UVT 2027 en Diario Oficial / DIAN
- [ ] Actualizar `UVT_2026` / `UVT_2027_PROY` en el script (o renombrar a vigente)
- [ ] Releer Decreto/DUR por si cambian cuantías en UVT
- [ ] `python scripts/build-tabla-retencion-v2.py`
- [ ] Revisar meta/H1 (año evergreen vía `withFormatYear` si el post está en catálogo)

## Historial breve

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | 2026-12-09 | Primera publicación SEO + complemento DIAN |
