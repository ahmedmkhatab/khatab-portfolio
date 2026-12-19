"""Builds assets/Ahmed-Khatab-CV.pdf from scripts/cv/cv.html + projects.js. Run: python3 scripts/cv/build.py"""
import json, html, asyncio, os
from playwright.async_api import async_playwright
R = os.path.dirname(os.path.abspath(__file__))
s = open(os.path.join(R, '../../projects.js')).read(); j = s.index('{', s.index('window.PROJECTS'))
P = json.loads(s[j:s.rstrip().rstrip(';').rindex('}') + 1])
pick = {'films': 5, 'animation': 2, 'brand': 1}
import re
AR=re.compile(r'[\u0600-\u06FF]')
def en(x):
    x=str(x or '')
    x=' — '.join(q for q in (' · '.join(r for r in part.split(' · ') if not AR.search(r)) for part in x.split(' — ')) if q)
    return x.strip(' ·—')
import sys
sys.path.insert(0, os.path.join(R, '..'))
import unicodedata, re as _re
def slugify(x):
    x = unicodedata.normalize('NFKD', str(x or '').lower())
    x = ''.join(c for c in x if not 0x300 <= ord(c) <= 0x36F)
    x = _re.sub(r'[^a-z0-9]+', '-', x).strip('-')
    return x[:60].rstrip('-')
SITE='https://khatab-portfolio.vercel.app'
rows = []
for sec, n in pick.items():
    for it in [i for i in P['items'] if i['section'] == sec][:n]:
        sub = " · ".join(en(x) for x in [it.get('client'), it.get('type')] if en(x))
        sl = slugify(it['title']); href = f'{SITE}/w/{sl}' if os.path.exists(os.path.join(R, '../../w', sl + '.html')) else SITE + '/'
        rows.append(f'<div class="item"><div><h3><a href="{href}">{html.escape(en(it["title"]))} <span class="go">↗</span></a></h3><p>{html.escape(sub)}</p></div><span class="y">{it.get("year","")}</span></div>')
order = ["Healthcare & charity","Government","Real estate","Energy & logistics","Automotive & EV","Food & hospitality","Retail & FMCG","Beauty & fashion","Education","Events","Sports"]
d = {}
for c in P['clients']:
    for t in c.get('ind') or []: d.setdefault(t, []).append(c['name'])
cl = "".join(f'<div class="cl"><b>{html.escape(k)}</b><span>{html.escape(", ".join(d[k]))}</span></div>' for k in order if k in d)
cl += '<div class="cl"><b>Agencies & studios</b><span>Target Digital Solutions, Whizz Film, Damascus Records</span></div>'
t = open(os.path.join(R, 'cv.html')).read().replace('<!--WORK-->', "".join(rows)).replace('<!--CLIENTS-->', cl)
out = os.path.join(R, '_cv.html'); open(out, 'w').write(t)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('file://' + out); await pg.wait_for_timeout(600)
        await pg.pdf(path=os.path.join(R, '../../assets/Ahmed-Khatab-CV.pdf'), format='A4', print_background=True, prefer_css_page_size=True)
        await b.close()
asyncio.run(main()); os.remove(out); print("CV ok")
