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
CSS = re.sub(r"\s*\n\s*", "", re.sub(r"/\*.*?\*/", "", (ROOT / "assets/w.css").read_text(), flags=re.S))  # inlined: no extra request before the first paint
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
{pre}<style>{css}</style>
<script type="application/ld+json">
{ld}
</script>
</head>
<body>
<header><div class="wrap"><a class="brand" href="/" aria-label="Ahmed Khatab — home"><img src="/assets/khatab-icon-96.webp" alt="" width="40" height="40" />KHATAB<b>.</b></a><a class="pill mono" href="/#work">All work</a></div></header>
<main class="wrap">
{hero}
<h1>{h1}</h1>
<p class="mono">{meta}</p>
<p class="cta">{full}<a class="pill{on} mono" href="{wa}" target="_blank" rel="noopener">WhatsApp ↗</a><a class="pill mono" href="/#s-{seckey}">{sect}</a></p>
{more}
{rel}
</main>
<footer><div class="wrap mono"><span>© Ahmed Khatab — <span lang="ar">أحمد خطاب</span></span><a href="/ar" lang="ar">شغل خطاب</a><a href="/">Creative motion designer, Cairo</a></div></footer>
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
    desc = " · ".join(bits) + " — by Ahmed Khatab (أحمد خطاب), creative motion designer in Cairo."
    url = f"{SITE}w/{slug}"
    full += 1
    crumbs = {"@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Ahmed Khatab", "item": SITE},
        {"@type": "ListItem", "position": 2, "name": it["title"], "item": url}]}
    me = {"@type": "Person", "@id": SITE + "#person", "name": "Ahmed Khatab", "alternateName": "أحمد خطاب", "url": SITE}
    more = open_full = PRE = ""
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
    elif not it.get("gallery"):
        # a picture on the site, or a film / PDF / case study that lives elsewhere: cover or player here + one clear link to the full thing
        big = it.get("img") or cover(it)
        w, h = Image.open(ROOT / big).size
        pic = f'<img class="play" style="width:auto;max-width:100%;margin:auto" src="/{e(big)}" width="{w}" height="{h}" alt="{e(it["title"])}" fetchpriority="high" />'
        views = [v for v in (it.get("views") or [])[1:] if v.get("img")]
        for v in views:
            w, h = Image.open(ROOT / v["img"]).size
            more += f'<h2>{e(v["label"])}</h2>\n<img class="play" style="width:auto;max-width:100%;margin:auto" src="/{e(v["img"])}" width="{w}" height="{h}" alt="{e(it["title"])} — {e(v["label"])}" loading="lazy" decoding="async" />'
        main = {"@type": "CreativeWork", "name": it["title"], "description": f"{it['title']} — {desc}", "url": url, "image": [SITE + big], "creator": me}
        gid = it.get("drive")
        out = it.get("url") or (f"https://drive.google.com/file/d/{gid}/view" if gid else "")
        word = ("Case study on Behance" if "behance" in out else "Watch on YouTube" if "youtu" in out else "Open the full PDF" if it["kind"] == "pdf" else "Watch on Google Drive")
        hero = pic
        if it["kind"] == "video":
            src = it.get("embed") or f"https://drive.google.com/file/d/{gid}/preview"
            hero = f'<iframe class="play" style="aspect-ratio:16/9;border:0" src="{e(src)}" title="{e(it["title"])}" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>'
            main = {"@type": "VideoObject", "@id": url + "#video", "name": it["title"], "description": f"{it['title']} — {desc}", "thumbnailUrl": [img], "embedUrl": src,
                    "url": url, "uploadDate": it.get("added", "2026-12-08T12:00Z").replace("Z", ":00Z"), "creator": me}
        elif it["kind"] != "image":
            hero = f'<a href="{e(out)}" target="_blank" rel="noopener">{pic}</a>'
        if not it.get("img"):
            open_full = f'<a class="pill on mono" href="{e(out)}" target="_blank" rel="noopener">{word} ↗</a>'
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
    m = re.search(r'poster="([^"]+)"', hero)
    if m:
        PRE = f'<link rel="preload" as="image" href="{m[1]}" fetchpriority="high" />\n'
    (OUT / f"{slug}.html").write_text(FULL.format(full=open_full, on="" if open_full else " on",
        title=e(it["title"]), h1=rich(it["title"]), desc=e(desc), url=e(url), img=e(img), og="video.other" if it.get("file") else "website", css=CSS, pre=PRE, ld=ld,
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
    PRE = ""
    # the presentation under the film: scripts/showreel-case.html + assets/showreel/case/ ({v} = a new address when the css or js changes)
    more, part = "", ROOT / "scripts/showreel-case.html"
    if R.get("file") and part.is_file():
        ver = hashlib.md5(b"".join((ROOT / f"assets/showreel/case/case.{x}").read_bytes() for x in ("css", "js"))).hexdigest()[:8]
        more = part.read_text().replace("{v}", ver)
    page = FULL.format(full="", on=" on", title=e(R["title"]), h1=e(R["title"]), desc=e(desc), url=url, img=img, og="video.other" if R.get("file") else "website", css=CSS, pre=PRE,
                       ld=json.dumps({"@context": "https://schema.org", "@graph": [main]}, ensure_ascii=False).replace("</", "<\\/"), hero=hero,
                       meta="Ahmed Khatab" + ("" if R.get("file") else " · Coming soon"), wa=WA, seckey="films", sect=e(SECT["films"]), more=more, rel=block("Selected work", top))
    if not R.get("file"):
        page = page.replace('content="index, follow, max-image-preview:large, max-video-preview:-1"', 'content="noindex, follow"')
    (ROOT / "showreel.html").write_text(page)
for f in OUT.glob("*.html"):
    if f.stem not in SL:
        f.unlink()
for f in OG.glob("*.jpg"):
    if f.name not in keep:
        f.unlink()

# old links keep working: when a title changes, its old /w/<slug> goes to the new one (scripts/slugs.json remembers every slug ever used)
def media(x):
    v = [x.get(k) for k in ("file", "drive", "url", "embed", "cover")] + [y.get("file") for y in x.get("episodes") or []] + [g["src"] for g in x.get("gallery") or []]
    return [str(m).replace("-w.mp4", ".mp4") for m in v if m]


mem = ROOT / "scripts/slugs.json"
known = json.loads(mem.read_text()) if mem.exists() else {}
for it, sl in zip(P["items"], SL):
    known[sl] = sorted(set(known.get(sl, []) + media(it)))
mem.write_text(json.dumps(known, ensure_ascii=False, indent=0, sort_keys=True))
red = []
for old, m in sorted(known.items()):
    if old not in SL:
        to = next((sl for it, sl in zip(P["items"], SL) if set(media(it)) & set(m)), None)
        if to:
            red.append({"source": f"/w/{old}", "destination": f"/w/{to}", "permanent": True})
V = json.loads((ROOT / "vercel.json").read_text())
V["redirects"] = red
(ROOT / "vercel.json").write_text(json.dumps(V, ensure_ascii=False, indent=2) + "\n")

# /ar: the Arabic page, all work in one place (people search "شغل خطاب", "أحمد خطاب موشن ديزاينر")
AR = {"films": "أفلام وإعلانات", "animation": "أنيميشن وموشن ديزاين", "logo": "تحريك لوجوهات", "brand": "هويات وتغليف ومطبوعات", "social": "سوشيال وكي فيجوال", "illustration": "رسم وشخصيات"}
AT, AD = "شغل خطاب — أحمد خطاب، موشن ديزاينر في القاهرة", f"شغل أحمد خطاب: {len(SL)} مشروع بين أفلام وإعلانات بالذكاء الاصطناعي، موشن جرافيك، أنيميشن، تحريك لوجوهات، هويات وتغليف."
body = ""
for x in P["sections"]:
    its = [(it, sl) for it, sl in zip(P["items"], SL) if it["section"] == x["key"]]
    li = "".join(f'<li><a href="/w/{sl}"><img src="{e(sm(cover(it)))}" alt="{e(" — ".join(str(b) for b in (it["title"], it.get("type")) if b))}" loading="lazy" decoding="async" /><span dir="auto">{e(it["title"])}</span></a></li>' for it, sl in its)
    body += f'<h2>{AR.get(x["key"], e(x["title"]))}</h2>\n<ul class="grid">{li}</ul>\n'
ld = {"@context": "https://schema.org", "@type": "CollectionPage", "@id": SITE + "ar", "url": SITE + "ar", "name": AT, "description": AD, "inLanguage": "ar",
      "about": {"@type": "Person", "@id": SITE + "#person", "name": "أحمد خطاب", "alternateName": ["خطاب", "Ahmed Khatab", "Ahmed Khattab"], "jobTitle": "موشن ديزاينر", "url": SITE},
      "mainEntity": {"@type": "ItemList", "numberOfItems": len(SL), "itemListElement": [{"@type": "ListItem", "position": n + 1, "name": it["title"], "url": f"{SITE}w/{sl}"} for n, (it, sl) in enumerate(zip(P["items"], SL))]}}
(ROOT / "ar.html").write_text(f"""<!doctype html>
<html lang="ar" dir="rtl" style="color-scheme:dark">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>{AT}</title>
<meta name="description" content="{AD}" />
<meta name="robots" content="index, follow, max-image-preview:large" />
<link rel="canonical" href="{SITE}ar" />
<link rel="alternate" hreflang="ar" href="{SITE}ar" /><link rel="alternate" hreflang="en" href="{SITE}" /><link rel="alternate" hreflang="x-default" href="{SITE}" />
<meta property="og:type" content="website" /><meta property="og:locale" content="ar_EG" /><meta property="og:site_name" content="أحمد خطاب" />
<meta property="og:url" content="{SITE}ar" /><meta property="og:title" content="{AT}" /><meta property="og:description" content="{AD}" />
<meta property="og:image" content="{SITE}assets/og.jpg?v=2" /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" /><meta name="theme-color" content="#0b0b0c" />
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png" /><link rel="icon" type="image/png" sizes="96x96" href="/assets/favicon-96.png" />
<style>{CSS}</style>
<script type="application/ld+json">
{json.dumps(ld, ensure_ascii=False).replace("</", "<" + chr(92) + "/")}
</script>
</head>
<body>
<header><div class="wrap"><a class="brand" dir="ltr" href="/" aria-label="KHATAB. أحمد خطاب — الرئيسية"><img src="/assets/khatab-icon-96.webp" alt="" width="40" height="40" />KHATAB<b>.</b></a><a class="pill mono" href="/" lang="en">English</a></div></header>
<main class="wrap">
<h1>شغل خطاب</h1>
<p>أحمد خطاب، موشن ديزاينر وصانع أفلام بالذكاء الاصطناعي من القاهرة، بيشتغل في التصميم من 2016. هنا كل الشغل في مكان واحد: {len(SL)} مشروع و{len(P["clients"])} عميل.</p>
<p class="cta"><a class="pill on mono" href="{WA}" target="_blank" rel="noopener">واتساب</a><a class="pill mono" href="/">الموقع الكامل</a></p>
{body}</main>
<footer><div class="wrap mono"><span>© أحمد خطاب — <span lang="en" dir="ltr">Ahmed Khatab</span></span><a href="/">الرئيسية</a></div></footer>
</body>
</html>
""")
print(f"{len(SL)} pages in w/, {len(red)} old links redirected, ar.html")
