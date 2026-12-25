"""Builds llms.txt from projects.js + the site's own bio (no new copy). Run after data changes."""
import json, re
from common import has_page, slugs
SITE = "https://khatab-portfolio.vercel.app"
s = open('projects.js').read(); j = s.index('{', s.index('window.PROJECTS'))
P = json.loads(s[j:s.rstrip().rstrip(';').rindex('}') + 1])
SL = dict(zip(map(id, P['items']), slugs(P['items'])))
out = ["# Ahmed Khatab (أحمد خطاب) — Creative Motion Designer & AI Film Maker", "",
 "> Creative motion designer and AI film maker in Cairo, Egypt — Senior Graphic / Motion Designer at Target Digital Solutions, designing since 2016. AI films and commercials, 2D animation, logo motion, branding and packaging for charities, hospitals, banks, energy, real-estate and food brands across Egypt, the Gulf and Africa.", "",
 "- Award: DA 2026 — 1st Place, AI-Assisted Design (Al-Mouled Al-Nabawy, with Target Digital Solutions)",
 "- Aired: the 30-second spot of the Cure Bank For Kids launch film (بنك شفاء الأطفال) ran as an ad on the Shahid streaming platform.",
 "- Experience: Target Digital Solutions (2023 — now), Freelance (2021 — now), Scale (2018 — 2020). Trained at ITI.",
 "- Tools: After Effects, Premiere Pro, Photoshop, Illustrator, InDesign, Audition, Cinema 4D, Moho, Kling, Seedance, Nano Banana, Magnific, Higgsfield",
 "- Languages: Arabic, English", "",
 "## Main pages", "",
 f"- [Portfolio home]({SITE}/): all work, about, experience, clients and contact",
 f"- [شغل خطاب — all work, Arabic page]({SITE}/ar)",
 f"- [Sitemap]({SITE}/sitemap.xml)", ""]
for sec in P['sections']:
    items = [i for i in P['items'] if i.get('section') == sec['key']][:8]
    if not items: continue
    out += [f"## {sec['title']}", "", sec.get('sub', ''), ""]
    for it in items:
        meta = " · ".join(str(x) for x in [it.get('client'), it.get('type'), it.get('year')] if x)
        name = f"[{it['title']}]({SITE}/w/{SL[id(it)]})" if has_page(it) else it['title']
        out.append(f"- {name}" + (f" — {meta}" if meta else ""))
    out.append("")
clients = sorted({c['name'] for c in P['clients']})
out += ["## Clients", "", ", ".join(clients), "",
 "## Contact and profiles", "",
 "- WhatsApp: https://wa.me/201149725300",
 "- Behance: https://www.behance.net/ahmed-khatab",
 "- LinkedIn: https://www.linkedin.com/in/ahmed-m-khatab/",
 "- Vimeo: https://vimeo.com/ahmedkhatab",
 "- Linktree: https://linktr.ee/ahmedkhatab", ""]
open('llms.txt', 'w').write("\n".join(out))
print("llms.txt", len(out), "lines")
