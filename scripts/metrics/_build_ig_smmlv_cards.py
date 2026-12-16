#!/usr/bin/env python3
"""
Tarjetas SMMLV 2027 estilo medios CO (La República / Caracol / Portafolio):
gancho + cifra gigante + % + deltas en pesos + auxilio + total.
Render PIL (no generativa).
"""
from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public" / "images" / "consultas"

INK = (20, 28, 36)
MUTED = (100, 112, 124)
TEAL = (0, 128, 128)
TEAL_DARK = (10, 70, 78)
GREEN = (16, 128, 72)
AMBER_BG = (255, 243, 220)
AMBER = (150, 88, 16)
WHITE = (255, 255, 255)
BG = (248, 249, 251)
LINE = (226, 232, 236)


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
    ]
    for path in candidates:
        if Path(path).is_file():
            return ImageFont.truetype(path, size=size)
    return ImageFont.load_default()


def rr(draw: ImageDraw.ImageDraw, box, fill, radius: int = 22) -> None:
    draw.rounded_rectangle(box, radius=radius, fill=fill)


def row(draw: ImageDraw.ImageDraw, y: int, label: str, value: str, sub: str = "") -> int:
    draw.text((88, y), label, font=font(28), fill=MUTED)
    draw.text((88, y + 40), value, font=font(44, bold=True), fill=INK)
    if sub:
        draw.text((88, y + 98), sub, font=font(26), fill=GREEN)
        return y + 150
    return y + 120


def build_feed() -> Path:
    w = h = 1080
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img)

    # Barra tipo “breaking” de medios
    d.rectangle((0, 0, w, 92), fill=TEAL_DARK)
    d.text((40, 28), "YA HAY ACUERDO  ·  SALARIO MÍNIMO 2027", font=font(28, bold=True), fill=WHITE)

    d.text((40, 120), "Contabilizalo.com", font=font(28), fill=TEAL)
    d.text((40, 168), "Así quedó el mínimo", font=font(52, bold=True), fill=INK)
    d.text((40, 235), "Cifras del anuncio de concertación · 15 dic 2026", font=font(26), fill=MUTED)

    # Bloque cifra principal (estilo portada económica)
    rr(d, (40, 300, 1040, 560), WHITE, 28)
    d.rectangle((40, 300, 56, 560), fill=TEAL)
    d.text((88, 330), "SMMLV 2027", font=font(28), fill=MUTED)
    d.text((88, 380), "$1.927.746", font=font(86, bold=True), fill=INK)
    rr(d, (88, 490, 320, 540), (220, 245, 232), 18)
    d.text((112, 500), "+10,1%", font=font(30, bold=True), fill=GREEN)
    d.text((350, 502), "+$176.841 vs 2026", font=font(28), fill=MUTED)

    # Filas tipo ficha de medios
    rr(d, (40, 590, 1040, 900), WHITE, 28)
    y = 620
    y = row(d, y, "Auxilio de transporte", "$294.254", "+18,13%  ·  +$45.159")
    d.line((88, y - 12, 992, y - 12), fill=LINE, width=2)
    y = row(d, y, "Mínimo + auxilio (si aplica)", "$2.222.000", "+$222.000 vs paquete 2026")

    rr(d, (40, 930, 1040, 1025), AMBER_BG, 22)
    d.text((70, 962), "Pendiente decreto en Diario Oficial  ·  vigencia anunciada 1 ene 2027", font=font(24, bold=True), fill=AMBER)

    out = OUT / "ig-smmlv-2027-feed.jpg"
    img.save(out, "JPEG", quality=93, optimize=True)
    return out


def build_story() -> Path:
    w, h = 1080, 1920
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img)

    d.rectangle((0, 0, w, 110), fill=TEAL_DARK)
    d.text((48, 38), "ATENCIÓN  ·  COLOMBIA", font=font(32, bold=True), fill=WHITE)

    d.text((48, 160), "Contabilizalo.com", font=font(32), fill=TEAL)
    d.text((48, 230), "Salario mínimo", font=font(58, bold=True), fill=INK)
    d.text((48, 310), "2027: ya hay cifra", font=font(58, bold=True), fill=INK)

    rr(d, (48, 440, 1032, 860), WHITE, 32)
    d.rectangle((48, 440, 68, 860), fill=TEAL)
    d.text((100, 490), "SMMLV", font=font(32), fill=MUTED)
    d.text((100, 550), "$1.927.746", font=font(84, bold=True), fill=INK)
    rr(d, (100, 670, 340, 730), (220, 245, 232), 18)
    d.text((124, 682), "+10,1%", font=font(34, bold=True), fill=GREEN)
    d.text((100, 760), "Son +$176.841 al mes vs 2026", font=font(32), fill=MUTED)

    rr(d, (48, 900, 1032, 1280), WHITE, 32)
    d.text((100, 950), "Auxilio de transporte", font=font(30), fill=MUTED)
    d.text((100, 1010), "$294.254", font=font(64, bold=True), fill=INK)
    d.text((100, 1100), "+18,13%  ·  +$45.159", font=font(30), fill=GREEN)
    d.line((100, 1160, 980, 1160), fill=LINE, width=2)
    d.text((100, 1190), "Con auxilio: $2.222.000", font=font(36, bold=True), fill=INK)

    rr(d, (48, 1340, 1032, 1560), AMBER_BG, 28)
    d.text((100, 1400), "Lo que casi nadie aclara", font=font(32, bold=True), fill=AMBER)
    d.text((100, 1460), "Es anuncio de concertación.", font=font(34), fill=INK)
    d.text((100, 1515), "Falta el decreto oficial.", font=font(34), fill=INK)

    d.text((48, 1660), "Vigencia anunciada: 1 ene 2027", font=font(34, bold=True), fill=TEAL_DARK)
    d.text((48, 1740), "Cuentas y salvedades en el link del post", font=font(28), fill=MUTED)
    d.text((48, 1805), "contabilizalo.com/salario-minimo-2027", font=font(28), fill=MUTED)

    out = OUT / "ig-smmlv-2027-story.jpg"
    img.save(out, "JPEG", quality=93, optimize=True)
    return out


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    feed = build_feed()
    story = build_story()
    print(f"OK {feed.name} {feed.stat().st_size}")
    print(f"OK {story.name} {story.stat().st_size}")


if __name__ == "__main__":
    main()
