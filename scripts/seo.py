"""Rebuild the SEO parts of the site from projects.js.

Run after adding work:  python3 scripts/seo.py
- sitemap.xml: the home page + every cover image + every self-hosted video
- index.html: VideoObject JSON-LD for every self-hosted video (between the
  SEO:VIDEOS markers) and a <noscript> index of all work (SEO:INDEX markers)
"""
import datetime
import html
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://khatab-portfolio.vercel.app/"
s = (ROOT / "projects.js").read_text()
P = json.loads(s[s.index("{", s.index("window.PROJECTS")): s.rstrip().rstrip(";").rindex("}") + 1])
sections = {x["key"]: x["title"] for x in P["sections"]}


def cover(it):
    return it.get("cover") or (f"assets/covers/{it['drive']}.webp" if it.get("drive") else "")


def dur(path):
    try:
        out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                              "-of", "csv=p=0", str(ROOT / path)], capture_output=True, text=True).stdout
        return int(float(out.strip()))
    except Exception:
        return None


def desc(it):
    parts = [it.get("type"), it.get("client")]
    d = " · ".join(p for p in parts if p)
    return f"{it['title']} — {d}. By Ahmed Khatab (أحمد خطاب), creative motion designer in Cairo."


today = datetime.date.today().isoformat()
vids = [it for it in P["items"] if it.get("kind") == "video" and it.get("file")]

# sitemap
x = ['<?xml version="1.0" encoding="UTF-8"?>',
     '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
     'xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" '
     'xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">',
     f"  <url>\n    <loc>{SITE}</loc>\n    <lastmod>{today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>",
     f"    <image:image><image:loc>{SITE}assets/og.jpg</image:loc></image:image>",
     f"    <image:image><image:loc>{SITE}assets/portrait.webp</image:loc></image:image>"]
seen = set()
for it in P["items"]:
    c = cover(it)
    if c and c.startswith("assets/") and c not in seen:
        seen.add(c)
        x.append(f"    <image:image><image:loc>{SITE}{c}</image:loc></image:image>")
for it in vids:
    d = dur(it["file"])
    x.append("    <video:video>")
    x.append(f"      <video:thumbnail_loc>{SITE}{cover(it)}</video:thumbnail_loc>")
    x.append(f"      <video:title>{html.escape(it['title'] + ' — Ahmed Khatab')}</video:title>")
    x.append(f"      <video:description>{html.escape(desc(it))}</video:description>")
    x.append(f"      <video:content_loc>{SITE}{it['file']}</video:content_loc>")
    if d:
        x.append(f"      <video:duration>{d}</video:duration>")
    x.append("    </video:video>")
x.append("  </url>\n</urlset>\n")
(ROOT / "sitemap.xml").write_text("\n".join(x))

# JSON-LD + noscript index
graph = []
for it in vids:
    d = dur(it["file"])
    v = {"@type": "VideoObject", "name": it["title"], "description": desc(it),
         "thumbnailUrl": SITE + cover(it), "contentUrl": SITE + it["file"],
         "uploadDate": f"{it.get('year', 2026)}-01-01T12:00:00+02:00", "creator": {"@id": SITE + "#person"}}
    if d:
        v["duration"] = f"PT{d // 60}M{d % 60}S"
    graph.append(v)
ld = '<script type="application/ld+json">\n' + json.dumps({"@context": "https://schema.org", "@graph": graph},
                                                           ensure_ascii=False, indent=1) + "\n</script>"
rows = []
for key, title in sections.items():
    its = [it for it in P["items"] if it["section"] == key]
    li = "".join(f"<li>{html.escape(it['title'])} — {html.escape(' · '.join(p for p in [it.get('client'), it.get('type')] if p))}</li>" for it in its)
    rows.append(f"<h3>{html.escape(title)}</h3><ul>{li}</ul>")
clients = ", ".join(html.escape(c["name"]) for c in P["clients"])
nos = ("<noscript><section class=\"wrap\"><h2>Work by Ahmed Khatab — <span lang=\"ar\">أحمد خطاب</span></h2>" + "".join(rows)
       + f"<h3>Clients</h3><p>{clients}</p></section></noscript>")

h = (ROOT / "index.html").read_text()
for tag, body in (("VIDEOS", ld), ("INDEX", nos)):
    a, b = f"<!--SEO:{tag}-->", f"<!--/SEO:{tag}-->"
    block = f"{a}\n{body}\n{b}"
    if a in h:
        h = re.sub(re.escape(a) + r".*?" + re.escape(b), lambda m: block, h, flags=re.S)
    else:
        h = h.replace("</head>", block + "\n</head>", 1) if tag == "VIDEOS" else h.replace("</body>", block + "\n</body>", 1)
h = re.sub(r'"dateModified": "[0-9T:+-]+"', f'"dateModified": "{today}T12:00:00+02:00"', h, count=1)
(ROOT / "index.html").write_text(h)
print(f"sitemap: {len(seen)} images, {len(vids)} videos · json-ld {len(graph)} videos")
