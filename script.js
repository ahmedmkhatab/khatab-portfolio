/* =========================================================
   PROJECTS — عدّل هنا بس عشان تضيف أو تغيّر شغلك
   category: film | motion | branding | packaging | characters
   thumb:  صورة الغلاف (حطها في فولدر assets/ واكتب المسار)
   video:  (اختياري) mp4 في assets/  أو  لينك YouTube/Vimeo embed
   ========================================================= */
const projects = [
  { title: "اسم المشروع", client: "العميل", category: "film",       thumb: "", video: "" },
  { title: "اسم المشروع", client: "العميل", category: "motion",     thumb: "", video: "" },
  { title: "اسم المشروع", client: "العميل", category: "branding",   thumb: "" },
  { title: "اسم المشروع", client: "العميل", category: "packaging",  thumb: "" },
  { title: "اسم المشروع", client: "العميل", category: "characters", thumb: "" },
  { title: "اسم المشروع", client: "العميل", category: "film",       thumb: "", video: "" },
];

const labels = {
  film: "AI Film", motion: "Motion", branding: "Branding",
  packaging: "Packaging", characters: "Characters",
};

// placeholder gradients لحد ما تحط صورك
const fallback = [
  "linear-gradient(135deg,#ff4d2e,#3a0d05)",
  "linear-gradient(135deg,#3b3bff,#0b0b2a)",
  "linear-gradient(135deg,#1fd1a5,#06261e)",
  "linear-gradient(135deg,#f5c542,#2b2006)",
  "linear-gradient(135deg,#c13bff,#1d0629)",
];

const grid = document.getElementById("grid");

projects.forEach((p, i) => {
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.category = p.category;
  const bg = p.thumb ? `url('${p.thumb}')` : fallback[i % fallback.length];
  card.innerHTML = `
    <div class="thumb" style="background-image:${bg}"></div>
    ${p.video ? '<div class="play">▶</div>' : ""}
    <div class="overlay">
      <span class="tag">${labels[p.category] || ""}</span>
      <h3>${p.title}</h3>
      <p>${p.client}</p>
    </div>`;
  card.addEventListener("click", () => openLightbox(p));
  grid.appendChild(card);
});

/* Reveal on scroll */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll(".card").forEach((c) => io.observe(c));

/* Filters */
document.getElementById("filters").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  document.querySelectorAll("#filters button").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  const f = btn.dataset.filter;
  document.querySelectorAll(".card").forEach((c) => {
    c.classList.toggle("hide", f !== "all" && c.dataset.category !== f);
  });
});

/* Lightbox */
const lb = document.getElementById("lightbox");
const lbBody = document.getElementById("lbBody");
function openLightbox(p) {
  let media = "";
  if (p.video && /youtube|vimeo/.test(p.video)) media = `<iframe src="${p.video}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
  else if (p.video) media = `<video src="${p.video}" controls autoplay playsinline></video>`;
  else if (p.thumb) media = `<img src="${p.thumb}" alt="${p.title}">`;
  lbBody.innerHTML = `${media}<h3>${p.title}</h3><p>${p.client}</p>`;
  lb.classList.add("open");
}
function closeLightbox() { lb.classList.remove("open"); lbBody.innerHTML = ""; }
document.getElementById("lbClose").addEventListener("click", closeLightbox);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

/* Nav border on scroll + year */
const nav = document.querySelector(".nav");
window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 20));
document.getElementById("year").textContent = new Date().getFullYear();
