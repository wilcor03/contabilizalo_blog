# Formato: `conciliacion-01`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `conciliacion-01` |
| Label UI | Formato conciliación bancaria en Excel |
| Artículo slug | `formato-conciliacion-bancaria-excel-gratis` |
| Intención SEO | formato conciliación bancaria excel, plantilla conciliación bancaria, extracto vs libros |
| Prioridad tráfico | **Alta** |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/media/uploads/files/1/REd5gcw8kmAKbjV3SQsY3Lee46O8AEBBeDg9tE5TInIEPGwuE9394DRIsfTe.xlsx` | Histórico |
| 2.0 | `/downloads/ConTabilizalo_CONCILIACION_BANCARIA_V2.xlsx` | Informe + partidas + extracto + libros |
| Script | `scripts/build-conciliacion-bancaria-v2.py` | Fuente de verdad v2 |

## Propósito

- Cuadrar saldo del extracto bancario con el auxiliar de bancos (PUC 1110) al corte.
- Documentar partidas conciliatorias típicas (tránsito, cheques, ND/NC).
- **No** importa automáticamente del banco; **no** sustituye el ERP/contabilidad.

## Relacionados (no fusionar aún)

| id | Rol |
| --- | --- |
| `conciliacion-ejemplo` | Variante con enfoque “ejemplo” (SEO distinto) |
| `conciliacion-diligenciado` | Variante “diligenciado” |

Mantener artículos separados mientras aporten long-tail; el formato maduro “oficial” del método es este (`conciliacion-01`).

## Método (revisión 2026-12-09)

1. Saldo extracto  
2. (+) Depósitos en tránsito  
3. (−) Cheques no cobrados → saldo extracto ajustado  
4. Saldo libros  
5. (+) NC / intereses no contabilizados  
6. (−) ND / comisiones no contabilizadas  
7. (±) Errores → saldo libros ajustado  
8. Diferencia = 0  

## Estructura Excel v2.0

1. **Conciliacion** — informe + cuadre  
2. **Partidas** — detalle que alimenta totales  
3. **Extracto** / **Libros** — captura de movimientos  
4. **Empresa** / **Instrucciones**

## Decisiones de diseño

- Ejemplo didáctico que cierra en $0.  
- Branding Contabilizalo navy/sky.  
- Año del script = `datetime.now().year` al generar el xlsx.

## Pendiente v3.0

- [ ] Cruce automático Extracto↔Libros por monto (CONTAR.SI) con etiquetas.  
- [ ] Unificar o diferenciar fuerte SEO vs ejemplo/diligenciado.  
- [ ] Columna GMF explícita si aporta claridad.

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | 2026-12-09 | Rediseño método clásico + artículo SEO |
| 1.0 | legado | Histórico Contabilizalo |
