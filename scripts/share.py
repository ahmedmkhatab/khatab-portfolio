"""Make a share link for every work: /w/<slug>

Run after adding work:  python3 scripts/share.py
- w/<slug>.html: a tiny page with the work's own title, description and picture
  (Open Graph tags, read by WhatsApp, Facebook, LinkedIn, X) that sends people on
  to the site with that work open (/#w/<slug>)
- assets/og/<slug>.jpg: 1200x630 preview picture made from the work's cover
The slug rule must stay the same as slugify/SLUG in assets/app.js.
"""
import html
import json
import re
import unicodedata
from pathlib import Path

from PIL import Image, ImageFilter, ImageEnhance

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://khatab-portfolio.vercel.app/"
s = (ROOT / "projects.js").read_text()
P = json.loads(s[s.index("{", s.index("window.PROJECTS")): s.rstrip().rstrip(";").rindex("}") + 1])
OUT, OG = ROOT / "w", ROOT / "assets" / "og"
OUT.mkdir(exist_ok=True)
OG.mkdir(exist_ok=True)


def slugify(t):
    t = unicodedata.normalize("NFKD", str(t or "").lower())
    t = "".join(c for c in t if not 0x300 <= ord(c) <= 0x36F)
    t = re.sub(r"[^a-z0-9]+", "-", t).strip("-")
    return t[:60].rstrip("-")


def cover(it):
    return it.get("cover") or (f"assets/covers/{it['drive']}.webp" if it.get("drive") else "")


def og_image(src, dst):
    im = Image.open(src).convert("RGB")
    W, H = 1200, 630
    bg = im.copy()
    k = max(W / bg.width, H / bg.height)
    bg = bg.resize((round(bg.width * k), round(bg.height * k)), Image.LANCZOS)
    bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
    bg = ImageEnhance.Brightness(bg.filter(ImageFilter.GaussianBlur(28))).enhance(.45)
    k = min(W / im.width, H / im.height)
    fg = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    bg.paste(fg, ((W - fg.width) // 2, (H - fg.height) // 2))
    bg.save(dst, "JPEG", quality=80, optimize=True)


PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>{title} — Ahmed Khatab</title>
<meta name="robots" content="noindex, follow" />
<meta name="description" content="{desc}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Ahmed Khatab" />
<meta property="og:url" content="{url}" />
<meta property="og:title" content="{title}" />
<meta property="og:description" content="{desc}" />
<meta property="og:image" content="{img}" />
<meta property="og:image:secure_url" content="{img}" />
<meta property="og:image:type" content="image/jpeg" />
<meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="{title}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="{title}" />
<meta name="twitter:description" content="{desc}" />
<meta name="twitter:image" content="{img}" />
<meta http-equiv="refresh" content="0; url=/#w/{slug}" />
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png" />
<style>body{{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b0b0c;color:#f3f0ea;font:16px/1.5 system-ui,sans-serif;text-align:center;padding:24px;box-sizing:border-box}}a{{color:#d9b46c}}</style>
</head>
<body><p><a href="/#w/{slug}">{title}</a><br />Ahmed Khatab — creative motion designer</p></body>
</html>
"""

used, keep = set(), set()
for i, it in enumerate(P["items"]):
    slug = slugify(it.get("title")) or f"work-{i + 1}"
    if slug in used:
        slug = f"{slug}-{it['section']}"
    base, n = slug, 2
    while slug in used:
        slug, n = f"{base}-{n}", n + 1
    used.add(slug)
    src = ROOT / cover(it)
    jpg = OG / f"{slug}.jpg"
    img = f"{SITE}assets/og/{slug}.jpg"
    if src.is_file():
        if not jpg.exists() or jpg.stat().st_mtime < src.stat().st_mtime:
            og_image(src, jpg)
    else:
        img = f"{SITE}assets/og.jpg"
    keep.add(jpg.name)
    bits = [b for b in (it.get("type"), it.get("client"), str(it.get("year") or "")) if b]
    desc = " · ".join(bits) + " — by Ahmed Khatab, creative motion designer in Cairo."
    e = lambda v: html.escape(v, quote=True)
    (OUT / f"{slug}.html").write_text(PAGE.format(title=e(it["title"]), desc=e(desc), url=e(f"{SITE}w/{slug}"),
                                                  img=e(img), slug=slug))
for f in OUT.glob("*.html"):
    if f.stem not in used:
        f.unlink()
for f in OG.glob("*.jpg"):
    if f.name not in keep:
        f.unlink()
print(f"{len(used)} share pages in w/, pictures in assets/og/")
