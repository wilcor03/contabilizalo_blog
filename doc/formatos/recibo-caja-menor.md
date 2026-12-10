# Formato: `recibo-caja-menor`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `recibo-caja-menor` |
| Label UI | Formato recibo de caja menor en Excel |
| Artículo slug | `formato-recibo-caja-menor-excel-gratis` |
| Intención SEO | recibo caja menor excel, fondo fijo |
| Prioridad tráfico | **Media-alta** (paquete con arqueos) |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/media/uploads/files/1/fWVvVgLRfqqUyqCxP5nknla7a9FLu9fNuLLpbMibLQMPXD7YS3w7dRnfmv0X.xlsx` | Histórico (pagado a, concepto, letras, firmas) |
| 2.0 | `/downloads/ConTabilizalo_RECIBO_CAJA_MENOR_V2.xlsx` | Recibo + registro + empresa |
| Script | `scripts/build-recibo-caja-menor-v2.py` | Fuente de verdad v2 |

## Propósito

- Soportar un **desembolso** del fondo fijo de caja menor.
- **No** es recibo de caja de ingresos ni factura.

## Campos alineados a v1

Ciudad, No., fecha, pagado a, valor $, concepto, valor en letras, código/cuenta, aprobado, firma recibido, NIT/C.C.

## Estructura v2.0

1. **Recibo** — imprimible  
2. **Registro** — auxiliar del periodo  
3. **Empresa** — fondo, prefijo, consecutivo  
4. **Instrucciones**

## Relacionados

- `arqueo-caja` — conteo/cuadre  
- `arqueo-reembolso` — lista de gastos + reintegro  
- `recibo-caja-ingreso` — otro producto (ingresos)

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | 2026-12-09 | Rediseño usable + registro |
| 1.0 | legado | Formato clásico Contabilizalo |
