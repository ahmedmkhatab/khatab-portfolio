"""Marks portrait/square videos in projects.js ("ar" = width/height, only when below 1.2) so the
mobile player gives them a tall frame. Run after adding videos: python3 scripts/ratios.py"""
import json, os, subprocess
s = open('projects.js').read(); j = s.index('{', s.index('window.PROJECTS'))
P = json.loads(s[j:s.rstrip().rstrip(';').rindex('}') + 1])
def ratio(f):
    if not f or not os.path.exists(f): return None
    o = subprocess.run(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip().split(',')
    return round(int(o[0]) / int(o[1]), 3)
n = 0; miss = []
for i in P['items']:
    i.pop('ar', None)
    if i['kind'] != 'video': continue
    r = ratio(i.get('file')) or ratio(f"assets/previews/{i.get('drive')}.mp4") or ratio(i.get('preview') or '')
    if r is None: miss.append(i['title'])
    elif r < 1.2: i['ar'] = r; n += 1
    for e in i.get('episodes', []):
        e.pop('ar', None); q = ratio(e['file'])
        if q and q < 1.2: e['ar'] = q
open('projects.js', 'w').write(s[:j] + json.dumps(P, ensure_ascii=False, indent=1) + ';\n')
print(n, 'tall videos; no ratio for:', miss)
