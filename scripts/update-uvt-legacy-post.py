# -*- coding: utf-8 -*-
"""Actualiza el post legado de UVT con valores 2026/2027 y enlace a /valor-uvt-colombia."""
import json
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
path = ROOT / "public" / "data" / "posts.json"
posts = json.loads(path.read_text(encoding="utf-8"))
slug = "que-es-la-uvt-unidad-de-valor-tributario"
YEAR = datetime.now().year

lead = f"""
<p><strong>Respuesta rápida:</strong> la <strong>UVT 2026</strong> vale <strong>$52.374</strong> (Resolución DIAN <strong>000238 de 2025</strong>). Para <strong>2027</strong>, el proyecto DIAN propone <strong>$55.673</strong> (aún no es resolución definitiva).</p>
<p>Consulta cifras grandes, equivalencias en pesos y el convertidor en nuestra página actualizada: <a href="/valor-uvt-colombia"><strong>Valor UVT Colombia 2026 y 2027</strong></a>.</p>
<p><em>Actualizado {YEAR}-12. Este artículo explica qué es la UVT; los montos vigentes viven en la consulta anterior.</em></p>
<hr/>
""".strip()

for p in posts:
    if (p.get("slug") or {}).get("current") != slug:
        continue
    body = p.get("bodyHtml") or ""
    # Quitar lead previo si re-ejecutamos el script
    marker = 'href="/valor-uvt-colombia"'
    if marker in body and body.strip().startswith("<p><strong>Respuesta rápida"):
        # reemplazar solo el bloque lead hasta <hr/>
        idx = body.find("<hr")
        if idx != -1:
            end = body.find(">", idx)
            body = body[end + 1 :].lstrip()
        else:
            body = body
    p["bodyHtml"] = lead + "\n" + body
    p["title"] = "¿Qué es la UVT (Unidad de Valor Tributario)?"
    p["seoTitle"] = f"Qué es la UVT | Valor {YEAR} y explicación"
    p["seoDescription"] = (
        f"Qué es la UVT en Colombia. UVT 2026 = $52.374 (Res. 000238). "
        f"Proyecto 2027 = $55.673. Enlace a consulta y convertidor Contabilizalo."
    )[:160]
    p["seoKeywords"] = [
        "qué es la uvt",
        "unidad de valor tributario",
        "valor uvt 2026",
        "uvt 2027",
        "dian uvt",
    ]
    p["_updatedAt"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    print("updated", slug)
    break
else:
    raise SystemExit("slug not found")

path.write_text(json.dumps(posts, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print("ok")
