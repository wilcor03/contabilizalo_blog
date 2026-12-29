# Changelog de formatos descargables

Registro cronológico. Entradas más recientes arriba.

## 2026-12-28

### Tabla de retención — pesos con UVT 2027

- UVT 2027: $55.673, Resolución DIAN 000045 de 2026, Diario Oficial 53.733.
- Versión recomendada: v3.1 `ConTabilizalo_TABLA_RETENCION_FUENTE_V3_1.xlsx`, con bases en pesos aproximadas al artículo 868.
- La v3.0 en UVT queda en el modal. La v2.0 sigue para pagos de 2026.
- Artículo `/tabla-retencion-en-la-fuente-excel` y guía `/tabla-retencion-laboral` muestran las bases y los cortes en pesos.

## 2026-12-26

### Tabla de retención — descarga 2027

- `tabla-retencion-en-la-fuente-excel` pasa a la tabla de pagos de 2027, en UVT. La UVT 2027 sigue sin resolución oficial, así que el archivo no publica pesos de 2027.
- Versión recomendada: v3.0 `ConTabilizalo_TABLA_RETENCION_FUENTE_V3.xlsx`. La v2.0 queda para el cierre de pagos de 2026.
- El año SEO del artículo pasa a 2027. Se quitó `HELD_FORMAT_YEAR`.
- Script: `scripts/build-tabla-retencion-v3.py`.

### IVA de licores — artículo con más contexto

- `formato-iva-licores-excel` explica la regla del 5% y el 19%, la cerveza, el impuesto al consumo y el ejemplo de la botella.
- El nombre visible pasa de «cuenta» a «cálculo», para no confundirlo con una cuenta contable.

### Reforma — seis descargables de práctica

- `tabla-renta-personas-excel`: tabla en UVT, declaración de 2027, ejemplo y dividendos.
- `formato-iva-licores-excel`: precio, IVA al 5% y al 19%.
- `lista-impuesto-patrimonio-excel`, `lista-seguridad-social-contratistas-excel`, `lista-normalizacion-tributaria-excel` y `lista-cierre-proceso-dian-excel`: listas de revisión. No liquidan el formulario oficial.
- Script: `scripts/build-reforma-descargas-v1.py`.

### Tabla de retención — aviso 2027 y año del artículo

- El artículo `/tabla-retencion-en-la-fuente-excel` avisa que el Excel en pesos es para pagos de 2026 y enlaza `/tabla-retencion-laboral`.
- El año SEO de ese artículo queda en 2026 hasta reconstruir el archivo con la UVT 2027 y la tabla nueva del artículo 383. Así el 1 de enero el título de la descarga no compite con la guía de 2027.

## 2026-12-25

### Contratos laboral e independiente — formatos nuevos v1.0

- `formato-contrato-laboral-word`: Word `ConTabilizalo_CONTRATO_LABORAL_V1.docx` con minutas indefinido, fijo y obra o labor.
- `formato-contrato-trabajador-independiente-word`: Word `ConTabilizalo_CONTRATO_INDEPENDIENTE_V1.docx` de prestación de servicios.
- Revisión normativa: CST, Ley 2466 de 2025, Decretos 1985 y 1986 de 2026, Ley 2277 de 2022 art. 89 y Decreto 1072 de 2015.
- Fichas: [contrato-laboral.md](./contrato-laboral.md) y [contrato-independiente.md](./contrato-independiente.md).

### Colilla de pago de nómina — formato nuevo v1.0

- `formato-colilla-de-pago-nomina-excel`: plantilla `ConTabilizalo_COLILLA_PAGO_V1.xlsx`.
- Colilla imprimible, periodo de hasta 12 trabajadores y aportes del empleador informativos.
- No es nómina electrónica. Ficha: [colilla-pago.md](./colilla-pago.md).

### Libro diario y libro mayor — formatos nuevos v1.0

- `formato-libro-diario-excel-gratis`: plantilla `ConTabilizalo_LIBRO_DIARIO_V1.xlsx` con cuadre por asiento.
- `formato-libro-mayor-excel-gratis`: plantilla `ConTabilizalo_LIBRO_MAYOR_V1.xlsx` con movimientos, resumen y mayor de una cuenta.
- Los dos archivos son de estudio y práctica. No reemplazan los libros del comerciante ni el software contable.
- Fichas: [libro-diario.md](./libro-diario.md) y [libro-mayor.md](./libro-mayor.md).

### ADMIX — la URL indexada vuelve a servir el artículo

- `descarga-gratis-plantilla-excel-avanzada-control-inventario` deja de redirigir a `/admix`. El artículo responde la búsqueda de plantilla de inventario con entradas, salidas y macros, y enlaza a `/admix` y a la guía `plantilla-admix-inventarios-excel-gratis`.
- Se conservan descarga, video, taller y la landing `/admix`.
- Redirect que se mantiene: `/apps/plantilla-excel-inventarios-pro` → `/admix`.

## 2026-12-22

### Documento soporte DIAN — Excel de apoyo v1.0

- `public/downloads/ConTabilizalo_DOCUMENTO_SOPORTE_V1.xlsx`: registro de compras, resumen semanal, plantilla física y nota de ajuste.
- Anotaciones en el libro, en `/documento-soporte-dian` y en el artículo `formato-documento-soporte-dian-excel`: no transmite a la DIAN ni genera CUDS; la hoja física es solo para quien genera en físico (Res. 000227 de 2025, art. 1.5.2.6.1).
- Ficha: [documento-soporte-dian.md](./documento-soporte-dian.md). Script: `scripts/build-documento-soporte-v1.py`.

## 2026-12-18

### Hub Descargas — SEO de artículos y publicación

- Artículos de categoría `descargas` (y `tabla-retencion-en-la-fuente-excel`) listos para Sanity: guías con intención de búsqueda, FAQ y enlace a `/descargas`.
- Reescritos cuerpos genéricos (factura, macros, códigos VBA, conciliación ejemplo/diligenciado) y ampliadas guías cortas (caja menor, retención, documento equivalente, nota crédito).
- `plantilla-digito-verificacion-nit-excel`: artículo completo, enlace al hub y portada `cover-plantilla-digito-verificacion-nit-excel-4738a1e2da.jpg`.

## 2026-12-09

### Calendario tributario DIAN 2026 (herramienta)

- `/herramientas/calendario-tributario` — NIT + obligaciones (retención, IVA, renta) → fechas por último dígito.
- Datos curados del PDF oficial DIAN 2026; núcleo `lib/herramientas/calendario-tributario*.ts`.
- Lista de espera alertas/app: `POST /api/calendario-alertas-waitlist` (membresía futura).

### Plantilla Excel DV NIT (sin macros)

- `public/downloads/ConTabilizalo_DIGITO_VERIFICACION_NIT_V1.xlsx` — pegar varios NIT; fórmulas protegidas; sin macros.
- Catálogo `digito-verificacion-nit-excel` + artículo hub `plantilla-digito-verificacion-nit-excel`.
- CTA en `/herramientas/digito-verificacion-nit`. Script: `scripts/build-digito-verificacion-nit-excel.py`.

### Herramientas — hub + DV NIT + convertidor UVT (live)

- `/herramientas` + menú **Herramientas** (nav desktop/móvil, footer, sitemap).
- `/herramientas/digito-verificacion-nit` — SEO «cómo calcular DV NIT (RUT)»; calculadora destacada + AdSense.
- `/herramientas/convertidor-uvt` — UVT↔COP + AdSense.
- Núcleo móvil-ready: `lib/herramientas/` (`nit-dv`, `uvt`, `catalog`) + `doc/herramientas/MOBILE.md`.
- Backlog: `retencion-asientos` (retención entre regímenes + asientos exportables Excel/plano/API).

### Consultas pocket (TRM + salario mínimo + renta)

- `/trm-dolar-hoy` — TRM en vivo (datos.gov.co), ISR 1h.
- `/salario-minimo-colombia` — SMMLV/auxilio 2026 vigente + 2027 anunciado (concertación 15-dic-2026); aportes, provisiones, UVT.
- `/salario-minimo-2027` — landing pico SEO («cuánto es…»); hero + OG; sección «cómo verificamos»; ficha `doc/ops/ficha-salario-minimo-2027.md`.
- Temporada dic–feb 2026/27 (2026-12-16): `/prima-servicios-diciembre-2026`, `/costo-empleado-salario-minimo-2027`, `/salario-minimo-2027-neto`, `/intereses-cesantias-2027`, `/cesantias-2026-consignacion` + helpers `minWageEmployerCost` / `calcularPrima` en `laborIndicators.ts`. Flip decreto/UVT: `doc/ops/pendiente-decreto-uvt-smmlv-2027.md`.
- `/herramientas/calculadora-prima-servicios` — calculadora 3 pasos + artículo prima enriquecido (plazos, renuncia, mitos).
- `/auxilio-transporte-2027` — pico «auxilio de transporte 2027» ($294.254 anunciado); tope 2 SMMLV.
- UVT 2027: sigue **proyecto** DIAN $55.673 al 15-dic-2026 (sin resolución definitiva); topes/renta/convertidor sin flip a vigente.
- `/quien-declara-renta-colombia` — topes AG 2025/2026 (declarar en 2026/2027) + nota empresas.
- Hub `/consultas` + menú **Consultas**; categoría CMS `informacion-util`.
- `lib/pocketTools.ts`, `lib/consultasNav.ts`, `lib/laborIndicators.ts`.

### ADMIX — landing `/admix` + modal videos + VBA lock + waitlist PRO

- Página ventas FREE (descarga) vs PRO (próximamente: CxC/CxP, más registros, UI, reportes).
- Modal «Cómo utilizar» usa los 11 videos del Excel; enlace al curso.
- VBA del FREE **bloqueado** en publish (`scripts/admix_vba_lock.py` / `ADMIX_VBA_PASSWORD`); Refresh All OK.
- `/admix#lista-pro` + `POST /api/admix-pro-waitlist` capturan leads del lanzamiento PRO.
- Categoría/artículos Inventarios → CTA a `/admix`.
- Redirect 301 vigente entonces: `descarga-gratis-plantilla-excel-avanzada-control-inventario` y `/apps/plantilla-excel-inventarios-pro` → `/admix`. El artículo de la primera URL se restauró el 25 de diciembre de 2026.

## 2026-12-09

### Fase 2 — oleada 2 Search Console

- Slugs: `comprobante-de-ingreso`, `30-reembolso-de-caja-menor-y-su-contabilizacion`, `formato-de-cotizacion`, `como-realizar-una-liquidacion-de-contrato-en-excel-paso-a-paso`, `macro-para-renombrar-archivos-e-imagenes-con-excel`, `menu-personalizado-en-excel-con-vba-ventana-flotante`, `como-registrar-una-devolucion-en-entrada-en-kardex`, `ejemplo-metodo-promedio-ponderado-en-inventarios`, `rete-fuente-a-trabajadores-procedimiento-1`, `unificar-varias-hojas-de-excel-en-una-sola`, `documentos-contables-y-no-contables`, `contabilizacion-servicios-publicos`.
- Misma política: URL conservada, aviso v2/FAQ, related al hub, `legacyPostSlugs` donde hay archivo en catálogo.
- Script: `scripts/update-fase2-top-gsc-posts.py`.

## 2026-12-09

### Fase 2 — top Search Console (posts históricos)

- Slugs: `formato-recibo-de-caja-menor`, `descarga-gratis-plantilla-excel-avanzada-control-inventario`, `cuentas-contables-de-contabilidad`, `el-comprobante-de-egreso`, `tarjeta-de-kardex`.
- Aviso v2 + FAQ corta + `relatedPosts` al hub; URL conservada.
- Catálogo: `legacyPostSlugs` para año SEO + modal en esos posts.
- Script: `scripts/update-fase2-top-gsc-posts.py`.

## 2026-12-09

### ADMIX inventarios (macros) → FREE v2.0.0 (pre-deploy)

- Fix error 5 «Limpiar filtros»: solo `SlicerCaches.ClearManualFilter` (sin `PivotTable.ClearAllFilters`).
- KPIs del panel sobre super-kardex; `TIPO TERCERO` legible.
- Layout informe: oculta overlays Título/Subtítulo y fija geometría de segmentadores al abrir.
- Demo con datos: `scripts/build-admix-demo-data.py`.

### ADMIX inventarios (macros) → FREE v2.0.0 (lanzamiento web)

- Número de producto público: **ADMIX FREE 2.0.0** (consolida el trabajo técnico previo de informe/export/ActiveX).
- Integridad: guarda de stock insuficiente en salidas; `ClassProducto.eliminar` bloquea si hay kardex.
- Respaldo: macro `crearCopiaRespaldo` (MEDIADORES / Varios) + guía en METODOS_COSTO y LEEME.
- Teaser PRO: `VERSION_PRO_URL` → WhatsApp `573124910627` (pago); FREE sigue gratis en `/descargas`.
- Catálogo, artículo hub, ficha y badge alineados a 2.0.0.

### ADMIX inventarios (macros) → v2.1.6 (interno previo al relabel 2.0.0)

- `REPORTES`: plantilla de fórmulas super-kardex (temps BS:CO), actualiza `CONT_RANGO_SUPER_KARDEX`, refresca pivot del informe interactivo.
- Export: ScreenUpdating, validación vacío, AutoFit, encabezado con versión; sin datos no falla.
- `FrmProd`: MkDir `imagenes` + ID siguiente seguro; `ClassTercero` ID seguro sin Max sobre encabezado.

### ADMIX inventarios (macros) → v2.1.5

- Iconos del panel: se mantienen los originales v1 (revert del swap de media grande).
- Fix runtime 1004: `AdvancedFilter` solo si hay ≥1 fila de datos (`fila_final >= 5`) en ClassDoc / ClassProducto / ModCardex / ProdMod.

### ADMIX inventarios (macros) → v2.1.4

- UX panel ADMIX: textos, fills Contabilizalo e iconos rail vía ZIP (`polish_admix_panel_zip`); ActiveX intacto.
- `METODOS_COSTO` con ejemplo numérico y columnas. Misma URL ZIP v2 + gate `Object.Name`.

### ADMIX inventarios (macros) → v2.1.3

- Causa raíz demostrada: Excel Save renombra `Object.Name` a `CommandButtonN` y desconecta los `btn*_Click` de `Hoja7`.
- Publicación: VBA parcheado inyectado en paquete ActiveX pristine; `METODOS_COSTO` como XML inlineStr.
- Gate de build: mismatch ActiveX → abort. Misma URL ZIP v2.

### ADMIX inventarios (macros) → v2.1.2

- Mitigaciones parciales (Design Mode / no Hoja7); el Save de Excel seguía rompiendo ActiveX.

### ADMIX inventarios (macros) → v2.1.0

- Versionado semver de 3 dígitos (`2.1.0`) en VBA, catálogo y UI.
- `ModCosto` (promedio operativo); hoja `METODOS_COSTO` (Colombia: promedio / PEPS / específico / UEPS).
- Panel ADMIX: iconos PNG Contabilizalo; ActiveX intacto.
- Tests: `scripts/test_admix_unit.py` (COM) + `scripts/test_admix_costing_pure.py`.
- Misma URL ZIP/xlsm v2; ficha `admix-inventarios.md` actualizada.

### ADMIX inventarios (macros) → v2.0 real

- Ya no es el mismo ZIP etiquetado: build VBA sobre `ADMIX_FREE_V1.0.0` (bugs UX, `Workbook_Open`, PRO URL, buscador productos).
- Publicación: `/downloads/ConTabilizalo_ADMIX_INVENTARIOS_V2.zip` (+ `.xlsm`); v1 clásica sigue en media.
- Artículo hub `plantilla-admix-inventarios-excel-gratis` + ficha `admix-inventarios.md`.
- Script: `scripts/build-admix-v2.py` (Excel COM; clave curso histórica `0330`).

### Tabla retención en la fuente → v2.0 (SEO alta)

- Artículo en **Publicaciones Contabilizalo**: `/tabla-retencion-en-la-fuente-excel` (slug sin año).
- Card en `/descargas` + modal: v2 Contabilizalo + complemento Excel DIAN (Comunicado 070).
- UVT 2026 $52.374 vigente; hoja proyección UVT 2027 $55.673 (**proyecto**, no definitiva al 09/12/2026).
- Script: `scripts/build-tabla-retencion-v2.py`. Ficha: `tabla-retencion-fuente.md`.

### RUES + anexos → v2.0 (PDF editables)

- `formulario-rues`, `anexo-rues-establecimiento`, `anexo-otras-entidades`.
- Fuente: PDF oficiales con AcroForm (CC Medellín / RUES unificado).
- Artículos hub Descargas + cards en `/descargas`; aviso en posts Emprendimiento antiguos.
- Script: `scripts/build-rues-formats-v2.py`.

## 2026-12-09

### Copy macros + inventario PDFs RUES

- UI `/descargas`: «Active las macros para poder usarlas.»
- Inventario: solo 3 PDFs AcroForm en el sitio (RUES, establecimiento, otras entidades); datan de **2014**. Cola y fuentes oficiales en `pendientes.md`.

### Macros — republicar archivo real como v2 (sin guías vacías)

- Decisión: **no** regenerar VBA; **no** servir Excel guía vacío como “recomendado”.
- v2.0 = **copia idéntica** del .xlsm/.txt funcional en `/downloads/ConTabilizalo_MACRO_*_V2.*` (MD5 = media v1).
- Modal: v2 recomendada (republicado) + v1 clásica (media).
- Utilidades `extraer-numeros-sin-macros` y `palabras-aleatorias`: misma política (v2 = xlsx real, se eliminaron `*_GUIA_V2.xlsx`).
- UI `/descargas`: títulos **Plantillas Excel** / **Macros Excel (VBA)**; la búsqueda sigue plana (mezcla ambas).

### Retenciones Word→Excel → v2.0 (madurez alta)

- `certificado-retencion`: art. 381 ET; ≠ Formulario 220.
- `carta-retencion` + `certificacion-independiente`: fieles al Word (art. 329 ET); ≠ nómina / ≠ certificación laboral de empleo.
- Scripts: `build-certificado-retencion-v2.py`, `build-carta-retencion-v2.py`, `build-certificacion-independiente-v2.py`.
- Fichas en `doc/formatos/`.

### `puc` → v2.0 (madurez alta)

- Script: `scripts/build-puc-v2.py` (extrae cuentas del xlsx v1 del sitio).
- ~2437 cuentas con nombre; typo 5→9395; sin códigos inventados.
- Hojas: Estructura, Catalogo (filtro), PyME_sugerido, Instrucciones.
- Decreto 2650/1993 + disclaimer NIIF/CTCP.
- Detalle: [puc.md](./puc.md)

### `documento-equivalente` + `nota-credito-debito` → v2.0 (madurez alta)

- Equivalente: pedagógico (IVA teórico/asumido); disclaimer ≠ documento soporte DIAN.
- Notas: NC + ND contables con asiento y cuadre DB/CR; disclaimer ≠ NC/ND electrónicas.
- Scripts: `build-documento-equivalente-v2.py`, `build-nota-credito-debito-v2.py`.
- Fichas: [documento-equivalente.md](./documento-equivalente.md), [nota-credito-debito.md](./nota-credito-debito.md).

### Paquete caja menor → v2.0 (madurez alta)

- `recibo-caja-menor`: `scripts/build-recibo-caja-menor-v2.py` → desembolso fondo fijo + registro.
- `arqueo-caja`: `scripts/build-arqueo-caja-v2.py` → conteo billetes/monedas + cuadre.
- `arqueo-reembolso`: `scripts/build-arqueo-reembolso-v2.py` → gastos + total a reintegrar.
- Hallazgo: v1 de arqueo y reembolso era el **mismo .xls** (MD5 idéntico); v2 diferencia foco.
- Fichas: [recibo-caja-menor.md](./recibo-caja-menor.md), [arqueo-caja.md](./arqueo-caja.md), [arqueo-reembolso.md](./arqueo-reembolso.md).

### `kardex` → v2.0 (madurez alta)

- Script: `scripts/build-kardex-v2.py`
- Archivo: `public/downloads/ConTabilizalo_KARDEX_INVENTARIOS_V2.xlsx`
- Promedio ponderado (VU salida automático) + PEPS con panel de capas.
- Artículo: `/formato-kardex-inventarios-excel-gratis`
- Detalle: [kardex.md](./kardex.md)

### `vacaciones` → v2.0 (madurez alta)

- Script: `scripts/build-vacaciones-v2.py`
- Archivo: `public/downloads/ConTabilizalo_VACACIONES_V2.xlsx`
- Disfrute / compensación en dinero; días causados; base sin auxilio; hoja Promedio.
- Artículo: `/plantilla-calculo-vacaciones-excel-gratis`
- Detalle: [vacaciones.md](./vacaciones.md)

### Backlog documentado: Fase 2 blog histórico

- Tras optimizar los Excel del hub: retocar posts viejos (otras categorías) que ya hablan de esos formatos.
- Conservar URLs; mencionar v2; no duplicar el long-form de Descargas. Ver [pendientes.md](./pendientes.md).

### `liquidacion-contrato` → v2.0 (madurez alta)

- Script: `scripts/build-liquidacion-contrato-v2.py`
- Archivo: `public/downloads/ConTabilizalo_LIQUIDACION_CONTRATO_V2.xlsx`
- Cesantías, intereses 12%, prima, vacaciones, indemnización art. 64 opcional; SMMLV/auxilio 2026.
- Artículo: `/plantilla-liquidacion-contrato-trabajo-excel`
- Detalle: [liquidacion-contrato.md](./liquidacion-contrato.md)

### `cuentas-pagar-cobrar` → v2.0 (madurez alta)

- Script: `scripts/build-cuentas-pagar-cobrar-v2.py`
- Archivo: `public/downloads/ConTabilizalo_CUENTAS_PAGAR_COBRAR_V2.xlsx`
- Panel CxC/CxP, aging 1-30-60-90, filtros, notas de gestión; fecha de corte en Empresa.
- Semáforo clásico Contabilizalo: Aviso (vence−corte) + CF verde &gt;19 / amarillo 6–19 / rojo &lt;6.
- Artículo: `/plantilla-cuentas-por-pagar-y-cobrar-excel`
- Detalle: [cuentas-pagar-cobrar.md](./cuentas-pagar-cobrar.md)

### Año SEO dinámico

- `getFormatYear()` desde fecha del servidor (sin constante hardcodeada).
- Meta/H1/CTAs/blurb se sincronizan en runtime; `revalidate = 86400` en `app/[slug]`.

### `conciliacion-01` → v2.0 (madurez alta)

- Script: `scripts/build-conciliacion-bancaria-v2.py`
- Archivo: `public/downloads/ConTabilizalo_CONCILIACION_BANCARIA_V2.xlsx`
- Método clásico extracto vs libros; Partidas; Extracto; Libros; cuadre a cero.
- Artículo: `/formato-conciliacion-bancaria-excel-gratis`
- Detalle: [conciliacion-bancaria.md](./conciliacion-bancaria.md)

### `cotizacion` → v2.0 (madurez alta)

- Script: `scripts/build-cotizacion-v2.py`
- Archivo: `public/downloads/ConTabilizalo_COTIZACION_V2.xlsx`
- Oferta productos/servicios; emisor PN/empresa; IVA 0/5/19; vigencia; condiciones; registro; UVT 2026 $52.374; no es FE DIAN.
- Artículo: `/formato-cotizacion-excel-gratis`
- Detalle: [cotizacion.md](./cotizacion.md)

### Año SEO en hub Descargas

- `lib/formatYear.ts` (`FORMAT_YEAR=2026`) + `withFormatYear()` en CTAs (`downloadSeo`, `DownloadButton`, `PostBody`).
- Script anual: `scripts/apply-format-year-seo.py` (meta de todos los posts `descargas`; slug intacto).
- Convención documentada en README y regla Cursor AdSense/SEO.

### `comprobante-egreso` → v2.0 (madurez alta)

- Script: `scripts/build-comprobante-egreso-v2.py`
- Archivo: `public/downloads/ConTabilizalo_COMPROBANTE_EGRESO_V2.xlsx`
- Egreso imprimible + Registro + Empresa + Instrucciones; bruto/retenciones/neto; control de cuadre medios; Anexo 6; no es documento soporte DIAN.
- Artículo: `/formato-comprobante-de-egreso-excel-gratis` (categoría `descargas`).
- Detalle: [comprobante-egreso.md](./comprobante-egreso.md)

### `recibo-caja-ingreso` → v2.0 (madurez alta)

- Script: `scripts/build-recibo-caja-ingreso-v2.py`
- Archivo: `public/downloads/ConTabilizalo_RECIBO_CAJA_INGRESO_V2.xlsx`
- Recibo imprimible + Registro + Empresa + Instrucciones; Anexo 6 DUR 2420/2015; nota CTCP 2025-0160 (TEF); no sustituye factura ni caja menor.
- Artículo: `/formato-recibo-de-caja-excel-gratis` (categoría `descargas`).
- Detalle: [recibo-caja-ingreso.md](./recibo-caja-ingreso.md)

### Documentación

- Creada carpeta `doc/formatos/` (README, plantilla, fichas factura/nómina, pendientes, este changelog).

### `factura-venta` → v2.0 (madurez alta)

- Script: `scripts/build-factura-v2.py`
- Archivo: `public/downloads/ConTabilizalo_FACTURA_VENTA_V2.xlsx`
- Art. 617 ET + campos alineados a Res. DIAN 227/2025; disclaimer: no genera CUFE.
- Artículo: `/formato-factura-de-venta-excel-gratis-colombia-v2` (categoría `descargas`).
- Detalle: [factura-venta.md](./factura-venta.md)

### `nomina` → v2.0 (madurez alta)

- Script: `scripts/build-nomina-v2.py`
- Archivo: `public/downloads/ConTabilizalo_NOMINA_V2.xlsx`
- PyME: parámetros 2026 (SMMLV/auxilio), empleados, liquidación periodo, aportes empleador (114-1), provisiones con bases correctas (prima/cesantías + auxilio; vacaciones sin auxilio).
- Artículo: `/formato-nomina-excel-gratis-colombia`
- Detalle: [nomina.md](./nomina.md)

### Hub Descargas (infra)

- Categoría CMS/local `descargas`; 1 artículo SEO por fila de catálogo.
- Modal versiones + `/api/download` (nombre `ConTabilizalo_…`) en `/descargas` y en artículos.
- Generator genérico: `scripts/build-downloads-hub.py` (v2 “esqueleto” para el resto de ids).
- Catálogo: `lib/downloadsCatalog.ts`

### UX descarga

- `DownloadButton`: con versiones usa `<button>` (no descarga automática del v1).
- Renombrado forzado vía `app/api/download/route.ts`.