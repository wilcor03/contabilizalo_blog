# ALERTA INTERNA — actualizar al decreto SMMLV / resolución UVT 2027

**No es contenido público.** Checklist operativa para Contabilizalo.

**Revisión:** 2026-12-16  
**Estado:** ambos actos **aún no** en Diario Oficial.

| Acto | Cifra de trabajo | Qué flippear en código |
| --- | --- | --- |
| SMMLV + auxilio 2027 | $1.927.746 / $294.254 | `SMMLV_2027_STATUS` → `'vigente'` + `SMMLV_2027_DECREE` |
| UVT 2027 | $55.673 | `UVT_2027_STATUS` → `'vigente'` + `UVT_2027_RESOLUTION` |

Archivo: [`lib/laborIndicators.ts`](../../lib/laborIndicators.ts)  
Checklist general: [`doc/checklist-cambio-de-ano.md`](../checklist-cambio-de-ano.md)

## Páginas a revisar en el flip SMMLV

- `/salario-minimo-2027`
- `/auxilio-transporte-2027`
- `/salario-minimo-2027-neto`
- `/costo-empleado-salario-minimo-2027`
- `/salario-minimo-colombia`

(El banner público solo dice “pendiente decreto” / “vigente”; el estado sale de las constantes.)

## Páginas UVT

- `/valor-uvt-colombia`
- `/herramientas/convertidor-uvt`
- `/herramientas/sancion-minima-uvt`

## No dependen del decreto 2027

- `/prima-servicios-diciembre-2026`
- `/intereses-cesantias-2027`
- `/cesantias-2026-consignacion`

## Pasos SMMLV

1. Confirmar PDF / Diario Oficial (no blogs).
2. `SMMLV_2027_STATUS = 'vigente'`, `SMMLV_2027_DECREE = 'Decreto …'`, `LABOR_REVIEWED_AT`.
3. Smoke local de las 5 URLs (banner verde / copy vigente).
4. Excel nómina / liquidación / vacaciones + ficha `ficha-salario-minimo-2027.md`.
5. Deploy + redes “ya es oficial”.

## Pasos UVT

1. `UVT_2027_STATUS = 'vigente'` + número de resolución.
2. `uvt-config.web.ts` + tools.
3. **No** tocar topes renta AG 2026 (UVT 2026).
4. CHANGELOG formatos.
