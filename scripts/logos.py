#!/usr/bin/env python3
"""Cut a logo out of a flat background (a logo-motion end frame or any logo image)
and save it as a transparent PNG in assets/logos/.
Usage: python3 scripts/logos.py <input-image> <name> [lo hi]   e.g. assets/covers/<id>.webp ecb
(lo/hi: colour distance from the background where the cut starts/ends; raise both for gradient backgrounds)
"""
import sys
from pathlib import Path
from PIL import Image, ImageFilter
import numpy as np

def cut(src, out, maxw=640, lo=22, hi=70):
    im = Image.open(src).convert("RGBA"); a = np.asarray(im).astype(np.float32)
    h, w = a.shape[:2]
    if a[..., 3].min() < 250:            # already transparent
        rgba = a
    else:
        border = np.concatenate([a[:6].reshape(-1, 4), a[-6:].reshape(-1, 4), a[:, :6].reshape(-1, 4), a[:, -6:].reshape(-1, 4)])
        bg = np.median(border[:, :3], axis=0)
        d = np.sqrt(((a[..., :3] - bg) ** 2).sum(-1))
        alpha = np.clip((d - lo) / (hi - lo), 0, 1)
        rgba = a.copy(); rgba[..., 3] = alpha * 255
        # un-blend the background from soft edges
        al = np.maximum(alpha[..., None], 1e-3)
        rgba[..., :3] = np.clip((a[..., :3] - bg * (1 - al)) / al, 0, 255)
    img = Image.fromarray(rgba.astype(np.uint8), "RGBA")
    bbox = img.getchannel("A").point(lambda v: 255 if v > 40 else 0).filter(ImageFilter.MaxFilter(3)).getbbox()
    if bbox:
        pad = int(max(bbox[2] - bbox[0], bbox[3] - bbox[1]) * 0.04)
        img = img.crop((max(0, bbox[0] - pad), max(0, bbox[1] - pad), min(w, bbox[2] + pad), min(h, bbox[3] + pad)))
    img.thumbnail((maxw, maxw)); img.save(out, "WEBP", quality=88, method=6) if str(out).endswith(".webp") else img.save(out, optimize=True)

if __name__ == "__main__":
    root = Path(__file__).resolve().parent.parent
    lo, hi = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (22, 70)
    cut(sys.argv[1], root / "assets/logos" / f"{sys.argv[2]}.webp", lo=lo, hi=hi)
