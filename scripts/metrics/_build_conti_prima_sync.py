#!/usr/bin/env python3
"""Build Conti prima story with ORIGINAL lively audio (no TTS, no repeated intro).

Structure (1x, high quality):
1) Flujo interactivo + highlight 1→2→3→4→5 sync'd to Conti voice
2) Ejemplo interactivo (original Conti audio once)
"""
from __future__ import annotations

import json
import subprocess
import tempfile
from pathlib import Path

import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
ASSETS = Path(
    r"C:\Users\USUARIO\.grok\agent-host-daemon\projects"
    r"\C-Users-USUARIO-Documents-develop-me-contabilizalo-next-web\assets"
)
OUT = ROOT / "doc/ops/brand/mascota-conti/stories-prima"
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
W, H, FPS = 1080, 1920, 30

FLUJO_SRC = ASSETS / "conti-prima-largo-interactivo.mp4"
FLUJO_FALLBACK = ASSETS / "conti-flujo-interactivo-sync.mp4"
EJEMPLO_SRC = ASSETS / "conti-ejemplo-interactivo.mp4"

# Story canvas boxes (1080x1920) — measured on Conti flujo frame
STEP_BOXES = [
    (70, 365, 700, 480),  # 1 TRABAJAS
    (70, 540, 700, 655),  # 2 TE CORRESPONDE
    (70, 715, 700, 835),  # 3 SE CALCULA
    (70, 895, 700, 1010),  # 4 TE LA PAGAN
    (70, 1075, 700, 1195),  # 5 LLEGA A TI
]

# Cue windows aligned with Conti narration + ASS
FLUJO_CUES = [
    (0.0, 1.8, None),  # intro: sin highlight fuerte
    (1.8, 3.4, 0),
    (3.4, 5.2, 1),
    (5.2, 7.2, 2),
    (7.2, 9.2, 3),
    (9.2, 11.9, 4),
]


def run(cmd: list[str]) -> None:
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit(f"CMD FAIL:\n{' '.join(cmd)}\n{r.stderr[-2500:]}")


def media_duration(path: Path) -> float:
    probe = subprocess.run(
        [FFMPEG, "-i", str(path), "-f", "null", "-"],
        capture_output=True,
        text=True,
    )
    for line in probe.stderr.splitlines():
        if "Duration:" in line:
            part = line.split("Duration:")[1].split(",")[0].strip()
            h, m, s = part.split(":")
            return int(h) * 3600 + int(m) * 60 + float(s)
    raise SystemExit(f"No duration for {path}")


def scale_vf() -> str:
    return (
        f"scale={W}:{H}:force_original_aspect_ratio=decrease,"
        f"pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:color=0x0B1F33,fps={FPS},format=yuv420p"
    )


def normalize_keep_audio(src: Path, out: Path) -> float:
    run(
        [
            FFMPEG,
            "-y",
            "-i",
            str(src),
            "-vf",
            scale_vf(),
            "-map",
            "0:v:0",
            "-map",
            "0:a:0",
            "-c:v",
            "libx264",
            "-crf",
            "17",
            "-preset",
            "medium",
            "-profile:v",
            "main",
            "-pix_fmt",
            "yuv420p",
            "-c:a",
            "aac",
            "-b:a",
            "160k",
            "-ar",
            "48000",
            "-ac",
            "2",
            str(out),
        ]
    )
    return media_duration(out)


def _rounded_mask(size: tuple[int, int], box: tuple[int, int, int, int], radius: int = 28) -> Image.Image:
    mask = Image.new("L", size, 0)
    d = ImageDraw.Draw(mask)
    d.rounded_rectangle(box, radius=radius, fill=255)
    return mask


def build_step_overlay(active: int | None, path: Path) -> None:
    """RGBA overlay: dim inactive steps, glow + pointer on active."""
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Soft dim over every step; active gets less dim via later brighten
    for i, box in enumerate(STEP_BOXES):
        dim = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        alpha = 110 if active is None or i != active else 0
        if alpha:
            m = _rounded_mask((W, H), box, 26)
            layer = Image.new("RGBA", (W, H), (5, 12, 22, alpha))
            dim = Image.composite(layer, dim, m)
            img = Image.alpha_composite(img, dim)

    if active is not None:
        box = STEP_BOXES[active]
        x0, y0, x1, y1 = box

        # Outer glow (blurred yellow/cyan ring)
        glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        gd = ImageDraw.Draw(glow)
        for pad, a in ((14, 40), (10, 70), (6, 120)):
            gd.rounded_rectangle(
                (x0 - pad, y0 - pad, x1 + pad, y1 + pad),
                radius=30 + pad // 2,
                outline=(0, 229, 255, a),
                width=4,
            )
        glow = glow.filter(ImageFilter.GaussianBlur(radius=3))
        img = Image.alpha_composite(img, glow)

        # Hard accent border
        draw = ImageDraw.Draw(img)
        draw.rounded_rectangle(box, radius=26, outline=(255, 229, 0, 255), width=6)
        draw.rounded_rectangle(
            (x0 + 5, y0 + 5, x1 - 5, y1 - 5),
            radius=22,
            outline=(0, 229, 255, 220),
            width=3,
        )

        # Left pointer chevron Conti "señala"
        cy = (y0 + y1) // 2
        tip_x = max(18, x0 - 18)
        draw.polygon(
            [(tip_x, cy), (tip_x - 28, cy - 18), (tip_x - 28, cy + 18)],
            fill=(255, 229, 0, 255),
        )
        # Step number badge pulse ring
        nx, ny = x0 + 52, (y0 + y1) // 2
        draw.ellipse((nx - 34, ny - 34, nx + 34, ny + 34), outline=(255, 229, 0, 230), width=4)

    img.save(path)


def apply_step_highlights(src: Path, out: Path, duration: float) -> None:
    work = Path(tempfile.mkdtemp(prefix="conti_hl_"))
    overlays: list[Path] = []
    for i in range(5):
        p = work / f"step_{i}.png"
        build_step_overlay(i, p)
        overlays.append(p)
    none_p = work / "step_none.png"
    build_step_overlay(None, none_p)

    # Preview stills for QA
    preview_dir = OUT / "_frames"
    preview_dir.mkdir(parents=True, exist_ok=True)
    for i, p in enumerate(overlays):
        # composite preview on a mid frame later; save overlay alone too
        p_preview = preview_dir / f"hl_step_{i + 1}.png"
        Image.open(p).save(p_preview)

    # Build filter: stack overlays with enable=between
    inputs = ["-y", "-i", str(src)]
    for p in overlays:
        inputs += ["-i", str(p)]
    inputs += ["-i", str(none_p)]

    # Map cue times, clamp to duration
    filter_parts = []
    vprev = "[0:v]"
    # Intro dim (optional none overlay briefly)
    filter_parts.append(
        f"{vprev}[{len(overlays)+1}:v]overlay=0:0:enable='between(t,0,1.8)'[v0]"
    )
    vprev = "[v0]"
    for idx, (start, end, step) in enumerate(FLUJO_CUES):
        if step is None:
            continue
        end_c = min(end, duration - 0.02)
        start_c = min(start, end_c)
        out_label = f"[v{idx + 1}]"
        # overlay input index = step+1
        filter_parts.append(
            f"{vprev}[{step + 1}:v]overlay=0:0:enable='between(t,{start_c:.2f},{end_c:.2f})'{out_label}"
        )
        vprev = out_label

    fc = ";".join(filter_parts)
    run(
        [
            FFMPEG,
            *inputs,
            "-filter_complex",
            fc,
            "-map",
            vprev,
            "-map",
            "0:a:0",
            "-c:v",
            "libx264",
            "-crf",
            "17",
            "-preset",
            "medium",
            "-profile:v",
            "main",
            "-pix_fmt",
            "yuv420p",
            "-c:a",
            "aac",
            "-b:a",
            "160k",
            "-shortest",
            str(out),
        ]
    )


def ass_escape(text: str) -> str:
    return text.replace("\\", "\\\\").replace("{", "\\{").replace("}", "\\}")


def build_ass(cues: list[tuple[float, float, str]], path: Path) -> None:
    lines = [
        "[Script Info]",
        "Title: Conti sync",
        "ScriptType: v4.00+",
        "PlayResX: 1080",
        "PlayResY: 1920",
        "WrapStyle: 0",
        "ScaledBorderAndShadow: yes",
        "",
        "[V4+ Styles]",
        "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
        "Style: TikTok,Arial Black,64,&H0000E5FF,&H00FFFFFF,&H00000000,&H96000000,-1,0,0,0,100,100,0,0,1,6,0,2,50,50,440,1",
        "",
        "[Events]",
        "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
    ]

    def ts(sec: float) -> str:
        h = int(sec // 3600)
        m = int((sec % 3600) // 60)
        s = sec % 60
        return f"{h:d}:{m:02d}:{s:05.2f}"

    for start, end, text in cues:
        words = text.split()
        if len(words) <= 1:
            body = ass_escape(text)
        else:
            total_cs = max(len(words), int(round((end - start) * 100)))
            each = max(1, total_cs // len(words))
            body = " ".join(f"{{\\k{each}}}{ass_escape(w)}" for w in words)
        lines.append(
            f"Dialogue: 0,{ts(start)},{ts(end)},TikTok,,0,0,0,,{{\\fad(100,100)}}{body}"
        )
    path.write_text("\n".join(lines), encoding="utf-8")


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    work = Path(tempfile.mkdtemp(prefix="conti_live_"))
    print("work", work)

    flujo_src = FLUJO_SRC if FLUJO_SRC.exists() else FLUJO_FALLBACK
    if not flujo_src.exists() or not EJEMPLO_SRC.exists():
        raise SystemExit("Missing interactive Conti sources")

    m_flujo = work / "flujo.mp4"
    m_ejemplo = work / "ejemplo.mp4"
    d_flujo = normalize_keep_audio(flujo_src, m_flujo)
    d_ejemplo = normalize_keep_audio(EJEMPLO_SRC, m_ejemplo)
    print(f"flujo={d_flujo:.2f}s ejemplo={d_ejemplo:.2f}s")

    m_flujo_hl = work / "flujo_hl.mp4"
    apply_step_highlights(m_flujo, m_flujo_hl, d_flujo)
    print("highlights applied 1→5")

    # Preview composites on mid-frames for each step
    preview_dir = OUT / "_frames"
    for i, (start, end, step) in enumerate(FLUJO_CUES):
        if step is None:
            continue
        t = (start + end) / 2
        dest = preview_dir / f"sync_step_{step + 1}.jpg"
        run(
            [
                FFMPEG,
                "-y",
                "-ss",
                f"{t:.2f}",
                "-i",
                str(m_flujo_hl),
                "-frames:v",
                "1",
                "-q:v",
                "2",
                str(dest),
            ]
        )

    concat = work / "concat.mp4"
    run(
        [
            FFMPEG,
            "-y",
            "-i",
            str(m_flujo_hl),
            "-i",
            str(m_ejemplo),
            "-filter_complex",
            "[0:v]fps=30,format=yuv420p,setsar=1[v0];"
            "[1:v]fps=30,format=yuv420p,setsar=1[v1];"
            "[0:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo[a0];"
            "[1:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo[a1];"
            "[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]",
            "-map",
            "[v]",
            "-map",
            "[a]",
            "-c:v",
            "libx264",
            "-crf",
            "18",
            "-preset",
            "medium",
            "-profile:v",
            "main",
            "-pix_fmt",
            "yuv420p",
            "-c:a",
            "aac",
            "-b:a",
            "160k",
            str(concat),
        ]
    )

    cues = [
        (0.0, 1.8, "Conti te lo deja fácil"),
        (1.8, 3.4, "Trabajas el semestre"),
        (3.4, 5.2, "Te corresponde por ley"),
        (5.2, 7.2, "Se calcula con la fórmula"),
        (7.2, 9.2, "Te la pagan 30 jun y 20 dic"),
        (9.2, min(11.8, d_flujo - 0.05), "Y el dinero llega a ti"),
        (d_flujo + 0.0, d_flujo + 1.6, "Mira un ejemplo"),
        (d_flujo + 1.6, d_flujo + 3.6, "Base: 2 millones"),
        (d_flujo + 3.6, d_flujo + 5.6, "Por 180 días"),
        (d_flujo + 5.6, d_flujo + 7.6, "Entre 360"),
        (d_flujo + 7.6, d_flujo + min(10.0, d_ejemplo - 0.05), "Cerca de 1 millón"),
    ]

    ass = OUT / "conti-prima-sync.ass"
    build_ass(cues, ass)
    ass_tmp = Path(r"C:/Users/USUARIO/AppData/Local/Temp/conti-prima-sync.ass")
    ass_tmp.write_text(ass.read_text(encoding="utf-8"), encoding="utf-8")

    final = OUT / "conti-prima-story-v2-1080x1920.mp4"
    run(
        [
            FFMPEG,
            "-y",
            "-i",
            str(concat),
            "-vf",
            "subtitles='C\\:/Users/USUARIO/AppData/Local/Temp/conti-prima-sync.ass'",
            "-c:v",
            "libx264",
            "-crf",
            "18",
            "-preset",
            "medium",
            "-profile:v",
            "main",
            "-pix_fmt",
            "yuv420p",
            "-c:a",
            "aac",
            "-b:a",
            "160k",
            "-movflags",
            "+faststart",
            str(final),
        ]
    )

    for alias in (
        OUT / "conti-prima-story-info-FINAL.mp4",
        OUT / "conti-prima-story-info-subs-1080x1920.mp4",
        OUT / "conti-prima-story-info-1080x1920.mp4",
    ):
        try:
            alias.write_bytes(final.read_bytes())
        except OSError as e:
            print(f"skip alias {alias.name}: {e}")

    total = d_flujo + d_ejemplo
    meta = {
        "voice": "original_conti_generatevideo_audio",
        "rate": "1x_native",
        "duration_s": round(total, 2),
        "blocks": {"flujo": round(d_flujo, 2), "ejemplo": round(d_ejemplo, 2)},
        "pipeline": "flujo_highlight_1to5_then_ejemplo",
        "highlights": [
            {"step": i + 1, "start": s, "end": e}
            for s, e, step in FLUJO_CUES
            if step is not None
            for i in [step]
        ],
        "file": final.name,
    }
    (OUT / "conti-prima-sync-meta.json").write_text(
        json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print("DONE", final, f"{total:.1f}s")


if __name__ == "__main__":
    main()
