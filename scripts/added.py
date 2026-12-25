"""Give every work the date it was uploaded ("added" in projects.js). The Latest Work button reads it.

share.py runs this by itself, so nobody has to remember it:
- a new work gets the date it first appears in git (or now, if it is not committed yet)
- a card that gets an extra cut/episode counts as new again
Moving, renaming or fixing an old work does not change its date.
"""
import datetime
import json
import subprocess

from common import ROOT


def parse(s):
    j = s.index("{", s.index("window.PROJECTS"))
    return json.JSONDecoder().raw_decode(s[j:])[0], j


def git(*a):
    return subprocess.run(["git", *a], cwd=ROOT, capture_output=True, text=True).stdout


def media(x):
    v = [x.get(k) for k in ("file", "drive", "url", "embed")]
    v += [e.get(k) for e in x.get("episodes") or [] for k in ("file", "drive", "url", "embed")]
    v += [g.get("src") for g in x.get("gallery") or []]
    return {str(i) for i in v if i}


def run():
    src = (ROOT / "projects.js").read_text()
    P, j = parse(src)
    items = P["items"]
    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ")
    cuts = lambda x: len(x.get("episodes") or [1])
    todo = [x for x in items if not x.get("added")]
    dates, last = {}, {}
    if todo:
        for line in git("log", "--reverse", "--format=%h %at", "--", "projects.js").splitlines():
            h, t = line.split()
            try:
                old = parse(git("show", f"{h}:projects.js"))[0]["items"]
            except ValueError:
                continue
            day = datetime.datetime.fromtimestamp(int(t), datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ")
            om = [(y["title"], media(y), cuts(y)) for y in old]
            for x in todo:
                k, m = id(x), media(x)
                n = max((c for t2, m2, c in om if t2 == x["title"] or m2 & m), default=0)
                if n:
                    if k not in dates or n > last[k]:
                        dates[k] = day
                    last[k] = n
    n = 0
    for x in items:
        c = cuts(x)
        if not x.get("added"):
            x["added"] = now if last.get(id(x), 0) < c else dates[id(x)]
            n += 1
        elif c > x.get("added_cuts", 1):
            x["added"] = now
            n += 1
        if c > 1:
            x["added_cuts"] = c
        else:
            x.pop("added_cuts", None)
    out = src[:j] + json.dumps(P, ensure_ascii=False, indent=1) + ";\n"
    if out != src:
        (ROOT / "projects.js").write_text(out)
    return n


if __name__ == "__main__":
    print("dated", run(), "works")
