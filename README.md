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
4. Commit and push.

## Add a client
Add `{ "name": "…", "logo": "assets/covers/<file>.webp" }` to `clients` (logo optional).

## Industry filter
Each work is tagged by its client's industry from `industries` in `projects.js`
(first group whose `match` word is in the client or title). To choose by hand, add `"ind": "<key>"` to the item.

## Share links
After adding work run `python3 scripts/share.py` — it makes `w/<slug>.html` (a link that shows the
work's own picture and name in WhatsApp) and `assets/og/<slug>.jpg`. The Share button in the viewer copies that link.

## SEO
After adding work run `python3 scripts/seo.py` — it rebuilds sitemap.xml (images + videos) and the VideoObject JSON-LD / noscript index in index.html.
