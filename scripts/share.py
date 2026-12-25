"""Make a page for every work: /w/<slug>

Works with a self-hosted video or a gallery get a REAL page (indexable: the video is the main
content, which is what Google asks for before it shows a video in search). The rest get a tiny
redirect page used only for share previews.

Run after adding work:  python3 scripts/share.py
- w/<slug>.html: a tiny page with the work's own title, description and picture
  (Open Graph tags, read by WhatsApp, Facebook, LinkedIn, X) that sends people on
  to the site with that work open (/#w/<slug>)
- assets/og/<slug>.jpg: 1200x630 preview picture made from the work's cover
The slug rule must stay the same as slugify/SLUG in assets/app.js.
"""
import datetime
import hashlib
import html
import json
import re
import subprocess

from PIL import Image, ImageFilter, ImageEnhance

import added
from common import ROOT, SITE, cover, has_page, load, slugs

added.run()  # new works get their upload date, so Latest Work picks them up
P = load()
OUT, OG = ROOT / "w", ROOT / "assets" / "og"
OUT.mkdir(exist_ok=True)
OG.mkdir(exist_ok=True)
CSSV = hashlib.md5((ROOT / "assets/w.css").read_bytes()).hexdigest()[:8]
SECT = {x["key"]: x["title"] for x in P["sections"]}
WA = "https://wa.me/201149725300"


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


FULL = """<!doctype html>
<html lang="en" style="color-scheme:dark">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>{title} | Ahmed Khatab أحمد خطاب</title>
<meta name="robots" content="index, follow, max-image-preview:large, max-video-preview:-1" />
<meta name="description" content="{desc}" />
<link rel="canonical" href="{url}" />
<meta property="og:type" content="{og}" />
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
<meta name="theme-color" content="#0b0b0c" />
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png" />
<link rel="icon" type="image/png" sizes="96x96" href="/assets/favicon-96.png" />
<link rel="stylesheet" href="/assets/w.css?v={cssv}" />
<script type="application/ld+json">
{ld}
</script>
</head>
<body>
<header><div class="wrap"><a class="brand" href="/" aria-label="Ahmed Khatab — home"><img src="/assets/khatab-icon-light.webp" alt="" width="40" height="40" />KHATAB<b>.</b></a><a class="pill mono" href="/#work">All work</a></div></header>
<main class="wrap">
{hero}
<h1>{h1}</h1>
<p class="mono">{meta}</p>
<p class="cta"><a class="pill on mono" href="{wa}" target="_blank" rel="noopener">WhatsApp ↗</a><a class="pill mono" href="/#s-{seckey}">{sect}</a></p>
{more}
{rel}
</main>
<footer><div class="wrap mono"><span>© Ahmed Khatab — <span lang="ar">أحمد خطاب</span></span><a href="/">Creative motion designer, Cairo</a></div></footer>
</body>
</html>
"""


def dur(path):
    o = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(ROOT / path)],
                       capture_output=True, text=True).stdout.strip()
    return int(float(o)) if o else None


ADDED = {}
for line in subprocess.run(["git", "log", "--diff-filter=A", "--name-only", "--format=@%aI"], cwd=ROOT,
                           capture_output=True, text=True).stdout.splitlines():
    if line.startswith("@"):
        day = line[1:]
    elif line:
        ADDED[line] = day  # newest first, so the oldest "added" wins
NOW = datetime.datetime.now(datetime.timezone.utc).astimezone().replace(microsecond=0).isoformat()
e = lambda v: html.escape(str(v), quote=True)
sm = lambda c: "/" + (c.replace("assets/covers/", "assets/covers/sm/") if (ROOT / c.replace("assets/covers/", "assets/covers/sm/")).is_file() else c)
SL = slugs(P["items"])
LINK = {id(it): (f"/w/{sl}" if has_page(it) else f"/#w/{sl}") for it, sl in zip(P["items"], SL)}


def size(path):
    o = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", str(ROOT / path)],
                       capture_output=True, text=True).stdout.strip().split(",")
    return int(o[0]), int(o[1])


def frame(file):
    """A real frame of the video as its poster (assets/covers/ep/)."""
    dst = ROOT / "assets/covers/ep" / (file.rsplit("/", 1)[-1].rsplit(".", 1)[0] + ".webp")
    dst.parent.mkdir(exist_ok=True)
    if not dst.exists():
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str((dur(file) or 4) * .35), "-i", str(ROOT / file), "-frames:v", "1",
                        "-vf", "scale='min(960,iw)':-2", "-c:v", "libwebp", "-quality", "78", str(dst)])
    return str(dst.relative_to(ROOT))


def video(file, poster, first, label):
    w, h = size(file)
    tall = w / h < 1.2
    if not poster or tall:
        poster = frame(file)
    return (f'<video class="play{" tall" if tall else ""}" controls playsinline preload="{"metadata" if first else "none"}" '
            f'poster="/{e(poster)}" width="{w}" height="{h}" style="aspect-ratio:{w}/{h}" aria-label="{e(label)}" src="/{e(file)}"></video>')


def rich(t):
    """Arabic runs get their own span so they carry the display weight."""
    return re.sub(r"([\u0600-\u06FF][\u0600-\u06FF\s،؟]*[\u0600-\u06FF])", r'<span lang="ar">\1</span>', e(t))


def related(it):
    c = str(it.get("client") or "").split(" · ")[0]
    same = [x for x in P["items"] if x is not it and c and str(x.get("client") or "").split(" · ")[0] == c and cover(x)][:4]
    out = ""
    if same:
        out += block(f"More for {c}", same)
    rest = [x for x in P["items"] if x is not it and x not in same and x["section"] == it["section"] and has_page(x) and cover(x)]
    k = P["items"].index(it) % max(1, len(rest))
    rest = (rest[k:] + rest[:k])[:4]
    return out + (block(SECT[it["section"]], rest) if rest else "")


def block(t, its):
    li = "".join(f'<li><a href="{LINK[id(x)]}"><img src="{e(sm(cover(x)))}" alt="" loading="lazy" decoding="async" /><span>{e(x["title"])}</span></a></li>' for x in its)
    return f'<h2>{rich(t)}</h2>\n<ul class="grid">{li}</ul>\n'


keep, full = set(), 0
for it, slug in zip(P["items"], SL):
    src, jpg = ROOT / cover(it), OG / f"{slug}.jpg"
    img = f"{SITE}assets/og/{slug}.jpg"
    if src.is_file():
        if not jpg.exists() or jpg.stat().st_mtime < src.stat().st_mtime:
            og_image(src, jpg)
    else:
        img = f"{SITE}assets/og.jpg"
    keep.add(jpg.name)
    bits = [b for b in (it.get("type"), it.get("client"), str(it.get("year") or "")) if b]
    desc = " · ".join(bits) + " — by Ahmed Khatab, creative motion designer in Cairo."
    url = f"{SITE}w/{slug}"
    if not has_page(it):
        (OUT / f"{slug}.html").write_text(PAGE.format(title=e(it["title"]), desc=e(desc), url=e(url), img=e(img), slug=slug))
        continue
    full += 1
    crumbs = {"@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Ahmed Khatab", "item": SITE},
        {"@type": "ListItem", "position": 2, "name": it["title"], "item": url}]}
    me = {"@type": "Person", "@id": SITE + "#person", "name": "Ahmed Khatab", "alternateName": "أحمد خطاب", "url": SITE}
    more = ""
    if it.get("file"):
        eps = it.get("episodes") or []
        hero = video(it["file"], cover(it), True, it["title"])
        main = {"@type": "VideoObject", "@id": url + "#video", "name": it["title"], "description": f"{it['title']} — {desc}",
                "thumbnailUrl": [img], "contentUrl": SITE + it["file"], "url": url,
                "uploadDate": ADDED.get(it["file"], NOW), "creator": me}
        d = dur(it["file"])
        if d:
            main["duration"] = f"PT{d // 60}M{d % 60}S"
        more = "".join(f'<div><h2>{rich(x["label"])}</h2>\n{video(x["file"], "", False, x["label"])}</div>\n' for x in eps if x["file"] != it["file"])
        if more:
            more = f'<div class="eps">{more}</div>'
    else:
        g = it["gallery"]
        hero = f'<img class="play" style="width:auto;max-width:100%;margin:auto" src="/{e(g[0]["src"])}" alt="{e(it["title"])}" />'
        grp = None
        for x in g[1:]:
            if x.get("group") != grp:
                more += ("</div>\n" if grp is not None or more else "") + (f'<h2>{e(x["group"])}</h2>\n' if x.get("group") else "") + '<div class="gal">'
                grp = x.get("group")
            elif not more:
                more += '<div class="gal">'
            w, h = Image.open(ROOT / x["src"]).size
            more += f'<img src="/{e(x["src"])}" width="{w}" height="{h}" alt="{e(it["title"])}{" — " + e(x["group"]) if x.get("group") else ""}" loading="lazy" decoding="async" />'
        more += "</div>"
        main = {"@type": "CreativeWork", "name": it["title"], "description": f"{it['title']} — {desc}", "url": url,
                "image": [SITE + x["src"] for x in g[:10]], "creator": me}
    ld = json.dumps({"@context": "https://schema.org", "@graph": [main, crumbs]}, ensure_ascii=False).replace("</", "<\\/")
    (OUT / f"{slug}.html").write_text(FULL.format(
        title=e(it["title"]), h1=rich(it["title"]), desc=e(desc), url=e(url), img=e(img), og="video.other" if it.get("file") else "website", cssv=CSSV, ld=ld,
        hero=hero, meta=" · ".join(e(b) for b in reversed(bits[:2])) + (f" · {bits[2]}" if len(bits) > 2 else ""), wa=WA,
        seckey=it["section"], sect=e(SECT[it["section"]]), more=more, rel=related(it)))
# /showreel: its own page and share picture ("showreel" in projects.js; no "file" yet = coming soon, kept out of Google)
R = P.get("showreel")
if R:
    og_image(ROOT / R["still"], OG / "showreel.jpg")
    keep.add("showreel.jpg")
    url, img = f"{SITE}showreel", f"{SITE}assets/og/showreel.jpg"
    desc = f"{R['title']} by Ahmed Khatab (أحمد خطاب), creative motion designer in Cairo."
    main = {"@type": "WebPage", "name": R["title"], "url": url}
    if R.get("file"):
        d = dur(R["file"]) or 0
        main = {"@type": "VideoObject", "@id": url + "#video", "name": f"Ahmed Khatab — {R['title']}", "description": desc, "thumbnailUrl": [img], "contentUrl": SITE + R["file"],
                "url": url, "uploadDate": ADDED.get(R["file"], NOW), "duration": f"PT{d // 60}M{d % 60}S", "creator": {"@type": "Person", "@id": SITE + "#person", "name": "Ahmed Khatab", "url": SITE}}
        w, h = size(R["file"])
        hero = f'<video class="play" controls playsinline preload="metadata" poster="/{e(R["still"])}" width="{w}" height="{h}" style="aspect-ratio:{w}/{h}" aria-label="{e(R["title"])}" src="/{e(R["file"])}"></video>'
    else:
        hero = f'<img class="play" src="/{e(R["still"])}" width="1600" height="900" alt="{e(R["title"])}" />'
    top = [x for x in P["items"] if x["section"] == "films" and cover(x)][:4]
    page = FULL.format(title=e(R["title"]), h1=e(R["title"]), desc=e(desc), url=url, img=img, og="video.other" if R.get("file") else "website", cssv=CSSV,
                       ld=json.dumps({"@context": "https://schema.org", "@graph": [main]}, ensure_ascii=False).replace("</", "<\\/"), hero=hero,
                       meta="Ahmed Khatab" + ("" if R.get("file") else " · Coming soon"), wa=WA, seckey="films", sect=e(SECT["films"]), more="", rel=block("Selected work", top))
    if not R.get("file"):
        page = page.replace('content="index, follow, max-image-preview:large, max-video-preview:-1"', 'content="noindex, follow"')
    (ROOT / "showreel.html").write_text(page)
for f in OUT.glob("*.html"):
    if f.stem not in SL:
        f.unlink()
for f in OG.glob("*.jpg"):
    if f.name not in keep:
        f.unlink()
print(f"{len(SL)} pages in w/ ({full} real pages, the rest share redirects)")
