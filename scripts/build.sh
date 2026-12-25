#!/bin/bash
# One command after any change to projects.js or assets/app.js:  bash scripts/build.sh
set -e
cd "$(dirname "$0")/.."
python3 scripts/ratios.py | cut -c1-120
python3 scripts/share.py      # upload dates, project pages, share pictures, /showreel, /ar, old-link redirects
python3 scripts/seo.py        # sitemap, counters
python3 scripts/llms.py
H=$(md5sum assets/app.js | cut -c1-8); sed -i "s#assets/app.js?v=[a-z0-9]*\"#assets/app.js?v=$H\"#" index.html
node check.mjs
