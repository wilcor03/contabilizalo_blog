# Formato: `documento-soporte-dian`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `documento-soporte-dian` |
| Label UI | Formato documento soporte DIAN en Excel |
| Artículo slug | `formato-documento-soporte-dian-excel` |
| Guía relacionada | `/documento-soporte-dian` |
| Intención SEO | formato documento soporte dian excel |
| Prioridad tráfico | **Alta** (consulta DIAN + descarga) |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/downloads/ConTabilizalo_DOCUMENTO_SOPORTE_V1.xlsx` | Primera versión |
| Script | `scripts/build-documento-soporte-v1.py` | Fuente de verdad del xlsx |

## Propósito

- Registrar compras a no obligados a facturar el mismo día de la operación.
- Agrupar compras de la misma semana y del mismo proveedor para revisar el acumulado.
- Imprimir el documento soporte físico solo cuando quien compra no está obligado a transmitirlo.
- Imprimir la nota de ajuste física de ese documento.
- **No** genera XML, CUDS, firma ni transmisión a la DIAN.
- **No** es documento equivalente ni factura de venta.

## Normativa / referencias (con fecha de revisión)

| Tema | Norma / fuente | Fecha revisión | Notas |
| --- | --- | --- | --- |
| Generación por operación o semanal | Res. DIAN 000227 de 2025, art. 1.5.2.2.1 | 2026-12-22 | Mismo proveedor, acumulado semanal |
| Obligados a transmitir | Res. DIAN 000227 de 2025, art. 1.5.2.2.2 | 2026-12-22 | Facturador electrónico, renta o IVA que necesite el soporte |
| Generación física | Parágrafo art. 1.5.2.2.2 y art. 1.5.2.6.1 | 2026-12-22 | No obligados a facturar; sin transmisión |
| Contenido | Art. 1.5.2.2.3 y art. 1.5.2.6.1; Decreto 1625 art. 1.6.1.4.12 | 2026-12-22 | Denominación, fecha, partes, numeración, descripción, valor e IVA |
| Nota de ajuste física | Art. 1.5.2.6.1 parágrafo 3 | 2026-12-22 | Consecutivo interno |
| Numeración previa | Res. 000227, parágrafo de numeración del documento soporte | 2026-12-22 | Antes de la operación, físico o electrónico |
| Fecha | Concepto DIAN 012666 de 2026, citado en la guía | 2026-12-22 | Fecha del documento = fecha de la operación |

## Estructura del Excel

1. **Registro** — 50 filas; IVA, total, inicio de semana y conteo del mismo vendedor.
2. **Semana** — una fila por vendedor y semana, con total e IVA.
3. **Fisico** — plantilla imprimible con anotación de uso.
4. **NotaAjuste** — nota física.
5. **Empresa** — adquirente y numeración autorizada.
6. **Instrucciones** — uso, límites y fuentes.
7. **Listas** — oculta; validaciones.

## Fórmulas / reglas de negocio clave

- IVA = valor sin IVA × tarifa.
- Total = valor sin IVA + IVA.
- Semana desde = fecha − día de la semana (lunes = 1) + 1. Corte interno lunes a domingo; la resolución no fija ese día de inicio.
- En la plantilla física, IVA = total de líneas − valor sin IVA.

## Decisiones de diseño

- El facturador electrónico usa el libro como control, no como documento transmitible.
- La hoja física lleva la denominación legal y el aviso de que no reemplaza el electrónico ni el CUDS.
- Hay filas de ejemplo marcadas para borrar.
- La semana se documenta como control interno.

## Pendiente para próxima versión

- [ ] Si la DIAN publica un formato físico oficial, contrastar campos y actualizar la ficha.

## Historial breve

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 1.0 | 2026-12-22 | Registro, resumen semanal, plantilla física y nota de ajuste |
