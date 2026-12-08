"""Make the light monochrome version of a client logo for the dark logo wall.

usage: python3 scripts/mono.py assets/logos/<name>.webp [noboost|solid]
writes assets/logos/mono/<name>.webp and assets/logos/sm/mono/<name>.webp
dark parts become solid warm grey, white parts are knocked out.
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

G = (226, 220, 208)


def mono(path, mode="boost"):
    p = Path(path)
    a = np.asarray(Image.open(p).convert("RGBA")).astype(float)
    al = a[..., 3] / 255
    lum = (0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]) / 255
    sat = (a[..., :3].max(-1) - a[..., :3].min(-1)) / 255
    if mode == "solid":
        k = np.ones_like(al)
    else:
        k = np.clip(1 - lum * 0.9, 0, 1)
        if mode == "boost":
            k = np.maximum(k, np.clip(sat * 1.1, 0, 0.9))
        k = np.clip((k - 0.05) / 0.75, 0, 1) ** 0.8
    o = np.zeros_like(a)
    o[..., :3] = G
    o[..., 3] = al * k * 255
    im = Image.fromarray(o.astype(np.uint8))
    out = p.parent / "mono" / p.name
    out.parent.mkdir(exist_ok=True)
    im.save(out, "WEBP", quality=90, method=6)
    sm = p.parent / "sm" / "mono" / p.name
    sm.parent.mkdir(parents=True, exist_ok=True)
    t = im.copy()
    t.thumbnail((360, 128), Image.LANCZOS)
    t.save(sm, "WEBP", quality=90)
    print(out, sm)


if __name__ == "__main__":
    mono(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "boost")
