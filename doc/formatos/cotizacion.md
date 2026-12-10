# Formato: `cotizacion`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `cotizacion` |
| Label UI | Formato de cotización en Excel |
| Artículo slug | `formato-cotizacion-excel-gratis` |
| Intención SEO | formato cotización excel, plantilla cotización gratis, presupuesto excel, cotización 2026 |
| Prioridad tráfico | **Alta** |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/media/uploads/files/1/QHDlOX6KxFeKcClEyf8YwBzFQ0NeufONPxh2Yva14Hy9G6pXtXZB5M10REi6.xlsx` | Histórico Contabilizalo |
| 2.0 | `/downloads/ConTabilizalo_COTIZACION_V2.xlsx` | Cotización + registro + empresa + instrucciones |
| Script | `scripts/build-cotizacion-v2.py` | **Fuente de verdad** del xlsx v2 |

## Propósito

- Ofertar productos o servicios (emisor y cliente: empresa o persona natural) antes de vender.
- Control de vigencia, IVA por línea, condiciones comerciales y seguimiento (aceptada → factura).
- **No** es factura electrónica ni soporte fiscal DIAN. Puede tener efectos de oferta mercantil si se acepta (C. Co. 845+).

## Normativa / mercado (revisión 2026-12-09)

| Tema | Fuente | Notas |
| --- | --- | --- |
| IVA general / 5% / excluido | Arts. 468, 468-1 ET (práctica) | % por línea; no inventar IVA si no eres responsable |
| No responsable IVA | Art. 437 ET (parágrafos / RUT) | Usuario marca Sí/No en Empresa; valida con contador |
| UVT 2026 | Res. DIAN 000238/2025 | $52.374 (referencia en hoja Empresa) |
| Consumidor | Ley 1480/2011 art. 26 | Precios en COP; sin tachones → nueva cotización |
| Oferta mercantil | C. Co. arts. 845+ | Vigencia clara; aceptación puede vincular |
| Factura electrónica | DIAN / ET | Cotización no genera CUFE; facturar al cerrar |

## Estructura Excel v2.0

1. **Cotizacion** — imprimible; emisor enlazado; cliente; vigencia; detalle con % IVA; descuento; total COP; condiciones; firmas.
2. **Registro** — auxiliar comercial (estado Enviada/Aceptada/…).
3. **Empresa** — prefijo `COT-`, responsable IVA, % default, UVT referencia.
4. **Instrucciones** — uso + límites.

## Fórmulas clave

- Subtotal línea = cant × vr unitario.
- IVA línea = subtotal × % IVA.
- Base = subtotal − descuento; IVA total prorrateado si hay descuento; TOTAL = base + IVA.
- Consecutivo = `Empresa!C8 & TEXT(Empresa!C9,"0000")`.
- Líneas nuevas: % IVA por defecto desde Empresa (vacío si no responsable).

## Decisiones de diseño

- Listas: tipo cliente, % IVA 0 / 5 / 19, estados del registro.
- Disclaimer ámbar: no es FE; tip consumidor.
- Ejemplo mixto producto + servicio + ítem 0% IVA.
- Branding Contabilizalo navy/sky.

## Pendiente v3.0

- [ ] Retenciones estimadas (solo informativas) si el cliente es agente retenedor.
- [ ] Multi-moneda con TRM editable por cotización.
- [ ] Convertir aceptada → borrador de factura (enlace o hoja).

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | 2026-12-09 | Rediseño mercado Colombia + IVA + vigencia + artículo SEO |
| 1.0 | legado | Plantilla histórica Contabilizalo |
