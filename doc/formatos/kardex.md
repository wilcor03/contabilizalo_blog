# Formato: `kardex`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `kardex` |
| Label UI | Formato tarjeta kardex de inventarios |
| Artículo slug | `formato-kardex-inventarios-excel-gratis` |
| Intención SEO | kardex excel, tarjeta kardex inventarios, PEPS, promedio ponderado |
| Prioridad tráfico | **Alta** |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/media/uploads/files/1/HTIY98Gi0ZiGSDtF43WvJpRULjSTuxu994yvxJOi1EzOQt9xVO8bLm7LN1ic.xlsx` | Histórico (explicación + formato general) |
| 2.0 | `/downloads/ConTabilizalo_KARDEX_INVENTARIOS_V2.xlsx` | Promedio + PEPS |
| Script | `scripts/build-kardex-v2.py` | Fuente de verdad v2 |

## Propósito

- Controlar existencias por producto (unidades y valor).
- Enseñar / aplicar **promedio ponderado** y **PEPS**.
- **No** es ERP de inventarios ni asiento contable automático.

## Normativa / referencias (revisión 2026-12-09)

| Tema | Fuente | Notas |
| --- | --- | --- |
| Métodos de costo | Práctica contable / NIIF Pymes | Política de la entidad |
| Control de inventarios | Uso interno extracontable | Soporte del CMV |
| ADMIX | Catálogo Contabilizalo | Alternativa paquete más amplio |

## Estructura Excel v2.0

1. **Kardex_Promedio** — tarjeta con VU de salida automático  
2. **Kardex_PEPS** — tarjeta + panel de capas/lotes  
3. **Parametros** — empresa y método declarado  
4. **Instrucciones**

## Fórmulas / reglas clave

- Entrada total = cant × VU  
- Promedio: salida VU = saldo VU anterior; saldo cant/valor acumulados; saldo VU = valor/cant  
- PEPS: salida VU manual según capa más antigua; capas con cant. restante  
- Conceptos: inventario inicial, compra, venta, devoluciones, ajustes  

## Decisiones de diseño

- Dos hojas de método (no un interruptor frágil en la misma grilla).  
- Ejemplos precargados para validar fórmulas.  
- Alerta de stock bajo el mínimo en promedio.  
- Enlace conceptual a ADMIX sin mezclar productos.

## Pendiente para v3.0

- [ ] Varias bodegas / ubicaciones  
- [ ] Resumen multi-producto (índice)  
- [ ] UEPS como tercera hoja opcional  

## Historial breve

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | 2026-12-09 | Rediseño promedio + PEPS con capas |
| 1.0 | legado | Tarjeta / formato general Contabilizalo |
