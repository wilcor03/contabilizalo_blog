# -*- coding: utf-8 -*-
"""
Opcional: reescribe meta SEO en posts.json de categoría `descargas`
usando el año civil actual (datetime).

En producción el año ya se sincroniza en runtime (`getFormatYear` + withFormatYear).
Usa este script solo si quieres alinear el JSON estático (p. ej. exports/CMS).

No toca slugs. Sustituye un año 20xx previo en title/seoTitle/seoDescription.
"""
from __future__ import annotations

import json
import re
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
POSTS = ROOT / "public" / "data" / "posts.json"

YEAR_RE = re.compile(r"\b20\d{2}\b")
UPDATED_LINE_RE = re.compile(
    r"<p><em>Actualizado para 20\d{2}\.[^<]*</em></p>\s*",
    re.I,
)

# Overrides finos (slug → meta). El resto se deriva del title del post.
MATURE: dict[str, dict] = {
    "formato-factura-de-venta-excel-gratis-colombia-v2": {
        "title": "Formato factura de venta en Excel gratis (Colombia) {y}",
        "seoTitle": "Formato factura de venta Excel gratis Colombia {y}",
        "seoDescription": (
            "Descarga el formato de factura de venta Excel {y} para Colombia: "
            "art. 617 ET, IVA, numeración e instrucciones. No genera CUFE."
        ),
        "keywords_extra": [
            "formato factura de venta excel {y}",
            "plantilla factura excel {y}",
        ],
    },
    "formato-nomina-excel-gratis-colombia": {
        "title": "Formato de nómina en Excel gratis (Colombia) {y}",
        "seoTitle": "Formato nómina Excel gratis Colombia {y} | PyME",
        "seoDescription": (
            "Descarga el formato de nómina Excel {y} para pymes en Colombia: "
            "SMMLV, liquidación mensual o quincenal, IBC, aportes y provisiones."
        ),
        "keywords_extra": [
            "formato nómina excel {y}",
            "descargar formato nómina {y}",
            "plantilla nómina {y}",
        ],
    },
    "formato-recibo-de-caja-excel-gratis": {
        "title": "Formato recibo de caja o comprobante de ingreso en Excel {y}",
        "seoTitle": "Formato recibo de caja Excel gratis {y} | Comprobante de ingreso",
        "seoDescription": (
            "Descarga el formato de recibo de caja / comprobante de ingreso Excel {y}: "
            "consecutivo, tercero, formas de pago y registro del periodo."
        ),
        "keywords_extra": [
            "formato recibo de caja {y}",
            "descargar recibo de caja {y}",
            "comprobante de ingreso excel {y}",
        ],
    },
    "formato-comprobante-de-egreso-excel-gratis": {
        "title": "Formato comprobante de egreso o pago en Excel {y}",
        "seoTitle": "Formato comprobante de egreso Excel gratis {y} | Pago",
        "seoDescription": (
            "Descarga el formato de comprobante de egreso Excel {y}: pago a proveedor, "
            "retenciones opcionales, neto, medios de pago y registro del periodo."
        ),
        "keywords_extra": [
            "formato comprobante de egreso {y}",
            "comprobante de pago excel {y}",
            "descargar egreso excel {y}",
        ],
    },
    "formato-cotizacion-excel-gratis": {
        "title": "Formato de cotización en Excel gratis {y}",
        "seoTitle": "Formato cotización Excel gratis {y} | Oferta comercial",
        "seoDescription": (
            "Descarga el formato de cotización Excel {y}: productos o servicios, "
            "IVA 0/5/19, vigencia, condiciones y registro. No es factura DIAN."
        ),
        "keywords_extra": [
            "formato cotización excel {y}",
            "descargar cotización excel {y}",
            "plantilla cotización colombia {y}",
        ],
    },
    "formato-conciliacion-bancaria-excel-gratis": {
        "title": "Formato de conciliación bancaria en Excel gratis {y}",
        "seoTitle": "Formato conciliación bancaria Excel gratis {y}",
        "seoDescription": (
            "Descarga el formato de conciliación bancaria Excel {y}: extracto vs libros, "
            "cheques no cobrados, depósitos en tránsito y cuadre a cero."
        ),
        "keywords_extra": [
            "formato conciliación bancaria excel {y}",
            "descargar conciliación bancaria {y}",
        ],
    },
    "plantilla-cuentas-por-pagar-y-cobrar-excel": {
        "title": "Plantilla de cuentas por pagar y por cobrar en Excel {y}",
        "seoTitle": "Cuentas por pagar y cobrar Excel {y} | Cartera",
        "seoDescription": (
            "Plantilla Excel cuentas por cobrar y pagar {y}: panel, vencidos, "
            "cartera por edades 1-30-60-90 y notas de gestión."
        ),
        "keywords_extra": [
            "plantilla cuentas por cobrar {y}",
            "cuentas por pagar y cobrar excel {y}",
            "cartera por edades excel {y}",
        ],
    },
    "plantilla-liquidacion-contrato-trabajo-excel": {
        "title": "Plantilla liquidación de contrato de trabajo en Excel {y}",
        "seoTitle": "Liquidación de contrato Excel {y} | Prestaciones",
        "seoDescription": (
            "Plantilla liquidación laboral Excel {y}: cesantías, prima, vacaciones, "
            "intereses e indemnización art. 64. SMMLV y auxilio Colombia."
        ),
        "keywords_extra": [
            "liquidación laboral excel {y}",
            "plantilla liquidación contrato {y}",
        ],
    },
}


def read_format_year() -> int:
    return datetime.now().year


def stamp_year(text: str, year: int) -> str:
    t = (text or "").strip()
    if not t:
        return t
    y = str(year)
    if y in t:
        return YEAR_RE.sub(y, t) if YEAR_RE.search(t) else t
    # Reemplaza año viejo o añade al final (antes de | sufijo)
    if YEAR_RE.search(t):
        return YEAR_RE.sub(y, t)
    if " | " in t:
        left, right = t.split(" | ", 1)
        return f"{left.rstrip()} {y} | {right}"
    return f"{t} {y}"


def ensure_updated_blurb(body: str, year: int) -> str:
    blurb = (
        f"<p><em>Actualizado para {year}. Misma guía; cifras y plantilla vigentes del año.</em></p>"
    )
    body = body or ""
    if UPDATED_LINE_RE.search(body):
        return UPDATED_LINE_RE.sub(blurb + "\n", body, count=1)
    # Insertar tras el primer </p>
    idx = body.find("</p>")
    if idx == -1:
        return blurb + "\n" + body
    return body[: idx + 4] + "\n" + blurb + body[idx + 4 :]


def fmt(s: str, year: int) -> str:
    return s.replace("{y}", str(year))


def main() -> None:
    year = read_format_year()
    posts = json.loads(POSTS.read_text(encoding="utf-8"))
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    n = 0

    for p in posts:
        cat = (p.get("category") or {}).get("slug") or {}
        if cat.get("current") != "descargas":
            continue
        slug = (p.get("slug") or {}).get("current") or ""
        override = MATURE.get(slug)

        if override:
            p["title"] = fmt(override["title"], year)
            p["seoTitle"] = fmt(override["seoTitle"], year)[:70]
            p["seoDescription"] = fmt(override["seoDescription"], year)[:160]
            keys = list(p.get("seoKeywords") or [])
            for k in override.get("keywords_extra") or []:
                kk = fmt(k, year)
                if kk not in keys:
                    keys.append(kk)
            # refresh year inside existing keys
            keys = [YEAR_RE.sub(str(year), k) if YEAR_RE.search(k) else k for k in keys]
            p["seoKeywords"] = keys
        else:
            p["title"] = stamp_year(p.get("title") or "", year)
            p["seoTitle"] = stamp_year(p.get("seoTitle") or p.get("title") or "", year)[:70]
            base_desc = p.get("seoDescription") or ""
            if str(year) not in base_desc:
                # Prefer "Descarga … 2026" al inicio si ya dice Descarga
                if base_desc.lower().startswith("descarga"):
                    p["seoDescription"] = stamp_year(base_desc, year)[:160]
                else:
                    p["seoDescription"] = stamp_year(
                        base_desc or f"Descarga el formato en Excel {year} desde Contabilizalo.",
                        year,
                    )[:160]
            else:
                p["seoDescription"] = YEAR_RE.sub(str(year), base_desc)[:160]
            keys = list(p.get("seoKeywords") or [])
            keys = [YEAR_RE.sub(str(year), k) if YEAR_RE.search(k) else k for k in keys]
            year_kw = f"descargar {(p.get('title') or 'formato').split('(')[0].strip()} {year}".lower()
            year_kw = re.sub(r"\s+", " ", year_kw)[:80]
            if not any(str(year) in k for k in keys):
                keys.append(year_kw)
            p["seoKeywords"] = keys

        p["bodyHtml"] = ensure_updated_blurb(p.get("bodyHtml") or "", year)
        p["_updatedAt"] = now
        n += 1
        print("ok", slug)

    POSTS.write_text(
        json.dumps(posts, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    print(f"updated {n} descargas posts → year {year}")


if __name__ == "__main__":
    main()
