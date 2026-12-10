# Formato: `arqueo-reembolso`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `arqueo-reembolso` |
| Label UI | Formato arqueo y reembolso de caja menor |
| Artículo slug | `formato-arqueo-reembolso-caja-menor-excel` |
| Intención SEO | reembolso caja menor, reintegro fondo fijo |
| Prioridad tráfico | **Media-alta** |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/media/uploads/files/1/bS4zERysNAoPHrFTL0Oe3uRSDNr3a7veGvdUpPOSedrNMfdgsQaC6X7iVchd.xls` | Histórico; **MD5 idéntico** a `arqueo-caja` v1 |
| 2.0 | `/downloads/ConTabilizalo_ARQUEO_REEMBOLSO_CAJA_MENOR_V2.xlsx` | Foco: gastos + total a reintegrar |
| Script | `scripts/build-arqueo-reembolso-v2.py` | Fuente de verdad v2 |

## Propósito

- Listar gastos del periodo y calcular **total a reintegrar**.
- Cruce rápido: efectivo contado + a reintegrar ≈ fondo.

## Contenido alineado a v1

- Recibos definitivos: fecha, descripción, beneficiario, NIT, vr sin IVA, IVA, vr+IVA  
- Recibos provisionales  
- Total a reintegrar  
- Firmas  

Ejemplo de muestra v2 = cifras del ejemplo clásico (total definitivos $364.320).

## Estructura v2.0

1. **Reembolso**  
2. **Instrucciones**

## Decisión de diseño

v1 tenía un solo archivo para dos URLs del catálogo. v2 **diferencia** productos para SEO sin inventar un proceso distinto: conteo en `arqueo-caja`, solicitud de reintegro aquí.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | 2026-12-09 | Foco reembolso; ejemplos del clásico |
| 1.0 | legado | Mismo .xls que arqueo |
