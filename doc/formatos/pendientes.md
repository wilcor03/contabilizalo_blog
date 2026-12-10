# Formatos pendientes de rediseño “maduro”

> **Apps / herramientas web:** ver backlog separado [`doc/herramientas/BACKLOG.md`](../herramientas/BACKLOG.md) (UVT, DV NIT, calendario, PUC online, formularios, etc.). No mezclar con esta cola de Excel.

Estos ids tienen **v2 genérica** creada por `scripts/build-downloads-hub.py` (esqueleto + instrucciones).  
Priorizar rediseño tipo factura/nómina según tráfico SEO.

Al optimizar uno: crear `doc/formatos/<id>.md` desde `_plantilla.md`, script `scripts/build-<id>-v2.py` (o v3), actualizar catálogo + CHANGELOG.

## Cola sugerida (relevancia)

| Prioridad | id | Notas para el próximo agente |
| --- | --- | --- |
| Alta (normativa) | `tabla-retencion-fuente` | Cuando DIAN publique **resolución definitiva UVT 2027**, re-correr `build-tabla-retencion-v2.py` y promover hoja proyección → vigente. Ver ficha. |
| — | Macros | **No reescribir VBA.** 2026-12-09: v2 = mismo archivo funcional republicado; sin guías vacías. Solo tocar si hay bug real reportado. |
| Hecho (2026-12-09) | `admix-inventarios` | **FREE 2.0.0** + landing ventas `/admix` (FREE descarga / PRO próximamente). Modal «Cómo usar» = videos de la plantilla. YT legacy → redirect `/admix`. Ficha `admix-inventarios.md`. |
| — | `conciliacion-ejemplo`, `conciliacion-diligenciado` | Diferenciar SEO vs `conciliacion-01` maduro |
| — | `extraer-numeros-sin-macros`, `palabras-aleatorias` | v2 = xlsx real republicado (2026-12-09). Rediseño maduro = baja prioridad |

## PDFs editables (emprendimiento / RUES) — ✅ hecho 2026-12-09 (v2 en hub)

Cola original (referencia). Detalle en fichas `formulario-rues.md`, etc.

### Archivo — cola histórica «descargar formato … editable»

Inventario 2026-12-09: en todo el blog solo hay **3 PDFs con campos AcroForm** (rellenables). Están en categoría Emprendimiento, **no** en el hub `/descargas`, y el sello interno es **2014** (desactualizados frente al RUES vigente).

| Prioridad | Artículo (slug) | Archivo actual | Qué hacer |
| --- | --- | --- | --- |
| Alta | `diligenciar-el-rues-paso-a-paso` | Formulario RUES Editable (316 campos, ~4,4 MB, 2014) | Bajar formulario oficial vigente (Confecámaras / cualquier CC; ej. Soacha abr-2025 o Medellín). Si el oficial no es fillable, regenerar PDF editable o Word. SEO: «descargar formulario RUES editable». Disclaimer: verificar en la cámara de la jurisdicción; muchos trámites ya son virtuales. |
| Hecho (2026-12-09) | `diligenciamiento-del-rues-para-establecimiento-de-comercio` | Anexo 1 v2 + Word + DANE republicado | Hub `anexo-rues-establecimiento-comercio-editable`; legacy enlaza v2. Pendiente fino: refrescar DIVIPOLA desde DANE oficial si el PDF legado queda obsoleto. |
| Alta | `diligenciar-formulario-otras-entidades` | Anexo otras entidades (65 campos) | Actualizar «Anexo otras entidades» oficial; mismo modal v1/v2 + CTA «editable». |
| Media | `pasos-crear-una-empresa-colombia` | Guía propia Contabilizalo (12 pág., sin campos) | No es formulario vacío: es guía. Opcional: refrescar pasos 2026 + enlazar RUES/RUT actualizados (no inventar formulario oficial). |
| Baja | RUT (`que-es-el-rut`, `como-inscribirse-y-diligenciar-el-rut-para-camara-de-comercio`) | Hoy Excel / sin PDF fillable | El RUT oficial es trámite DIAN (MUISCA). Mejor: guía + enlace oficial; un «formato RUT editable» casero solo como **borrador pedagógico**, nunca como sustituto del formulario DIAN. |
| No | Decretos, talleres del curso, NIIF | PDFs de norma/ejercicio | No son plantillas editables ni imán de «formato xxx». |

**Fuentes oficiales a usar (no inventar campos):**

- Formulario RUES + anexos: Cámaras de Comercio / Confecámaras (ej. [CC Medellín – descargas](https://tramites.camaramedellin.com.co/tramites-virtuales/radicacion-tramites-taquilla-virtual/descarga-de-formularios-formatos-y-anexos), PDF Soacha abr-2025).
- Circular Superintendencia / RUES sobre formulario unificado (referencia normativa; el PDF usable sale de las CC).
- DIVIPOLA / DANE para municipios.

**Producto sugerido al ejecutar:**

1. Guardar en `public/downloads/ConTabilizalo_RUES_V2.pdf` (y anexos) con campos rellenables si el oficial no los trae.
2. Entradas en `DOWNLOADS_CATALOG` + artículos hub o reforzar los de Emprendimiento (conservar URL).
3. Meta/CTA: «Descargar formulario RUES editable gratis»; aviso legal breve + enlace a la cámara local / rues.org.co.

## Convención al promover un pendiente

1. No dejes la v2 genérica como “recomendada” si la nueva es claramente mejor: sustituye el archivo en `public/downloads/` **o** publica `…_V3.xlsx` y deja v2 en el modal.
2. Anota normativa con **fecha de revisión**.
3. Actualiza el artículo SEO del slug del catálogo (no crear slug nuevo salvo cambio de intención de búsqueda).
4. Prueba descarga desde artículo y desde `/descargas`.

---

## Fase 2 (backlog) — tras optimizar todos los Excel

**Cuándo:** cuando la cola de rediseño maduro de `/descargas` esté sustancialmente lista.

**Qué:** actualizar artículos **viejos del blog** (otras categorías: Contabilidad Básica, laboral, etc.) que ya hablan de estos formatos o enlazan descargas históricas.

**Objetivo**

- **No perder URLs** antiguas con tráfico (no crear posts duplicados ni redirects innecesarios).
- Mencionar la **versión nueva** del archivo (v2.0 / año vigente) y enlazar al hub `/descargas` o al artículo de categoría `descargas` del catálogo.
- Cablear descarga con modal v1/v2 + `/api/download` donde aplique.

**Cómo (evitar duplicidad de contenido)**

- El cuerpo debe ser **casi el mismo** que hoy: no reescribir el artículo como un segundo “guía completa” igual a la de Descargas.
- Solo tocar lo necesario: intro/CTA, mención a la versión vigente, meta title/description ligeras, keywords/año, enlaces internos, disclaimer si está desactualizado.
- Optimización SEO puntual (H2 claros, FAQ corta si ya existía), **sin** clonar el long-form del hub Descargas.

**Inventario sugerido (al ejecutar la fase)**

1. Buscar en `posts.json` / CMS referencias a cada `id` del catálogo, nombres de archivo `/media/uploads/...` y textos tipo «descarga formato…».
2. Por URL antigua: checklist mínimo (versión, enlace hub, CTA, meta).
3. Anotar en CHANGELOG qué slugs de blog se tocaron (aparte de `descargas`).

### Avance Fase 2 (2026-12-09)

Hechos (aviso + FAQ + related + `legacyPostSlugs`): `formato-recibo-de-caja-menor`, `descarga-gratis-plantilla-excel-avanzada-control-inventario`, `cuentas-contables-de-contabilidad`, `el-comprobante-de-egreso`, `tarjeta-de-kardex`.
Resto del inventario histórico: pendiente según tráfico Search Console.

### Avance Fase 2 oleada 2 (2026-12-09)

`comprobante-de-ingreso`, `30-reembolso-de-caja-menor-y-su-contabilizacion`, `formato-de-cotizacion`, `como-realizar-una-liquidacion-de-contrato-en-excel-paso-a-paso`, `macro-para-renombrar-archivos-e-imagenes-con-excel`, `menu-personalizado-en-excel-con-vba-ventana-flotante`, `como-registrar-una-devolucion-en-entrada-en-kardex`, `ejemplo-metodo-promedio-ponderado-en-inventarios`, `rete-fuente-a-trabajadores-procedimiento-1`, `unificar-varias-hojas-de-excel-en-una-sola`, `documentos-contables-y-no-contables`, `contabilizacion-servicios-publicos`.
