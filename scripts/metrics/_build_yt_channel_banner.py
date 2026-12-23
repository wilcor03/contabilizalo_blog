#!/usr/bin/env python3
"""Compone banner YouTube 2560x1440 con copy solo en zona segura 1546x423."""
from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[2]
W, H = 2560, 1440
SAFE_W, SAFE_H = 1546, 423  # zona visible en móvil (escala de 1235x338 @ 2048x1152)


def load_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
        r"C:\Windows\Fonts\calibrib.ttf" if bold else r"C:\Windows\Fonts\calibri.ttf",
    ]
    for p in candidates:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def text_size(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.ImageFont) -> tuple[int, int]:
    bbox = draw.textbbox((0, 0), text, font=font)
    return bbox[2] - bbox[0], bbox[3] - bbox[1]


def main() -> None:
    bg_path = Path(
        r"C:\Users\USUARIO\.grok\agent-host-daemon\projects"
        r"\C-Users-USUARIO-Documents-develop-me-contabilizalo-next-web"
        r"\assets\yt-banner-bg.jpg"
    )
    out = ROOT / "doc" / "ops" / "youtube" / "yt-channel-banner-brand-2560x1440.jpg"
    out.parent.mkdir(parents=True, exist_ok=True)

    safe_x = (W - SAFE_W) // 2
    safe_y = (H - SAFE_H) // 2

    bg = Image.open(bg_path).convert("RGB")
    sw, sh = bg.size
    scale = max(W / sw, H / sh)
    nw, nh = int(sw * scale), int(sh * scale)
    bg = bg.resize((nw, nh), Image.Resampling.LANCZOS)
    left = (nw - W) // 2
    top = (nh - H) // 2
    canvas = bg.crop((left, top, left + W, top + H))

    # Franja oscura detrás del texto (más contraste, mismo crop)
    plate = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    pd = ImageDraw.Draw(plate)
    pad_x, pad_y = 48, 36
    pd.rounded_rectangle(
        [
            safe_x - pad_x,
            safe_y - pad_y,
            safe_x + SAFE_W + pad_x,
            safe_y + SAFE_H + pad_y,
        ],
        radius=28,
        fill=(8, 28, 42, 168),
    )
    plate = plate.filter(ImageFilter.GaussianBlur(1.2))
    canvas = Image.alpha_composite(canvas.convert("RGBA"), plate).convert("RGB")

    # Viñeta suave hacia la franja central
    vignette = Image.new("L", (W, H), 0)
    vd = ImageDraw.Draw(vignette)
    cy = safe_y + SAFE_H / 2
    for y in range(H):
        dist = abs(y - cy) / (H / 2)
        val = int(max(0, min(255, 255 * (1 - dist * 0.62))))
        vd.line([(0, y), (W, y)], fill=val)
    vignette = vignette.filter(ImageFilter.GaussianBlur(36))
    dark = Image.new("RGB", (W, H), (6, 24, 36))
    canvas = Image.composite(canvas, Image.blend(canvas, dark, 0.42), vignette)

    draw = ImageDraw.Draw(canvas)

    font_title = load_font(78, bold=True)
    font_sub = load_font(46, bold=True)
    font_brand = load_font(58, bold=True)

    line1 = "Contabilidad práctica  ·  Emprendimiento  ·  Excel"
    line2 = "Tutoriales claros para Colombia y LATAM"
    brand = "ConTabilizalo.com"

    w1, h1 = text_size(draw, line1, font_title)
    while w1 > SAFE_W - 80 and getattr(font_title, "size", 48) > 44:
        font_title = load_font(font_title.size - 4, bold=True)
        w1, h1 = text_size(draw, line1, font_title)

    w2, h2 = text_size(draw, line2, font_sub)
    while w2 > SAFE_W - 80 and getattr(font_sub, "size", 32) > 30:
        font_sub = load_font(font_sub.size - 2, bold=True)
        w2, h2 = text_size(draw, line2, font_sub)

    wb, hb = text_size(draw, brand, font_brand)

    gap = 18
    block_h = h1 + gap + h2 + gap + 16 + hb
    start_y = safe_y + (SAFE_H - block_h) // 2

    def draw_text_contrast(
        xy: tuple[int, int],
        text: str,
        font: ImageFont.ImageFont,
        fill: tuple[int, int, int],
    ) -> None:
        x, y = xy
        # Contorno oscuro grueso para contraste en móvil
        for dx in (-2, -1, 0, 1, 2):
            for dy in (-2, -1, 0, 1, 2):
                if dx == 0 and dy == 0:
                    continue
                draw.text((x + dx, y + dy), text, font=font, fill=(0, 0, 0))
        draw.text((x + 3, y + 3), text, font=font, fill=(0, 0, 0))
        draw.text((x, y), text, font=font, fill=fill)

    x1 = safe_x + (SAFE_W - w1) // 2
    draw_text_contrast((x1, start_y), line1, font_title, (255, 255, 255))

    x2 = safe_x + (SAFE_W - w2) // 2
    draw_text_contrast((x2, start_y + h1 + gap), line2, font_sub, (255, 252, 245))

    ay = start_y + h1 + gap + h2 + gap
    draw.rounded_rectangle(
        [safe_x + SAFE_W // 2 - 100, ay, safe_x + SAFE_W // 2 + 100, ay + 7],
        radius=3,
        fill=(56, 189, 248),
    )

    xb = safe_x + (SAFE_W - wb) // 2
    circle_d = hb + 8
    cx = xb - circle_d - 14
    cy_circle = ay + 16 + (hb - circle_d) // 2
    draw.ellipse(
        [cx - 2, cy_circle - 2, cx + circle_d + 2, cy_circle + circle_d + 2],
        fill=(255, 255, 255),
    )
    draw.ellipse([cx, cy_circle, cx + circle_d, cy_circle + circle_d], fill=(196, 30, 58))
    font_c = load_font(max(26, circle_d - 16), bold=True)
    cw, ch = text_size(draw, "C", font_c)
    draw.text(
        (cx + (circle_d - cw) // 2, cy_circle + (circle_d - ch) // 2 - 3),
        "C",
        font=font_c,
        fill=(255, 255, 255),
    )
    draw_text_contrast((xb, ay + 16), brand, font_brand, (255, 255, 255))

    # Chevron con borde claro (sigue visible sobre fondo oscuro)
    chev_x = safe_x + SAFE_W - 64
    chev_y = safe_y + SAFE_H - 58
    draw.polygon(
        [(chev_x, chev_y), (chev_x + 32, chev_y), (chev_x + 16, chev_y + 24)],
        fill=(255, 255, 255),
        outline=(8, 28, 42),
    )

    canvas.save(out, "JPEG", quality=92, optimize=True)
    print(f"saved {out} {canvas.size} {out.stat().st_size}")
    print(f"safe zone x={safe_x} y={safe_y} {SAFE_W}x{SAFE_H}")


if __name__ == "__main__":
    main()
