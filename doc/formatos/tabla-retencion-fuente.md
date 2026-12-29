# Formato: `tabla-retencion-fuente`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `tabla-retencion-fuente` |
| Label UI | Tabla de retención en la fuente Excel |
| Artículo slug | `tabla-retencion-en-la-fuente-excel` |
| Categoría artículo | `publicaciones-contabilizalo` (también card en `/descargas`) |
| Intención SEO principal | descargar tabla retención en la fuente Excel 2027 |
| Prioridad tráfico | alta |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 3.1 | `/downloads/ConTabilizalo_TABLA_RETENCION_FUENTE_V3_1.xlsx` | Pagos de 2027, UVT $55.673 y bases en pesos |
| 3.0 | `/downloads/ConTabilizalo_TABLA_RETENCION_FUENTE_V3.xlsx` | Pagos de 2027, rangos en UVT |
| 2.0 | `/downloads/ConTabilizalo_TABLA_RETENCION_FUENTE_V2.xlsx` | Cierre de pagos de 2026, UVT $52.374 |
| DIAN (complemento) | `/downloads/DIAN_Tabla_comparativa_tarifas_RTF_mayo_2026.xlsx` | Oficial Comunicado 070 |
| Script v3 | `scripts/build-tabla-retencion-v3.py` | |
| Script v2 | `scripts/build-tabla-retencion-v2.py` | No volver a publicar el artículo con este script |

## Propósito para el usuario

- Quién lo usa: PyME, contador, estudiante, agente retenedor.
- Qué problema resuelve: consulta de la tabla de 2027 en UVT y pesos, salarios desde 65 UVT y bases del Decreto 572.
- Qué **no** es: no sustituye software de retención.

## Normativa / referencias (con fecha de revisión)

| Tema | Norma / fuente | Fecha revisión | Notas |
| --- | --- | --- | --- |
| Tabla laboral 2027 | Ley 2646 de 2026, art. 53, art. 383 ET | 2026-12-26 | Desde 65 UVT; 9% entre 65 y 95 UVT |
| Fuerza Pública | Parágrafo 4 del art. 383 | 2026-12-26 | Sigue desde 95 UVT |
| Bases compras/servicios | Decreto 572 de 2025 | 2026-12-26 | La Ley 2646 no cambió estas bases |
| UVT 2026 | Res. DIAN 000238/2025 → $52.374 | 2026-12-26 | Solo para el cierre de pagos de 2026 |
| UVT 2027 | Res. DIAN 000045/2026 → $55.673. Diario Oficial 53.733 | 2026-12-28 | Bases en pesos con aproximación del art. 868 |

## Estructura del Excel v3

1. Instrucciones
2. Conceptos_2027
3. Art383_Salarios_2027
4. Fuerza_Publica

## Checklist al salir la UVT 2027

- [x] Confirmar resolución UVT 2027 en Diario Oficial / DIAN
- [x] Agregar la columna de pesos en el Excel v3.1
- [x] Actualizar el artículo y la guía `/tabla-retencion-laboral`
- [x] CHANGELOG

## Historial breve

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | 2026-12-09 | Primera publicación SEO + complemento DIAN |
| 3.0 | 2026-12-26 | Tabla de pagos de 2027 en UVT. La v2 queda para pagos de 2026 |
| 3.1 | 2026-12-28 | Misma tabla con UVT 2027 de $55.673 y bases en pesos, aproximadas al art. 868 |
