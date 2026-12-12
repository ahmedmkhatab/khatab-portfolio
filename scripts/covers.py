#!/usr/bin/env python3
"""Make real covers and hover previews for every project in projects.js.

For each item with a "drive" id and no cover yet:
  video -> assets/covers/<id>.webp  (the most detailed frame from 15–85% of the video,
           never the black first frame) + assets/previews/<id>.mp4 (5 s, silent, 640 px)
  image -> assets/covers/<id>.webp
  pdf   -> assets/covers/<id>.webp  (first page)
  then a 480 px copy of every cover in assets/covers/sm/
Logo-motion covers use a late frame, where the finished logo sits (also used on the Clients wall).

Usage:  python3 scripts/covers.py            (only missing files)
        python3 scripts/covers.py --force    (rebuild everything)
        python3 scripts/covers.py <drive-id> (one item)
Needs: curl, ffmpeg, ffprobe, pdftoppm, Pillow.
"""
import json, os, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image, ImageStat

ROOT = Path(__file__).resolve().parent.parent
COV, PRE = ROOT / "assets/covers", ROOT / "assets/previews"
for d in (COV, PRE): d.mkdir(parents=True, exist_ok=True)
CACHE = Path(tempfile.gettempdir()) / "khatab-cache"; CACHE.mkdir(exist_ok=True)
FORCE = "--force" in sys.argv
ONLY = [a for a in sys.argv[1:] if not a.startswith("--")]

def load():
    t = (ROOT / "projects.js").read_text()
    t = t[t.index("window.PROJECTS"):]
    return json.loads(t[t.index("{"):t.rindex("}") + 1])

def run(cmd, **kw):
    return subprocess.run(cmd, check=True, capture_output=True, text=True, **kw)

def download(fid):
    out = CACHE / fid
    if out.exists() and out.stat().st_size > 0: return out
    url = f"https://drive.usercontent.google.com/download?id={fid}&export=download&confirm=t"
    run(["curl", "-sS", "-L", "--fail", "--retry", "2", "-o", str(out), url])
    with open(out, "rb") as f:
        if f.read(15).lstrip().lower().startswith(b"<!doctype html"):
            out.unlink(); raise RuntimeError("Drive returned a web page — is the file shared by link?")
    return out

def score(img):
    g = img.convert("L"); st = ImageStat.Stat(g)
    mean, sd = st.mean[0], st.stddev[0]
    col = ImageStat.Stat(img.convert("HSV").split()[1]).mean[0]
    pen = 0.25 if mean < 28 or mean > 235 else 1.0
    return (sd * 1.0 + col * 0.35) * pen

def save_webp(img, path, w=1280, q=78):
    img = img.convert("RGB"); img.thumbnail((w, w * 2)); img.save(path, "WEBP", quality=q, method=6)

def frame(src, t):
    with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as tf: p = tf.name
    run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", str(src), "-frames:v", "1", "-vf", "scale=960:-2", p])
    im = Image.open(p); im.load(); os.unlink(p); return im

def do_video(it, src):
    fid = it["drive"]
    dur = float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(src)]).stdout.strip() or 0)
    if dur <= 0: raise RuntimeError("no duration")
    # logo motion: the finished logo near the end; everything else: the richest frame in 15–85%
    ts = [dur * f for f in (0.82, 0.86, 0.9, 0.94)] if it["section"] == "logo" else [dur * (0.15 + 0.7 * k / 11) for k in range(12)]
    best = max(((score(f := frame(src, t)), t, f) for t in ts), key=lambda x: x[0])
    _, t, img = best
    # sharper cover at the chosen time
    with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as tf: p = tf.name
    run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", str(src), "-frames:v", "1", "-vf", "scale=1280:-2", p])
    save_webp(Image.open(p), COV / f"{fid}.webp"); os.unlink(p)
    start = max(0, min(t - 1.5, dur - 5.2))
    run(["ffmpeg", "-v", "error", "-y", "-ss", f"{start:.2f}", "-i", str(src), "-t", "5", "-an",
         "-vf", "scale=640:-2:flags=lanczos,fps=24", "-c:v", "libx264", "-preset", "veryfast", "-crf", "30",
         "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(PRE / f"{fid}.mp4")])

def do_image(it, src):
    im = Image.open(src); im.load(); save_webp(im, COV / f"{it['drive']}.webp", w=1400, q=80)

def do_pdf(it, src):
    with tempfile.TemporaryDirectory() as d:
        run(["pdftoppm", "-f", "1", "-l", "1", "-r", "80", "-png", str(src), f"{d}/p"])
        p = next(Path(d).glob("p*.png")); save_webp(Image.open(p), COV / f"{it['drive']}.webp", w=1400, q=80)

def work(it):
    fid = it["drive"]
    need = FORCE or not (COV / f"{fid}.webp").exists() or (it["kind"] == "video" and not (PRE / f"{fid}.mp4").exists())
    if not need: return f"skip  {it['title']}"
    try:
        src = download(fid)
        {"video": do_video, "image": do_image, "pdf": do_pdf}[it["kind"]](it, src)
        src.unlink(missing_ok=True)
        return f"ok    {it['title']}"
    except Exception as e:
        return f"FAIL  {it['title']}: {getattr(e, 'stderr', '') or e}"

def make_thumbs():
    """480 px copies of every cover in assets/covers/sm/ (the hero wall and small tiles load these)."""
    sm = COV / "sm"; sm.mkdir(exist_ok=True)
    for f in COV.glob("*.webp"):
        out = sm / f.name
        if not FORCE and out.exists() and out.stat().st_mtime >= f.stat().st_mtime: continue
        im = Image.open(f); im = im if im.mode in ("RGB", "RGBA") else im.convert("RGB")
        if im.width > 480: im = im.resize((480, round(im.height * 480 / im.width)), Image.LANCZOS)
        im.save(out, "WEBP", quality=80, method=6)

if __name__ == "__main__":
    items = [i for i in load()["items"] if i.get("drive") and i["kind"] in ("video", "image", "pdf")]
    if ONLY: items = [i for i in items if i["drive"] in ONLY]
    with ThreadPoolExecutor(max_workers=3) as ex:
        for line in ex.map(work, items): print(line, flush=True)
    make_thumbs()
