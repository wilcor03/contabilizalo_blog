# Ficha — Salario mínimo / auxilio 2027

**URLs:** `/salario-minimo-2027` · `/auxilio-transporte-2027` · hub `/salario-minimo-colombia`  
**Revisión:** 2026-12-16  
**Estado cifras:** **anunciado** (concertación) — **pendiente decreto** en Diario Oficial.  
**Flip listo:** [`pendiente-decreto-uvt-smmlv-2027.md`](./pendiente-decreto-uvt-smmlv-2027.md).

## Cifras (anuncio 15-dic-2026)

| Concepto | 2026 | 2027 (anunciado) | Δ |
| --- | ---: | ---: | ---: |
| SMMLV | $1.750.905 | $1.927.746 | +10,1% ($176.841) |
| Auxilio transporte | $249.095 | $294.254 | +18,13% ($45.159) |
| SMMLV + auxilio | $2.000.000 | $2.222.000 | +$222.000 |

Vigencia anunciada: **1 ene 2027**.

## Cómo se verificó

1. Anuncio atribuido a la Ministra del Trabajo (Natalia López Fuentes) en mesa de concertación — cobertura El Tiempo / Portafolio (15-dic-2026).
2. Presidencia: pieza oficial de **instalación** de la mesa (27-nov-2026); no trae la cifra final.
3. Portal MinTrabajo: al 15-dic-2026 el boletín del cierre **no** estaba indexado; se deja enlace al home institucional.
4. No se encontró decreto en Diario Oficial / Función Pública al revisar → estado `anunciado`, no `vigente`.
5. Acuerdo parcial: firmaron gremios + CGT/CTC/CDP; CUT y CPC se apartaron.

## Código

- Constantes: `lib/laborIndicators.ts` (`SMMLV_2027`, `AUXILIO_2027`, status `anunciado`).
- Hero: `public/images/consultas/salario-minimo-2027-hero.jpg`.
- Excel nómina/liquidación: **siguen 2026** hasta decreto.

## SEO (Trends 2025–26)

Queries recurrentes: «cuánto es el salario mínimo…», «salario mínimo [año]», «aumento…», **«auxilio de transporte [año]»**.

## Cuando salga el decreto

1. Flip interno en `lib/laborIndicators.ts`: `SMMLV_2027_STATUS = 'vigente'` + `SMMLV_2027_DECREE`.
2. Smoke de landings 2027 (copy “vigente” al lector; sin detalles de código).
3. Actualizar Excel (`build-nomina-v2`, liquidación, vacaciones) + hub descargas.
4. Sustituir OG/hero si cambian cifras.
5. Alerta operativa: [`pendiente-decreto-uvt-smmlv-2027.md`](./pendiente-decreto-uvt-smmlv-2027.md).
