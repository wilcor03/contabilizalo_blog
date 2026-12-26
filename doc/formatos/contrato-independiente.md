# Formato: `contrato-independiente`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `contrato-independiente` |
| Label UI | Contrato para trabajador independiente |
| Artículo slug | `formato-contrato-trabajador-independiente-word` |
| Intención SEO | contrato trabajador independiente, contrato prestación de servicios, contrato por honorarios, modelo word |
| Prioridad tráfico | alta |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/downloads/ConTabilizalo_CONTRATO_INDEPENDIENTE_V1.docx` | Minuta de prestación de servicios |
| Script | `scripts/build-contrato-independiente-v1.py` | Fuente de verdad |

## Propósito para el usuario

- Quién lo usa: empresa o persona que contrata un servicio, e independiente que cobra honorarios.
- Qué problema resuelve: dejar objeto, pago, plazo, seguridad social y autonomía por escrito.
- Qué no es: contrato de trabajo ni minuta de contratación estatal.

## Normativa / referencias (con fecha de revisión)

| Tema | Norma / fuente | Fecha revisión | Notas |
| --- | --- | --- | --- |
| Elementos del contrato de trabajo | CST art. 23 | 2026-12-25 | Actividad personal, subordinación y salario |
| Presunción | CST art. 24 | 2026-12-25 | El servicio personal se presume laboral. El párrafo declarado inexequible en C-665 de 1998 no se cita como vigente |
| IBC independientes | Ley 2277 de 2022 art. 89; ABC UGPP enero 2026 | 2026-12-25 | 40% del valor mensualizado sin IVA; piso 1 SMMLV en prestación de servicios |
| ARL contratistas | Decreto 1072 de 2015 arts. 2.2.4.2.2.2, 2.2.4.2.2.5 y 2.2.4.2.2.13; Decreto 1273 de 2018 | 2026-12-25 | Contrato escrito mayor a un mes: afilia el contratante. Pago I-III contratista; IV-V contratante |
| Documento soporte | Resolución DIAN 000167 de 2021 | 2026-12-25 | Cuando el adquirente debe soportar compra a no obligado a facturar |
| Mínimo 2027 | Decreto 1985 de 2026 | 2026-12-25 | Piso de cotización desde el 1 de enero de 2027: $1.927.746 |

## Estructura del Word

1. Instrucciones y aviso.
2. Minuta de prestación de servicios con doce cláusulas.

## Decisiones de diseño

- Deja explícito que el título del contrato no tapa la subordinación.
- No incluye cláusula de horario ni de reglamento interno.
- Año SEO 2027 en diciembre vía `EARLY_FORMAT_YEAR`.

## Pendiente para próxima versión

- [ ] Anexo de cronograma de entregables.

## Historial breve

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 1.0 | 2026-12-25 | Primera publicación local |
