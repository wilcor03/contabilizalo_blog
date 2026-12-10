# Formato: `documento-equivalente`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `documento-equivalente` |
| Label UI | Formato documento equivalente a factura |
| Artículo slug | `formato-documento-equivalente-factura-excel` |
| Intención SEO | documento equivalente factura excel |
| Prioridad tráfico | **Media** (educativo; riesgo de confusión normativa) |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/media/uploads/.../zOW4s….xlsx` | Histórico Dec. 522/2003 + formato |
| 2.0 | `/downloads/ConTabilizalo_DOCUMENTO_EQUIVALENTE_V2.xlsx` | Pedagógico + avisos DIAN |
| Script | `scripts/build-documento-equivalente-v2.py` | Fuente de verdad v2 |

## Propósito

- Plantilla **pedagógica/interna** del esquema histórico (adquirente elabora documento).
- **No** es documento soporte electrónico DIAN.
- **No** es factura electrónica.

## Campos / fórmulas (alineados a v1)

- Valor bruto, % IVA → IVA teórico (`valor × %`)
- % ReteIVA → IVA asumido (`IVA teórico × %`)
- Consecutivo, adquirente, beneficiario, fecha, concepto

## Estructura v2.0

1. Documento  
2. Empresa  
3. Guia  
4. Instrucciones  

## Revisión normativa

| Tema | Nota | Fecha |
| --- | --- | --- |
| Histórico | Dec. 522/2003 (referencia pedagógica v1) | 2026-12-09 |
| Actual | Distinguir de **documento soporte** DIAN | 2026-12-09 |

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | 2026-12-09 | Rediseño + disclaimer documento soporte |
| 1.0 | legado | Formato + explicación regímenes |
