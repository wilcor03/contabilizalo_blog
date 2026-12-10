# Formato: `vacaciones`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `vacaciones` |
| Label UI | Plantilla cálculo de vacaciones en Excel |
| Artículo slug | `plantilla-calculo-vacaciones-excel-gratis` |
| Intención SEO | cálculo vacaciones excel, plantilla vacaciones laboral, vacaciones compensadas |
| Prioridad tráfico | **Alta** |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/media/uploads/files/1/boJyPpYnbyV6IgQCWjER7IQKeTF5o1drFsWIV1yXXVRFcAhVsVh0jZyNhVEL.xlsx` | Histórico didáctico (ejemplos + notas CST) |
| 2.0 | `/downloads/ConTabilizalo_VACACIONES_V2.xlsx` | Calculadora disfrute / compensación |
| Script | `scripts/build-vacaciones-v2.py` | Fuente de verdad v2 |

## Propósito

- Calcular días causados y el valor a pagar por vacaciones (disfrute o compensación en dinero).
- Apoyar pymes y estudiantes con reglas CST claras.
- **No** sustituye nómina electrónica, software de RR.HH. ni asesoría laboral.

## Normativa / referencias (revisión 2026-12-09)

| Tema | Norma / fuente | Notas |
| --- | --- | --- |
| 15 días hábiles / año | Art. 186 CST | Causación proporcional |
| Aviso 15 días | Art. 187 CST | Anticipación al trabajador |
| Remuneración disfrute | Art. 189 CST | Salario ordinario al iniciar |
| Mín. 6 días continuos | Art. 190 CST | No acumulables |
| Compensación / fin contrato | Ley 995/2005; arts. relacionados | Dinero sobre causados |
| Auxilio en base | Doctrina / práctica | **No** entra en vacaciones |
| Fórmula compensación | Uso contable habitual | Base × días / 720 |
| SMMLV / auxilio 2026 | Dec. 1469 y 1470/2025 | Solo referencia en Parámetros |

## Estructura Excel v2.0

1. **Calculo** — modalidad, fechas, base, total  
2. **Promedio** — asistente salario variable / HE / recargos  
3. **Parametros** — empresa + cifras referencia  
4. **Instrucciones**

## Fórmulas / reglas clave

- Días causados = días laborados (360) × 15 / 360  
- Disfrute = base / 30 × días hábiles a disfrutar  
- Compensación = base × días laborados / 720 (= base × días vac. causados / 30)  

- Base = salario ordinario + variables (según modalidad); auxilio = 0  
- Modalidad «Según modalidad»: disfrute → variables 0 por defecto; compensación → incluye promedio HE/recargos  

## Decisiones de diseño

- Una sola tarjeta en `/descargas` + modal v1/v2 (v1 = ejemplos clásicos).  
- Separar disfrute vs compensación para no mezclar bases.  
- Auxilio visible en $0 (rojo suave) para enseñar la exclusión.  
- Promedio opcional; no obliga a llenar 12 meses.

## Pendiente para v3.0

- [ ] Calendario de días hábiles (excluir festivos Colombia)  
- [ ] Vacaciones colectivas / anticipadas con control de saldo  
- [ ] Acumulación art. 190 con tope de años  

## Historial breve

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 2.0 | 2026-12-09 | Rediseño calculadora CST + promedio |
| 1.0 | legado | Ejemplos didácticos Contabilizalo |
