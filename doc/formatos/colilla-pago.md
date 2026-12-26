# Formato: `colilla-pago`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `colilla-pago` |
| Label UI | Formato colilla de pago de nómina |
| Artículo slug | `formato-colilla-de-pago-nomina-excel` |
| Intención SEO | colilla de pago de nómina excel, formato colilla de pago, plantilla desprendible de nómina, recibo de nómina colombia, descargar formato |
| Prioridad tráfico | **Alta** |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/downloads/ConTabilizalo_COLILLA_PAGO_V1.xlsx` | Colilla imprimible + periodo de 12 filas |
| Script | `scripts/build-colilla-pago-v1.py` | Fuente de verdad |

## Propósito

- Entregar al trabajador un comprobante del periodo: devengado, deducciones y neto.
- Informar aportes del empleador, sin descontarlos del neto.
- La liquidación completa del mes sigue en `nomina` v2. Esta ficha no la reemplaza.

## Límites

- No es nómina electrónica DIAN.
- No calcula retención en la fuente ni horas extras: esos valores se escriben.
- El CST no fija un formato único de colilla. La obligación cercana es informar aportes (Ley 1393 de 2010, art. 32).

## Normativa / cifras (revisión 2026-12-25)

| Tema | Valor / regla | Fuente |
| --- | --- | --- |
| SMMLV 2026 | $1.750.905 | Decreto 1469 de 2025 |
| Auxilio 2026 | $249.095; hasta 2 SMMLV | Decreto 1470 de 2025 |
| Salud y pensión trabajador | 4% IBC | Práctica de nómina |
| IBC en plantilla | Salario del periodo + extras + otros, sin auxilio; piso mínimo proporcional | Misma simplificación de nómina v2 |
| Fondo de solidaridad | 1% si salario mensual ≥ 4 SMMLV | Simplificado; sin tramos altos |
| Exoneración 114-1 | Salud, SENA e ICBF empleador en 0 si salario < 10 SMMLV | Art. 114-1 ET |
| Informar aportes | Obligatorio informar o garantizar consulta | Ley 1393 de 2010, art. 32 |

## Estructura Excel v1.0

1. **Colilla** — elige el número de trabajador e imprime.
2. **Periodo** — hasta 12 filas.
3. **Parametros** — empresa, periodo, mínimo, auxilio, tarifas.
4. **Instrucciones**

## Ejemplo verificado en Excel (2026-12-25)

Salario mínimo, 30 días, con auxilio: devengado $2.000.000, salud $70.036, pensión $70.036, neto $1.859.928.

## Pendiente v2.0

- [ ] Más de 12 trabajadores
- [ ] Quincena con novedad de ingreso a mitad de periodo, más allá de los días
- [ ] Tramos altos del fondo de solidaridad
