# Formato: `nomina`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `nomina` |
| Label UI | Formato nómina en Excel |
| Artículo slug | `formato-nomina-excel-gratis-colombia` |
| Intención SEO | formato nómina excel, plantilla nómina colombia, liquidación nómina pyme |
| Prioridad tráfico | **Alta** |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/media/uploads/files/1/qsrIbk6VWdqZ4ZAcm34XBVxSh4LuF9r1L7CmhU1X9DncQCKh7CTPb50739SB.xlsx` | Hojas Contratos + Nomina (ejemplo antiguo, sueldos bajos) |
| 2.0 | `/downloads/ConTabilizalo_NOMINA_V2.xlsx` | Liquidación PyME usable mes a mes / quincena |
| Script | `scripts/build-nomina-v2.py` | **Fuente de verdad** del xlsx v2; no depender del hub genérico |

## Propósito

- Que una pyme liquide un periodo (30 o 15 días): novedades → neto trabajador + vista de costo empleador.
- **No** reemplaza nómina electrónica DIAN ni software de seguridad social.

## Normativa / cifras (revisión 2026-12-09)

| Tema | Valor / regla | Fuente |
| --- | --- | --- |
| SMMLV 2026 | $1.750.905 | Decreto 1469 de 2025 (alertas Deloitte / guías 2026) |
| Auxilio transporte 2026 | $249.095; hasta 2 SMMLV | Decreto 1470 de 2025 |
| Salud trabajador | 4% IBC | Ley 100 / práctica vigente |
| Pensión trabajador | 4% IBC | idem |
| FSP | 1% desde 4 SMMLV (simplificado; tramos >16 SMMLV no escalonados en v2) | Ley 797 / guías 2026 |
| Pensión empleador | 12% IBC | |
| Salud empleador | 8,5% IBC; **0%** si exoneración 114-1 y &lt;10 SMMLV | Art. 114-1 ET |
| Caja | 4% | |
| SENA / ICBF | 2% / 3%; **0%** si exoneración 114-1 | Art. 114-1 ET |
| ARL | Clases I–V (0,522% … 6,96%) | |
| IBC en plantilla | Devengado − auxilio; piso mínimo proporcional a días | Simplificación pyme |
| Provisión cesantías / prima | 8,33% sobre base **con** auxilio (+ HE/comisiones en v2) | 1/12; Ley 1/1963 art. 7 (auxilio en base) |
| Intereses cesantías | 1% mensual de referencia (≈12% anual) | |
| Vacaciones | 4,17% sobre base **sin** auxilio | 0,5/12 |

### Bases de provisión (corregido 2026-12-09)

- **Prima / cesantías / intereses:** `Nomina!G+H+I+J` (salario periodo + HE + comisiones + auxilio).
- **Vacaciones:** `Nomina!G` (salario ordinario del periodo).

## Estructura Excel v2.0

1. **Nomina** — liquidación del periodo (celdas gris = novedades editables).
2. **Empleados** — maestro (sueldo, auxilio Sí/No, EPS, fondo, Activo).
3. **Costo empleador** — aportes + provisiones + costo laboral total.
4. **Parametros** — empresa, SMMLV, tarifas, exoneración 114-1, clase ARL.
5. **Instrucciones** — flujo mes a mes + resumen normativo.

## Fórmulas clave (hoja Nomina)

- Salario periodo = `sueldo_basico/30*días`
- Auxilio = si maestro Auxilio=Sí y sueldo ≤ 2 SMMLV → `auxilio/30*días`
- Total devengado = salario + HE + comisiones + auxilio
- IBC = `MAX(devengado−auxilio, SMMLV/30*días)`
- Salud/pensión trabajador = `ROUND(IBC * 4%, 0)`
- Neto = devengado − deducciones

## Decisiones de diseño

- Parámetros editables cada año (no hardcodear en artículo sin sincronizar el xlsx).
- Exoneración 114-1 como Sí/No global (típico pyme); no modela todos los matices de persona natural empleadora.
- FSP solo umbral 4 SMMLV al 1% (sin tramos altos).

## Pendiente v3.0

- [ ] Tramos FSP &gt;16 SMMLV.
- [ ] Novedades: incapacidad, vacaciones disfrutadas, ingreso/retiro a mitad de periodo.
- [ ] Base vacaciones: opción de excluir HE de forma explícita fila a fila.
- [ ] Recibo/desprendible por empleado dentro de esta nómina. La colilla imprimible ya existe aparte: [colilla-pago.md](./colilla-pago.md).
- [ ] Confirmar si Decreto 159/2026 afecta cifra SMMLV publicada (fuentes mencionan debate jurídico; hoy usamos 1.750.905).

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | 2026-12-09 | Rediseño PyME; luego fix bases de provisión |
| 1.0 | legado | Contratos + nómina ejemplo Contabilizalo |