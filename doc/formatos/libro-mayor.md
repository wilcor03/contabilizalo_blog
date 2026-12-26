# Formato: `libro-mayor`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `libro-mayor` |
| Label UI | Formato libro mayor en Excel |
| Artículo slug | `formato-libro-mayor-excel-gratis` |
| Intención SEO | descargar formato libro mayor, descargar plantilla, libro mayor en excel para descargar gratis, formato libro mayor en excel, libro mayor en excel con fórmulas |
| Prioridad tráfico | **Alta** |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/downloads/ConTabilizalo_LIBRO_MAYOR_V1.xlsx` | Primera versión |
| Script | `scripts/build-libro-mayor-v1.py` | Fuente de verdad |

## Propósito

- Juntar débitos, créditos y saldo de cada cuenta.
- Mostrar el mayor de una cuenta con saldo corrido.
- No reemplaza los libros del comerciante ni el software contable.

## Normativa / referencias (revisión 2026-12-25)

| Tema | Fuente | Notas |
| --- | --- | --- |
| Partida doble | Código de Comercio, art. 50 | El mayor muestra el saldo de cada cuenta |
| Archivo electrónico | Código de Comercio, art. 56, modificado por Decreto 019 de 2012, art. 173 | Conservar en orden |
| Registro mercantil | Decreto 019 de 2012, art. 175 | Desde el 10 de enero de 2012 no se registran los libros de contabilidad |

## Estructura Excel v1.0

1. **Movimientos** — pases por cuenta
2. **Resumen** — saldo por cuenta
3. **Mayor** — consulta de una cuenta
4. **Instrucciones**

## Pendiente para v2.0

- [ ] Saldo inicial por cuenta en el resumen
- [ ] Varios periodos en el mismo archivo
