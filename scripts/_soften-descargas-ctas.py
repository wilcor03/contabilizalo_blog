"""Suaviza CTAs que empujan solo a /descargas; prioriza descarga in-article."""
from __future__ import annotations

import json
import re
from pathlib import Path

path = Path("public/data/posts.json")
posts = json.loads(path.read_text(encoding="utf-8"))
changed = 0

replacements: list[tuple[re.Pattern[str], str]] = [
    (
        re.compile(
            r'<p><a href="/descargas"[^>]*>Ir a la página de descargas</a> o usa el bloque de recursos al final de este artículo\.</p>',
            re.I,
        ),
        '<p>Usa el bloque <strong>Descargar el formato</strong> al inicio de este artículo (modal con versión). El repositorio completo está en <a href="/descargas">/descargas</a>.</p>',
    ),
    (
        re.compile(
            r'<p>En <a href="/descargas">/descargas</a> o en «Recursos descargables» de este artículo\. Elige <strong>ADMIX FREE v2\.0\.0</strong>\.</p>',
            re.I,
        ),
        '<p>Abre <strong>Descargar el formato</strong> arriba en este artículo y elige <strong>ADMIX FREE v2.0.0</strong>. También está en el repositorio <a href="/descargas">/descargas</a>.</p>',
    ),
    (
        re.compile(
            r'<p>En <a href="/descargas">/descargas</a> o en la sección «Recursos descargables» de este mismo artículo\. Elige v2\.0 \(recomendada\) o v1\.0\.</p>',
            re.I,
        ),
        '<p>Usa el bloque <strong>Descargar el formato</strong> de este artículo y elige <strong>v2.0</strong> (recomendada) o v1.0. El listado completo está en <a href="/descargas">/descargas</a>.</p>',
    ),
    (
        re.compile(r"FREE es gratis en /descargas\."),
        "FREE se descarga gratis desde este artículo (o desde /descargas).",
    ),
    (
        re.compile(
            r'<p><em>Actualizado para 2026\. Los formatos actualizados están reunidos en <a href="/descargas">/descargas</a>\.</em></p>'
        ),
        '<p><em>Actualizado para 2026. Descarga desde el bloque de este artículo; el repositorio completo está en <a href="/descargas">/descargas</a>.</em></p>',
    ),
    (
        re.compile(
            r'<p>Sí, en <a href="/descargas">/descargas</a> \(sección Macros Excel VBA\)\.</p>'
        ),
        '<p>Sí: usa <strong>Descargar el formato</strong> en este artículo (modal). También en <a href="/descargas">/descargas</a> → Macros Excel VBA.</p>',
    ),
    (
        re.compile(
            r'Descárgala desde el botón de este artículo o desde <a href="/descargas"([^>]*)>/descargas</a>\.'
        ),
        r'Descárgala con el bloque <strong>Descargar el formato</strong> de esta página (modal con versión). Repositorio: <a href="/descargas"\1>/descargas</a>.',
    ),
    (
        re.compile(
            r'Descárgala con el botón de este artículo o desde <a href="/descargas"([^>]*)>/descargas</a>\.'
        ),
        r'Descárgala con el bloque <strong>Descargar el formato</strong> de esta página (modal con versión). Repositorio: <a href="/descargas"\1>/descargas</a>.',
    ),
    (
        re.compile(
            r'<p>Pulsa <strong>Descargar</strong> → elige v2\.0, o ve a <a href="/descargas">/descargas</a>\.</p>'
        ),
        '<p>Pulsa <strong>Descargar el formato</strong> arriba → elige v2.0. El repositorio está en <a href="/descargas">/descargas</a>.</p>',
    ),
]

for p in posts:
    html = p.get("bodyHtml") or ""
    if "/descargas" not in html and "Ir a la página de descargas" not in html:
        continue
    new = html
    for rx, repl in replacements:
        new = rx.sub(repl, new)
    if new != html:
        p["bodyHtml"] = new
        changed += 1

path.write_text(
    json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
)
print("posts updated:", changed)
