# Formatos descargables — bitácora para agentes

Documentación operativa del hub de **Descargas** de Contabilizalo.com.  
Objetivo: que cualquier agente (o humano) pueda retomar un formato, subir a **v3.0+**, sin redescubrir reglas, rutas ni normativa.

## Contexto de negocio (no olvidar)

- Tráfico orgánico (Google + motores de IA) → AdSense.
- Cada formato del catálogo tiene: **tarjeta en `/descargas`**, **modal v1/v2**, **artículo SEO** en categoría `descargas`, nombre al guardar `ConTabilizalo_NOMBRE_FECHA.ext`.
- v1 = archivo histórico (`/media/uploads/...`). v2+ = archivo en `public/downloads/` (repo), salvo excepciones (p. ej. ADMIX ZIP).
- Modal: **versión más reciente arriba**. Botón del artículo/card: solo abre modal (no `<a href>` al archivo).

### Año SEO (fecha del servidor)

- Fuente: `lib/formatYear.ts` → `getFormatYear()` = `new Date().getFullYear()` (sin hardcode).
- Se aplica en runtime/ISR a meta, H1, keywords, CTAs y blurb «Actualizado para…» (`withFormatYear` / `refreshUpdatedForYearHtml`).
- Artículos `app/[slug]`: el HTML queda en caché hasta un refresco puntual. El 1 de enero: `node scripts/revalidate-pages.mjs --year`.
- **Nunca** el año en el slug. Un artículo evergreen por formato.
- Cifras normativas (UVT, SMMLV, etc.) **sí** requieren revisión humana al cambiar de año.
- Checklist completo (código + pocket + Excel + posts): [`../checklist-cambio-de-ano.md`](../checklist-cambio-de-ano.md).
- Opcional: `python scripts/apply-format-year-seo.py` si quieres reescribir `posts.json` a fondo.

## Mapa rápido

| Pieza | Ruta |
| --- | --- |
| Catálogo (fuente de verdad UI) | `lib/downloadsCatalog.ts` |
| Hub generator (artículos + v2 genéricos) | `scripts/build-downloads-hub.py` |
| Factura v2 (a mano, normativa) | `scripts/build-factura-v2.py` → `public/downloads/ConTabilizalo_FACTURA_VENTA_V2.xlsx` |
| Nómina v2 (a mano, normativa 2026) | `scripts/build-nomina-v2.py` → `public/downloads/ConTabilizalo_NOMINA_V2.xlsx` |
| Recibo caja / ingreso v2 | `scripts/build-recibo-caja-ingreso-v2.py` → `public/downloads/ConTabilizalo_RECIBO_CAJA_INGRESO_V2.xlsx` |
| Comprobante egreso v2 | `scripts/build-comprobante-egreso-v2.py` → `public/downloads/ConTabilizalo_COMPROBANTE_EGRESO_V2.xlsx` |
| Cotización v2 | `scripts/build-cotizacion-v2.py` → `public/downloads/ConTabilizalo_COTIZACION_V2.xlsx` |
| Conciliación bancaria v2 | `scripts/build-conciliacion-bancaria-v2.py` → `public/downloads/ConTabilizalo_CONCILIACION_BANCARIA_V2.xlsx` |
| Cuentas pagar/cobrar v2 | `scripts/build-cuentas-pagar-cobrar-v2.py` → `public/downloads/ConTabilizalo_CUENTAS_PAGAR_COBRAR_V2.xlsx` |
| Liquidación contrato v2 | `scripts/build-liquidacion-contrato-v2.py` → `public/downloads/ConTabilizalo_LIQUIDACION_CONTRATO_V2.xlsx` |
| Vacaciones v2 | `scripts/build-vacaciones-v2.py` → `public/downloads/ConTabilizalo_VACACIONES_V2.xlsx` |
| Kardex v2 | `scripts/build-kardex-v2.py` → `public/downloads/ConTabilizalo_KARDEX_INVENTARIOS_V2.xlsx` |
| Recibo caja menor v2 | `scripts/build-recibo-caja-menor-v2.py` → `public/downloads/ConTabilizalo_RECIBO_CAJA_MENOR_V2.xlsx` |
| Arqueo caja menor v2 | `scripts/build-arqueo-caja-v2.py` → `public/downloads/ConTabilizalo_ARQUEO_CAJA_MENOR_V2.xlsx` |
| Arqueo/reembolso v2 | `scripts/build-arqueo-reembolso-v2.py` → `public/downloads/ConTabilizalo_ARQUEO_REEMBOLSO_CAJA_MENOR_V2.xlsx` |
| Documento equivalente v2 | `scripts/build-documento-equivalente-v2.py` → `public/downloads/ConTabilizalo_DOCUMENTO_EQUIVALENTE_V2.xlsx` |
| Documento soporte DIAN v1 | `scripts/build-documento-soporte-v1.py` → `public/downloads/ConTabilizalo_DOCUMENTO_SOPORTE_V1.xlsx` |
| Nota crédito/débito v2 | `scripts/build-nota-credito-debito-v2.py` → `public/downloads/ConTabilizalo_NOTA_CREDITO_DEBITO_V2.xlsx` |
| PUC v2 | `scripts/build-puc-v2.py` → `public/downloads/ConTabilizalo_PUC_V2.xlsx` |
| Libro diario v1 | `scripts/build-libro-diario-v1.py` → `public/downloads/ConTabilizalo_LIBRO_DIARIO_V1.xlsx` |
| Libro mayor v1 | `scripts/build-libro-mayor-v1.py` → `public/downloads/ConTabilizalo_LIBRO_MAYOR_V1.xlsx` |
| Colilla de pago v1 | `scripts/build-colilla-pago-v1.py` → `public/downloads/ConTabilizalo_COLILLA_PAGO_V1.xlsx` |
| Contrato laboral v1 | `scripts/build-contrato-laboral-v1.py` → `public/downloads/ConTabilizalo_CONTRATO_LABORAL_V1.docx` |
| Contrato independiente v1 | `scripts/build-contrato-independiente-v1.py` → `public/downloads/ConTabilizalo_CONTRATO_INDEPENDIENTE_V1.docx` |
| Tabla retención fuente v2 | `scripts/build-tabla-retencion-v2.py` → `public/downloads/ConTabilizalo_TABLA_RETENCION_FUENTE_V2.xlsx` (+ Excel DIAN) |
| ADMIX inventarios v2 (macros) | `scripts/build-admix-v2.py` → `public/downloads/ConTabilizalo_ADMIX_INVENTARIOS_V2.zip` |
| Certificado retención v2 | `scripts/build-certificado-retencion-v2.py` → `public/downloads/ConTabilizalo_CERTIFICADO_RETENCION_V2.xlsx` |
| Carta retención v2 | `scripts/build-carta-retencion-v2.py` → `public/downloads/ConTabilizalo_CARTA_RETENCION_V2.xlsx` |
| Certificación independiente v2 | `scripts/build-certificacion-independiente-v2.py` → `public/downloads/ConTabilizalo_CERTIFICACION_INDEPENDIENTE_V2.xlsx` |
| Proxy nombre de archivo | `app/api/download/route.ts` + `lib/downloadHref.ts` |
| UI modal / botón | `components/DownloadButton.tsx` |
| Artículos + formatos cercanos | categoría slug `descargas`, `components/DownloadsCategoryRail.tsx` (3 o 4 cercanos y enlace a `/descargas`) |
| Regla Cursor AdSense/SEO | `.cursor/rules/contabilizalo-adsense-seo.mdc` |
| Portadas semánticas (banco gratis) | `scripts/generate-featured-covers.py` + `scripts/cover-stock-map.json` (`--scope blog\|descargas\|all`) |

## Estado de madurez de cada formato

| id catálogo | Madurez v2 | Doc detallada |
| --- | --- | --- |
| `factura-venta` | **Alta** — rediseño normativo | [factura-venta.md](./factura-venta.md) |
| `nomina` | **Alta** — PyME 2026 + aportes/provisiones | [nomina.md](./nomina.md) |
| `recibo-caja-ingreso` | **Alta** — comprobante ingreso + registro | [recibo-caja-ingreso.md](./recibo-caja-ingreso.md) |
| `comprobante-egreso` | **Alta** — pago + retenciones opcionales | [comprobante-egreso.md](./comprobante-egreso.md) |
| `cotizacion` | **Alta** — oferta productos/servicios + IVA | [cotizacion.md](./cotizacion.md) |
| `conciliacion-01` | **Alta** — extracto vs libros + partidas | [conciliacion-bancaria.md](./conciliacion-bancaria.md) |
| `cuentas-pagar-cobrar` | **Alta** — panel + aging CxC/CxP | [cuentas-pagar-cobrar.md](./cuentas-pagar-cobrar.md) |
| `liquidacion-contrato` | **Alta** — prestaciones + ind. art. 64 | [liquidacion-contrato.md](./liquidacion-contrato.md) |
| `vacaciones` | **Alta** — disfrute / compensación CST | [vacaciones.md](./vacaciones.md) |
| `kardex` | **Alta** — promedio ponderado + PEPS | [kardex.md](./kardex.md) |
| `recibo-caja-menor` | **Alta** — desembolso fondo fijo | [recibo-caja-menor.md](./recibo-caja-menor.md) |
| `arqueo-caja` | **Alta** — conteo + cuadre | [arqueo-caja.md](./arqueo-caja.md) |
| `arqueo-reembolso` | **Alta** — gastos + reintegro | [arqueo-reembolso.md](./arqueo-reembolso.md) |
| `documento-equivalente` | **Alta** — pedagógico + aviso DIAN | [documento-equivalente.md](./documento-equivalente.md) |
| `documento-soporte-dian` | **Alta** — registro + plantilla física; no transmite | [documento-soporte-dian.md](./documento-soporte-dian.md) |
| `nota-credito-debito` | **Alta** — NC/ND contables | [nota-credito-debito.md](./nota-credito-debito.md) |
| `puc` | **Alta** — catálogo +2.400 cuentas | [puc.md](./puc.md) |
| `libro-diario` | **Alta** — registro cronológico de práctica | [libro-diario.md](./libro-diario.md) |
| `libro-mayor` | **Alta** — saldo por cuenta | [libro-mayor.md](./libro-mayor.md) |
| `colilla-pago` | **Alta** — comprobante imprimible del periodo | [colilla-pago.md](./colilla-pago.md) |
| `contrato-laboral` | **Alta** — minutas indefinido, fijo y obra o labor | [contrato-laboral.md](./contrato-laboral.md) |
| `contrato-independiente` | **Alta** — prestación de servicios | [contrato-independiente.md](./contrato-independiente.md) |
| `tabla-retencion-fuente` | **Alta** — UVT + Dec. 572 + art. 383 | [tabla-retencion-fuente.md](./tabla-retencion-fuente.md) |
| `certificado-retencion` | **Alta** — art. 381 ET | [certificado-retencion.md](./certificado-retencion.md) |
| `carta-retencion` | **Alta** — checklist art. 329 | [carta-retencion.md](./carta-retencion.md) |
| `certificacion-independiente` | **Alta** — carta art. 329 | [certificacion-independiente.md](./certificacion-independiente.md) |
| `tabla-renta-2027` | **Alta** — tabla en UVT, práctica | [tabla-renta-2027.md](./tabla-renta-2027.md) |
| `iva-licores` | **Media** — factura de práctica | [iva-licores.md](./iva-licores.md) |
| `patrimonio-2026` | **Media** — lista, no liquida el 420 | [patrimonio-2026.md](./patrimonio-2026.md) |
| `contratistas-seguridad` | **Media** — provisional hasta la PILA | [contratistas-seguridad.md](./contratistas-seguridad.md) |
| `normalizacion-2027` | **Media** — lista, sin cálculo de omisión | [normalizacion-2027.md](./normalizacion-2027.md) |
| `cierre-proceso-dian` | **Media** — lista de cierre | [cierre-proceso-dian.md](./cierre-proceso-dian.md) |
| Resto (macros, etc.) | **Baja** — plantilla genérica del hub | [pendientes.md](./pendientes.md) |
| `admix-inventarios` | **Alta** — macros v2.0 real | [admix-inventarios.md](./admix-inventarios.md) |

## Cómo subir de versión (checklist)

1. Leer la ficha del formato en `doc/formatos/<id>.md` (o crear una desde `_plantilla.md`).
2. Revisar v1 en `/media/...` y v2 actual en `public/downloads/`.
3. Consultar **normativa vigente** (Colombia) y anotar fuentes + fecha en la ficha.
4. Regenerar Excel con script dedicado (`scripts/build-<id>-v2.py` o nuevo `build-<id>-v3.py`).
5. Actualizar `DOWNLOADS_CATALOG`: nueva fila de versión **arriba**, `recommended: true`.
6. Actualizar artículo SEO del hub (`public/data/posts.json` o script) y descripción del modal — **un slug por archivo**, no uno por versión.
7. Añadir entrada en [CHANGELOG.md](./CHANGELOG.md).
8. Probar: modal en `/descargas` + artículo; nombre `ConTabilizalo_…`.

### Fase 2 (después de la cola Excel)

Actualizar posts **viejos del blog** (fuera de `descargas`) que ya rankean o enlazan esos formatos: conservar URL, mencionar v2, enlazar hub; **mismo contenido base** (sin duplicar la guía del hub). Detalle en [pendientes.md](./pendientes.md) → «Fase 2».

En el catálogo usa `legacyPostSlugs` para año SEO + modal en esos URLs. Top GSC: `python scripts/update-fase2-top-gsc-posts.py`.

## Convención de nombres de archivo

- En disco (repo): `public/downloads/ConTabilizalo_<TEMA>_V<n>.xlsx`
- Al descargar el usuario: `ConTabilizalo_<TITULO_UPPER_SNAKE>_<YYYYMMDD>.<ext>` vía `/api/download`

## No hacer

- Borrar v1 del catálogo si aún aporta SEO/tráfico.
- Sustituir factura electrónica DIAN / nómina electrónica con un Excel “oficial”.
- Regenerar el hub (`build-downloads-hub.py`) sin cuidado: **puede sobrescribir** descripciones/artículos; los scripts a mano (factura, nómina, recibo, egreso, cotización, conciliación…) son la fuente de esos xlsx.