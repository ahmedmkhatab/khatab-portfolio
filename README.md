# Ahmed Khatab — Portfolio

Static site (`index.html` + `projects.js` + `assets/`), deployed on Vercel from `main` — every push goes live in about a minute.

## Add a project
1. Share the file on Google Drive as "Anyone with the link".
2. Add an item to `items` in `projects.js`:
   ```js
   { "section": "films", "kind": "video", "drive": "<Drive file id>",
     "title": "…", "client": "…", "year": 2026, "type": "Commercial" }
   ```
   `section`: films · animation · logo · brand · social · illustration
   `kind`: video · image · pdf · link (link needs `url` + `cover`)
3. Run `python3 scripts/covers.py` — it makes a real cover from inside the video
   (never the black first frame) in `assets/covers/` and a 5-second silent hover
   preview in `assets/previews/`. Images and PDFs get a cover too.
4. Run `bash scripts/build.sh` — project page, share picture, sitemap, Latest Work, Arabic page, then a full check.
5. Commit and push. Vercel runs `check.mjs` first: if a file is missing or the code is broken, the release stops and the live site stays as it was.

## Add a client
Add `{ "name": "…", "logo": "assets/covers/<file>.webp" }` to `clients` (logo optional).

## Showreel
Put the film in `assets/videos/` with a new file name, write its path in `projects.js` → `showreel.file`, run `bash scripts/build.sh`, push.

The presentation under the film is `scripts/showreel-case.html` (media, css and js in `assets/showreel/case/`). Edit that file, not `showreel.html`, then run the build.

## Renaming a work
Just change the title: its old link is redirected to the new one automatically.

## Space on Vercel
Free plan = 10 GB and every kept release is a full copy of the site (about 1.3 GB). Only `main` is released (`git.deploymentEnabled` in `vercel.json`), so test branches do not eat space. Put several works in one push instead of one push per work, and compress videos (1080p, about 2 Mbps) before adding them.
