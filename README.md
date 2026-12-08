# Khattab — Portfolio

موقع بورتفوليو static (HTML/CSS/JS) جاهز لـ GitHub Pages.

## الملفات
- `index.html` — الصفحة
- `style.css` — الشكل
- `script.js` — قائمة المشاريع (عدّل الـ `projects` أول الملف)
- `assets/` — حط فيه صورك وفيديوهاتك

## الرفع على GitHub Pages
1. اعمل repo جديد على GitHub باسم `USERNAME.github.io` (عشان يبقى اللينك `https://USERNAME.github.io`) أو أي اسم تاني.
2. ارفع الملفات:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO.git
   git push -u origin main
   ```
3. في الـ repo: **Settings → Pages → Source: Deploy from a branch → main / root → Save**.
4. بعد دقيقة الموقع يبقى live.

## تعديل سريع
- الإيميل والسوشيال: آخر `index.html` (قسم `#contact`).
- صورتك: حطها `assets/me.jpg` وزوّد في `style.css`:
  `.about-img { background-image: url('assets/me.jpg'); }` وامسح النص اللي جوه الـ div.
- مشروع جديد: سطر جديد في `projects` داخل `script.js`.
