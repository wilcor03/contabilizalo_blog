# Formato: `factura-venta`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `factura-venta` |
| Label UI | Formato Excel factura de venta |
| Artículo slug | `formato-factura-de-venta-excel-gratis-colombia-v2` |
| Intención SEO | formato factura de venta excel, plantilla factura colombia, descarga gratis |
| Prioridad tráfico | **Muy alta** |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/media/uploads/files/1/LkXLOCF7eqJlBg2yFEgU6bOhzq30xNAtDFw8cmXgPOKjQ83YfLBPjyKpX4mq.xltx` | Plantilla clásica “ZAPATOTA” / Formato Factura de Venta |
| 2.0 | `/downloads/ConTabilizalo_FACTURA_VENTA_V2.xlsx` | Rediseño Contabilizalo |
| Script | `scripts/build-factura-v2.py` | Regenerar solo este xlsx |

**Importante:** el ancla CMS/`fileUrl` del catálogo es el **xltx v1** (no el xlsx vacío `muIbM042…`).

## Propósito

- Borrador / pedagógico / checklist visual de campos de factura de venta.
- **No** es factura electrónica: no genera CUFE, firma digital ni QR DIAN.

## Normativa (revisión 2026-12-09)

| Tema | Fuente | Notas |
| --- | --- | --- |
| Requisitos clásicos | Art. 617 Estatuto Tributario | Denominación, partes, NIT, consecutivo, fecha, descripción, total, IVA, retenedor |
| Factura electrónica | Res. DIAN 227/2025 (compilación requisitos) | Forma/medio de pago, prefijo/autorización, consumidor final / 222222222222, CUFE solo sistema electrónico |
| Sistema de facturación | Art. 616-1 ET | Quienes obligados → electrónico |

## Estructura Excel v2.0

1. **Factura de venta** — emisor, resolución DIAN, cliente, pago, detalle con % IVA, totales, firmas.
2. **Instrucciones y normativa** — checklist 617 + notas Res. 227.
3. **Control de consecutivos** — apoyo interno (no sustituye DIAN).

## Decisiones de diseño

- Disclaimer visible en hoja 1 (ámbar).
- Fórmulas: IVA y valor de línea; totales con descuento / INC editables.
- Branding Contabilizalo (navy/sky), no purple AI-default.

## Pendiente v3.0 (ideas)

- [ ] Discriminación IVA por tarifa (columnas o resumen 0/5/19).
- [ ] Ejemplo “consumidor final” prellenado.
- [ ] Mejora visual logo / impresión A4.
- [ ] Vincular más CTAs del artículo a casos de uso (POS vs servicios).

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | 2026-12-09 | Rediseño normativo + artículo en categoría descargas |
| 1.0 | legado | Plantilla histórica Contabilizalo (.xltx) |