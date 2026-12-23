"""Extract timed frames from Conti flujo source (PowerShell-safe)."""
from __future__ import annotations

import subprocess
from pathlib import Path

import imageio_ffmpeg

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
SRC = Path(
    r"C:\Users\USUARIO\.grok\agent-host-daemon\projects"
    r"\C-Users-USUARIO-Documents-develop-me-contabilizalo-next-web\assets"
    r"\conti-prima-largo-interactivo.mp4"
)
OUT = Path(__file__).resolve().parents[2] / "doc/ops/brand/mascota-conti/stories-prima/_frames"


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for t in (0.5, 2.0, 3.5, 5.5, 7.5, 9.5, 11.0):
        dest = OUT / f"flujo_t{t:.1f}".replace(".", "_") + ".jpg"
        # pathlib join quirks: build name explicitly
        dest = OUT / ("flujo_t" + f"{t:.1f}".replace(".", "_") + ".jpg")
        subprocess.run(
            [
                FFMPEG,
                "-y",
                "-ss",
                str(t),
                "-i",
                str(SRC),
                "-frames:v",
                "1",
                "-q:v",
                "2",
                str(dest),
            ],
            check=True,
            capture_output=True,
        )
        print("wrote", dest.name)


if __name__ == "__main__":
    main()
