# Checklist — cambio de año (cifras normativas)

Bitácora operativa para actualizar Contabilizalo.com **apenas** la DIAN / Gobierno / DANE publiquen cifras del año nuevo (o confirmen proyecciones).

**Principio:** el año SEO de descargas (`getFormatYear()`) cambia solo con la fecha del servidor. El HTML queda en caché: el 1 de enero, `node scripts/revalidate-pages.mjs --year`. Las **cifras** (UVT, SMMLV, calendario, topes) **no** cambian solas: hay que tocar código y, a veces, Excel + artículos.

**Última revisión de esta checklist:** 2026-12-28.  
**Estado ciclo 2027:** SMMLV y auxilio con decreto. UVT 2027 vigente, $55.673, Resolución DIAN 000045 de 2026. Ver [`doc/ops/pendiente-decreto-uvt-smmlv-2027.md`](ops/pendiente-decreto-uvt-smmlv-2027.md).

---

## Calendario típico de publicaciones

| Cuándo (aprox.) | Qué sale | Acción inmediata |
| --- | --- | --- |
| Octubre (DANE) | IPC clase media oct→oct | Anticipar UVT del año siguiente (proyecto DIAN) |
| Nov–dic (DIAN) | **Proyecto** UVT año+1 | Actualizar `UVT_*_PROYECTADA` + copy «proyecto» |
| Dic (antes del 1 ene) | **Resolución** UVT año+1 (Diario Oficial) | Pasar a vigente; quitar badge proyecto |
| Dic (DIAN) | Calendario tributario PDF año+1 | Reemplazar datos calendario herramienta |
| Dic–ene (Gobierno) | Decreto SMMLV + auxilio transporte | Actualizar indicadores laborales + Excel nómina |
| Enero–feb | Ajustes / comunicados DIAN | Revisar GSC + páginas pocket |

---

## 1. Fuente de verdad en código (hacer primero)

Archivo central: [`lib/laborIndicators.ts`](../lib/laborIndicators.ts)

| Constante / dato | Qué actualizar | Fuentes oficiales |
| --- | --- | --- |
| `UVT_20XX` | Valor vigente (COP enteros) | Res. DIAN UVT (art. 868 ET); Normograma / dian.gov.co |
| `UVT_20XX_PROYECTADA` | Valor propuesto o, al firmar, fusionar a vigente | Proyecto DIAN → luego Res. definitiva |
| `SMMLV_20XX` / `AUXILIO_20XX` | Salario mínimo y auxilio | Decretos del Gobierno (MinTrabajo / Presidencia) |
| `LABOR_REVIEWED_AT` | Fecha `YYYY-MM-DD` de revisión Contabilizalo | — |
| `moneyIndicators()` | `status`: `vigente` / `proyectado` / `pendiente`, `source`, `note` | Misma norma |

Config web UVT: [`lib/herramientas/uvt-config.web.ts`](../lib/herramientas/uvt-config.web.ts) — años del convertidor (`defaultKey`, labels, status `vigente`/`proyectada`).

Helpers: [`lib/herramientas/uvt.ts`](../lib/herramientas/uvt.ts) — `uvtEquivalences2026()` (renombrar o parametrizar al año vigente si cambia la API); `roundEt868` no depende del año.

Asientos / ICA Bogotá: [`lib/herramientas/retencion-asientos.ts`](../lib/herramientas/retencion-asientos.ts) — `TAX_JOURNAL_META.uvt2026`, `reviewedAt`, texto bases mínimas reteICA (UVT × 4 / 27).

---

## 2. Consultas pocket (páginas App Router)

| Ruta | Qué revisar |
| --- | --- |
| [`/valor-uvt-colombia`](../app/valor-uvt-colombia/page.tsx) | Hero 2 años; badges Vigente/Proyecto; FAQ/JSON-LD; `REVIEWED_AT`; equivalencias |
| [`/salario-minimo-colombia`](../app/salario-minimo-colombia/page.tsx) | SMMLV/auxilio; tablas 20XX/20XX+1; meta title/description |
| [`/salario-minimo-2027`](../app/salario-minimo-2027/page.tsx) | Landing pico: «cuánto es…» (Trends); anuncio vs decreto; fuentes; FAQ |
| [`/auxilio-transporte-2027`](../app/auxilio-transporte-2027/page.tsx) | Pico Trends «auxilio de transporte 20XX»; tope 2 SMMLV; cruzar a SMMLV |
| [`/salario-minimo-2027-neto`](../app/salario-minimo-2027-neto/page.tsx) | Bruto vs neto trabajador; banners anuncio→vigente |
| [`/costo-empleado-salario-minimo-2027`](../app/costo-empleado-salario-minimo-2027/page.tsx) | Costo empleador; mismos status SMMLV |
| [`/prima-servicios-diciembre-2026`](../app/prima-servicios-diciembre-2026/page.tsx) | Temporada dic (cifras 2026; no espera decreto 2027) |
| [`/intereses-cesantias-2027`](../app/intereses-cesantias-2027/page.tsx) | Plazo intereses ene |
| [`/cesantias-2026-consignacion`](../app/cesantias-2026-consignacion/page.tsx) | Consignación feb |
| [`/quien-declara-renta-colombia`](../app/quien-declara-renta-colombia/page.tsx) | UVT por año gravable (AG N se declara en N+1); topes 1.400 / 4.500 UVT etc. |
| [`/consultas`](../app/consultas/page.tsx) | Meta/copy si menciona años |
| [`lib/pocketTools.ts`](../lib/pocketTools.ts) | Títulos, descriptions y badges con años/montos |
| [`lib/consultasNav.ts`](../lib/consultasNav.ts) | Menú Consultas |

Opcional pero recomendado: enlace cruzado desde convertidor UVT (ya apunta a `/valor-uvt-colombia`).

---

## 3. Herramientas (`/herramientas`)

| ID / ruta | Qué actualizar |
| --- | --- |
| [`/herramientas/convertidor-uvt`](../app/herramientas/convertidor-uvt/page.tsx) | Meta, FAQ, ejemplos en COP; usa `WEB_UVT_CONFIG` |
| [`/herramientas/calendario-tributario`](../app/herramientas/calendario-tributario/page.tsx) | H1/meta «DIAN {año}»; FAQ |
| Datos | [`lib/herramientas/calendario-tributario-data.ts`](../lib/herramientas/calendario-tributario-data.ts) — `CALENDARIO_META`, `OBLIGATIONS_*` desde PDF oficial DIAN |
| Núcleo | [`lib/herramientas/calendario-tributario.ts`](../lib/herramientas/calendario-tributario.ts) — default de obligaciones del año |
| Catálogo nav | [`lib/herramientas/catalog.ts`](../lib/herramientas/catalog.ts) — badges `2026`, títulos calendario/UVT |
| Asientos | UI + meta `reviewedAt` / UVT en reteICA ([`retencion-asientos.ts`](../lib/herramientas/retencion-asientos.ts)) |

**Calendario:** no improvisar fechas. Curar fila a fila desde el PDF `Calendario_Tributario_{año}.pdf` en dian.gov.co.

---

## 4. Descargas / Excel (normativa embebida)

Año en **CTA/SEO** (`withFormatYear`): automático vía [`lib/formatYear.ts`](../lib/formatYear.ts).  
Año **dentro del archivo** o en textos del catálogo: manual.

| Formato / script | Motivo |
| --- | --- |
| Nómina — `scripts/build-nomina-v2.py` + ficha [`doc/formatos/nomina.md`](formatos/nomina.md) | SMMLV, auxilio, IBC, aportes |
| Liquidación contrato / vacaciones | SMMLV, topes laborales |
| Tabla retención — rebuild + [`doc/formatos/tabla-retencion-fuente.md`](formatos/tabla-retencion-fuente.md) | UVT, tarifas, Excel DIAN si hay nuevo |
| Cotización / factura (si citan UVT) | Hoja o celda de referencia UVT |
| [`lib/downloadsCatalog.ts`](../lib/downloadsCatalog.ts) | Descriptions/`linkTitle` con años hardcodeados (p. ej. «nómina 2026», «DIAN mayo 2026») |
| Fichas `doc/formatos/*.md` + [`CHANGELOG.md`](formatos/CHANGELOG.md) | Anotar norma + fecha de revisión |

Tras rebuild Excel: subir/commit `public/downloads/ConTabilizalo_*.xlsx` y verificar modal en `/descargas`.

---

## 5. Artículos / `posts.json`

| Contenido | Acción |
| --- | --- |
| Post `que-es-la-uvt-unidad-de-valor-tributario` | Script [`scripts/update-uvt-legacy-post.py`](../scripts/update-uvt-legacy-post.py) o edición; enlace a `/valor-uvt-colombia` |
| Hub descargas (artículos con UVT/SMMLV en body) | Revisar scripts `update-*-article.py` / `build-downloads-hub.py`; regenerar si aplica |
| Posts de renta / retención / salario en blog | Buscar menciones `$52.374`, `UVT 2026`, SMMLV en `public/data/posts.json` (y Sanity en prod) |
| SEO año en H1/meta de formatos | Preferir `withFormatYear` / `refreshUpdatedForYearHtml`; opcional `scripts/apply-format-year-seo.py` |

**No** poner el año nuevo en el **slug** de formatos evergreen.

---

## 6. Sitemap, menús y docs internas

- [`app/sitemap.ts`](../app/sitemap.ts) — ya lista rutas pocket; no suele requerir año.
- [`doc/herramientas/BACKLOG.md`](herramientas/BACKLOG.md) / [`MOBILE.md`](herramientas/MOBILE.md) — solo si cambian APIs o estados «Hecho».
- Esta checklist: actualizar «Última revisión» y tachar ítems del ciclo actual en el CHANGELOG de formatos.

---

## 7. Procedimiento sugerido (orden)

```mermaid
flowchart TD
  publish[Publican cifra oficial]
  labor[Actualizar laborIndicators + uvt-config]
  pocket[Actualizar páginas pocket + pocketTools]
  tools[Convertidor + asientos + calendario si aplica]
  excel[Rebuild Excel sensibles + catalog]
  posts[Posts / scripts artículos]
  deploy[Build + deploy + smoke URLs]
  gsc[Opcional: validar en GSC / Search]
  publish --> labor --> pocket --> tools --> excel --> posts --> deploy --> gsc
```

1. Confirmar PDF/Diario Oficial (no blogs terceros).
2. Actualizar constantes en `laborIndicators` (+ `uvt-config.web`).
3. Ajustar copy Vigente vs Proyecto en `/valor-uvt-colombia` y convertidor.
4. Si es SMMLV: salario-minimo + nómina Excel.
5. Si es calendario: re-curar `calendario-tributario-data.ts`.
6. `npm run build` y revisar las 3–4 URLs pocket + una descarga.
7. Anotar en `doc/formatos/CHANGELOG.md` con fecha y fuente.

---

## 8. Checklist rápido copiable (ciclo UVT)

Cuando salga la **resolución UVT definitiva** del año nuevo:

- [ ] `UVT_20XX` en `laborIndicators.ts` = valor oficial
- [ ] Quitar o rebajar `*_PROYECTADA`; `status: vigente` + `source: Res. …`
- [ ] `LABOR_REVIEWED_AT`
- [ ] `uvt-config.web.ts` (años del convertidor)
- [ ] `/valor-uvt-colombia` — hero, FAQ, `REVIEWED_AT`, equivalencias
- [ ] `/quien-declara-renta-colombia` — UVT del AG correcto
- [ ] `/herramientas/convertidor-uvt` — meta/FAQ/ejemplos
- [ ] `retencion-asientos.ts` — `uvt2026` / bases reteICA
- [ ] `pocketTools.ts` textos
- [ ] Tabla retención Excel + catálogo si aplica
- [ ] Post legado UVT / scripts
- [ ] Build + deploy
- [ ] Nota en `doc/formatos/CHANGELOG.md`

### Checklist rápido (SMMLV)

- [ ] `SMMLV_20XX` + `AUXILIO_20XX` + notas decretos
- [ ] `/salario-minimo-colombia` + `/salario-minimo-2027` + `/auxilio-transporte-2027`
- [ ] `/salario-minimo-2027-neto` + `/costo-empleado-salario-minimo-2027` (quitar “anunciado”)
- [ ] Rebuild nómina / liquidación / vacaciones
- [ ] Catálogo + fichas formatos laborales
- [ ] `doc/ops/ficha-salario-minimo-2027.md` + `pendiente-decreto-uvt-smmlv-2027.md`
- [ ] Build + deploy + CHANGELOG

### Checklist rápido (calendario DIAN)

- [ ] Descargar PDF oficial año nuevo
- [ ] Reescribir `calendario-tributario-data.ts` + `CALENDARIO_META`
- [ ] Meta/H1/FAQ página calendario + badge en `catalog.ts`
- [ ] Build + deploy + CHANGELOG

---

## 9. Lo que NO hay que tocar “porque cambió el año”

- Slugs de artículos de formatos (`plan-unico-de-cuentas-…`, etc.).
- TRM (API en vivo).
- PUC catálogo estructural (salvo cambio normativo raro).
- Solo por curiosidad: Auto Ads / AdSense (independiente del año civil).

---

## Referencias oficiales (empezar aquí)

- DIAN — UVT / normatividad: https://www.dian.gov.co/normatividad/Paginas/UVT.aspx  
- DIAN — Calendarios tributarios: https://www.dian.gov.co/Calendarios/  
- DIAN — Proyectos de resolución: https://www.dian.gov.co/normatividad/Paginas/Proyectos-de-Resolucion.aspx  
- DANE — IPC (clase media / ingresos medios)  
- Decretos SMMLV: Diario Oficial / Función Pública  

Si una cifra solo aparece en blogs o redes, **no** la publiques como vigente hasta ver resolución o decreto.
