#!/usr/bin/env python3
"""Valida variantes de búsqueda para Contabilizalo.

Expande semillas con el autocompletado de Google Colombia, abre cada frase en
Chrome con un perfil limpio (sin cookies, hl=es, gl=co, pws=0) y puntúa si los
resultados responden esa frase concreta. Sirve para armar la lista de palabras
clave con demanda y competencia baja o moderada.
"""
from __future__ import annotations

import argparse
import base64
import csv
import json
import os
import re
import socket
import struct
import subprocess
import sys
import tempfile
import time
import unicodedata
import urllib.parse
import urllib.request
from dataclasses import dataclass, field
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CONFIG_PATH = Path(__file__).resolve().parent / "keyword_variants_config.json"
POSTS_PATH = ROOT / "public" / "data" / "posts.json"
DOWNLOADS_PATH = ROOT / "lib" / "downloadsCatalog.ts"
TOOLS_PATH = ROOT / "lib" / "herramientas" / "catalog.ts"
YT_TERMS_PATH = ROOT / "doc" / "ops" / "report-youtube-search-terms-latest.md"
OUT_ROOT = ROOT / "tmp" / "metrics" / "contabilizalo" / "keyword-variants"

STOP = {
    "como", "que", "cual", "cuales", "un", "una", "uno", "unos", "unas", "el", "la",
    "los", "las", "de", "del", "en", "para", "por", "con", "sin", "y", "o", "a",
    "al", "mi", "se", "es", "su", "sus", "lo", "le", "me", "te", "nos", "ya",
    "muy", "mas", "más", "the", "and", "of", "to", "si", "no", "hay", "ser",
    "hacer", "hace", "puedo", "puede", "debe", "debo",
}

CHROME_CANDIDATES = [
    Path(r"C:\Program Files\Google\Chrome\Application\chrome.exe"),
    Path(r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"),
    Path(os.path.expandvars(r"%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe")),
    Path(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"),
    Path(r"C:\Program Files\Microsoft\Edge\Application\msedge.exe"),
]


def fold(text: str) -> str:
    text = unicodedata.normalize("NFKD", text or "")
    text = "".join(ch for ch in text if not unicodedata.combining(ch))
    return text.lower()


def tokens(text: str) -> list[str]:
    return [t for t in re.findall(r"[a-z0-9]+", fold(text)) if t not in STOP and len(t) >= 3]


def load_config() -> dict:
    return json.loads(CONFIG_PATH.read_text(encoding="utf-8"))


def latest_gsc_csv() -> Path | None:
    root = ROOT / "tmp" / "metrics" / "contabilizalo"
    if not root.is_dir():
        return None
    found = sorted(root.glob("*/gsc-queries.csv"), key=lambda p: p.stat().st_mtime, reverse=True)
    return found[0] if found else None


def load_gsc() -> dict[str, dict]:
    path = latest_gsc_csv()
    if not path:
        return {}
    out = {}
    with path.open(encoding="utf-8") as fh:
        for row in csv.DictReader(fh):
            out[fold(row["query"])] = {
                "query": row["query"],
                "clicks": float(row.get("clicks") or 0),
                "impressions": float(row.get("impressions") or 0),
                "position": float(row.get("position") or 0),
            }
    return out


def load_youtube_terms() -> dict[str, int]:
    if not YT_TERMS_PATH.is_file():
        return {}, {}
    found: dict[str, int] = {}
    for line in YT_TERMS_PATH.read_text(encoding="utf-8").splitlines():
        match = re.match(r"\|\s*(\d+)\s*\|\s*(.+?)\s*\|$", line)
        if not match:
            continue
        term = match.group(2).strip()
        if term.lower() in {"término search", "termino search"} or term.startswith("http"):
            continue
        key = fold(term)
        prev = found.get(key)
        views = int(match.group(1))
        if not prev or views >= prev[1]:
            found[key] = (term, views)
    return {key: views for key, (_term, views) in found.items()}, {
        key: term for key, (term, _views) in found.items()
    }


@dataclass
class OwnPage:
    title: str
    url: str
    tokens: set[str] = field(default_factory=set)


def load_own_pages() -> list[OwnPage]:
    pages: list[OwnPage] = []
    if POSTS_PATH.is_file():
        posts = json.loads(POSTS_PATH.read_text(encoding="utf-8"))
        for post in posts:
            slug = ((post.get("slug") or {}).get("current")) or ""
            title = post.get("seoTitle") or post.get("title") or ""
            if not slug:
                continue
            blob = " ".join(
                [
                    title,
                    post.get("title") or "",
                    slug.replace("-", " "),
                ]
            )
            pages.append(OwnPage(title=title, url=f"/{slug}", tokens=set(tokens(blob))))
    if DOWNLOADS_PATH.is_file():
        text = DOWNLOADS_PATH.read_text(encoding="utf-8")
        for slug, label in re.findall(
            r"postSlug:\s*'([^']+)'[\s\S]{0,180}?label:\s*'([^']+)'", text
        ):
            pages.append(
                OwnPage(
                    title=label,
                    url=f"/{slug}",
                    tokens=set(tokens(label + " " + slug.replace("-", " "))),
                )
            )
    if TOOLS_PATH.is_file():
        text = TOOLS_PATH.read_text(encoding="utf-8")
        for href, title in re.findall(r"href:\s*'([^']+)'[\s\S]{0,80}?title:\s*'([^']+)'", text):
            pages.append(OwnPage(title=title, url=href, tokens=set(tokens(title + " " + href))))
    return pages


OWN_SYNONYMS = {
    "unir": {"unificar"},
    "unificar": {"unir"},
    "sobrante": {"sobrantes"},
    "sobrantes": {"sobrante"},
    "anticipados": {"anticipado"},
    "anticipado": {"anticipados"},
    "contabilizar": {"contabilizacion"},
    "contabilizacion": {"contabilizar"},
    "rango": {"rangos"},
    "rangos": {"rango"},
}


def own_tokens_hit(query_tokens: set[str], page_tokens: set[str]) -> int:
    hits = 0
    for tok in query_tokens:
        alts = OWN_SYNONYMS.get(tok, set())
        if tok in page_tokens or alts & page_tokens:
            hits += 1
    return hits


OWN_MODIFIERS = {
    "excel", "gratis", "descargar", "descarga", "formato", "plantilla", "editable",
    "imprimir", "pdf", "word", "colombia", "archivo", "hoja", "ejemplo", "paso",
    "para", "como",
}


def own_match(query: str, pages: list[OwnPage]) -> tuple[OwnPage | None, float]:
    qtok = set(tokens(query))
    core = {tok for tok in qtok if tok not in OWN_MODIFIERS}
    if not core:
        core = qtok
    if not core:
        return None, 0.0
    key = max(core, key=len)
    best = None
    best_score = 0.0
    for page in pages:
        if not page.tokens:
            continue
        if key not in page.tokens and not (OWN_SYNONYMS.get(key, set()) & page.tokens):
            continue
        wants_file = bool(qtok & {"excel", "formato", "plantilla", "descargar", "descarga"})
        page_has_file = bool(page.tokens & {"excel", "formato", "plantilla", "descargar", "descarga"})
        if wants_file and not page_has_file:
            continue
        score = own_tokens_hit(core, page.tokens) / len(core)
        if score > best_score:
            best_score = score
            best = page
    if best and best_score >= 0.75:
        return best, best_score
    return None, best_score


def intent_block(query: str, cfg: dict) -> str | None:
    q = fold(query)
    for pattern in cfg.get("blocked_patterns") or []:
        if fold(pattern) in q:
            return "intencion de abrir o quitar una clave sin conocerla"
    ambiguous = any(fold(p) in q for p in cfg.get("ambiguous_patterns") or [])
    safe = any(fold(p) in q for p in cfg.get("safe_unlock_markers") or [])
    if ambiguous and not safe:
        return "frase ambigua: mezcla archivo descargado, macros y clave olvidada"
    return None


def suggest(query: str, hl: str, gl: str) -> list[str]:
    url = "https://suggestqueries.google.com/complete/search?" + urllib.parse.urlencode(
        {"client": "firefox", "hl": hl, "gl": gl, "q": query}
    )
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    raw = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", "replace")
    data = json.loads(raw)
    if isinstance(data, list) and len(data) > 1 and isinstance(data[1], list):
        return [str(item) for item in data[1]]
    return []


def find_browser() -> Path:
    for path in CHROME_CANDIDATES:
        if path.is_file():
            return path
    raise SystemExit("No encontré Chrome ni Edge. Instala Chrome para leer la búsqueda sin cookies.")


def free_port() -> int:
    sock = socket.socket()
    sock.bind(("127.0.0.1", 0))
    port = sock.getsockname()[1]
    sock.close()
    return port


class Browser:
    def __init__(self, binary: Path):
        self.binary = binary
        self.port = free_port()
        self.profile = Path(tempfile.mkdtemp(prefix="contabilizalo-serp-"))
        self.proc: subprocess.Popen | None = None
        self.sock: socket.socket | None = None
        self.msg_id = 0

    def start(self) -> None:
        self.proc = subprocess.Popen(
            [
                str(self.binary),
                f"--remote-debugging-port={self.port}",
                f"--user-data-dir={self.profile}",
                "--no-first-run",
                "--no-default-browser-check",
                "--disable-blink-features=AutomationControlled",
                "--lang=es-CO",
                "--window-size=1280,900",
                "--window-position=40,40",
                "about:blank",
            ],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        tabs = None
        for _ in range(40):
            try:
                with urllib.request.urlopen(f"http://127.0.0.1:{self.port}/json", timeout=2) as resp:
                    tabs = json.loads(resp.read().decode())
                if tabs:
                    break
            except Exception:
                time.sleep(0.3)
        if not tabs:
            raise SystemExit("Chrome no abrió el puerto de depuración.")
        page = next(tab for tab in tabs if tab.get("type") == "page")
        ws_url = page["webSocketDebuggerUrl"]
        path = "/" + ws_url.split("/", 3)[-1]
        self.sock = ws_connect("127.0.0.1", self.port, path)
        self.cdp("Page.enable")
        self.cdp("Runtime.enable")
        self.cdp("Network.enable")

    def cdp(self, method: str, params: dict | None = None) -> dict:
        assert self.sock is not None
        self.msg_id += 1
        msg_id = self.msg_id
        ws_send(self.sock, json.dumps({"id": msg_id, "method": method, "params": params or {}}))
        deadline = time.time() + 30
        while time.time() < deadline:
            data = json.loads(ws_recv(self.sock))
            if data.get("id") == msg_id:
                if "error" in data:
                    raise RuntimeError(f"{method}: {data['error']}")
                return data
        raise TimeoutError(method)

    def evaluate(self, expression: str):
        result = self.cdp(
            "Runtime.evaluate",
            {"expression": expression, "returnByValue": True, "awaitPromise": True},
        )
        return ((result.get("result") or {}).get("result") or {}).get("value")

    def clear_session(self) -> None:
        self.cdp("Network.clearBrowserCookies")
        self.cdp("Network.clearBrowserCache")

    def close(self) -> None:
        if self.sock:
            try:
                self.sock.close()
            except Exception:
                pass
            self.sock = None
        if self.proc and self.proc.poll() is None:
            if os.name == "nt":
                subprocess.run(
                    ["taskkill", "/PID", str(self.proc.pid), "/T", "/F"],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )
            else:
                self.proc.terminate()
            try:
                self.proc.wait(timeout=5)
            except subprocess.TimeoutExpired:
                self.proc.kill()


def ws_connect(host: str, port: int, path: str) -> socket.socket:
    key = base64.b64encode(os.urandom(16)).decode()
    sock = socket.create_connection((host, port), timeout=20)
    req = (
        f"GET {path} HTTP/1.1\r\n"
        f"Host: {host}:{port}\r\n"
        "Upgrade: websocket\r\n"
        "Connection: Upgrade\r\n"
        f"Sec-WebSocket-Key: {key}\r\n"
        "Sec-WebSocket-Version: 13\r\n"
        "\r\n"
    )
    sock.sendall(req.encode())
    buf = b""
    while b"\r\n\r\n" not in buf:
        chunk = sock.recv(4096)
        if not chunk:
            break
        buf += chunk
    status = buf.split(b"\r\n", 1)[0]
    if b"101" not in status:
        raise RuntimeError(buf[:300].decode("utf-8", "replace"))
    return sock


def ws_send(sock: socket.socket, payload: str) -> None:
    data = payload.encode()
    mask = os.urandom(4)
    header = bytearray([0x81])
    n = len(data)
    if n < 126:
        header.append(0x80 | n)
    elif n < 65536:
        header.append(0x80 | 126)
        header.extend(struct.pack("!H", n))
    else:
        header.append(0x80 | 127)
        header.extend(struct.pack("!Q", n))
    header.extend(mask)
    masked = bytes(b ^ mask[i % 4] for i, b in enumerate(data))
    sock.sendall(header + masked)


def ws_recv(sock: socket.socket) -> str:
    def read_exact(n: int) -> bytes:
        buf = b""
        while len(buf) < n:
            chunk = sock.recv(n - len(buf))
            if not chunk:
                raise RuntimeError("Chrome cerró la conexión")
            buf += chunk
        return buf

    chunks = []
    while True:
        b1, b2 = read_exact(2)
        opcode = b1 & 0x0F
        masked = b2 & 0x80
        n = b2 & 0x7F
        if n == 126:
            n = struct.unpack("!H", read_exact(2))[0]
        elif n == 127:
            n = struct.unpack("!Q", read_exact(8))[0]
        mask = read_exact(4) if masked else b""
        data = read_exact(n)
        if masked:
            data = bytes(b ^ mask[i % 4] for i, b in enumerate(data))
        if opcode == 0x8:
            raise RuntimeError("Chrome cerró el websocket")
        if opcode in (0x9, 0xA):
            continue
        chunks.append(data)
        if b1 & 0x80:
            return b"".join(chunks).decode("utf-8", "replace")


EXTRACT_JS = r"""
(() => {
  const text = document.body ? document.body.innerText : '';
  const captcha = /tr[aá]fico inusual|unusual traffic|no soy un robot|recaptcha/i.test(text)
    || !!document.querySelector('#captcha-form, iframe[src*="recaptcha"]');
  const aio = /visi[oó]n general creada por ia|ai overview/i.test(text);
  const results = [];
  const seen = new Set();
  document.querySelectorAll('a h3').forEach((h3) => {
    const a = h3.closest('a');
    if (!a) return;
    const block = a.closest('[data-sokoban-container]')
      || a.closest('div.MjjYud')
      || a.closest('div.g')
      || a.parentElement;
    const blockText = block ? (block.innerText || '') : '';
    const citeEl = block ? block.querySelector('cite') : null;
    const cite = citeEl ? citeEl.innerText.trim() : '';
    const title = (h3.innerText || '').trim();
    const key = title + '|' + cite;
    if (!title || seen.has(key)) return;
    seen.add(key);
    results.push({ title, cite, snippet: blockText.replace(/\s+/g, ' ').slice(0, 320) });
  });
  const paa = [];
  document.querySelectorAll('div[role="button"], span').forEach((el) => {
    const label = (el.innerText || '').trim();
    if (label.startsWith('¿') && label.endsWith('?') && label.length < 140) paa.push(label);
  });
  const loc = (document.body && document.body.innerText.match(/Colombia[^\n]{0,80}/)) || [];
  return {
    title: document.title,
    captcha,
    aio,
    results: results.slice(0, 10),
    paa: [...new Set(paa)].slice(0, 8),
    location: loc[0] || '',
    sample: text.slice(0, 240)
  };
})()
"""


SOURCE_HINTS = (
    ("youtube", "youtube.com"),
    ("reddit", "reddit.com"),
    ("quora", "quora.com"),
    ("scribd", "scribd.com"),
    ("pinterest", "pinterest.com"),
    ("studocu", "studocu.com"),
    ("brainly", "brainly.lat"),
    ("microsoft", "microsoft.com"),
    ("slideshare", "slideshare.net"),
    ("facebook", "facebook.com"),
)


def domain_of(cite: str, snippet: str) -> str:
    blob = f"{cite} {snippet}"
    match = re.search(r"https?://([^/\s›]+)", blob, re.I)
    if match:
        return match.group(1).lower().removeprefix("www.")
    match = re.search(r"\b([a-z0-9-]+\.)+[a-z]{2,}\b", fold(cite))
    if match:
        return match.group(0).removeprefix("www.")
    folded = fold(blob)
    for hint, domain in SOURCE_HINTS:
        if hint in folded:
            return domain
    return ""


def host_matches(domain: str, needles: list[str]) -> bool:
    domain = domain.lower().removeprefix("www.")
    for needle in needles:
        needle = needle.lower().removeprefix("www.")
        if domain == needle or domain.endswith("." + needle):
            return True
    return False


def tier_of(domain: str, cfg: dict) -> str:
    if not domain:
        return "desconocido"
    if host_matches(domain, [cfg.get("site") or "contabilizalo.com"]):
        return "propio"
    if domain.endswith(".gov.co") or host_matches(domain, cfg.get("strong_domains") or []):
        return "fuerte"
    if host_matches(domain, cfg.get("weak_domains") or []):
        return "debil"
    return "medio"


def token_hit(token: str, blob: str, synonyms: dict) -> bool:
    if token in blob:
        return True
    for key, alts in synonyms.items():
        group = [fold(key), *[fold(a) for a in alts]]
        if token in group or any(token == fold(a).replace(" ", "") for a in alts):
            if any(alt.replace(" ", "") in blob or alt in blob for alt in group):
                return True
    return False


def is_relevant(query: str, result: dict, synonyms: dict) -> bool:
    qtok = tokens(query)
    if not qtok:
        return False
    blob = fold(" ".join([result.get("title") or "", result.get("snippet") or "", result.get("cite") or ""]))
    hits = [tok for tok in qtok if token_hit(tok, blob, synonyms)]
    ratio = len(hits) / len(qtok)
    key = max(qtok, key=len)
    return ratio >= 0.55 and token_hit(key, blob, synonyms)


def score_serp(query: str, serp: dict, cfg: dict) -> dict:
    synonyms = {fold(k): v for k, v in (cfg.get("synonyms") or {}).items()}
    rows = []
    for index, item in enumerate(serp.get("results") or [], 1):
        domain = domain_of(item.get("cite") or "", item.get("snippet") or "")
        relevant = is_relevant(query, item, synonyms)
        tier = tier_of(domain, cfg)
        rows.append(
            {
                "rank": index,
                "title": item.get("title") or "",
                "domain": domain,
                "cite": item.get("cite") or "",
                "relevant": relevant,
                "tier": tier,
            }
        )
    relevant = [row for row in rows if row["relevant"]]
    strong = [row for row in relevant if row["tier"] == "fuerte"]
    strong_any = [row for row in rows if row["tier"] == "fuerte" and row["rank"] <= 5]
    medium = [row for row in relevant if row["tier"] == "medio"]
    weak = [row for row in relevant if row["tier"] in {"debil", "desconocido"}]
    own = [row for row in rows if row["tier"] == "propio"]
    top3_strong = [row for row in strong if row["rank"] <= 3]
    top5_medium = [row for row in medium if row["rank"] <= 5]
    if not rows:
        competition = "sin datos"
    elif len(rows) < 5 or (strong_any and not strong):
        competition = "revisar"
    elif not strong and len(top5_medium) <= 2:
        competition = "baja"
    elif len(strong) <= 1 and len(top3_strong) <= 1:
        competition = "moderada"
    elif len(strong) == 2 and len(top3_strong) <= 1 and len(medium) + len(weak) >= 3:
        competition = "moderada"
    else:
        competition = "alta"
    return {
        "results": rows,
        "relevant_count": len(relevant),
        "strong_count": len(strong),
        "medium_count": len(medium),
        "weak_count": len(weak),
        "own_ranks": [row["rank"] for row in own],
        "competition": competition,
        "top_domains": [row["domain"] or row["title"][:40] for row in rows[:5]],
    }


def demand_points(query: str, sources: set[str], gsc: dict, yt: dict) -> int:
    points = 0
    if "autocomplete" in sources or "seed" in sources:
        points += 12
    if "youtube" in sources:
        points += min(16, 4 + yt.get(fold(query), 0))
    row = gsc.get(fold(query))
    if row:
        points += min(24, int(row["impressions"] / 8))
        if row["position"] >= 8:
            points += 6
    if len(tokens(query)) >= 4:
        points += 8
    return points


def download_intent_mismatch(query: str, serp: dict) -> str:
    q = fold(query)
    if not any(marker in q for marker in ("descargado", "macros", "vista protegida", "propiedades")):
        return ""
    results = serp.get("results") or []
    if not results:
        return ""
    passwordish = 0
    safe_hits = 0
    for item in results:
        blob = fold(" ".join([item.get("title") or "", item.get("snippet") or ""]))
        if any(word in blob for word in ("contrasena", "password", "clave")):
            passwordish += 1
        if any(word in blob for word in ("macro", "propiedad", "vista protegida", "internet")):
            safe_hits += 1
    if passwordish >= 3 and passwordish > safe_hits:
        return "Google respondió con quitar contraseña, no con el bloqueo de un archivo descargado"
    return ""


def decide(query: str, block: str | None, scored: dict, own: OwnPage | None, gsc_row: dict | None) -> str:
    if block:
        return "fuera"
    if not scored or scored.get("competition") == "sin datos":
        return "revisar"
    own_ranks = scored.get("own_ranks") or []
    if own and gsc_row and gsc_row.get("position", 99) <= 8 and gsc_row.get("clicks", 0) >= 5:
        return "ya rinde"
    if own_ranks and min(own_ranks) <= 5:
        return "ya aparece"
    if scored["competition"] == "alta":
        return "competencia alta"
    if own:
        return "mejorar URL"
    if scored["competition"] in {"baja", "moderada"}:
        return "atacar"
    return "revisar"


def value_score(action: str, demand: int, scored: dict) -> int:
    if action in {"fuera", "competencia alta", "ya rinde"}:
        base = 0
    elif action == "atacar":
        base = 40
    elif action == "mejorar URL":
        base = 28
    elif action == "ya aparece":
        base = 12
    else:
        base = 8
    comp = {"baja": 24, "moderada": 14, "alta": 0, "sin datos": 0}.get(scored.get("competition"), 0)
    relevant = scored.get("relevant_count") or 0
    gap = 10 if relevant <= 3 else 4 if relevant <= 6 else 0
    return base + demand + comp + gap


def expand_candidates(cfg: dict, gsc: dict, yt: dict, yt_labels: dict) -> list[dict]:
    seen: dict[str, dict] = {}

    def add(query: str, source: str, seed_of: str = "") -> None:
        key = fold(query).strip()
        if len(key) < 8:
            return
        item = seen.setdefault(
            key, {"query": query.strip(), "sources": set(), "seed_of": seed_of or query.strip()}
        )
        item["sources"].add(source)
        if seed_of and not item.get("seed_of"):
            item["seed_of"] = seed_of

    seed_token_sets = []
    for seed in cfg.get("seeds") or []:
        add(seed, "seed", seed)
        seed_token_sets.append(set(tokens(seed)))
        try:
            suggestions = suggest(seed, cfg.get("hl") or "es", cfg.get("gl") or "co")
        except Exception as exc:
            print(f"autocomplete falló: {seed} ({exc})")
            suggestions = []
        for suggestion in suggestions:
            add(suggestion, "autocomplete", seed)
        time.sleep(0.25)
        print(f"semilla: {seed} -> {len(suggestions)}")

    for row in gsc.values():
        if row["impressions"] >= 40 and row["position"] >= 8:
            add(row.get("query") or "", "gsc")
    for term in yt_labels.values():
        term_tokens = set(tokens(term))
        if any(len(term_tokens & seed_tokens) >= 2 for seed_tokens in seed_token_sets):
            add(term, "youtube")

    pages = load_own_pages()
    out = []
    for item in seen.values():
        query = item["query"]
        block = intent_block(query, cfg)
        own, own_score = own_match(query, pages)
        related = None
        if own and own_score < 0.75:
            own = None
        sources = sorted(item["sources"])
        out.append(
            {
                "query": query,
                "sources": sources,
                "blocked": block,
                "own_url": own.url if own else "",
                "own_title": own.title if own else "",
                "related_url": related.url if related and not own else "",
                "own_score": round(own_score, 2),
                "gsc": gsc.get(fold(query)),
                "youtube_views": yt.get(fold(query), 0),
                "demand": demand_points(query, set(sources), gsc, yt),
                "content_tokens": tokens(query),
                "seed_of": item.get("seed_of") or query,
            }
        )
    out.sort(key=lambda row: (-row["demand"], row["query"]))
    return out


FOREIGN = (
    "chile",
    "ecuador",
    "peru",
    "perú",
    "mexico",
    "méxico",
    "argentina",
    "bolivia",
    "uruguay",
    "sunat",
    "sri",
    "sat ",
)


def is_foreign(query: str) -> bool:
    q = f" {fold(query)} "
    return any(f" {fold(name).strip()} " in q for name in FOREIGN)


def pick_for_serp(candidates: list[dict], limit: int) -> list[dict]:
    usable = [
        row
        for row in candidates
        if not row.get("blocked") and not is_foreign(row.get("query") or "")
    ]
    chosen: list[dict] = []
    seen: set[str] = set()
    per_seed: dict[str, int] = {}

    def take(row: dict) -> bool:
        key = fold(row["query"])
        if key in seen or len(chosen) >= limit:
            return False
        seen.add(key)
        chosen.append(row)
        seed = fold(row.get("seed_of") or row["query"])
        per_seed[seed] = per_seed.get(seed, 0) + 1
        return True

    open_seeds = [
        row
        for row in usable
        if "seed" in (row.get("sources") or []) and not row.get("own_url")
    ]
    open_seeds.sort(key=lambda row: (-int(row.get("demand") or 0), row["query"]))
    for row in open_seeds:
        take(row)

    variants = [
        row
        for row in usable
        if "autocomplete" in (row.get("sources") or [])
        and "seed" not in (row.get("sources") or [])
        and not row.get("own_url")
    ]
    variants.sort(
        key=lambda row: (
            -int(row.get("demand") or 0),
            -len(row.get("content_tokens") or []),
            row["query"],
        )
    )
    for row in variants:
        seed = fold(row.get("seed_of") or "")
        if per_seed.get(seed, 0) >= 3:
            continue
        take(row)

    improve = [
        row
        for row in usable
        if row.get("own_url") and ("gsc" in (row.get("sources") or []) or "seed" in (row.get("sources") or []))
    ]
    improve.sort(key=lambda row: (-int(row.get("demand") or 0), row["query"]))
    for row in improve[:10]:
        take(row)

    rest = sorted(usable, key=lambda row: (-int(row.get("demand") or 0), row["query"]))
    for row in rest:
        take(row)
    return chosen


def search_url(query: str, cfg: dict) -> str:
    params = {
        "q": query,
        "hl": cfg.get("hl") or "es",
        "gl": cfg.get("gl") or "co",
        "pws": "0",
        "num": str(cfg.get("num") or 10),
    }
    return "https://www.google.com/search?" + urllib.parse.urlencode(params)


def fetch_serp(browser: Browser, query: str, cfg: dict) -> dict:
    browser.clear_session()
    browser.cdp("Page.navigate", {"url": search_url(query, cfg)})
    last = {}
    for _ in range(24):
        time.sleep(0.5)
        last = browser.evaluate(EXTRACT_JS) or {}
        if last.get("captcha"):
            return last
        if last.get("results"):
            time.sleep(0.8)
            richer = browser.evaluate(EXTRACT_JS) or last
            return richer
    return last


def write_outputs(run_dir: Path, payload: dict) -> None:
    run_dir.mkdir(parents=True, exist_ok=True)
    (run_dir / "resultado.json").write_text(
        json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    rows = payload.get("scored") or []
    with (run_dir / "keywords.csv").open("w", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(
            fh,
            fieldnames=[
                "valor",
                "accion",
                "competencia",
                "query",
                "demanda",
                "relevantes",
                "fuertes",
                "own_url",
                "gsc_impresiones",
                "gsc_posicion",
                "youtube",
                "fuentes",
                "dominios",
                "aio",
                "nota",
            ],
        )
        writer.writeheader()
        for row in rows:
            gsc = row.get("gsc") or {}
            scored = row.get("serp_score") or {}
            writer.writerow(
                {
                    "valor": row.get("value"),
                    "accion": row.get("action"),
                    "competencia": scored.get("competition"),
                    "query": row.get("query"),
                    "demanda": row.get("demand"),
                    "relevantes": scored.get("relevant_count"),
                    "fuertes": scored.get("strong_count"),
                    "own_url": row.get("own_url"),
                    "gsc_impresiones": gsc.get("impressions", ""),
                    "gsc_posicion": gsc.get("position", ""),
                    "youtube": row.get("youtube_views"),
                    "fuentes": ",".join(row.get("sources") or []),
                    "dominios": " | ".join(scored.get("top_domains") or []),
                    "aio": "si" if row.get("aio") else "no",
                    "nota": row.get("blocked") or "",
                }
            )


def publish_doc(payload: dict, dest: Path) -> None:
    scored = payload.get("scored") or []
    attack = [r for r in scored if r.get("action") == "atacar"]
    improve = [r for r in scored if r.get("action") == "mejorar URL"]
    high = [r for r in scored if r.get("action") == "competencia alta"]
    blocked = [r for r in scored if r.get("action") == "fuera"]
    lines = [
        "# Palabras clave de variante — validación sin cookies",
        "",
        f"Fecha: {payload.get('date')}.",
        "Fuente: Google Colombia, perfil limpio, sin inicio de sesión, `hl=es`, `gl=co` y `pws=0`.",
        "El autocompletado confirma que la frase se escribe. No entrega volumen mensual.",
        "Una frase entra a la lista de ataque cuando los primeros resultados no responden esa búsqueda concreta, o cuando sí hay sitios pertinentes y la competencia queda baja o moderada.",
        "",
        f"Consultas expandidas: {payload.get('candidate_count')}. Consultas miradas en búsqueda: {len(scored)}.",
        "",
        "## Atacar",
        "",
    ]
    if not attack:
        lines.append("En este corte no quedó una frase nueva con competencia baja o moderada.")
        lines.append("")
    else:
        lines += [
            "| Valor | Frase | Competencia | Resultados pertinentes | Sitios fuertes | URL propia |",
            "| ---: | --- | --- | ---: | ---: | --- |",
        ]
        for row in attack:
            scored_row = row.get("serp_score") or {}
            lines.append(
                "| {value} | {query} | {comp} | {rel} | {strong} | {own} |".format(
                    value=row.get("value"),
                    query=row.get("query"),
                    comp=scored_row.get("competition"),
                    rel=scored_row.get("relevant_count"),
                    strong=scored_row.get("strong_count"),
                    own=row.get("own_url") or "sin URL",
                )
            )
        lines.append("")
        lines.append("Primeros dominios de cada frase de ataque:")
        lines.append("")
        for row in attack:
            domains = ", ".join((row.get("serp_score") or {}).get("top_domains") or [])
            aio = " Hay vista general de IA." if row.get("aio") else ""
            lines.append(f"- «{row.get('query')}»: {domains}.{aio}")
        lines.append("")
    lines += ["## Mejorar una URL que ya existe", ""]
    if not improve:
        lines.append("Ninguna frase de este corte pide solo reescribir una URL propia.")
        lines.append("")
    else:
        lines += [
            "| Valor | Frase | URL propia | Competencia | GSC posición |",
            "| ---: | --- | --- | --- | ---: |",
        ]
        for row in improve:
            gsc = row.get("gsc") or {}
            pos = gsc.get("position")
            lines.append(
                "| {value} | {query} | {own} | {comp} | {pos} |".format(
                    value=row.get("value"),
                    query=row.get("query"),
                    own=row.get("own_url"),
                    comp=(row.get("serp_score") or {}).get("competition"),
                    pos=f"{pos:.1f}" if isinstance(pos, float) else "",
                )
            )
        lines.append("")
    lines += ["## Competencia alta en esta muestra", ""]
    if high:
        for row in high[:12]:
            domains = ", ".join((row.get("serp_score") or {}).get("top_domains") or [])
            lines.append(f"- «{row.get('query')}»: {domains}")
        lines.append("")
    else:
        lines.append("Ninguna frase mirada quedó en competencia alta.")
        lines.append("")
    lines += ["## Fuera de la estrategia", ""]
    if blocked:
        for row in blocked:
            lines.append(f"- «{row.get('query')}»: {row.get('blocked')}")
        lines.append("")
    else:
        lines.append("Las frases de abrir un archivo sin la clave se excluyen antes de puntuar el ataque.")
        lines.append("")
    lines += [
        "## Cómo repetir la medición",
        "",
        "```",
        "python scripts/metrics/keyword_variants.py --all --publish-doc",
        "```",
        "",
        "El script abre Chrome con un perfil temporal. Si Google muestra captcha, se detiene y conserva lo ya medido.",
        "Las semillas y los dominios fuertes están en `scripts/metrics/keyword_variants_config.json`.",
        "",
    ]
    dest.write_text("\n".join(lines), encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser(description="Valida variantes de palabra clave en Google Colombia sin cookies")
    parser.add_argument("--expand-only", action="store_true")
    parser.add_argument("--serp", action="store_true")
    parser.add_argument("--rescore", action="store_true")
    parser.add_argument("--all", action="store_true")
    parser.add_argument("--limit", type=int, default=None)
    parser.add_argument("--delay", type=float, default=None)
    parser.add_argument("--query", action="append", default=[])
    parser.add_argument("--publish-doc", action="store_true")
    parser.add_argument("--label", default=date.today().isoformat())
    args = parser.parse_args()
    if not (args.expand_only or args.serp or args.all or args.query or args.rescore):
        parser.error("Usa --expand-only, --serp, --all o --query")

    cfg = load_config()
    if args.delay is not None:
        cfg["delay_seconds"] = args.delay
    limit = args.limit if args.limit is not None else int(cfg.get("serp_limit") or 48)
    run_dir = OUT_ROOT / args.label
    run_dir.mkdir(parents=True, exist_ok=True)

    gsc = load_gsc()
    yt, yt_labels = load_youtube_terms()
    candidates_path = run_dir / "candidatos.json"

    if args.query:
        candidates = []
        pages = load_own_pages()
        for query in args.query:
            own, own_score = own_match(query, pages)
            if own and own_score < 0.75:
                own = None
            candidates.append(
                {
                    "query": query,
                    "sources": ["manual"],
                    "blocked": intent_block(query, cfg),
                    "own_url": own.url if own else "",
                    "own_title": own.title if own else "",
                    "gsc": gsc.get(fold(query)),
                    "youtube_views": yt.get(fold(query), 0),
                    "demand": demand_points(query, {"seed"}, gsc, yt),
                    "content_tokens": tokens(query),
                }
            )
    elif (args.serp or args.rescore) and candidates_path.is_file() and not args.all:
        candidates = json.loads(candidates_path.read_text(encoding="utf-8"))
        for row in candidates:
            row["sources"] = row.get("sources") or []
    else:
        candidates = expand_candidates(cfg, gsc, yt, yt_labels)
        serial = []
        for row in candidates:
            item = dict(row)
            serial.append(item)
        candidates_path.write_text(json.dumps(serial, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"candidatos: {len(candidates)} -> {candidates_path}")

    if args.expand_only:
        return

    todo = candidates if args.query else pick_for_serp(candidates, limit)
    pages = load_own_pages()
    for row in todo:
        own, own_score = own_match(row["query"], pages)
        if own and own_score >= 0.75:
            row["own_url"] = own.url
            row["own_title"] = own.title
    cache_dir = run_dir / "serp"
    cache_dir.mkdir(exist_ok=True)
    browser = None
    if not args.rescore:
        browser = Browser(find_browser())
        browser.start()
    scored_rows = []
    try:
        for index, row in enumerate(todo, 1):
            query = row["query"]
            cache = cache_dir / (re.sub(r"[^a-z0-9]+", "-", fold(query)).strip("-")[:80] + ".json")
            serp = None
            if cache.is_file():
                cached = json.loads(cache.read_text(encoding="utf-8"))
                if not cached.get("captcha") and cached.get("results"):
                    serp = cached
                    print(f"[{index}/{len(todo)}] cache {query}", flush=True)
            if serp is None:
                if args.rescore or browser is None:
                    continue
                print(f"[{index}/{len(todo)}] google {query}", flush=True)
                serp = fetch_serp(browser, query, cfg)
                if serp.get("captcha"):
                    print("Google mostró captcha. Me detengo y dejo lo ya medido.", flush=True)
                    break
                cache.write_text(json.dumps(serp, ensure_ascii=False, indent=2), encoding="utf-8")
                time.sleep(float(cfg.get("delay_seconds") or 8))
            scored = score_serp(query, serp, cfg)
            own_page = None
            if row.get("own_url"):
                own_page = OwnPage(row.get("own_title") or "", row.get("own_url") or "")
            action = decide(query, row.get("blocked"), scored, own_page, row.get("gsc"))
            if row.get("blocked"):
                action = "fuera"
            intent_note = download_intent_mismatch(query, serp)
            if intent_note and action == "atacar":
                action = "revisar"
            item = dict(row)
            item["serp_score"] = scored
            item["aio"] = bool(serp.get("aio"))
            item["action"] = action
            item["value"] = value_score(action, int(row.get("demand") or 0), scored)
            item["location"] = serp.get("location") or ""
            item["intent_note"] = intent_note
            scored_rows.append(item)
    finally:
        if browser:
            browser.close()

    scored_rows.sort(key=lambda row: (-int(row.get("value") or 0), row.get("query") or ""))
    payload = {
        "date": date.today().isoformat(),
        "source": "google.com hl=es gl=co pws=0 perfil limpio",
        "candidate_count": len(candidates),
        "scored": scored_rows,
    }
    write_outputs(run_dir, payload)
    print(f"escrito {run_dir / 'keywords.csv'}")
    if args.publish_doc:
        dest = ROOT / "doc" / "ops" / f"keywords-variantes-{args.label}-auto.md"
        publish_doc(payload, dest)
        print(f"escrito {dest}")


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    main()
