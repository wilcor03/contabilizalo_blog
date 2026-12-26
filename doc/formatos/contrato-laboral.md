# Formato: `contrato-laboral`

## Identificación

| Campo | Valor |
| --- | --- |
| id catálogo | `contrato-laboral` |
| Label UI | Formato de contrato laboral |
| Artículo slug | `formato-contrato-laboral-word` |
| Intención SEO | formato de contrato laboral, modelo de contrato de trabajo, contrato laboral word, término fijo, término indefinido, obra o labor |
| Prioridad tráfico | alta |

## Archivos

| Versión | Ruta | Notas |
| --- | --- | --- |
| 1.0 | `/downloads/ConTabilizalo_CONTRATO_LABORAL_V1.docx` | Tres minutas editables |
| Script | `scripts/build-contrato-laboral-v1.py` | Fuente de verdad |

## Propósito para el usuario

- Quién lo usa: pyme o empleador persona natural que va a vincular a un trabajador.
- Qué problema resuelve: dejar por escrito cargo, salario, jornada, duración y firmas.
- Qué no es: formato oficial del Ministerio, contrato de independiente ni minuta estatal.

## Normativa / referencias (con fecha de revisión)

| Tema | Norma / fuente | Fecha revisión | Notas |
| --- | --- | --- | --- |
| Contrato escrito | CST art. 39 | 2026-12-25 | Contenido mínimo y un ejemplar por parte |
| Indefinido | CST art. 47, Ley 2466 de 2025 art. 5 | 2026-12-25 | Regla general; preaviso 30 días sin sanción |
| Fijo y obra | CST art. 46, Ley 2466 de 2025 art. 6 | 2026-12-25 | Escrito; fijo máximo 4 años |
| Periodo de prueba | CST arts. 76 a 80 | 2026-12-25 | Escrito; máximo 2 meses o 1/5 si el fijo dura menos de un año |
| Jornada | CST art. 161, Ley 2466 de 2025 art. 11; Ley 2101 de 2021 | 2026-12-25 | 42 horas semanales desde el 15 de julio de 2026 |
| Periodos de pago | CST art. 134 | 2026-12-25 | Jornal máximo una semana; sueldo máximo un mes |
| Mínimo 2027 | Decreto 1985 de 2026 | 2026-12-25 | $1.927.746 desde el 1 de enero de 2027 |
| Auxilio 2027 | Decreto 1986 de 2026 | 2026-12-25 | $294.254 desde el 1 de enero de 2027 |

## Estructura del Word

1. Instrucciones y aviso.
2. Minuta a término indefinido.
3. Minuta a término fijo.
4. Minuta por obra o labor.

## Decisiones de diseño

- Word, no Excel: el contrato se firma.
- Salario en blanco. Las cifras 2027 van en instrucciones y en el artículo.
- Año SEO 2027 en diciembre vía `EARLY_FORMAT_YEAR`. El slug no lleva año.

## Pendiente para próxima versión

- [ ] Versión con teletrabajo y auxilio de conectividad como anexo.

## Historial breve

| Versión | Fecha | Cambio |
| --- | --- | --- |
| 1.0 | 2026-12-25 | Primera publicación local |
