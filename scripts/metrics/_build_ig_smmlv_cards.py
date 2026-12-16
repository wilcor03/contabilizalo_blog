#!/usr/bin/env python3
"""
Tarjetas SMMLV 2027 para Instagram (render GDI/PIL, no imagen generativa).
Salida: public/images/consultas/ig-smmlv-2027-{feed,story}.jpg
"""
from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public" / "images" / "consultas"

NAVY = (15, 40, 55)
TEAL = (20, 120, 130)
GREEN = (30, 140, 90)
INK = (25, 35, 45)
MUTED = (90, 105, 120)
WHITE = (255, 255, 255)
BG = (245, 247, 249)
CARD = (255, 255, 255)


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
    ]
    for path in candidates:
        if Path(path).is_file():
            return ImageFont.truetype(path, size=size)
    return ImageFont.load_default()


def rounded(draw: ImageDraw.ImageDraw, xy, fill, radius: int = 28) -> None:
    draw.rounded_rectangle(xy, radius=radius, fill=fill)


def build_feed() -> Path:
    w = h = 1080
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img)

    d.rectangle((0, 0, w, 18), fill=TEAL)
    d.text((72, 64), "Contabilizalo.com", font=font(36), fill=TEAL)
    d.text((72, 130), "Salario mínimo 2027", font=font(54, bold=True), fill=INK)
    d.text((72, 200), "Colombia · anuncio de concertación", font=font(30), fill=MUTED)

    rounded(d, (72, 280, 1008, 520), WHITE, 32)
    d.text((104, 320), "$1.927.746", font=font(92, bold=True), fill=NAVY)
    d.text((104, 430), "+10,1% frente a 2026", font=font(36), fill=GREEN)

    rounded(d, (72, 560, 1008, 780), WHITE, 32)
    d.text((104, 600), "Auxilio de transporte", font=font(30), fill=MUTED)
    d.text((104, 650), "$294.254", font=font(64, bold=True), fill=INK)
    d.text((104, 730), "Mínimo + auxilio (si aplica): $2.222.000", font=font(28), fill=MUTED)

    rounded(d, (72, 820, 520, 940), (232, 244, 246), 24)
    d.text((104, 860), "1 ene 2027", font=font(34, bold=True), fill=TEAL)

    rounded(d, (552, 820, 1008, 940), (255, 244, 230), 24)
    d.text((584, 860), "Pendiente decreto", font=font(32, bold=True), fill=(160, 90, 20))

    d.text((72, 990), "Elaboración Contabilizalo · revisión 15 dic 2026", font=font(24), fill=MUTED)

    out = OUT / "ig-smmlv-2027-feed.jpg"
    img.save(out, "JPEG", quality=92, optimize=True)
    return out


def build_story() -> Path:
    w, h = 1080, 1920
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img)

    d.rectangle((0, 0, w, 24), fill=TEAL)
    d.text((72, 120), "Contabilizalo.com", font=font(40), fill=TEAL)
    d.text((72, 220), "¿Cuánto quedó", font=font(58, bold=True), fill=INK)
    d.text((72, 295), "el mínimo 2027?", font=font(58, bold=True), fill=INK)

    rounded(d, (72, 460, 1008, 860), WHITE, 36)
    d.text((104, 520), "SMMLV", font=font(32), fill=MUTED)
    d.text((104, 580), "$1.927.746", font=font(88, bold=True), fill=NAVY)
    d.text((104, 700), "+10,1% de aumento", font=font(40), fill=GREEN)
    d.text((104, 780), "vs. $1.750.905 en 2026", font=font(30), fill=MUTED)

    rounded(d, (72, 920, 1008, 1220), WHITE, 36)
    d.text((104, 980), "Auxilio de transporte", font=font(32), fill=MUTED)
    d.text((104, 1040), "$294.254", font=font(72, bold=True), fill=INK)
    d.text((104, 1140), "Con auxilio: $2.222.000", font=font(34), fill=MUTED)

    rounded(d, (72, 1320, 1008, 1520), (255, 244, 230), 32)
    d.text((104, 1370), "Importante", font=font(32, bold=True), fill=(160, 90, 20))
    d.text((104, 1430), "Anuncio de concertación.", font=font(34), fill=INK)
    d.text((104, 1480), "Aún falta el decreto oficial.", font=font(34), fill=INK)

    d.text((72, 1640), "Vigencia anunciada: 1 ene 2027", font=font(34, bold=True), fill=TEAL)
    d.text((72, 1720), "Link en el post / bio", font=font(30), fill=MUTED)
    d.text((72, 1800), "contabilizalo.com/salario-minimo-2027", font=font(28), fill=MUTED)

    out = OUT / "ig-smmlv-2027-story.jpg"
    img.save(out, "JPEG", quality=92, optimize=True)
    return out


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    feed = build_feed()
    story = build_story()
    print(f"OK {feed} ({feed.stat().st_size} bytes)")
    print(f"OK {story} ({story.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
