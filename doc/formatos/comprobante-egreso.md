# Formato: `comprobante-egreso`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `comprobante-egreso` |
| Label UI | Formato comprobante de egreso en Excel |
| Artículo slug | `formato-comprobante-de-egreso-excel-gratis` |
| Intención SEO | formato comprobante de egreso, comprobante de pago excel, egreso caja excel |
| Prioridad tráfico | **Alta** |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/media/uploads/files/1/snQ40TAa2WMQikBdggLCaRFtKhF3WP14t3u6smpoQNDVREfYDBMsHZVOEbq4.xlsx` | Histórico Contabilizalo |
| 2.0 | `/downloads/ConTabilizalo_COMPROBANTE_EGRESO_V2.xlsx` | Egreso + registro + empresa + instrucciones |
| Script | `scripts/build-comprobante-egreso-v2.py` | **Fuente de verdad** del xlsx v2 |

## Propósito

- Documentar pagos / salidas de dinero (proveedor, gasto, anticipo, etc.) como soporte interno.
- Control de consecutivos, retenciones opcionales y cruce del periodo (efectivo vs bancos).
- **No** es recibo de caja (ingresos). **No** es documento soporte electrónico DIAN. **No** calcula tarifas de retención automáticamente.

## Normativa (revisión 2026-12-09)

| Tema | Fuente | Notas |
| --- | --- | --- |
| Sistema documental contable | Anexo 6 DUR 2420/2015 | Soportes fechados/autorizados; comprobantes con consecutivo, fecha, origen, descripción, cuantía y cuentas |
| Retenciones | ET + resoluciones DIAN (agente retenedor) | Montos editables; el usuario/contador valida si aplica y la tarifa |
| Documento soporte DIAN | Práctica DIAN adquisiciones a no obligados | Este Excel **no** genera el documento soporte electrónico |

## Estructura Excel v2.0

1. **Egreso** — imprimible; empresa enlazada; beneficiario; bruto − retenciones = neto; medios de pago + control de cuadre; asiento Dr proveedor/gasto, Cr retenciones y caja/bancos; firmas.
2. **Registro** — auxiliar del periodo (bruto, retenciones, neto, efectivo, bancos).
3. **Empresa** — prefijo `CE-`, consecutivo, cuentas por defecto.
4. **Instrucciones** — uso + límites legales.

## Fórmulas clave

- Neto (`Egreso!F22`) = bruto − ReteFuente − ReteIVA − ReteICA/otra.
- Total medios (`Egreso!F27`) = efectivo + TEF + cheque + otro.
- Cuadre: compara F27 vs F22.
- Consecutivo = `Empresa!C7 & TEXT(Empresa!C8,"0000")`.
- Asiento: débito = bruto; créditos = retenciones + medios de pago.

## Decisiones de diseño

- Retenciones opcionales (celdas en 0 si no aplica) — no inventar tarifas.
- Control explícito «OK — cuadra» para evitar pagos mal tipificados.
- Distinción clara vs recibo de caja, caja menor y documento soporte DIAN.
- Branding Contabilizalo navy/sky; acento rose en totales de medios (salida de dinero).

## Pendiente v3.0

- [ ] Tabla de tarifas de retención de referencia (editable, sin auto-aplicar a ciegas).
- [ ] Valor en letras con fórmula.
- [ ] Lista desplegable de conceptos / centros de costo.
- [ ] Numeración automática al emitir varias copias.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | 2026-12-09 | Rediseño PyME + retenciones opcionales + artículo SEO |
| 1.0 | legado | Plantilla histórica Contabilizalo |
