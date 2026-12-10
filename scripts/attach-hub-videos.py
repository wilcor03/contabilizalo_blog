# -*- coding: utf-8 -*-
"""Adjunta el video del artículo guía relacionado a cada post del hub Descargas."""
from __future__ import annotations

import json
import re
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
POSTS = ROOT / "public" / "data" / "posts.json"
NOW = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

# hub slug → slug del artículo con el video más pertinente
VIDEO_SOURCE: dict[str, str] = {
    # Ya estaban (RUES); se reafirman por si faltara ancla
    "formulario-rues-editable-pdf": "diligenciar-el-rues-paso-a-paso",
    "anexo-rues-establecimiento-comercio-editable": "diligenciamiento-del-rues-para-establecimiento-de-comercio",
    "anexo-otras-entidades-rues-editable": "diligenciar-formulario-otras-entidades",
    # Formatos Excel
    "formato-factura-de-venta-excel-gratis-colombia-v2": "plantillas-excel",
    "formato-nomina-excel-gratis-colombia": "liquidacion-nomina-excel-parte-del-trabajador-parte-1",
    "formato-recibo-de-caja-excel-gratis": "comprobante-de-ingreso",
    "formato-comprobante-de-egreso-excel-gratis": "el-comprobante-de-egreso",
    "formato-cotizacion-excel-gratis": "formato-de-cotizacion",
    "formato-conciliacion-bancaria-excel-gratis": "formato-de-conciliacion-bancaria",
    "plantilla-conciliacion-bancaria-ejemplo-excel": "conciliacion-bancaria",
    "formato-conciliacion-bancaria-diligenciado-excel": "conciliacion-bancaria-parte-2-extracto-y-auxiliar",
    "plantilla-cuentas-por-pagar-y-cobrar-excel": "cuentas-por-pagar-y-por-cobrar-en-excel",
    "plantilla-liquidacion-contrato-trabajo-excel": "como-realizar-una-liquidacion-de-contrato-en-excel-paso-a-paso",
    "plantilla-calculo-vacaciones-excel-gratis": "vacaciones-liquidacion-definicion-y-caracteristicas",
    "formato-certificado-retencion-en-la-fuente-excel": "que-son-los-certificados-de-retencion-en-la-fuente-descargar-formato",
    "formato-carta-retencion-empleados-excel": "retencion-en-la-fuente-a-trabajadores",
    "formato-recibo-caja-menor-excel-gratis": "formato-recibo-de-caja-menor",
    "formato-arqueo-caja-menor-excel-gratis": "28-como-se-hace-un-arqueo-de-caja-en-video",
    "formato-arqueo-reembolso-caja-menor-excel": "30-reembolso-de-caja-menor-y-su-contabilizacion",
    "formato-kardex-inventarios-excel-gratis": "tarjeta-de-kardex",
    "formato-documento-equivalente-factura-excel": "documento-equivalente-a-factura",
    "formato-nota-credito-debito-excel-gratis": "que-es-nota-credito-y-debito",
    "plan-unico-de-cuentas-puc-excel-gratis": "cuentas-contables-de-contabilidad",
    "plantilla-admix-inventarios-excel-gratis": "curso-control-de-inventarios-plantillas-en-excel",
    # Macros / utilidades
    "macro-excel-renombrar-archivos-imagenes": "macro-para-renombrar-archivos-e-imagenes-con-excel",
    "macro-excel-guardar-pdfs-en-lote": "video-2-creacion-de-una-macro-para-guardar-pdfs-en-bloque",
    "macro-excel-mayusculas-minusculas": "macro-en-excel-para-convertir-de-mayuscula-a-minuscula-y-viceversa",
    "macro-excel-extraer-numeros-de-texto": "macro-para-extraer-numeros-de-cadenas-de-texto-excel",
    "macro-excel-separar-hojas-en-archivos": "convertir-cada-hoja-de-excel-en-un-archivo-independiente",
    "macro-excel-menu-personalizado-vba": "menu-personalizado-en-excel-con-vba-ventana-flotante",
    "excel-extraer-numeros-sin-macros": "extraer-numeros-de-cadenas-en-excel-sin-macros",
    "excel-generar-palabras-aleatorias-sin-macros": "generar-palabras-aleatorias-con-excel-sin-macros",
}

ANCHOR = (
    '<p><a href="#video-guia" title="Ver video paso a paso">'
    "<strong>Ver video</strong>: cómo usarlo / diligenciarlo paso a paso ↓</a></p>\n"
)


def main() -> None:
    posts = json.loads(POSTS.read_text(encoding="utf-8"))
    by = {(p.get("slug") or {}).get("current"): p for p in posts}

    ok = 0
    skipped = 0
    for hub_slug, src_slug in VIDEO_SOURCE.items():
        hub = by.get(hub_slug)
        src = by.get(src_slug)
        if not hub:
            print("missing hub", hub_slug)
            skipped += 1
            continue
        if not src or not (src.get("videos") or []):
            print("missing source videos", hub_slug, "←", src_slug)
            skipped += 1
            continue

        vids = []
        for i, v in enumerate(src["videos"]):
            if not v.get("youtubeUrl"):
                continue
            vids.append(
                {
                    "_key": f"{hub_slug}-v{i}",
                    "_type": v.get("_type") or "videoEmbed",
                    "title": v.get("title") or "Video guía",
                    "youtubeUrl": v["youtubeUrl"],
                }
            )
        if not vids:
            print("empty after filter", hub_slug)
            skipped += 1
            continue

        hub["videos"] = vids
        body = hub.get("bodyHtml") or ""
        if "#video-guia" not in body:
            body2, n = re.subn(r"(</p>\s*)", r"\1" + ANCHOR, body, count=1)
            hub["bodyHtml"] = body2 if n else ANCHOR + body
        hub["_updatedAt"] = NOW
        ok += 1
        print("ok", hub_slug, "←", src_slug, f"({len(vids)} video(s))")

    # List hub posts still without video
    for p in posts:
        if ((p.get("category") or {}).get("slug") or {}).get("current") != "descargas":
            continue
        slug = (p.get("slug") or {}).get("current")
        if not (p.get("videos") or []):
            print("NO VIDEO", slug)

    POSTS.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"done ok={ok} skipped={skipped}")


if __name__ == "__main__":
    main()
