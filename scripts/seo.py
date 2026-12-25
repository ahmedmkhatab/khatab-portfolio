"""Rebuild the SEO parts of the site from projects.js.

Run after adding work:  python3 scripts/seo.py
- sitemap.xml: the home page + every project page (scripts/share.py) with its video
- index.html: a <noscript> index of all work (SEO:INDEX markers) and the real counters
  (video data lives on each project page, where Google wants it)
"""
import datetime
import html
import re
import subprocess

from common import ROOT, SITE, cover, has_page, load, slugs

P = load()
sections = {x["key"]: x["title"] for x in P["sections"]}
SLUG = {id(it): sl for it, sl in zip(P["items"], slugs(P["items"]))}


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
x.append("  </url>")
for it in [i for i in P["items"] if has_page(i)]:
    x.append(f"  <url>\n    <loc>{SITE}w/{SLUG[id(it)]}</loc>")
    x.append(f"    <image:image><image:loc>{SITE}{cover(it)}</image:loc></image:image>")
    if not it.get("file"):
        x.append("  </url>")
        continue
    d = dur(it["file"])
    x.append("    <video:video>")
    x.append(f"      <video:thumbnail_loc>{SITE}{cover(it)}</video:thumbnail_loc>")
    x.append(f"      <video:title>{html.escape(it['title'] + ' — Ahmed Khatab')}</video:title>")
    x.append(f"      <video:description>{html.escape(desc(it))}</video:description>")
    x.append(f"      <video:content_loc>{SITE}{it['file']}</video:content_loc>")
    if d:
        x.append(f"      <video:duration>{d}</video:duration>")
    x.append("    </video:video>\n  </url>")
x.append(f"  <url>\n    <loc>{SITE}ar</loc>\n    <lastmod>{today}</lastmod>\n  </url>")
R = P.get("showreel") or {}
if R.get("file"):
    x += [f"  <url>\n    <loc>{SITE}showreel</loc>", "    <video:video>", f"      <video:thumbnail_loc>{SITE}assets/og/showreel.jpg</video:thumbnail_loc>",
          f"      <video:title>Ahmed Khatab — {html.escape(R['title'])}</video:title>", f"      <video:description>{html.escape(R['title'])} by Ahmed Khatab, creative motion designer in Cairo.</video:description>",
          f"      <video:content_loc>{SITE}{R['file']}</video:content_loc>", f"      <video:duration>{dur(R['file']) or 1}</video:duration>", "    </video:video>\n  </url>"]
x.append("</urlset>\n")
(ROOT / "sitemap.xml").write_text("\n".join(x))

# noscript index
def link(it):
    t = html.escape(it["title"])
    return f'<a href="/w/{SLUG[id(it)]}">{t}</a>' if has_page(it) else t


rows = []
for key, title in sections.items():
    its = [it for it in P["items"] if it["section"] == key]
    li = "".join(f"<li>{link(it)} — {html.escape(' · '.join(p for p in [it.get('client'), it.get('type')] if p))}</li>" for it in its)
    rows.append(f"<h3>{html.escape(title)}</h3><ul>{li}</ul>")
clients = ", ".join(html.escape(c["name"]) for c in P["clients"])
nos = ("<noscript><section class=\"wrap\"><h2>Work by Ahmed Khatab — <span lang=\"ar\">أحمد خطاب</span></h2>" + "".join(rows)
       + f"<h3>Clients</h3><p>{clients}</p></section></noscript>")

h = (ROOT / "index.html").read_text()
h = re.sub(r"<!--SEO:VIDEOS-->.*?<!--/SEO:VIDEOS-->\n?", "", h, flags=re.S)
for k, n in (("stProjects", len(P["items"])), ("stFilms", sum(i["kind"] == "video" for i in P["items"])), ("stClients", len(P["clients"]))):
    h = re.sub(rf'(<b id="{k}"[^>]*>)[^<]*', lambda m: f"{m[1]}{n}" + ("+" if "data-suf" in m[1] else ""), h)
for tag, body in (("INDEX", nos),):
    a, b = f"<!--SEO:{tag}-->", f"<!--/SEO:{tag}-->"
    block = f"{a}\n{body}\n{b}"
    if a in h:
        h = re.sub(re.escape(a) + r".*?" + re.escape(b), lambda m: block, h, flags=re.S)
    else:
        h = h.replace("</body>", block + "\n</body>", 1)
h = re.sub(r'"dateModified": "[0-9T:+-]+"', f'"dateModified": "{today}T12:00:00+02:00"', h, count=1)
(ROOT / "index.html").write_text(h)
print(f"sitemap: {len(seen)} images, {sum(map(has_page, P['items']))} project pages, {len(vids)} videos")
