# -*- coding: utf-8 -*-
"""
Quita huellas de texto plantilla / caracteres raros en posts (Fase 2 y similares).
No inventa contenido: reescribe avisos repetitivos a un tono editorial natural.
"""
from __future__ import annotations

import json
import re
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
POSTS = ROOT / "public" / "data" / "posts.json"
YEAR = datetime.now().year
NOW = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

ZW = dict.fromkeys(map(ord, "\u200b\u200c\u200d\ufeff\u2060"), None)

# Aviso Fase 2 (versión con modal / hub)
NOTICE_RE = re.compile(
    r"<p><em>Actualizado para \d{4}\. "
    r"La plantilla recomendada \([^)]+\) del .+? está en el hub "
    r'<a href="(/[^"]+)"[^>]*>[^<]+</a> '
    r'y en <a href="/descargas">/descargas</a>\. '
    r"En este artículo el botón Descargar abre el modal con la versión nueva arriba "
    r"y la clásica abajo\.</em></p>\s*",
    re.I | re.S,
)

SOFT_NOTICE_RE = re.compile(
    r"<p><em>Actualizado para \d{4}\. "
    r"Para descargar plantillas listas \([^)]+\), ve al hub "
    r'<a href="/descargas"[^>]*>/descargas</a>\. '
    r"Ahí encuentras la versión recomendada y el archivo clásico cuando aplica\.</em></p>\s*",
    re.I | re.S,
)

FAQ_FOOTER_RE = re.compile(
    r'<p>Más formatos contables listos para usar: '
    r'<a href="/descargas">ver todas las descargas</a>\.</p>\s*',
    re.I,
)


def notice_for(hub_path: str, variant: int) -> str:
    # Mantener <p><em>Actualizado para YEAR. …</em></p> por refreshUpdatedForYearHtml
    variants = [
        (
            f'<p><em>Actualizado para {YEAR}. '
            f'Descarga la versión nueva desde '
            f'<a href="{hub_path}">esta guía</a> o desde '
            f'<a href="/descargas">descargas</a>; '
            f"en este artículo el botón de descarga muestra primero la versión nueva "
            f"y deja disponible la anterior.</em></p>\n"
        ),
        (
            f'<p><em>Actualizado para {YEAR}. '
            f'El archivo vigente está en '
            f'<a href="{hub_path}">la guía de descarga</a> y en '
            f'<a href="/descargas">/descargas</a>. '
            f"Si descargas desde aquí, elige la versión marcada como recomendada.</em></p>\n"
        ),
        (
            f'<p><em>Actualizado para {YEAR}. '
            f'Hay una versión nueva del formato en '
            f'<a href="{hub_path}">esta página</a> '
            f'y en el listado de <a href="/descargas">plantillas</a>. '
            f"La descarga de este artículo incluye también la versión clásica.</em></p>\n"
        ),
    ]
    return variants[variant % len(variants)]


def soft_notice(variant: int) -> str:
    variants = [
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
    ]
    return variants[variant % len(variants)]


def scrub_body(html: str, slug: str) -> str:
    text = html.translate(ZW)
    variant = sum(ord(c) for c in slug) % 3

    def repl_notice(m: re.Match[str]) -> str:
        return notice_for(m.group(1), variant)

    text, n1 = NOTICE_RE.subn(repl_notice, text, count=1)
    text, n2 = SOFT_NOTICE_RE.subn(lambda _m: soft_notice(variant), text, count=1)
    text, n3 = FAQ_FOOTER_RE.subn("", text)
    return text, (n1 + n2 + n3) > 0


def main() -> None:
    posts = json.loads(POSTS.read_text(encoding="utf-8"))
    changed = 0
    for post in posts:
        slug = (post.get("slug") or {}).get("current") or ""
        body = post.get("bodyHtml") or ""
        new_body, touched = scrub_body(body, slug)
        # también BOM en otros campos de texto cortos
        for key in ("seoTitle", "seoDescription", "title"):
            val = post.get(key)
            if isinstance(val, str) and any(c in val for c in "\ufeff\u200b"):
                post[key] = val.translate(ZW)
                touched = True
        if new_body != body:
            post["bodyHtml"] = new_body
            touched = True
        if touched:
            post["_updatedAt"] = NOW
            changed += 1
            print("scrubbed", slug)

    POSTS.write_text(
        json.dumps(posts, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    print("done", changed, "posts")


if __name__ == "__main__":
    main()
