# Backlog de crecimiento — desde AdSense + GSC + calendario

Fuente AdSense: [`report-adsense-history-2026-12-15.md`](./report-adsense-history-2026-12-15.md)  
Medición: [`plan-medicion.md`](./plan-medicion.md) · Meta: [`meta-adsense-6m.md`](./meta-adsense-6m.md) ($40 web / 6m)  
Ritual: `python scripts/metrics/ritual.py --write` · Calendar: `publish_review_calendar.py --apply`

**Última refactor:** 2026-12-22. Marca ítems al cerrar; no dupliques oleadas ya hechas.

## Principios (del informe de picos)

1. Erosión −74% earnings 90d → **anti zero-click** (tools, descargas, FAQ útil) + CTR.
2. **Manual / in-article** gana a Auto y a sidebar → no sacrificar `NEW_blog-dentro-parrafos` / CONTA20 in-content.
3. Cliffs con PV≈0 (ej. W21–W23) → **tráfico/index**, no “más ads”.
4. Publicar en ventanas **ene (SMMLV), mar–abr (renta), nov–dic (UVT)**.

---

## P0 — Ahora (esta semana / quincena)

| # | Acción | Por qué | Estado | Medir |
| --- | --- | --- | --- | --- |
| 1 | Ritual semanal `run_all` + `ritual.py` | Sin snapshot no hay Δ | Pendiente habitual | `ritual.md` OK |
| 2 | Δ oleada 2 a +14d / +28d vs baseline `2026-12-15` | Overlays ya en código | En curso | watch_paths CTR/clicks |
| 3 | Confirmar in-article en landings/tools con tráfico (UVT, topes, sanción, SMMLV, TRM) | Units 90d: in-article RPM líder | Parcial | AdSense by unit |
| 4 | GSC Experiencia CWV (campo) | Lab PSI home 98; campo = ranking | Pendiente | Buena vs mala |
| 5 | Cliffs nov–dic 2026: cruzar PV AdSense vs clics GSC | ¿erosión o index? | Hecho 2026-12-22: PV estable, RPM bajo; Google aún no indexa apex del hub | 7d PV + GSC |
| 6 | Enlace legacy → artículo hub + reenviar sitemap | URLs nuevas sin índice; caja menor y kardex no enlazaban el hub | Hecho 2026-12-22: enlace en posts legacy y en `/admix`; sitemap reenviado. Índice apex se mide el 29 dic | Inspección GSC + impresiones hub al 29 dic |
| 7 | `watch_paths` del hub `/descargas` | Medir sin filtrar a mano | Hecho 2026-12-22 | GSC pages del hub |

## P1 — Contenido / producto (próximas 2–6 semanas)

| # | Acción | Origen | Estado |
| --- | --- | --- | --- |
| 1 | Oleada 3: 5–10 URLs del próximo `report.md` (no re-editar oleada 1/2) | GSC CTR bajo | Por snapshot |
| 2 | Calculadora retefuente simplificada (UVT×4 / ×27) | interactive-backlog | Backlog |
| 3 | Refuerzo `/formato-recibo-de-caja-menor` (CTA arriba + checklist) | 5.6k+ imp | Backlog |
| 4 | Highlight “próximo vencimiento” NIT en calendario | interactive-backlog | Backlog |
| 5 | CWV: diferir GA `lazyOnload`; ads under-fold con IO si campo lo pide | cwv-audit | Opcional |
| 6 | Quitar CSS fonts.googleapis si ya hay `next/font` | cwv-audit | Quick win |
| 7 | Artículos y formatos de las variantes validadas el 23 dic 2026 | [`keywords-variantes-2026-12-23.md`](./keywords-variantes-2026-12-23.md) | Por escribir |

### Artículos a escribir — variantes del 23 dic 2026

Fuente: búsqueda Google Colombia sin cookies. Detalle en [`keywords-variantes-2026-12-23.md`](./keywords-variantes-2026-12-23.md). Las frases de abrir un Excel sin la clave quedan fuera.

Orden de escritura:

1. Reescribir `/que-son-celdas-filas-columnas-y-rangos-en-excel` para «que es un rango en excel».
2. Reescribir `/9-contabilizacion-de-gastos-pagados-por-anticipado` para «contabilizar gastos anticipados».
3. En `/33-como-se-contabilizan-los-sobrantes-en-caja`, responder arriba si el sobrante de caja es activo o pasivo.
4. Artículo `/como-poner-contrasena-a-un-archivo-de-excel`, con la frase de abrir el archivo. Enlazar `/proteger-celdas-hojas-y-libros-de-excel`.
5. Formato `/formato-libro-diario-y-libro-mayor-excel-gratis` para las frases de libro diario y libro mayor en Excel. Material de práctica; no reemplaza libros oficiales ni software.
6. Formato de estado de resultados en Excel, enlazado desde `/que-es-y-como-elaborar-un-estado-de-resultados-paso-a-paso`.
7. Formato de flujo de caja en Excel.
8. Formato de cuenta de cobro en Excel para Colombia.
9. Formato de paz y salvo laboral, con la nota de que no reemplaza la liquidación.
10. Artículo del asiento de aportes de socios.

Quedan para otra medición, con una frase más específica: desbloquear macros, vista protegida y archivo de Excel descargado.

## P2 — Calendario editorial 2026→2027

| Mes | Foco | Acciones concretas |
| ---: | --- | --- |
| **01** | SMMLV | Actualizar landing + checklist año; CTA nómina; empujar `/costo-empleado-salario-minimo-2027` + `/salario-minimo-2027-neto` |
| **01–02** | Cesantías | `/intereses-cesantias-2027` (31 ene) · `/cesantias-2026-consignacion` (≤15 feb) |
| **02** | UVT consolidada | Verificar cifras en tools / hub · flip [`pendiente-decreto-uvt-smmlv-2027.md`](./pendiente-decreto-uvt-smmlv-2027.md) |
| **03–04** | Renta PN | Empujar topes-renta + quien-declara; in-article |
| **05** | IVA / 300 | Solo si GSC lo pide (mayo $ flojo en muestra) |
| **08** | Mid-year | Oleada CTR + hub formatos |
| **10–11** | UVT año+1 | Proyección + tools + YouTube→hub |
| **12** | Resolución UVT | Fijar oficial + cambio de año |

## Ya hecho (no reabrir sin dato)

- Canónica apex + `FORCE_APEX_REDIRECT`
- Oleada 1 y 2 (overlays / posts)
- Tools: sanción mínima UVT, topes renta; hub UVT
- Mid-ads en landings clave
- Informe AdSense ~16m + audit CWV lab

## Cómo refrescar este backlog

1. Mensual: `analyze_adsense_history.py --publish-doc` → relee cliffs / units.
2. Cada oleada: copia top URLs del `report.md` a `OLEADA-N.md` y enlázalas aquí en P1.
3. Tras deploy de tool/landing: añade path a `watch_paths` en `scripts/metrics/projects/contabilizalo.json`.
