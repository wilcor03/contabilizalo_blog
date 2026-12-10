# Formato: `arqueo-caja`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `arqueo-caja` |
| Label UI | Formato arqueo de caja menor |
| Artículo slug | `formato-arqueo-caja-menor-excel-gratis` |
| Intención SEO | arqueo caja menor excel, conteo efectivo |
| Prioridad tráfico | **Media-alta** |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/media/uploads/files/1/z037l6EU4RLPwK80qmQw3Qea2c4JRV71QtiAfWT9HdG7qb477P61Nu9oOLHz.xls` | Histórico; **MD5 idéntico** a `arqueo-reembolso` v1 |
| 2.0 | `/downloads/ConTabilizalo_ARQUEO_CAJA_MENOR_V2.xlsx` | Foco: conteo + cuadre |
| Script | `scripts/build-arqueo-caja-v2.py` | Fuente de verdad v2 |

## Propósito

- Contar billetes/monedas y cuadrar vs fondo fijo.
- Totales de recibos se **resumen** (detalle en `arqueo-reembolso`).

## Cuadre (igual lógica v1)

`Total caja = efectivo + recibos definitivos + provisionales + ajuste`  
`Diferencia = total caja − fondo` (ideal 0)

## Denominaciones v2

- Billetes: 100k, 50k, 20k, 10k, 5k, 2k  
- Monedas: 1k, 500, 200, 100, 50  

## Estructura v2.0

1. **Arqueo**  
2. **Instrucciones**

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | 2026-12-09 | Separado del reembolso; foco conteo |
| 1.0 | legado | Mismo .xls que reembolso |
