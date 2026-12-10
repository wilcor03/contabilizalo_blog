# -*- coding: utf-8 -*-
import json
import re
from pathlib import Path

posts = json.loads(Path("public/data/posts.json").read_text(encoding="utf-8"))

pdf_rows = []
for p in posts:
    slug = (p.get("slug") or {}).get("current")
    title = p.get("title") or ""
    cat = ((p.get("category") or {}).get("slug") or {}).get("current")
    for f in p.get("downloadableFiles") or []:
        url = f.get("fileUrl") or ""
        ft = (f.get("fileType") or "").lower()
        if ft == "pdf" or url.lower().endswith(".pdf"):
            pdf_rows.append(
                {
                    "slug": slug,
                    "title": title,
                    "cat": cat,
                    "fileTitle": f.get("title"),
                    "url": url,
                }
            )

print("=== PDF downloadableFiles:", len(pdf_rows))
for r in pdf_rows:
    print(f"{r['cat']}|{r['slug']}|{r['fileTitle']}|{r['url']}")

keys = re.compile(
    r"rues|c[aá]mara de comercio|creaci[oó]n de empresa|constituci[oó]n|"
    r"formulario|plantilla|formato|editable|matr[ií]cula mercantil|"
    r"\bRUT\b|DIAN|estatutos|minuta|sociedad|SAS|persona natural",
    re.I,
)
pdf_href = re.compile(r'href=["\']([^"\']+\.pdf[^"\']*)["\']', re.I)
media_pdf = re.compile(r"/media/[^\"'\s>]+\.pdf", re.I)

hits = []
for p in posts:
    slug = (p.get("slug") or {}).get("current")
    title = p.get("title") or ""
    body = p.get("bodyHtml") or ""
    cat = ((p.get("category") or {}).get("slug") or {}).get("current")
    blob = " ".join(
        [
            title,
            p.get("seoTitle") or "",
            p.get("seoDescription") or "",
            body,
        ]
    )
    if not keys.search(blob):
        continue
    links = pdf_href.findall(body) + media_pdf.findall(body)
    links = list(dict.fromkeys(links))
    if links or keys.search(title) or "pdf" in title.lower() or "formato" in title.lower():
        hits.append((cat, slug, title, links))

print("\n=== Relevant articles (RUES/empresa/formatos) with PDF hints:", len(hits))
for cat, slug, title, links in sorted(hits, key=lambda x: (x[0] or "", x[1] or "")):
    print(f"{cat}|{slug}|{title[:80]}")
    for L in links[:8]:
        print(f"  PDF: {L}")
