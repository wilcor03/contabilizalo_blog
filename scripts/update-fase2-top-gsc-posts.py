# -*- coding: utf-8 -*-
"""
Fase 2 (top GSC): retoca posts viejos que ya rankean formatos, sin clonar el hub.

- Conserva URL/slug
- Aviso v2 + enlace hub `/descargas`
- FAQ corta (más <p> para in-article AdSense)
- relatedPosts → artículo hub
- Meta title/description ligeras (el año lo añade withFormatYear vía legacyPostSlugs)

Ejecutar: python scripts/update-fase2-top-gsc-posts.py
"""
from __future__ import annotations

import json
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
POSTS = ROOT / "public" / "data" / "posts.json"
CHANGELOG = ROOT / "doc" / "formatos" / "CHANGELOG.md"
PENDIENTES = ROOT / "doc" / "formatos" / "pendientes.md"

YEAR = datetime.now().year
NOW = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

# legacySlug → hub + copy
SPECS = [
    {
        "legacySlug": "formato-recibo-de-caja-menor",
        "hubSlug": "formato-recibo-caja-menor-excel-gratis",
        "hubId": "post-2719",
        "hubTitle": f"Formato recibo de caja menor en Excel {YEAR}",
        "label": "recibo de caja menor",
        "versionLabel": "v2.0",
        "seoTitle": "Recibo de caja menor en Excel — formato gratis",
        "seoDescription": (
            f"Descarga el formato de recibo de caja menor en Excel ({YEAR}): "
            "video + plantilla actualizada v2.0 para control del fondo fijo."
        )[:160],
        "faq": [
            (
                "¿Dónde descargo el recibo de caja menor actualizado?",
                f"En este artículo (botón Descargar → {YEAR} v2.0 recomendada) o en "
                f'<a href="/descargas">/descargas</a>. La v1 clásica sigue en el modal.',
            ),
            (
                "¿El Excel reemplaza la política de caja menor de la empresa?",
                "No: es una plantilla de control. Ajusta cupo, soportes y firmas a tu "
                "procedimiento interno.",
            ),
        ],
    },
    {
        "legacySlug": "descarga-gratis-plantilla-excel-avanzada-control-inventario",
        "hubSlug": "plantilla-admix-inventarios-excel-gratis",
        "hubId": "post-2706",
        "hubTitle": f"Plantilla ADMIX control de inventarios en Excel (gratis) {YEAR}",
        "label": "ADMIX inventarios",
        "versionLabel": "FREE v2.0.0",
        "seoTitle": "Plantilla Excel control de inventarios ADMIX — descarga gratis",
        "seoDescription": (
            f"Descarga gratis la plantilla Excel ADMIX para control de inventarios "
            f"({YEAR}): macros, kardex, stock e informes. Versión FREE 2.0.0."
        )[:160],
        "faq": [
            (
                "¿Cuál versión debo descargar?",
                "Elige <strong>ADMIX FREE v2.0.0</strong> (recomendada). La 1.0.0 "
                "histórica sigue disponible en el modal.",
            ),
            (
                "¿ADMIX FREE es lo mismo que ADMIX PRO?",
                "FREE es gratis en /descargas. PRO es de pago (WhatsApp); no sustituye "
                "la descarga gratuita del curso.",
            ),
        ],
        "fixZipType": True,
    },
    {
        "legacySlug": "cuentas-contables-de-contabilidad",
        "hubSlug": "plan-unico-de-cuentas-puc-excel-gratis",
        "hubId": "post-2725",
        "hubTitle": f"Plan único de cuentas (PUC) en Excel {YEAR}",
        "label": "plan único de cuentas (PUC)",
        "versionLabel": "v2.0",
        "seoTitle": "Plan único de cuentas PUC — cuentas contables en Excel",
        "seoDescription": (
            f"Aprende la estructura del PUC (Decreto 2650/93) en video y descarga el "
            f"catálogo en Excel actualizado ({YEAR}, v2.0) con más de 2.400 cuentas."
        )[:160],
        "faq": [
            (
                "¿Dónde está el PUC Excel actualizado?",
                f"Botón Descargar de este artículo → <strong>v2.0</strong>, o en "
                f'<a href="/descargas">/descargas</a> / '
                f'<a href="/plan-unico-de-cuentas-puc-excel-gratis">guía de descargas</a>.',
            ),
            (
                "¿El PUC Excel es NIIF oficial?",
                "Es catálogo pedagógico basado en el PUC de comerciantes. Tu entidad "
                "puede usar plan adaptado NIIF; confirma con tu contador.",
            ),
        ],
    },
    {
        "legacySlug": "el-comprobante-de-egreso",
        "hubSlug": "formato-comprobante-de-egreso-excel-gratis",
        "hubId": "post-2709",
        "hubTitle": f"Formato comprobante de egreso o pago en Excel {YEAR}",
        "label": "comprobante de egreso",
        "versionLabel": "v2.0",
        "seoTitle": "Comprobante de egreso o pago en Excel — formato gratis",
        "seoDescription": (
            f"Descarga el comprobante de egreso en Excel ({YEAR}) y aprende en video "
            "cuándo usarlo. Plantilla v2.0 con retenciones opcionales y registro."
        )[:160],
        "faq": [
            (
                "¿Cómo descargo el comprobante de egreso v2?",
                f"Pulsa <strong>Descargar</strong> → elige v2.0, o ve a "
                f'<a href="/descargas">/descargas</a>.',
            ),
            (
                "¿Sirve como documento soporte DIAN?",
                "No: es plantilla contable interna. El documento soporte electrónico "
                "tiene reglas DIAN propias.",
            ),
        ],
    },
    {
        "legacySlug": "tarjeta-de-kardex",
        "hubSlug": "formato-kardex-inventarios-excel-gratis",
        "hubId": "post-2722",
        "hubTitle": f"Formato tarjeta kardex de inventarios en Excel {YEAR}",
        "label": "tarjeta kardex",
        "versionLabel": "v2.0",
        "seoTitle": "Tarjeta de kardex en Excel — formato e ejemplo gratis",
        "seoDescription": (
            f"Descarga el formato de tarjeta kardex en Excel ({YEAR}): video + "
            "plantilla v2.0 con promedio ponderado y PEPS. Ideal para pyme."
        )[:160],
        "faq": [
            (
                "¿Dónde está el kardex Excel nuevo?",
                f"En este artículo (modal v2.0) o en "
                f'<a href="/formato-kardex-inventarios-excel-gratis">la guía de descargas</a> '
                f'y <a href="/descargas">/descargas</a>.',
            ),
            (
                "¿Kardex o ADMIX?",
                "Kardex = tarjeta clásica por producto. "
                '<a href="/plantilla-admix-inventarios-excel-gratis">ADMIX</a> = '
                "sistema con macros para stock e informes.",
            ),
        ],
    },
]

# Oleada 2 — siguiente bloque GSC (clics / intención descarga)
WAVE2 = [
    {
        "legacySlug": "comprobante-de-ingreso",
        "hubSlug": "formato-recibo-de-caja-excel-gratis",
        "hubId": "post-2708",
        "hubTitle": f"Formato recibo de caja o comprobante de ingreso en Excel {YEAR}",
        "label": "comprobante de ingreso / recibo de caja",
        "versionLabel": "v2.0",
        "seoTitle": "Comprobante de ingreso en Excel — recibo de caja gratis",
        "seoDescription": (
            f"Descarga el comprobante de ingreso (recibo de caja) en Excel ({YEAR}): "
            "video + plantilla v2.0 con formas de pago y registro del periodo."
        )[:160],
        "faq": [
            (
                "¿Recibo de caja y comprobante de ingreso son lo mismo?",
                "En la práctica pyme sí se usan como el mismo soporte de dinero recibido. "
                "La plantilla v2.0 cubre ambos usos.",
            ),
            (
                "¿Dónde descargo la versión actualizada?",
                f"Botón <strong>Descargar</strong> → v2.0, o "
                f'<a href="/formato-recibo-de-caja-excel-gratis">guía de descargas</a> / '
                f'<a href="/descargas">/descargas</a>.',
            ),
        ],
    },
    {
        "legacySlug": "30-reembolso-de-caja-menor-y-su-contabilizacion",
        "hubSlug": "formato-arqueo-reembolso-caja-menor-excel",
        "hubId": "post-2721",
        "hubTitle": f"Formato de arqueo y reembolso de caja menor {YEAR}",
        "label": "arqueo y reembolso de caja menor",
        "versionLabel": "v2.0",
        "seoTitle": "Reembolso de caja menor — formato Excel y contabilización",
        "seoDescription": (
            f"Aprende a contabilizar el reembolso de caja menor y descarga el formato "
            f"Excel actualizado ({YEAR}, v2.0) con lista de gastos y total a reintegrar."
        )[:160],
        "faq": [
            (
                "¿Qué archivo Excel nuevo uso?",
                f"En el modal elige <strong>v2.0</strong> de arqueo/reembolso, o ve a "
                f'<a href="/descargas">/descargas</a>. También hay '
                f'<a href="/formato-arqueo-caja-menor-excel-gratis">arqueo</a> y '
                f'<a href="/formato-recibo-caja-menor-excel-gratis">recibo de caja menor</a>.',
            ),
            (
                "¿Sigue valiendo el ejercicio PDF del curso?",
                "Sí, como práctica. Para operar el fondo fijo día a día usa la plantilla v2.0.",
            ),
        ],
        "extraRelated": [
            {
                "_id": "post-2720",
                "title": f"Formato de arqueo de caja menor en Excel {YEAR}",
                "slug": {
                    "_type": "slug",
                    "current": "formato-arqueo-caja-menor-excel-gratis",
                },
            },
            {
                "_id": "post-2719",
                "title": f"Formato recibo de caja menor en Excel {YEAR}",
                "slug": {
                    "_type": "slug",
                    "current": "formato-recibo-caja-menor-excel-gratis",
                },
            },
        ],
    },
    {
        "legacySlug": "formato-de-cotizacion",
        "hubSlug": "formato-cotizacion-excel-gratis",
        "hubId": "post-2710",
        "hubTitle": f"Formato de cotización en Excel gratis {YEAR}",
        "label": "cotización",
        "versionLabel": "v2.0",
        "seoTitle": "Formato de cotización en Excel gratis — descarga",
        "seoDescription": (
            f"Descarga el formato de cotización en Excel ({YEAR}): oferta con IVA 0/5/19, "
            "vigencia y condiciones. Plantilla v2.0 lista para pyme."
        )[:160],
        "faq": [
            (
                "¿Dónde está la cotización Excel actualizada?",
                f"Botón Descargar → <strong>v2.0</strong> o "
                f'<a href="/formato-cotizacion-excel-gratis">la guía de descargas</a> / '
                f'<a href="/descargas">/descargas</a>.',
            ),
            (
                "¿La cotización es factura electrónica?",
                "No. Es oferta comercial. La factura electrónica DIAN tiene CUFE y canal oficial.",
            ),
        ],
    },
    {
        "legacySlug": "como-realizar-una-liquidacion-de-contrato-en-excel-paso-a-paso",
        "hubSlug": "plantilla-liquidacion-contrato-trabajo-excel",
        "hubId": "post-2715",
        "hubTitle": f"Plantilla liquidación de contrato de trabajo en Excel {YEAR}",
        "label": "liquidación de contrato",
        "versionLabel": "v2.0",
        "seoTitle": "Liquidación de contrato en Excel — plantilla paso a paso",
        "seoDescription": (
            f"Aprende a liquidar un contrato en Excel y descarga la plantilla ({YEAR}) "
            "con cesantías, prima, vacaciones e indemnización opcional (v2.0)."
        )[:160],
        "faq": [
            (
                "¿Cuál plantilla descargo?",
                f"La <strong>v2.0</strong> de la sección de descargas "
                f'<a href="/plantilla-liquidacion-contrato-trabajo-excel">liquidación</a> '
                f'o desde <a href="/descargas">/descargas</a>.',
            ),
            (
                "¿Incluye parámetros {YEAR}?",
                f"La v2.0 trae SMMLV/auxilio de referencia {YEAR}. Verifica siempre la norma vigente.",
            ),
        ],
    },
    {
        "legacySlug": "macro-para-renombrar-archivos-e-imagenes-con-excel",
        "hubSlug": "macro-excel-renombrar-archivos-imagenes",
        "hubId": "post-2727",
        "hubTitle": f"Macro Excel renombrar archivos e imágenes {YEAR}",
        "label": "macro renombrar archivos",
        "versionLabel": "v2.0",
        "seoTitle": "Macro Excel para renombrar archivos e imágenes — descarga",
        "seoDescription": (
            f"Descarga la macro Excel para renombrar archivos e imágenes ({YEAR}). "
            "Versión recomendada en /descargas; activa macros sobre una copia."
        )[:160],
        "faq": [
            (
                "¿Cómo la descargo?",
                f"Botón Descargar → v2.0 recomendada, o "
                f'<a href="/descargas">/descargas</a> (sección Macros).',
            ),
            (
                "¿Debo activar macros?",
                "Sí. Trabaja siempre sobre una copia del archivo.",
            ),
        ],
    },
    {
        "legacySlug": "menu-personalizado-en-excel-con-vba-ventana-flotante",
        "hubSlug": "macro-excel-menu-personalizado-vba",
        "hubId": "post-2732",
        "hubTitle": f"Macro menú personalizado Excel (VBA) {YEAR}",
        "label": "menú personalizado VBA",
        "versionLabel": "v2.0",
        "seoTitle": "Menú personalizado en Excel con VBA — macro gratis",
        "seoDescription": (
            f"Descarga la macro de menú personalizado / ventana flotante en Excel ({YEAR}). "
            "Archivo .xlsm recomendado en la sección de descargas."
        )[:160],
        "faq": [
            (
                "¿Qué archivo bajo: el .xlsm o los .bas/.frm?",
                "Usa el <strong>.xlsm v2.0</strong> (recomendado). Los módulos sueltos son del curso.",
            ),
            (
                "¿Dónde más la encuentro?",
                f'<a href="/macro-excel-menu-personalizado-vba">la guía de descargas</a> o '
                f'<a href="/descargas">/descargas</a> → Macros.',
            ),
        ],
        "preferXlsmFirst": True,
    },
    {
        "legacySlug": "como-registrar-una-devolucion-en-entrada-en-kardex",
        "hubSlug": "formato-kardex-inventarios-excel-gratis",
        "hubId": "post-2722",
        "hubTitle": f"Formato tarjeta kardex de inventarios en Excel {YEAR}",
        "label": "kardex de inventarios",
        "versionLabel": "v2.0",
        "seoTitle": "Devolución en entrada en kardex — ejemplo Excel",
        "seoDescription": (
            f"Ejemplo de devolución en entrada en kardex Excel y enlace a la tarjeta "
            f"kardex actualizada ({YEAR}, v2.0) y a ADMIX inventarios."
        )[:160],
        "faq": [
            (
                "¿Hay kardex listo para descargar?",
                f'Sí: <a href="/formato-kardex-inventarios-excel-gratis">kardex v2.0</a> '
                f'en <a href="/descargas">/descargas</a>.',
            ),
            (
                "¿Y un sistema completo con macros?",
                f'<a href="/plantilla-admix-inventarios-excel-gratis">ADMIX FREE 2.0.0</a>.',
            ),
        ],
        "extraRelated": [
            {
                "_id": "post-2706",
                "title": f"Plantilla ADMIX control de inventarios en Excel (gratis) {YEAR}",
                "slug": {
                    "_type": "slug",
                    "current": "plantilla-admix-inventarios-excel-gratis",
                },
            }
        ],
    },
    {
        "legacySlug": "ejemplo-metodo-promedio-ponderado-en-inventarios",
        "hubSlug": "formato-kardex-inventarios-excel-gratis",
        "hubId": "post-2722",
        "hubTitle": f"Formato tarjeta kardex de inventarios en Excel {YEAR}",
        "label": "kardex / promedio ponderado",
        "versionLabel": "v2.0",
        "seoTitle": "Método promedio ponderado en inventarios — Excel",
        "seoDescription": (
            f"Ejemplo del método promedio ponderado en inventarios y descarga del kardex "
            f"Excel ({YEAR}) con promedio y PEPS, más ADMIX FREE."
        )[:160],
        "faq": [
            (
                "¿Qué plantilla uso para practicar promedio ponderado?",
                f'La <a href="/formato-kardex-inventarios-excel-gratis">tarjeta kardex v2.0</a> '
                "calcula VU de salida en promedio ponderado.",
            ),
            (
                "¿ADMIX también usa promedio?",
                f"Sí, el motor operativo de "
                f'<a href="/plantilla-admix-inventarios-excel-gratis">ADMIX FREE</a> es promedio.',
            ),
        ],
        "extraRelated": [
            {
                "_id": "post-2706",
                "title": f"Plantilla ADMIX control de inventarios en Excel (gratis) {YEAR}",
                "slug": {
                    "_type": "slug",
                    "current": "plantilla-admix-inventarios-excel-gratis",
                },
            }
        ],
    },
    {
        "legacySlug": "rete-fuente-a-trabajadores-procedimiento-1",
        "hubSlug": "tabla-retencion-en-la-fuente-excel",
        "hubId": "post-2740",
        "hubTitle": f"Tabla de retención en la fuente en Excel {YEAR}",
        "label": "retención en la fuente",
        "versionLabel": "tabla actualizada",
        "seoTitle": "Retención en la fuente procedimiento 1 — ejemplo Excel",
        "seoDescription": (
            f"Ejemplo de retefuente a trabajadores (procedimiento 1) y descarga de la "
            f"tabla de retención en la fuente actualizada ({YEAR})."
        )[:160],
        "faq": [
            (
                "¿Dónde está la tabla de retención actualizada?",
                f'<a href="/tabla-retencion-en-la-fuente-excel">Tabla retención Excel</a> '
                f'o <a href="/descargas">/descargas</a>.',
            ),
            (
                "¿Este ejemplo sustituye la tabla DIAN?",
                "No: es didáctico. Cruza siempre UVT y tarifas vigentes.",
            ),
        ],
    },
    {
        "legacySlug": "unificar-varias-hojas-de-excel-en-una-sola",
        "hubSlug": "descargas",
        "hubId": "post-2732",
        "hubTitle": f"Macro menú personalizado Excel (VBA) {YEAR}",
        "label": "macros Excel",
        "versionLabel": "hub Macros",
        "seoTitle": "Unificar varias hojas de Excel en una sola — macro",
        "seoDescription": (
            f"Macro para unificar varias hojas de Excel en una sola ({YEAR}). "
            "Más utilidades VBA en la sección de descargas de Contabilizalo."
        )[:160],
        "faq": [
            (
                "¿Hay más macros listas?",
                f'Sí, en <a href="/descargas">/descargas</a> (sección Macros Excel VBA).',
            ),
            (
                "¿Debo activar macros?",
                "Sí. Usa siempre una copia del archivo.",
            ),
        ],
        "softHub": True,
    },
    {
        "legacySlug": "documentos-contables-y-no-contables",
        "hubSlug": "descargas",
        "hubId": "post-2708",
        "hubTitle": f"Formato recibo de caja o comprobante de ingreso en Excel {YEAR}",
        "label": "formatos contables",
        "versionLabel": "hub",
        "seoTitle": "Documentos contables y no contables — guía y formatos",
        "seoDescription": (
            f"Diferencia documentos contables y no contables y descarga formatos Excel "
            f"relacionados ({YEAR}): recibo de caja, egreso, cotización y más."
        )[:160],
        "faq": [
            (
                "¿Qué formatos puedo descargar después de esta guía?",
                f'<a href="/formato-recibo-de-caja-excel-gratis">Recibo de caja</a>, '
                f'<a href="/formato-comprobante-de-egreso-excel-gratis">egreso</a> y '
                f'<a href="/descargas">todas las plantillas</a>.',
            ),
            (
                "¿Un Excel reemplaza facturación electrónica?",
                "No. Los formatos de descargas son de control interno / pedagógicos.",
            ),
        ],
        "softHub": True,
        "extraRelated": [
            {
                "_id": "post-2709",
                "title": f"Formato comprobante de egreso o pago en Excel {YEAR}",
                "slug": {
                    "_type": "slug",
                    "current": "formato-comprobante-de-egreso-excel-gratis",
                },
            }
        ],
    },
    {
        "legacySlug": "contabilizacion-servicios-publicos",
        "hubSlug": "descargas",
        "hubId": "post-2709",
        "hubTitle": f"Formato comprobante de egreso o pago en Excel {YEAR}",
        "label": "comprobantes contables",
        "versionLabel": "hub",
        "seoTitle": "Contabilización de servicios públicos — ejemplo Excel",
        "seoDescription": (
            f"Ejemplo de contabilización de servicios públicos y formatos relacionados "
            f"({YEAR}): comprobante de egreso y plantillas en /descargas."
        )[:160],
        "faq": [
            (
                "¿Con qué formato registro el pago?",
                f'Puedes usar el <a href="/formato-comprobante-de-egreso-excel-gratis">'
                "comprobante de egreso v2.0</a>.",
            ),
            (
                "¿Hay más plantillas?",
                f'<a href="/descargas">Ver descargas Contabilizalo</a>.',
            ),
        ],
        "softHub": True,
    },
]

SPECS = SPECS + WAVE2


def related_ref(spec: dict) -> dict:
    return {
        "_id": spec["hubId"],
        "title": spec["hubTitle"],
        "slug": {"_type": "slug", "current": spec["hubSlug"]},
    }


def notice_html(spec: dict) -> str:
    hub = spec["hubSlug"]
    label = spec["label"]
    # Tonos distintos (evitar el mismo párrafo calcado en decenas de URLs).
    v = sum(ord(c) for c in spec["legacySlug"]) % 3
    if spec.get("softHub") or hub == "descargas":
        soft = [
            (
                f"<p><em>Actualizado para {YEAR}. "
                f'Si buscas plantillas Excel listas, revisa '
                f'<a href="/descargas">descargas</a>: ahí están las versiones vigentes '
                f"y, cuando aplica, la clásica.</em></p>\n"
            ),
            (
                f"<p><em>Actualizado para {YEAR}. "
                f'Los formatos actualizados están reunidos en '
                f'<a href="/descargas">/descargas</a>.</em></p>\n'
            ),
            (
                f"<p><em>Actualizado para {YEAR}. "
                f'Más plantillas relacionadas con {label}: '
                f'<a href="/descargas">ver descargas</a>.</em></p>\n'
            ),
        ]
        return soft[v % len(soft)]
    hard = [
        (
            f'<p><em>Actualizado para {YEAR}. '
            f'Descarga la versión nueva desde '
            f'<a href="/{hub}">esta guía</a> o desde '
            f'<a href="/descargas">descargas</a>; '
            f"en este artículo el botón de descarga muestra primero la versión nueva "
            f"y deja disponible la anterior.</em></p>\n"
        ),
        (
            f'<p><em>Actualizado para {YEAR}. '
            f'El archivo vigente de {label} está en '
            f'<a href="/{hub}">la guía de descarga</a> y en '
            f'<a href="/descargas">/descargas</a>. '
            f"Si descargas desde aquí, elige la versión marcada como recomendada.</em></p>\n"
        ),
        (
            f'<p><em>Actualizado para {YEAR}. '
            f'Hay una versión nueva del formato en '
            f'<a href="/{hub}">esta página</a> '
            f'y en el listado de <a href="/descargas">plantillas</a>. '
            f"La descarga de este artículo incluye también la versión clásica.</em></p>\n"
        ),
    ]
    return hard[v]


def faq_html(spec: dict) -> str:
    parts = ['<h2>Preguntas frecuentes</h2>\n']
    for q, a in spec["faq"]:
        parts.append(f"<h3>{q}</h3>\n<p>{a}</p>\n")
    return "".join(parts)


def patch_post(post: dict, spec: dict) -> bool:
    body = post.get("bodyHtml") or ""
    hub = spec["hubSlug"]
    changed = False
    marker = f'href="/{hub}"' if hub != "descargas" else 'href="/descargas"'

    if marker not in body[:1000] and f"Actualizado para {YEAR}" not in body[:400]:
        post["bodyHtml"] = notice_html(spec) + body
        body = post["bodyHtml"]
        changed = True

    if "Preguntas frecuentes" not in body:
        post["bodyHtml"] = body.rstrip() + "\n" + faq_html(spec)
        changed = True

    if post.get("seoTitle") != spec["seoTitle"]:
        post["seoTitle"] = spec["seoTitle"]
        changed = True

    if post.get("seoDescription") != spec["seoDescription"]:
        post["seoDescription"] = spec["seoDescription"]
        changed = True

    related_list = [related_ref(spec)] + list(spec.get("extraRelated") or [])
    current = post.get("relatedPosts") or []
    by_rel = {
        (r.get("slug") or {}).get("current"): r
        for r in current
        if isinstance(r, dict) and (r.get("slug") or {}).get("current")
    }
    for rel in related_list:
        slug = (rel.get("slug") or {}).get("current")
        if slug and slug != "descargas":
            by_rel[slug] = rel
    new_related = list(by_rel.values())[:5]
    if new_related != current:
        post["relatedPosts"] = new_related
        changed = True

    if spec.get("fixZipType"):
        files = post.get("downloadableFiles") or []
        for f in files:
            url = f.get("fileUrl") or ""
            if url.endswith(".zip") and f.get("fileType") != "zip":
                f["fileType"] = "zip"
                changed = True

    if spec.get("preferXlsmFirst"):
        files = post.get("downloadableFiles") or []
        xlsm = [f for f in files if (f.get("fileUrl") or "").endswith(".xlsm")]
        other = [f for f in files if not (f.get("fileUrl") or "").endswith(".xlsm")]
        if xlsm and files and files[0] is not xlsm[0]:
            post["downloadableFiles"] = xlsm + other
            changed = True

    if changed:
        post["_updatedAt"] = NOW
    return changed


def update_docs(wave2_slugs: list[str]) -> None:
    entry = f"""## {YEAR}-12-09

### Fase 2 — oleada 2 Search Console

- Slugs: {", ".join(f"`{s}`" for s in wave2_slugs)}.
- Misma política: URL conservada, aviso v2/FAQ, related al hub, `legacyPostSlugs` donde hay archivo en catálogo.
- Script: `scripts/update-fase2-top-gsc-posts.py`.

"""
    if CHANGELOG.exists():
        text = CHANGELOG.read_text(encoding="utf-8")
        marker = "### Fase 2 — oleada 2 Search Console"
        if marker not in text:
            needle = (
                "# Changelog de formatos descargables\n\n"
                "Registro cronológico. Entradas más recientes arriba.\n\n"
            )
            if needle in text:
                CHANGELOG.write_text(text.replace(needle, needle + entry, 1), encoding="utf-8")

    if PENDIENTES.exists():
        text = PENDIENTES.read_text(encoding="utf-8")
        note = (
            f"\n\n### Avance Fase 2 oleada 2 ({YEAR}-12-09)\n\n"
            + ", ".join(f"`{s}`" for s in wave2_slugs)
            + ".\n"
        )
        if "Avance Fase 2 oleada 2" not in text:
            PENDIENTES.write_text(text.rstrip() + note, encoding="utf-8")


def main() -> None:
    posts = json.loads(POSTS.read_text(encoding="utf-8"))
    by_slug = {(p.get("slug") or {}).get("current"): p for p in posts}
    touched: list[str] = []
    for spec in SPECS:
        post = by_slug.get(spec["legacySlug"])
        if not post:
            print("MISSING", spec["legacySlug"])
            continue
        if patch_post(post, spec):
            touched.append(spec["legacySlug"])
            print("updated", spec["legacySlug"], "→", spec["hubSlug"])
        else:
            print("ok (no changes)", spec["legacySlug"])

    POSTS.write_text(
        json.dumps(posts, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    update_docs([s["legacySlug"] for s in WAVE2])
    print("done", len(touched), "posts")


if __name__ == "__main__":
    main()
