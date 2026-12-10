# Formato: `liquidacion-contrato`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `liquidacion-contrato` |
| Label UI | Plantilla liquidación de contrato de trabajo |
| Artículo slug | `plantilla-liquidacion-contrato-trabajo-excel` |
| Intención SEO | liquidación contrato excel, liquidación laboral, cesantías prima vacaciones |
| Prioridad tráfico | **Alta** |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/media/uploads/files/1/vmT1KxT5uV7BtQ0Ugyh5WZbDnoDJmze8y9ANB9hAlTHSkEawZ74QozRJ69Tw.xls` | Histórico .xls |
| 2.0 | `/downloads/ConTabilizalo_LIQUIDACION_CONTRATO_V2.xlsx` | Liquidación usable + parámetros |
| Script | `scripts/build-liquidacion-contrato-v2.py` | Fuente de verdad v2 |

## Propósito

- Apoyar a pymes a estimar la liquidación al terminar un contrato (prestaciones + indemnización opcional).
- **No** sustituye asesoría laboral ni la liquidación firmada.

## Normativa / cifras (revisión 2026-12-09)

| Tema | Regla | Fuente |
| --- | --- | --- |
| SMMLV 2026 | $1.750.905 | Dec. 1469/2025 |
| Auxilio 2026 | $249.095; hasta 2 SMMLV | Dec. 1470/2025 |
| Cesantías | Base (sal+aux) × días/360 | Art. 249 CST |
| Intereses | 12% anual proporcional | Ley 52/1975 |
| Prima | Base × días semestre/360 | Art. 306 CST |
| Auxilio en prestaciones | Sí (cesantías/prima) | Ley 1/1963 art. 7 |
| Vacaciones | Salario sin auxilio × días/720 | Arts. 189/192; Ley 995/2005 |
| Indemnización | Art. 64; solo si se activa | CST |

## Estructura Excel v2.0

1. **Liquidacion** — documento + conceptos + bloque indemnización  
2. **Parametros** — SMMLV, auxilio, empresa  
3. **Instrucciones**

## Fórmulas clave

- Base prestaciones = salario + auxilio (si ≤ 2 SMMLV)  
- Cesantías = base × días_año / 360  
- Intereses = cesantías × 12% × días_año / 360  
- Prima = base × días_semestre / 360  
- Vacaciones = salario × días_año / 720  
- Indemnización indefinido: tramo &lt;10 SMMLV → 30+20 días/año; ≥10 → 20+15  

## Pendiente v3.0

- [ ] Indemnización término fijo (salarios del tiempo faltante) automática  
- [ ] Promedio salarial variable (asistente)  
- [ ] Deducción aportes del mes de retiro  

## Historial

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | 2026-12-09 | Rediseño CST + parámetros 2026 |
| 1.0 | legado | .xls histórico Contabilizalo |
