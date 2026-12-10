# -*- coding: utf-8 -*-
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
posts = json.loads((ROOT / "public/data/posts.json").read_text(encoding="utf-8"))

target_slugs = {
    "diligenciar-el-rues-paso-a-paso",
    "diligenciamiento-del-rues-para-establecimiento-de-comercio",
    "diligenciar-formulario-otras-entidades",
    "como-inscribirse-y-diligenciar-el-rut-para-camara-de-comercio",
    "consulta-de-nombre-de-la-empresa-en-camara-de-comercio",
    "que-es-el-rut",
    "que-es-el-rut-registro-unico-tributario",
    "clasificacion-de-las-empresas",
    "que-son-las-sociedades-comerciales",
}

href_re = re.compile(r'href=["\']([^"\']+)["\']', re.I)
interesting = (".pdf", ".doc", ".docx", ".xls", ".xlsx", ".zip", "media/", "rues", "formulario")

emp = []
for p in posts:
    cat = ((p.get("category") or {}).get("slug") or {}).get("current")
    slug = (p.get("slug") or {}).get("current")
    if cat == "emprendimiento" or slug in target_slugs:
        emp.append(p)

print("posts:", len(emp))
for p in emp:
    slug = (p.get("slug") or {}).get("current")
    title = p.get("title")
    files = p.get("downloadableFiles") or []
    print("---")
    print(slug)
    print(title)
    print("seoTitle:", (p.get("seoTitle") or "")[:90])
    for f in files:
        print("  FILE:", f.get("fileType"), "|", f.get("title"), "|", f.get("fileUrl"))
    body = p.get("bodyHtml") or ""
    for h in href_re.findall(body):
        hl = h.lower()
        if any(x in hl for x in interesting):
            print("  HREF:", h[:140])

# Also: all PDF files under media that look like forms (rues, rut, empresa, formulario)
media = ROOT / "public/media/uploads/files/1"
# We can't name-scan hashed files; instead check sizes of referenced PDFs
print("\n=== File sizes for referenced downloads ===")
seen = set()
for p in emp:
    for f in p.get("downloadableFiles") or []:
        url = f.get("fileUrl") or ""
        if not url or url in seen:
            continue
        seen.add(url)
        rel = url.lstrip("/")
        path = ROOT / "public" / rel if not url.startswith("http") else None
        if path and path.exists():
            print(path.name[:20], path.suffix, path.stat().st_size, "|", f.get("title"), "|", (p.get("slug") or {}).get("current"))
        else:
            print("MISSING/EXT", url[:100], "|", f.get("title"))
