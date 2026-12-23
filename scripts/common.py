"""Shared by share.py, seo.py and llms.py: data, slugs, and which works get their own page."""
import json, re, unicodedata
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
SITE = "https://khatab-portfolio.vercel.app/"


def load():
    s = (ROOT / "projects.js").read_text()
    return json.loads(s[s.index("{", s.index("window.PROJECTS")): s.rstrip().rstrip(";").rindex("}") + 1])


def slugify(t):
    t = unicodedata.normalize("NFKD", str(t or "").lower())
    t = "".join(c for c in t if not 0x300 <= ord(c) <= 0x36F)
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")[:60].rstrip("-")


def slugs(items):
    """One slug per item, same order. Keep the rule the same as SLUG in assets/app.js."""
    used, out = set(), []
    for i, it in enumerate(items):
        slug = slugify(it.get("title")) or f"work-{i + 1}"
        if slug in used:
            slug = f"{slug}-{it['section']}"
        base, n = slug, 2
        while slug in used:
            slug, n = f"{base}-{n}", n + 1
        used.add(slug); out.append(slug)
    return out


def has_page(it):
    """A real page Google can index: self-hosted video or an image gallery. Same rule in app.js (hasPage)."""
    return bool((it.get("kind") == "video" and it.get("file")) or it.get("gallery"))


def cover(it):
    return it.get("cover") or (f"assets/covers/{it['drive']}.webp" if it.get("drive") else "")
