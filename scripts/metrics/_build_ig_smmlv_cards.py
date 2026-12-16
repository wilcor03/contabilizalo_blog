#!/usr/bin/env python3
"""
Pieza IG SMMLV 2027: foto stock (Pexels) + overlay de valor + CTA al blog.
Fuente foto: Andrea Piacquadio / Pexels (uso libre).
"""
from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public" / "images" / "consultas"
STOCK = ROOT / "tmp" / "stock" / "pexels-surprise-phone.jpg"
CREDIT = "Foto: Andrea Piacquadio / Pexels"


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
    ]
    for path in candidates:
        if Path(path).is_file():
            return ImageFont.truetype(path, size=size)
    return ImageFont.load_default()


def cover_crop(src: Image.Image, w: int, h: int, focus=(0.55, 0.35)) -> Image.Image:
    sw, sh = src.size
    scale = max(w / sw, h / sh)
    nw, nh = int(sw * scale), int(sh * scale)
    img = src.resize((nw, nh), Image.Resampling.LANCZOS)
    left = int((nw - w) * focus[0])
    top = int((nh - h) * focus[1])
    left = max(0, min(left, nw - w))
    top = max(0, min(top, nh - h))
    return img.crop((left, top, left + w, top + h))


def gradient_overlay(size: tuple[int, int], top_alpha: int = 40, bottom_alpha: int = 220) -> Image.Image:
    w, h = size
    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    px = overlay.load()
    for y in range(h):
        t = y / (h - 1)
        # curva: más oscuro abajo para leer texto
        a = int(top_alpha + (bottom_alpha - top_alpha) * (t**1.35))
        for x in range(w):
            px[x, y] = (8, 28, 36, a)
    return overlay


def pill(draw: ImageDraw.ImageDraw, xy, text: str, fill, fg, fnt) -> None:
    x1, y1, x2, y2 = xy
    draw.rounded_rectangle(xy, radius=22, fill=fill)
    bbox = draw.textbbox((0, 0), text, font=fnt)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    tx = x1 + (x2 - x1 - tw) // 2
    ty = y1 + (y2 - y1 - th) // 2 - 2
    draw.text((tx, ty), text, font=fnt, fill=fg)


def build_feed() -> Path:
    w = h = 1080
    base = cover_crop(Image.open(STOCK).convert("RGB"), w, h, focus=(0.48, 0.28))
    base = ImageEnhance.Contrast(base).enhance(1.08)
    base = ImageEnhance.Color(base).enhance(1.05)
    canvas = base.convert("RGBA")
    canvas = Image.alpha_composite(canvas, gradient_overlay((w, h), 20, 235))

    # panel inferior translúcido
    panel = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    pd = ImageDraw.Draw(panel)
    pd.rounded_rectangle((36, 520, 1044, 1044), radius=36, fill=(255, 255, 255, 235))
    canvas = Image.alpha_composite(canvas, panel)
    d = ImageDraw.Draw(canvas)

    d.text((64, 64), "Contabilizalo.com", font=font(30, bold=True), fill=(255, 255, 255))
    pill(d, (64, 120, 430, 178), "YA HAY CIFRA 2027", (0, 145, 140), (255, 255, 255), font(24, bold=True))

    d.text((64, 560), "¿Ya viste cuánto", font=font(48, bold=True), fill=(18, 28, 36))
    d.text((64, 620), "quedó el mínimo?", font=font(48, bold=True), fill=(18, 28, 36))

    d.text((64, 700), "$1.927.746", font=font(78, bold=True), fill=(10, 70, 78))
    pill(d, (64, 795, 250, 845), "+10,1%", (220, 245, 232), (16, 120, 70), font(28, bold=True))
    d.text((270, 802), "+$176.841 al mes", font=font(28), fill=(90, 105, 120))

    d.text((64, 875), "Auxilio $294.254  ·  Con auxilio $2.222.000", font=font(28), fill=(40, 55, 65))
    d.text((64, 925), "Anuncio de concertación · falta el decreto", font=font(24), fill=(150, 90, 20))

    # CTA
    pd2 = ImageDraw.Draw(canvas)
    pd2.rounded_rectangle((64, 970, 620, 1030), radius=20, fill=(10, 70, 78))
    d.text((96, 984), "Entra al blog y mira las cuentas →", font=font(26, bold=True), fill=(255, 255, 255))
    d.text((640, 992), "salario-minimo-2027", font=font(22), fill=(10, 70, 78))

    out = OUT / "ig-smmlv-2027-feed.jpg"
    canvas.convert("RGB").save(out, "JPEG", quality=92, optimize=True)
    return out


def build_story() -> Path:
    w, h = 1080, 1920
    base = cover_crop(Image.open(STOCK).convert("RGB"), w, int(h * 0.62), focus=(0.5, 0.25))
    # extender abajo con blur del mismo crop
    bottom = base.resize((w, h - base.height), Image.Resampling.LANCZOS).filter(ImageFilter.GaussianBlur(28))
    bottom = ImageEnhance.Brightness(bottom).enhance(0.35)
    canvas = Image.new("RGB", (w, h))
    canvas.paste(base, (0, 0))
    canvas.paste(bottom, (0, base.height))
    rgba = canvas.convert("RGBA")
    # oscurecer zona inferior
    shade = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    sp = shade.load()
    start = int(h * 0.45)
    for y in range(start, h):
        t = (y - start) / (h - start)
        a = int(30 + 200 * t)
        for x in range(w):
            sp[x, y] = (8, 28, 36, a)
    rgba = Image.alpha_composite(rgba, shade)
    d = ImageDraw.Draw(rgba)

    d.text((56, 70), "Contabilizalo.com", font=font(34, bold=True), fill=(255, 255, 255))
    pill(d, (56, 130, 460, 190), "SORPRESA LABORAL", (255, 200, 60), (30, 30, 30), font(26, bold=True))

    # tarjeta blanca inferior
    card = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    cd = ImageDraw.Draw(card)
    cd.rounded_rectangle((40, 980, 1040, 1780), radius=40, fill=(255, 255, 255, 245))
    rgba = Image.alpha_composite(rgba, card)
    d = ImageDraw.Draw(rgba)

    d.text((80, 1030), "El mínimo 2027", font=font(42, bold=True), fill=(18, 28, 36))
    d.text((80, 1090), "ya tiene cifra", font=font(42, bold=True), fill=(18, 28, 36))
    d.text((80, 1180), "$1.927.746", font=font(84, bold=True), fill=(10, 70, 78))
    pill(d, (80, 1290, 280, 1345), "+10,1%", (220, 245, 232), (16, 120, 70), font(30, bold=True))
    d.text((300, 1300), "+$176.841 vs 2026", font=font(30), fill=(90, 105, 120))

    d.text((80, 1400), "Auxilio de transporte: $294.254", font=font(32), fill=(40, 55, 65))
    d.text((80, 1460), "Si te aplica: $2.222.000 al mes", font=font(32, bold=True), fill=(18, 28, 36))
    d.text((80, 1540), "Ojo: aún falta el decreto oficial.", font=font(28), fill=(150, 90, 20))

    cd2 = ImageDraw.Draw(rgba)
    cd2.rounded_rectangle((80, 1620, 1000, 1710), radius=24, fill=(10, 70, 78))
    d.text((120, 1645), "Lee el desglose en el blog →", font=font(34, bold=True), fill=(255, 255, 255))
    d.text((80, 1735), "contabilizalo.com/salario-minimo-2027", font=font(26), fill=(10, 70, 78))
    d.text((80, 1840), CREDIT, font=font(20), fill=(180, 190, 200))

    out = OUT / "ig-smmlv-2027-story.jpg"
    rgba.convert("RGB").save(out, "JPEG", quality=92, optimize=True)
    return out


def main() -> None:
    if not STOCK.is_file():
        raise SystemExit(f"Falta stock: {STOCK}")
    OUT.mkdir(parents=True, exist_ok=True)
    feed = build_feed()
    story = build_story()
    print(f"OK {feed} ({feed.stat().st_size})")
    print(f"OK {story} ({story.stat().st_size})")
    print(CREDIT)


if __name__ == "__main__":
    main()
