# -*- coding: utf-8 -*-
"""
Iconos ADMIX — estilo plano Contabilizalo, BMP 24-bit (máx. compatibilidad Excel).
También guarda PNG para previsualización.
"""
from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parent / "admix-assets" / "icons"
OUT.mkdir(parents=True, exist_ok=True)

NAVY = (11, 58, 91)
SKY = (56, 189, 248)
WHITE = (255, 255, 255)
TEAL = (15, 118, 110)
SOFT = (226, 232, 240)
MUTED = (100, 116, 139)


def save(name: str, im: Image.Image) -> None:
    rgb = im.convert("RGB")
    rgb.save(OUT / f"{name}.bmp", "BMP")
    im.convert("RGBA").save(OUT / f"{name}.png", "PNG")
    print("wrote", name)


def rounded(size: int, fill: tuple[int, int, int]) -> tuple[Image.Image, ImageDraw.ImageDraw]:
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((1, 1, size - 2, size - 2), radius=max(6, size // 6), fill=fill)
    return im, d


def icon_box(size: int, fill: tuple[int, int, int]) -> Image.Image:
    im, d = rounded(size, fill)
    m = size // 4
    d.rectangle((m, m + 4, size - m, size - m), outline=WHITE, width=max(2, size // 28))
    d.line((m, m + size // 5, size - m, m + size // 5), fill=WHITE, width=max(2, size // 32))
    d.line((size // 2, m + 4, size // 2, size - m), fill=WHITE, width=max(2, size // 32))
    return im


def icon_cart(size: int, fill: tuple[int, int, int]) -> Image.Image:
    im, d = rounded(size, fill)
    d.polygon(
        [
            (size * 0.28, size * 0.35),
            (size * 0.38, size * 0.35),
            (size * 0.48, size * 0.62),
            (size * 0.72, size * 0.62),
            (size * 0.78, size * 0.42),
            (size * 0.42, size * 0.42),
        ],
        outline=WHITE,
        width=max(2, size // 28),
    )
    r = max(2, size // 18)
    d.ellipse((size * 0.48 - r, size * 0.72 - r, size * 0.48 + r, size * 0.72 + r), fill=WHITE)
    d.ellipse((size * 0.68 - r, size * 0.72 - r, size * 0.68 + r, size * 0.72 + r), fill=WHITE)
    return im


def icon_sale(size: int, fill: tuple[int, int, int]) -> Image.Image:
    im, d = rounded(size, fill)
    d.rectangle((size * 0.32, size * 0.28, size * 0.68, size * 0.72), outline=WHITE, width=max(2, size // 28))
    d.line((size * 0.40, size * 0.42, size * 0.60, size * 0.42), fill=WHITE, width=max(2, size // 32))
    d.line((size * 0.40, size * 0.52, size * 0.56, size * 0.52), fill=WHITE, width=max(2, size // 32))
    return im


def icon_people(size: int, fill: tuple[int, int, int]) -> Image.Image:
    im, d = rounded(size, fill)
    d.ellipse((size * 0.38, size * 0.22, size * 0.62, size * 0.46), fill=WHITE)
    d.pieslice((size * 0.22, size * 0.50, size * 0.78, size * 0.95), 200, 340, fill=WHITE)
    return im


def icon_doc(size: int, fill: tuple[int, int, int]) -> Image.Image:
    im, d = rounded(size, fill)
    d.rectangle((size * 0.34, size * 0.24, size * 0.66, size * 0.76), fill=WHITE)
    for y in (0.40, 0.52, 0.64):
        d.line((size * 0.40, size * y, size * 0.60, size * y), fill=fill, width=max(2, size // 32))
    return im


def icon_gear(size: int, fill: tuple[int, int, int]) -> Image.Image:
    im, d = rounded(size, fill)
    cx = cy = size // 2
    r1, r2 = size // 5, size // 9
    d.ellipse((cx - r1, cy - r1, cx + r1, cy + r1), outline=WHITE, width=max(2, size // 24))
    d.ellipse((cx - r2, cy - r2, cx + r2, cy + r2), fill=WHITE)
    return im


def icon_chart(size: int, fill: tuple[int, int, int]) -> Image.Image:
    im, d = rounded(size, fill)
    d.rectangle((size * 0.28, size * 0.55, size * 0.40, size * 0.74), fill=WHITE)
    d.rectangle((size * 0.44, size * 0.40, size * 0.56, size * 0.74), fill=SKY)
    d.rectangle((size * 0.60, size * 0.28, size * 0.72, size * 0.74), fill=WHITE)
    return im


def icon_export(size: int, fill: tuple[int, int, int]) -> Image.Image:
    im, d = rounded(size, fill)
    d.rectangle((size * 0.34, size * 0.28, size * 0.66, size * 0.55), outline=WHITE, width=max(2, size // 28))
    d.polygon(
        [(size * 0.50, size * 0.78), (size * 0.34, size * 0.58), (size * 0.66, size * 0.58)],
        fill=SKY,
    )
    return im


def icon_arrow_up(size: int, fill: tuple[int, int, int]) -> Image.Image:
    im, d = rounded(size, fill)
    d.polygon(
        [
            (size * 0.50, size * 0.24),
            (size * 0.72, size * 0.48),
            (size * 0.60, size * 0.48),
            (size * 0.60, size * 0.76),
            (size * 0.40, size * 0.76),
            (size * 0.40, size * 0.48),
            (size * 0.28, size * 0.48),
        ],
        fill=WHITE,
    )
    return im


def icon_arrow_down(size: int, fill: tuple[int, int, int]) -> Image.Image:
    im, d = rounded(size, fill)
    d.polygon(
        [
            (size * 0.50, size * 0.76),
            (size * 0.72, size * 0.52),
            (size * 0.60, size * 0.52),
            (size * 0.60, size * 0.24),
            (size * 0.40, size * 0.24),
            (size * 0.40, size * 0.52),
            (size * 0.28, size * 0.52),
        ],
        fill=WHITE,
    )
    return im


def icon_play(size: int, fill: tuple[int, int, int]) -> Image.Image:
    im, d = rounded(size, fill)
    d.polygon(
        [(size * 0.38, size * 0.28), (size * 0.72, size * 0.50), (size * 0.38, size * 0.72)],
        fill=WHITE,
    )
    return im


def icon_dot(size: int, fill: tuple[int, int, int]) -> Image.Image:
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.ellipse((2, 2, size - 3, size - 3), fill=fill)
    return im


def brand_mark(w: int = 240, h: int = 96) -> Image.Image:
    im = Image.new("RGB", (w, h), NAVY)
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((8, 8, w - 9, h - 9), radius=16, outline=SKY, width=3)
    try:
        font = ImageFont.truetype("arialbd.ttf", 36)
        small = ImageFont.truetype("arial.ttf", 14)
    except OSError:
        font = ImageFont.load_default()
        small = font
    d.text((28, 22), "ADMIX", fill=WHITE, font=font)
    d.text((28, 62), "Contabilizalo · FREE", fill=SKY, font=small)
    return im


def version_badge(w: int = 160, h: int = 28) -> Image.Image:
    im = Image.new("RGB", (w, h), NAVY)
    d = ImageDraw.Draw(im)
    try:
        font = ImageFont.truetype("arialbd.ttf", 12)
    except OSError:
        font = ImageFont.load_default()
    d.text((10, 7), "FREE  v2.0.0", fill=SKY, font=font)  # keep in sync with APP_VERSION
    return im


def main() -> None:
    # Botones grandes / medios (96)
    save("btn_inventarios", icon_box(96, NAVY))
    save("btn_compras", icon_cart(96, TEAL))
    save("btn_ventas", icon_sale(96, NAVY))
    save("btn_productos", icon_box(64, NAVY))
    save("btn_exportar", icon_export(64, NAVY))
    save("btn_informe", icon_chart(64, NAVY))
    save("btn_docs", icon_doc(48, NAVY))
    save("btn_tipos", icon_doc(48, TEAL))
    save("btn_terceros", icon_people(48, NAVY))
    save("btn_config", icon_gear(48, MUTED))
    save("btn_cxc", icon_arrow_down(48, TEAL))
    save("btn_cxp", icon_arrow_up(48, NAVY))

    # Rail ayuda (32) — misma familia navy/teal, sin arcoíris
    save("rail_help", icon_play(32, NAVY))
    save("rail_productos", icon_box(32, NAVY))
    save("rail_terceros", icon_people(32, NAVY))
    save("rail_tipos", icon_doc(32, TEAL))
    save("rail_entrada", icon_arrow_up(32, TEAL))
    save("rail_salida", icon_arrow_down(32, NAVY))
    save("rail_dev_e", icon_arrow_up(32, MUTED))
    save("rail_dev_s", icon_arrow_down(32, MUTED))
    save("rail_informe", icon_chart(32, NAVY))
    save("rail_docs", icon_doc(32, NAVY))
    save("rail_export", icon_export(32, NAVY))
    save("rail_dot", icon_dot(16, SKY))

    # Alias legacy names used by older build steps
    save("productos", icon_box(64, NAVY))
    save("entrada", icon_arrow_up(64, TEAL))
    save("salida", icon_arrow_down(64, NAVY))
    save("dev_entrada", icon_arrow_up(64, MUTED))
    save("dev_salida", icon_arrow_down(64, MUTED))
    save("terceros", icon_people(64, NAVY))
    save("documentos", icon_doc(64, NAVY))
    save("informe", icon_chart(64, NAVY))
    save("curso", icon_play(64, NAVY))
    save("tipos", icon_doc(64, TEAL))
    save("export", icon_export(64, NAVY))
    save("logo", brand_mark())
    save("badge_version", version_badge())

    print("icons OK", OUT)


if __name__ == "__main__":
    main()
