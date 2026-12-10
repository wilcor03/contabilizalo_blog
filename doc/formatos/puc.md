# Formato: `puc`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `puc` |
| Label UI | Plan único de cuentas (PUC) en Excel |
| Artículo slug | `plan-unico-de-cuentas-puc-excel-gratis` |
| Intención SEO | puc excel, plan único de cuentas, plan de cuentas Colombia |
| Prioridad tráfico | **Alta** |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/media/uploads/files/1/WAW18YI….xlsx` | Estructura + ~2590 filas (Dec. citado 2649 por error en título) |
| 2.0 | `/downloads/ConTabilizalo_PUC_V2.xlsx` | Catálogo limpio ~2437 cuentas |
| Script | `scripts/build-puc-v2.py` | Extrae desde v1 en cada build |

## Validación de estructura (v1 → v2)

| Nivel | Dígitos | Ejemplo v1 |
| --- | --- | --- |
| CLASE | 1 | 1 ACTIVO |
| GRUPO | 2 | 11 DISPONIBLE |
| CUENTA | 4 | 1105 CAJA |
| SUBCUENTA | 6 | 110505 CAJA GENERAL |
| AUX | 8+ | 11050501 (ejemplos puntuales) |

Clases pedagógicas v1: 1 Activo … 9 Orden acreedoras.

## Limpieza aplicada (sin inventar códigos)

- Omitir filas de rango (`xxxx01 a xxxx98`) y sin nombre (~153).
- Corregir typo v1: código `5` con nombre «OTRAS CUENTAS DE ORDEN ACREEDORAS DE CONTROL» → **`9395`** (contexto 9305 / 939505).
- Título normativo: **Decreto 2650 de 1993** (PUC comerciantes), no 2649.
- Marcar «AJUSTES POR INFLACIÓN» como histórico.

## Vigencia (revisión 2026-12-09)

| Tema | Fuente | Nota |
| --- | --- | --- |
| PUC comerciantes | Dec. 2650/1993 | Estructura de referencia |
| NIIF / catálogo propio | Ley 1314; CTCP 2018-0157, 2024-0061 | No obligatorio genérico de presentación |
| Uso práctico | Mercado / ERP Colombia | Sigue usándose como base |

## Estructura Excel v2.0

1. **Estructura** — explicación + clases + grupos activo  
2. **Catalogo** — listado completo filtrable  
3. **PyME_sugerido** — subconjunto de códigos existentes  
4. **Instrucciones**

## Consulta online (herramienta)

| Campo | Valor |
| --- | --- |
| Ruta | `/herramientas/puc` |
| Datos | `lib/herramientas/puc-data.ts` |
| Núcleo | `searchPuc` / `getPucAccount` (`lib/herramientas/puc.ts`) |
| Regenerar datos | `python scripts/export-puc-online-data.py` |
| Fase | 1 (hub + buscador). URLs por cuenta = fase 2 selectiva |

## Pendiente v3.0

- [ ] Mapear aliases NIIF / taxonomía presentación (sin romper códigos PUC)  
- [ ] Separar hoja «solo cuentas y subcuentas» (sin clases/grupos) para import ERP  
- [ ] Fase 2 PUC online: landings solo cuentas top GSC / PyME  

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| online-1 | 2026-12-10 | Hub `/herramientas/puc` + export catálogo a TS |
| 2.0 | 2026-12-09 | Catálogo real limpio + PyME + disclaimer NIIF |
| 1.0 | legado | PUC completo Contabilizalo |
