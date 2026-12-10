# Formato: `nota-credito-debito`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `nota-credito-debito` |
| Label UI | Formato nota crédito y débito en Excel |
| Artículo slug | `formato-nota-credito-debito-excel-gratis` |
| Intención SEO | nota crédito excel, nota débito excel |
| Prioridad tráfico | **Media** |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/media/uploads/.../Ddkel….xlsx` | Explicación + formato nota crédito |
| 2.0 | `/downloads/ConTabilizalo_NOTA_CREDITO_DEBITO_V2.xlsx` | NC + ND contables |
| Script | `scripts/build-nota-credito-debito-v2.py` | Fuente de verdad v2 |

## Propósito

- Notas **contables** para ajustar clientes (1305): devoluciones, descuentos, cobros adicionales.
- **No** sustituye NC/ND electrónicas DIAN.

## Contabilización (v1 → v2)

**Nota crédito (v1):** Clientes CR; IVA generado DB; Devoluciones en ventas DB.

**Nota débito (v2 añade hoja):** Clientes DB; Ingreso CR; IVA CR.

## Estructura v2.0

1. Nota_Credito  
2. Nota_Debito  
3. Empresa  
4. Instrucciones  

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | 2026-12-09 | NC+ND, totales, cuadre DB/CR, disclaimer DIAN |
| 1.0 | legado | Solo formato nota crédito + texto |
