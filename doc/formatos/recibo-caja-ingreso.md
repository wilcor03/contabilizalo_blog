# Formato: `recibo-caja-ingreso`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `recibo-caja-ingreso` |
| Label UI | Formato recibo de caja / comprobante de ingreso |
| Artículo slug | `formato-recibo-de-caja-excel-gratis` |
| Intención SEO | formato recibo de caja excel, comprobante de ingreso excel, recibo caja gratis |
| Prioridad tráfico | **Alta** |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/media/uploads/files/1/BTpIAjBUZM145GL8mc1BcJDYhQB6AKKYugmeD98J9qNlJ04kC2uG04roA0md.xlsx` | Histórico Contabilizalo |
| 2.0 | `/downloads/ConTabilizalo_RECIBO_CAJA_INGRESO_V2.xlsx` | Recibo + registro + empresa + instrucciones |
| Script | `scripts/build-recibo-caja-ingreso-v2.py` | **Fuente de verdad** del xlsx v2 |

## Propósito

- Documentar ingresos de dinero (efectivo, cheque, TEF, tarjeta/otro) como soporte interno / auxiliar del comprobante de contabilidad.
- Control de consecutivos y cruce del periodo (efectivo vs arqueo; bancos vs extracto).
- **No** es factura electrónica ni documento fiscal de venta. **No** es recibo de caja menor (fondo fijo).

## Normativa (revisión 2026-12-09)

| Tema | Fuente | Notas |
| --- | --- | --- |
| Sistema documental contable | Anexo 6 DUR 2420/2015 (arts. 6–7 típicos) | Soportes fechados/autorizados; comprobantes con consecutivo, fecha, origen, descripción, cuantía y cuentas |
| TEF como soporte | CTCP concepto 2025-0160 | Si el comprobante bancario identifica pagador, beneficiario, fecha, valor y concepto/factura, puede bastar sin recibo adicional |
| Factura vs recibo | Práctica + ET / DIAN | El recibo no reemplaza factura cuando la operación exige facturar |

## Estructura Excel v2.0

1. **Recibo** — imprimible; consecutivo y datos de empresa enlazados a hoja Empresa; formas de pago con total; valor en letras; asiento Dr caja/bancos Cr clientes; firmas.
2. **Registro** — auxiliar del periodo (hasta ~30 filas), totales por medio de pago, efectivo a consignar.
3. **Empresa** — razón social, NIT, prefijo, próximo consecutivo, cuentas por defecto.
4. **Instrucciones** — uso + marco documental.

## Fórmulas clave

- Total recibido (`Recibo!F22`) = efectivo + transferencia + cheque + otro.
- Consecutivo (`Recibo!G2`) = `Empresa!C7 & TEXT(Empresa!C8,"0000")`.
- Asiento: débitos enlazan montos por forma de pago; crédito = total.
- `Registro!L` = suma de medios; fila de totales del periodo.

## Decisiones de diseño

- Disclaimer ámbar en hoja Recibo (Anexo 6 / no factura / nota TEF).
- Discriminación de formas de pago (no un solo “valor”).
- Branding Contabilizalo navy/sky.
- Distinción explícita vs caja menor en Instrucciones y artículo.

## Pendiente v3.0

- [ ] Numeración automática al “emitir” varias copias (hoy: editar Empresa!C8 a mano).
- [ ] Valor en letras con fórmula (hoy: texto manual).
- [ ] Plantilla de impresión doble vía (original / copia contabilidad) en una hoja.
- [ ] Validación lista desplegable de cuentas crédito frecuentes.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | 2026-12-09 | Rediseño PyME + artículo SEO + ficha en doc/formatos |
| 1.0 | legado | Plantilla histórica Contabilizalo |
