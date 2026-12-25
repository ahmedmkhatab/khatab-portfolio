/* if anything below ever breaks while the page starts, show everything instead of a covered or empty page */
const HT=document.documentElement;HT.classList.add('js');let started=false;
addEventListener('error',e=>{if(started||!/app\.js|projects\.js/.test(e.filename||''))return;HT.classList.remove('js');document.body.classList.add('loaded');const i=document.getElementById('intro');i&&i.classList.add('gone');document.querySelectorAll('.srb.arm').forEach(x=>x.classList.remove('arm'));document.querySelectorAll('.shead.sp').forEach(x=>x.classList.add('in'))});
(()=>{
const P=window.PROJECTS||{sections:[],items:[],clients:[]};
const $=s=>document.querySelector(s);
const mobile=matchMedia('(max-width:820px)').matches;
const hover=matchMedia('(hover:hover)').matches;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cover=it=>it.cover||(it.drive?`assets/covers/${it.drive}.webp`:'');
/* small 480px copy of a local cover, for places that show it small */
const thumb=u=>/^assets\/covers\/[^/]+\.webp$/.test(u||'')?u.replace('assets/covers/','assets/covers/sm/'):u;
const SIZES={wide:'(max-width:820px) 100vw, 34vw',square:'(max-width:820px) 50vw, 18vw',doc:'(max-width:820px) 50vw, 25vw',portrait:'(max-width:820px) 50vw, 20vw'};
/* warm hover previews as tiles come near the screen, so they start the moment the pointer lands */
const pvIO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const v=e.target.querySelector('video[data-src]');if(v&&!v.src){v.preload='auto';v.src=v.dataset.src;v.load()}pvIO.unobserve(e.target)}),{rootMargin:'300px 0px'}):{observe(){},unobserve(){}};
const preview=it=>it.kind==='video'&&it.preview!==false?(it.preview||(it.embed?'':it.file||(it.drive?`assets/previews/${it.drive}.mp4`:''))):'';
/* Vimeo: "vimeo": "<id>" or "<id>/<hash>" (unlisted). Plays inline on every phone. */
const vimeoId=it=>String(it.vimeo||'').split('/');
const vimeoSrc=it=>{const [id,h]=vimeoId(it);return `https://player.vimeo.com/video/${encodeURIComponent(id)}?${h?'h='+encodeURIComponent(h)+'&':''}autoplay=1&playsinline=1&title=0&byline=0&portrait=0&dnt=1&color=c9a45c`};
/* Safari (all iPhone/iPad browsers, and Safari on Mac) blocks the cookies Google Drive's embedded player needs,
   so Drive videos there open in Drive itself instead of showing a broken player. */
const webkitBlocksDrive=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)||/^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent);
const openUrl=it=>it.url||(it.vimeo?`https://vimeo.com/${encodeURIComponent(vimeoId(it)[0])}${vimeoId(it)[1]?'/'+encodeURIComponent(vimeoId(it)[1]):''}`:'')||it.file||(it.drive?`https://drive.google.com/file/d/${it.drive}/view`:'#');
const pad=n=>String(n).padStart(2,'0');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>/^(https:\/\/|assets\/|#)/.test(u||'')?u:'#';
/* share link per work: /w/<slug> (pages made by scripts/share.py — keep the two slug rules the same) */
const slugify=t=>String(t||'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60).replace(/-+$/,'');
const SLUG=new Map();{const used=new Set();P.items.forEach((it,i)=>{let s=slugify(it.title)||'work-'+(i+1);if(used.has(s))s=s+'-'+it.section;let n=2;const b=s;while(used.has(s))s=b+'-'+n++;used.add(s);SLUG.set(it,s)})}

/* works with their own indexable page — same rule as has_page in scripts/common.py */
const hasPage=it=>it.kind!=='link';

/* STATS */
$('#stProjects').dataset.to=P.items.length;$('#stFilms').dataset.to=P.items.filter(i=>i.kind==='video').length;$('#stClients').dataset.to=P.clients.length;

/* HERO BACKGROUND REEL */
const reelItems=P.items.filter(i=>i.kind==='video'&&i.section!=='logo').slice(0,8);
const bgv=$('#bgv');
if(!reduce&&reelItems.length){
  const vids=[0,1].map(()=>{const v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload=mobile?'metadata':'auto';bgv.appendChild(v);return v});
  let k=0,cur=0;
  const next=()=>{const v=vids[cur];v.src=preview(reelItems[k%reelItems.length]);v.play().catch(()=>{});
    v.onplaying=()=>{v.classList.add('on');vids[1-cur].classList.remove('on')};
    v.onended=()=>{cur=1-cur;k++;next()};
    v.onerror=()=>{k++;setTimeout(next,200)};};
  next();
  const hero=$('.hero');let heroOn=true;
  const sync=()=>vids.forEach(v=>{if(heroOn&&!document.hidden){if(v.classList.contains('on'))v.play().catch(()=>{})}else v.pause()});
  new IntersectionObserver(es=>{heroOn=es[0].isIntersecting;sync()}).observe(hero);
  document.addEventListener('visibilitychange',sync);
}

/* HERO REEL WALL (desktop) */
const hw=$('#hwall');
if(hw&&matchMedia('(min-width:1181px)').matches){
  const pick=['films','animation','brand','social','illustration','films','logo'];const pool=[];const by={};
  P.items.forEach(i=>{if(cover(i))(by[i.section]=by[i.section]||[]).push(i)});
  for(let r=0;pool.length<24&&r<12;r++)pick.forEach(k=>{const it=(by[k]||[])[r];if(it&&!pool.includes(it)&&pool.length<24)pool.push(it)});
  hw.querySelectorAll('.strip').forEach((st,c)=>{const mine=pool.filter((_,i)=>i%3===c);const html=mine.map(it=>`<img src="${esc(thumb(cover(it)))}" alt="" loading="lazy" decoding="async" style="${it.pos?`object-position:${esc(it.pos)}`:''}">`).join('');st.innerHTML=html+html});
  new IntersectionObserver(es=>hw.classList.toggle('off',!es[0].isIntersecting)).observe(hw);
}
/* WORK */
const LIM={wide:mobile?4:10,square:mobile?6:10,doc:mobile?6:8,portrait:mobile?6:10};
const host=$('#sections'),chap=$('#chapters');
const flat=[];
P.sections.forEach((s,si)=>{
  const items=P.items.filter(i=>i.section===s.key);if(!items.length)return;
  const n=pad(si+1);
  chap.insertAdjacentHTML('beforeend',`<a href="#s-${s.key}" data-k="${s.key}"><b>${n}</b>${s.title.split(/[ ,&]/)[0]}</a>`);
  const sec=document.createElement('div');sec.className='rsec';sec.id='s-'+s.key;
  sec.innerHTML=`<div class="rhead rv"><span class="no">${n}</span><h3>${s.title}</h3><p>${s.sub}<b>${items.length} works</b></p></div>`;
  const g=document.createElement('div');g.className='tiles '+(s.layout||'wide');
  items.forEach((it,i)=>{try{
    const idx=flat.push(it)-1;
    const a=document.createElement('a');a.className='tile'+(s.layout==='wide'&&i===0?' feat':'');if(hasPage(it))a.href='/w/'+SLUG.get(it);else{a.href=safeUrl(openUrl(it));a.target='_blank';a.rel='noopener'}
    if(i>=LIM[s.layout||'wide'])a.hidden=true;
    const pv=preview(it);
    const cv=cover(it),tb=thumb(cv),feat=s.layout==='wide'&&i===0;
    a.innerHTML=`<div class="th"><img src="${esc(cv)}"${tb!==cv&&!feat?` srcset="${esc(tb)} 480w, ${esc(cv)} 1000w" sizes="${SIZES[s.layout||'wide']}"`:''} alt="${esc([it.title,it.type,it.client&&('for '+it.client)].filter(Boolean).join(' — ')+' — by Ahmed Khatab')}"${it.pos?` style="object-position:${esc(it.pos)}"`:''} loading="lazy" decoding="async" referrerpolicy="no-referrer">${it.gallery?`<span class="views">${it.gallery.length} images</span>`:''}${it.episodes?`<span class="views">${it.episodes.length} ${esc(it.epsWord||'episodes')}</span>`:''}${it.views&&it.views[1]?`<img class="alt" src="assets/covers/${esc(it.views[1].drive)}.webp" alt="" loading="lazy" decoding="async"><span class="views">${it.views.map(v=>esc(v.label)).join(' · ')}</span>`:''}${pv&&hover?`<video muted loop playsinline preload="none" data-src="${esc(pv)}"></video>`:''}<span class="no">${pad(i+1)}</span>${it.badge?`<span class="badge">★ ${esc(it.badge)}</span>`:''}<span class="kind">${it.kind==='video'?'▶':it.kind==='link'?'↗':'⤢'}</span></div>
      <div class="meta"><h4>${esc(it.title)}</h4><p>${[it.client,it.type,it.year].filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join('')}</p></div>`;
    if(it.kind!=='link')a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();openLB(idx)});
    if(pv&&hover){const v=a.querySelector('video');
      pvIO.observe(a);
      a.addEventListener('mouseenter',()=>{if(!v.src){v.preload='auto';v.src=v.dataset.src}v.currentTime=0;v.play().then(()=>a.classList.add('playing')).catch(()=>{})});
      a.addEventListener('mouseleave',()=>{v.pause();a.classList.remove('playing')});}
    g.appendChild(a);
  }catch(err){console.warn('work skipped:',it&&it.title,err)}});
  sec.appendChild(g);
  if(items.length>LIM[s.layout||'wide']){const m=document.createElement('div');m.className='more';m.innerHTML=`<button class="btn">Show all ${items.length} ↓</button>`;
    m.firstChild.onclick=()=>{g.querySelectorAll('.tile[hidden]').forEach(t=>{t.hidden=false;io.observe(t)});m.remove()};sec.appendChild(m)}
  host.appendChild(sec);
});
const so=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const k=e.target.id.slice(2);
  chap.querySelectorAll('a').forEach(a=>{const on=a.dataset.k===k;a.classList.toggle('on',on);if(on&&mobile)chap.scrollTo({left:a.offsetLeft-chap.clientWidth/2+a.clientWidth/2,behavior:'smooth'})})}),{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('.rsec').forEach(s=>so.observe(s));


/* CLIENTS */
$('#logos').innerHTML=P.clients.map(c=>c.logo?`<div class="logo-cell${c.ink?' ink':''}" title="${esc(c.name)}"><img src="${esc(c.logo)}" alt="${esc(c.name)}" loading="lazy" decoding="async"${c.scale?` data-s="${+c.scale}"`:''}></div>`:`<div class="logo-cell word" title="${esc(c.name)}"><span>${esc(c.name)}</span></div>`).join('');
/* optical sizing: every logo gets a similar visual weight whatever its shape */
const ink=img=>{try{const n=48,cv=document.createElement('canvas');cv.width=cv.height=n;const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,n,n);const d=x.getImageData(0,0,n,n).data;let k=0;for(let i=3;i<d.length;i+=4)k+=d[i]/255;return Math.max(.12,k/(n*n))}catch(e){return .4}};
const fit=img=>{const r=img.naturalWidth/img.naturalHeight||1,dn=Math.min(1.12,Math.max(.92,Math.sqrt(.42/ink(img)))),A=.15*dn*(+img.dataset.s||1);
  let w=Math.sqrt(A*r),h=w/r;const k=Math.min(1,.7/w,.52/h);w*=k;h*=k;img.style.width=(w*100).toFixed(1)+'%';img.style.height=(h/.6667*100).toFixed(1)+'%';img.classList.add('ok')};
document.querySelectorAll('.logo-cell img').forEach(img=>img.complete&&img.naturalWidth?fit(img):img.addEventListener('load',()=>fit(img),{once:true}));

/* ABOUT: each industry tag opens its clients, in the same order as the clients section */
(()=>{const box=$('#indChips'),pop=$('#indPop'),grid=$('#indGrid'),ttl=$('#indTitle'),bx=$('#indX');if(!box||!pop||!grid)return;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* a client shows under a tag when its "ind" in projects.js has the tag's exact text; order = clients section */
const list=k=>P.clients.filter(c=>[].concat(c.ind||[]).includes(k));
const chips=[...box.querySelectorAll('span')].filter(sp=>list(sp.textContent.trim()).length);
chips.forEach(sp=>{sp.dataset.ind=sp.textContent.trim();sp.setAttribute('role','button');sp.tabIndex=0;sp.setAttribute('aria-expanded','false');sp.setAttribute('aria-controls','indPop')});
const cell=c=>c.logo?`<div class="logo-cell" title="${esc(c.name)}"><img src="${esc(c.logo)}" alt="${esc(c.name)}" decoding="async"${c.scale?` data-s="${+c.scale}"`:''}></div>`:`<div class="logo-cell word" title="${esc(c.name)}"><span>${esc(c.name)}</span></div>`;
let cur=null,tk=0;const later=(fn,ms)=>{const t=++tk;setTimeout(()=>{if(t===tk)fn()},RM?0:ms)};
const fill=k=>{const l=list(k);grid.innerHTML=l.map(cell).join('');grid.querySelectorAll('img').forEach(img=>img.complete&&img.naturalWidth?fit(img):img.addEventListener('load',()=>fit(img),{once:true}));ttl.textContent=k+' · '+l.length+(l.length>1?' clients':' client')};
const enter=()=>{const cs=[...grid.children];cs.forEach((el,i)=>el.style.transitionDelay=RM?'0s':Math.min(90+i*48,620)+'ms');requestAnimationFrame(()=>requestAnimationFrame(()=>cs.forEach(el=>el.classList.add('in'))))};
const toPx=()=>{pop.style.height=pop.getBoundingClientRect().height+'px';void pop.offsetHeight};
const grow=()=>{const h=pop.scrollHeight;pop.style.height=h+'px';later(()=>{pop.style.height='auto'},680);
  const r=box.getBoundingClientRect(),hd=(document.querySelector('header')||{}).offsetHeight||72,over=r.bottom+h+24-innerHeight;
  if(over>0)setTimeout(()=>scrollBy({top:Math.min(over,r.top-hd-16),behavior:RM?'auto':'smooth'}),120)};
const mark=k=>chips.forEach(sp=>{const on=sp.dataset.ind===k;sp.classList.toggle('on',on);sp.setAttribute('aria-expanded',on)});
function open(k){if(k===cur)return close();const was=cur;cur=k;mark(k);pop.classList.remove('closing');
  if(!was){fill(k);pop.style.height='0px';void pop.offsetHeight;pop.classList.add('open');grow();enter();return}
  toPx();ttl.classList.add('sw');[...grid.children].forEach(el=>el.classList.add('out'));
  later(()=>{fill(k);ttl.classList.remove('sw');pop.style.height=pop.getBoundingClientRect().height+'px';grow();enter()},240)}
function close(){if(!cur)return;if(pop.contains(document.activeElement)){const c=chips.find(sp=>sp.dataset.ind===cur);c&&c.focus({preventScroll:true})}cur=null;mark(null);toPx();pop.classList.add('closing');pop.classList.remove('open');pop.style.height='0px';
  later(()=>{grid.innerHTML='';pop.classList.remove('closing')},470)}
box.addEventListener('click',e=>{const sp=e.target.closest('span[data-ind]');if(sp)open(sp.dataset.ind)});
box.addEventListener('keydown',e=>{const sp=e.target.closest('span[data-ind]');if(sp&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open(sp.dataset.ind)}});
bx&&bx.addEventListener('click',close);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cur&&!$('#lb').classList.contains('open'))close()});
})();

/* LIGHTBOX */
const lb=$('#lb'),lbm=$('#lbm');let cur=-1;
let galIt=null,galK=0;
function galShow(k){const g=galIt.gallery;galK=(k+g.length)%g.length;const x=g[galK];const im=lbm.querySelector('.gal-main');
  im.src=x.src;im.alt=`${galIt.title} — ${x.group}`;lbm.querySelector('.gal-n').textContent=`${galK+1} / ${g.length}`;
  lbm.querySelectorAll('.gal-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.g===x.group));
  lbm.querySelectorAll('.gal-strip button').forEach((b,j)=>{const on=j===galK;b.classList.toggle('on',on);if(on)b.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})});
  const nx=g[(galK+1)%g.length];if(nx){const p=new Image();p.src=nx.src}}
function galOpen(it){galIt=it;const g=it.gallery,groups=[...new Set(g.map(x=>x.group))];
  lbm.innerHTML=`<div class="gal-tabs">${groups.map(n=>`<button type="button" data-g="${esc(n)}">${esc(n)} <i>${g.filter(x=>x.group===n).length}</i></button>`).join('')}</div>
  <div class="gal-stage"><img class="gal-main" alt="" decoding="async"><button type="button" class="gal-prev" aria-label="Previous image">‹</button><button type="button" class="gal-next" aria-label="Next image">›</button><span class="gal-n mono"></span></div>
  <div class="gal-strip">${g.map((x,j)=>`<button type="button" data-k="${j}" aria-label="Image ${j+1}"><img src="${esc(x.src.replace(/\/([^/]+)$/,'/t/$1'))}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div>`;
  lbm.querySelector('.gal-prev').onclick=()=>galShow(galK-1);lbm.querySelector('.gal-next').onclick=()=>galShow(galK+1);
  lbm.querySelector('.gal-tabs').onclick=e=>{const b=e.target.closest('button');if(b)galShow(g.findIndex(x=>x.group===b.dataset.g))};
  lbm.querySelector('.gal-strip').onclick=e=>{const b=e.target.closest('button');if(b)galShow(+b.dataset.k)};
  let sx=null;const st=lbm.querySelector('.gal-stage');st.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
  st.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)galShow(galK+(dx<0?1:-1));sx=null});
  galShow(0)}
/* tall videos fill the phone screen instead of a small 16:9 box */
const setTall=ar=>lb.querySelector('.lb-in').classList.toggle('tall',!!ar&&ar<1.2);
/* a video that fails to load says so and offers another try, never a dead black box */
function watchV(){const v=lbm.querySelector('video');if(!v)return;v.addEventListener('error',()=>{if(lbm.querySelector('.lb-err')||!v.isConnected)return;const d=document.createElement('div');d.className='lb-err';d.innerHTML='<p>The video did not load. Check the connection and try again.</p><button type="button" class="btn">Try again</button>';d.lastChild.onclick=()=>{d.remove();v.load();v.play().catch(()=>{})};lbm.append(d)})}
function openLB(i){
  const it=flat[i];if(!it)return;if(it.kind==='link'){window.open(it.url,'_blank');return}cur=i;lb.classList.remove('cert');
  lb.querySelectorAll('.lb-views').forEach(b=>b.remove());setTall(it.ar);
  lbm.className='lb-media'+(it.kind==='image'?' img':'');
  if(it.gallery&&it.gallery.length){lbm.className='lb-media gal';galOpen(it);}else lbm.innerHTML=it.embed?`<iframe src="${esc(it.embed)}" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;background:#000"></iframe>`:it.vimeo?`<iframe src="${esc(vimeoSrc(it))}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${esc(it.title)}"></iframe>`:it.file?`<video src="${esc(it.file)}" poster="${esc(cover(it))}" preload="auto" controls autoplay playsinline controlslist="nodownload" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000"></video>`:it.kind==='image'?(it.img?`<img src="${esc(it.img)}" alt="${esc(it.title)}">`:`<img src="https://drive.google.com/thumbnail?id=${it.drive}&sz=w2000" alt="${it.title}" referrerpolicy="no-referrer">`)
    :webkitBlocksDrive?`<a class="lb-ext" href="${esc(openUrl(it))}" target="_blank" rel="noopener"><img src="${esc(cover(it))}" alt="${esc(it.title)}"><span class="lb-play"><b>▶</b><span class="mono">Watch on Google Drive ↗</span></span></a>`
    :`<iframe src="https://drive.google.com/file/d/${it.drive}/preview" allow="autoplay; fullscreen" allowfullscreen title="${esc(it.title)}"></iframe>`;
  watchV();
  {const im=lbm.querySelector('img');if(im)im.addEventListener('error',()=>{im.src=cover(it)},{once:true})}
  if(it.episodes&&it.episodes.length>1){const bar=document.createElement('div');bar.className='lb-views lb-eps';
    bar.innerHTML=it.episodes.map((v,k)=>`<button type="button" data-k="${k}"${k?'':' class="on"'}>${esc(v.label)}</button>`).join('');
    bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const v=lbm.querySelector('video');if(!v)return;
      v.src=it.episodes[+b.dataset.k].file;v.play().catch(()=>{});bar.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));setTall(it.episodes[+b.dataset.k].ar);b.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})});lbm.before(bar)}
  if(it.views&&it.views.length>1){const bar=document.createElement('div');bar.className='lb-views';
    bar.innerHTML=it.views.map((v,k)=>`<button type="button" data-k="${k}"${k?'':' class="on"'}>${esc(v.label)}</button>`).join('');
    bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const v=it.views[+b.dataset.k],im=lbm.querySelector('img');
      im.src=v.img||`https://drive.google.com/thumbnail?id=${v.drive}&sz=w2000`;im.onerror=()=>{im.onerror=null;im.src=`assets/covers/${v.drive}.webp`};
      bar.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))});lbm.before(bar)}
  $('#lbt').textContent=it.title;$('#lbmeta').textContent=[it.client,it.type,it.year].filter(Boolean).join(' · ');$('#lbo').href=safeUrl(openUrl(it));$('#lbo').style.display=((it.file||it.gallery||it.img)&&!it.url)?'none':'';$('#lbo').textContent=it.url&&/behance/.test(it.url)?'Case study on Behance ↗':it.url&&/youtube\.com|youtu\.be/.test(it.url)?'Watch on YouTube ↗':'Open original ↗';
  const sh=$('#lbs');if(sh){sh.style.display='';sh.textContent='Share ↗'}
  lb.classList.add('open');document.body.style.overflow='hidden';
}
/* arrows stay inside the section of the open work */
const step=d=>{if(cur<0)return;const ring=flat.map((it,i)=>i).filter(i=>flat[i].section===flat[cur].section&&flat[i].kind!=='link');const at=ring.indexOf(cur);if(at<0||ring.length<2)return;openLB(ring[(at+d+ring.length)%ring.length])};
const closeLB=()=>{lb.classList.remove('open','cert');lbm.innerHTML='';lb.querySelectorAll('.lb-views').forEach(b=>b.remove());setTall(0);document.body.style.overflow=''};
$('#lbx').onclick=closeLB;$('#lbp').onclick=()=>step(-1);$('#lbn').onclick=()=>step(1);
lb.addEventListener('click',e=>{if(e.target===lb)closeLB()});
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')closeLB();if(lb.classList.contains('cert'))return;if(galIt&&lbm.classList.contains('gal')){if(e.key==='ArrowRight')galShow(galK+1);if(e.key==='ArrowLeft')galShow(galK-1);return}if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});

/* CERTIFICATES */
document.querySelectorAll('a.cert').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();cur=-1;setTall(0);
  lbm.className='lb-media img';lbm.innerHTML=`<img src="${esc(a.getAttribute('href'))}" alt="${esc(a.dataset.title)}" decoding="async">`;
  $('#lbt').textContent=a.dataset.title;$('#lbmeta').textContent=a.dataset.meta||'';
  const o=$('#lbo');if(a.dataset.verify){o.href=safeUrl(a.dataset.verify);o.textContent=a.dataset.label||'Verify ↗';o.style.display=''}else o.style.display='none';
  const sh=$('#lbs');if(sh)sh.style.display='none';
  lb.classList.add('open','cert');document.body.style.overflow='hidden'}));

/* SHARE: each work has its own link that shows its own picture and name in WhatsApp */
const shareUrl=it=>`${location.origin}/w/${SLUG.get(it)}`;
const sb=$('#lbs');
if(sb)sb.onclick=async()=>{const it=cur===-2?P.showreel:flat[cur];if(!it)return;const url=cur===-2?location.origin+'/showreel':shareUrl(it);
  if(navigator.share&&!hover){try{await navigator.share({title:it.title+' — Ahmed Khatab',url})}catch(e){}return}
  try{await navigator.clipboard.writeText(url);sb.textContent='Link copied ✓'}catch(e){window.prompt('Copy this link',url)}
  setTimeout(()=>{sb.textContent='Share ↗'},2200)};
/* arriving from a share link (/w/<slug> → /#w/<slug>): open that work once the intro is done */
{const m=/^#w\/([a-z0-9-]+)$/.exec(location.hash);const it=m&&P.items.find(x=>SLUG.get(x)===m[1]);const i=it?flat.indexOf(it):-1;
  if(i>=0){const go=()=>{const el=document.getElementById('intro');if(el&&!el.classList.contains('gone'))return setTimeout(go,120);
      const t=[...host.querySelectorAll('.tile')][i];if(t){t.hidden=false;io.observe(t);t.scrollIntoView({block:'center'})}
      try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
      openLB(i)};
    setTimeout(go,300)}}

/* LOGO MARQUEE */
const lg=P.clients.filter(c=>c.logo).slice(0,24);const tt=$('#trustTrack');
const H=mobile?40:54;
const one=lg.map(c=>{const s=Math.min(1.3,Math.max(.62,Math.pow(1.6/(c.ar||1.6),.45))),h=Math.round(H*s*(+c.scale||1)),w=Math.round(h*(c.ar||1.6));const sm=c.logo.replace('assets/logos/','assets/logos/sm/');
  return `<img src="${esc(sm)}" alt="${esc(c.name)} logo" width="${w}" height="${h}" decoding="async" fetchpriority="low">`}).join('');
tt.innerHTML=one+one.replace(/alt="[^"]*"/g,'alt="" aria-hidden="true"');
Promise.all([...tt.querySelectorAll('img')].map(im=>im.decode?im.decode().catch(()=>{}):0)).then(()=>tt.classList.add('run'));
/* pause looping animations that are off screen */
const vis=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)));
document.querySelectorAll('.trust,.end').forEach(el=>vis.observe(el));
/* LATEST WORK: the 5 newest uploads, by themselves. scripts/added.py dates each work; one without a date yet counts as the newest */
{const LW=[...flat].map((it,i)=>({it,i,d:it.added||'9999'})).filter(x=>cover(x.it)||x.it.img).sort((a,b)=>a.d<b.d?1:a.d>b.d?-1:a.i-b.i).slice(0,5);
const lb=$('#latest'),lt=$('#latestThumb'),lx=$('#latestTitle');let n=0,hold=false;
const pic=it=>thumb(cover(it)||it.img);
const showL=k=>{n=k;const it=LW[k].it,t=it.title.split(' · ')[0];
  const f=document.createElement('span');f.className='lf';
  f.innerHTML=`<img src="${esc(pic(it))}" alt="">`+(preview(it)&&!reduce&&!mobile?`<video src="${esc(preview(it))}" muted loop playsinline autoplay preload="metadata"></video>`:'');
  const old=[...lt.children];lt.append(f);
  lx.classList.remove('sw');void lx.offsetWidth;lx.textContent=t;if(old.length)lx.classList.add('sw');
  lb.setAttribute('aria-label','LATEST WORK '+t);
  if(old.length){f.classList.add('in');setTimeout(()=>old.forEach(o=>o.remove()),650)}};
if(LW.length){showL(0);lb.onclick=()=>openLB(LW[n].i);
  lb.addEventListener('pointerenter',()=>hold=true);lb.addEventListener('focus',()=>{if(lb.matches(':focus-visible'))hold=true});['pointerleave','blur'].forEach(e=>lb.addEventListener(e,()=>hold=false));
  /* the first one gets its full turn: count only while the page is really in view (intro gone, no viewer open) */
  let wait=0;if(LW.length>1&&!reduce)setInterval(()=>{const io=document.getElementById('intro');
    if((io&&!io.classList.contains('gone'))||hold||document.hidden||document.body.style.overflow==='hidden'){wait=0;return}
    if(++wait<9)return;wait=0;const k=(n+1)%LW.length,im=new Image();im.onload=()=>{if(!hold)showL(k)};im.src=pic(LW[k].it)},500);}}
/* BACK TO TOP */
const tp=$('#totop');let docH=0;const measure=()=>{docH=document.documentElement.scrollHeight-innerHeight};measure();
if(window.ResizeObserver)new ResizeObserver(()=>{measure();onT()}).observe(document.body);addEventListener('resize',measure,{passive:true});
const onT=()=>{const h=docH;tp.classList.toggle('show',scrollY>innerHeight*.8);tp.style.setProperty('--sp',(h>0?scrollY/h*100:0)+'%')};
onT();tp.onclick=()=>glide(null);

/* SECTION TITLES: each line rises out of its own mask, then the rule and the text follow */
if(!reduce)document.querySelectorAll('.shead.rv').forEach(sh=>{const h=sh.querySelector('h2');if(!h)return;const lines=[[]];
  [...h.childNodes].forEach(n=>n.nodeName==='BR'?lines.push([]):lines[lines.length-1].push(n));h.textContent='';
  lines.forEach((ns,i)=>{if(i)h.append(' ');const o=document.createElement('span'),s=document.createElement('span');o.className='ln';s.append(...ns);o.append(s);h.append(o)});
  sh.classList.remove('rv');sh.classList.add('sp')});
/* REVEAL: works that arrive together come in one after the other */
const io=new IntersectionObserver(es=>{let k=0;es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);
  if(t.classList.contains('tile')&&!reduce&&k){t.style.transitionDelay=Math.min(k,7)*70+'ms';setTimeout(()=>{t.style.transitionDelay=''},1500)}k++;
  t.classList.add('in')})},{threshold:.12});
document.querySelectorAll('.rv,.tile:not([hidden])').forEach(el=>io.observe(el));
const ho=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ho.unobserve(e.target)}}),{rootMargin:'0px 0px -14% 0px',threshold:.2});
document.querySelectorAll('.shead.sp').forEach(el=>ho.observe(el));
/* NUMBERS: wait at the start value, count once they are really on screen, and count again if they left before the end */
if(!reduce)document.querySelectorAll('.stat b').forEach((b,i)=>{
  const plain=!!b.dataset.plain,to=+b.dataset.to,from=plain?to-16:0,suf=b.dataset.suf||'';let raf=0,done=false,last=null;
  const tn=document.createTextNode('');b.textContent='';b.append(tn);if(suf){const em=document.createElement('em');em.textContent=suf;b.append(em)}
  const set=v=>{if(v!==last){last=v;tn.data=v}};set(from);
  /* passing by on the way to a section: race; stopping to look: count calmly */
  const run=()=>{const fast=!!gl,D=fast?850:1900,t0=performance.now()+(fast?0:180+i*90);const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/D));set(Math.round(from+(to-from)*(1-Math.pow(1-k,2.6))));if(k<1)raf=requestAnimationFrame(f);else{raf=0;done=true;no.disconnect()}};raf=requestAnimationFrame(f)};
  const no=new IntersectionObserver(es=>{const e=es[es.length-1];
    if(!e.isIntersecting){if(raf){cancelAnimationFrame(raf);raf=0;set(from)}}else if(!raf&&!done&&e.intersectionRatio>=(gl?.02:.35))run()},{threshold:[0,.02,.35]});
  no.observe(b.parentElement)});

/* GLIDE: links inside the page start slow, speed up, then settle on the section. Any touch, wheel or key hands control back */
let gl=0;const glideStop=()=>{if(gl){cancelAnimationFrame(gl);gl=0}};
['wheel','touchstart','pointerdown','keydown'].forEach(e=>addEventListener(e,glideStop,{passive:true}));
const goY=y=>scrollTo({top:y,behavior:'instant'});
function glide(el,after){glideStop();
  const y0=scrollY,goal=()=>{const max=document.documentElement.scrollHeight-innerHeight;return Math.max(0,Math.min(max,el?el.getBoundingClientRect().top+scrollY-(parseFloat(getComputedStyle(el).scrollMarginTop)||0):0))};
  if(reduce){goY(goal());after&&after();return}
  let g=goal();const D=Math.max(700,Math.min(2100,650+Math.abs(g-y0)*.5)),t0=performance.now();
  const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/D)),q=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
    /* pictures load on the way and can move the section: follow it softly */
    const n=goal();g+=(n-g)*(k>.9?.5:.2);goY(y0+(g-y0)*q);
    if(k<1)gl=requestAnimationFrame(f);else{gl=0;goY(goal());after&&after()}};
  gl=requestAnimationFrame(f)}
document.addEventListener('click',e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest('a[href^="#"]');if(!a||a.dataset.m)return;const id=a.getAttribute('href').slice(1),el=id==='top'?null:document.getElementById(id);if(id!=='top'&&!el)return;
  e.preventDefault();try{history.pushState(null,'',id==='top'?location.pathname+location.search:'#'+id)}catch(x){}
  glide(el,()=>{const f=el||$('#top');if(f){if(!f.hasAttribute('tabindex'))f.tabIndex=-1;f.focus({preventScroll:true})}})});

/* SHOWREEL: "showreel" in projects.js. No "file" yet = the opening still with "coming soon" */
const REEL=P.showreel,srb=$('#srb'),rs=$('#showreel'),rb=$('#playReel');
if(!REEL||!srb){rs&&rs.remove();rb&&rb.remove()}
else{const crt=srb.querySelector('.crt');let v=null,onS2=false,busy=false;
  const still=new Image(),warm=()=>{if(!still.src)still.src=REEL.still};
  if(!reduce)srb.classList.add('arm');
  const sync=()=>{const go=onS2&&!document.hidden&&!lb.classList.contains('open');srb.classList.toggle('play',go&&!reduce);if(v){if(go)v.play().catch(()=>{});else v.pause()}};
  /* the room only loads when the card is close */
  new IntersectionObserver((es,o)=>{if(!es.some(e=>e.isIntersecting))return;o.disconnect();srb.classList.add('near');warm();if(reduce)return;
    v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.tabIndex=-1;v.disablePictureInPicture=true;v.preload='auto';v.style.opacity=0;
    v.onplaying=()=>{v.style.opacity=1};v.src=mobile?'assets/showreel/tv-loop-m.mp4':'assets/showreel/tv-loop.mp4';crt.querySelector('picture').after(v);sync()},{rootMargin:'250px 0px'}).observe(srb);
  new IntersectionObserver(es=>{const e=es[es.length-1];onS2=e.isIntersecting;
    if(e.intersectionRatio>=.3&&srb.classList.contains('arm')){srb.classList.remove('arm');srb.classList.add('power');setTimeout(()=>srb.classList.remove('power'),1400)}
    sync()},{threshold:[0,.3]}).observe(srb);
  document.addEventListener('visibilitychange',sync);new MutationObserver(sync).observe(lb,{attributes:true,attributeFilter:['class']});
  const glitch=()=>{srb.classList.remove('glitch');void srb.offsetWidth;srb.classList.add('glitch');setTimeout(()=>srb.classList.remove('glitch'),270)};
  if(hover&&!reduce)srb.addEventListener('mouseenter',()=>{if(!srb.classList.contains('arm')&&!busy)glitch()});
  [srb,rb].forEach(b=>b&&['pointerenter','touchstart','focus'].forEach(e=>b.addEventListener(e,warm,{passive:true,once:true})));
  /* the room grows from where it was pressed until it is the player */
  const fly=from=>{lb.classList.remove('open');cur=-2;galIt=null;setTall(0);lb.querySelectorAll('.lb-views').forEach(b=>b.remove());lbm.className='lb-media';
    lbm.innerHTML=REEL.file?`<video src="${esc(REEL.file)}" poster="${esc(REEL.still)}" preload="auto" controls autoplay playsinline controlslist="nodownload" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000"></video>`:`<img src="${esc(REEL.still)}" alt="${esc(REEL.title)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><span class="reel-soon">Coming soon</span>`;
    watchV();$('#lbt').textContent=REEL.title;$('#lbmeta').textContent='Ahmed Khatab'+(REEL.file?'':' · Coming soon');$('#lbo').style.display='none';
    const s=$('#lbs');if(s){s.style.display='';s.textContent='Share ↗'}
    lb.classList.add('open','cert');document.body.style.overflow='hidden';
    const done=()=>{busy=false;srb.classList.remove('down')};
    if(reduce||!from||!lbm.animate||!still.complete||!still.naturalWidth)return done();
    const r=lbm.getBoundingClientRect(),k=Math.max(from.width/r.width,from.height/r.height),x=from.left+from.width/2-r.left-r.width/2,y=from.top+from.height/2-r.top-r.height/2;
    const cx=Math.max(0,(r.width-from.width/k)/2),cy=Math.max(0,(r.height-from.height/k)/2);
    const im=document.createElement('img');im.className='reel-fly';im.alt='';im.src=REEL.still;im.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;document.body.append(im);
    im.animate([{transform:`translate3d(${x}px,${y}px,0) scale(${k})`,clipPath:`inset(${cy}px ${cx}px round ${14/k}px)`},{transform:'none',clipPath:'inset(0px 0px round 10px)'}],{duration:mobile?560:680,easing:'cubic-bezier(.5,0,.15,1)',fill:'both'}).onfinish=()=>{
      im.animate([{opacity:1},{opacity:0}],{duration:220,fill:'both'}).onfinish=()=>im.remove();done()}};
  const press=(e,el)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();if(busy)return;busy=true;warm();
    if(el===srb&&!reduce){srb.classList.add('down');glitch();setTimeout(()=>fly(srb.getBoundingClientRect()),230)}else fly(el.getBoundingClientRect())};
  srb.addEventListener('click',e=>press(e,srb));rb&&rb.addEventListener('click',e=>press(e,rb))}

/* PORTRAIT SIGNATURE MOTION: gold scan reveal, light sweep, depth tilt (pointer / scroll / phone tilt), badge ring */
const pr=$('.about .portrait');
if(pr&&!reduce)try{
  const ph=pr.querySelector('.ph'),img=ph.querySelector('img'),badge=ph.querySelector('.badge'),cap=pr.querySelector('.cap');
  pr.classList.add('sig-ready');
  ph.insertAdjacentHTML('beforeend','<span class="glare" aria-hidden="true"></span><span class="sweep" aria-hidden="true"></span><span class="curtain" aria-hidden="true"></span>');
  badge.insertAdjacentHTML('beforeend','<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" pathLength="1"/></svg><span class="orbit" aria-hidden="true"></span>');
  const glare=ph.querySelector('.glare');
  let n=0;const parts=[...cap.children];
  parts.forEach(sp=>{const t=sp.textContent;sp.textContent='';[...t].forEach(c=>{const s=document.createElement('span');s.className='ch';s.setAttribute('aria-hidden','true');s.style.setProperty('--i',n++);s.textContent=c;sp.appendChild(s)});
    const sr=document.createElement('span');sr.textContent=t;sr.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';sp.appendChild(sr)});
  if(parts[1]){const ln=document.createElement('span');ln.className='ln';ln.setAttribute('aria-hidden','true');cap.insertBefore(ln,parts[1])}
  /* start once the card is in view and the photo is ready */
  const ready=()=>img.complete&&img.naturalWidth?Promise.resolve():new Promise(r=>{img.addEventListener('load',r,{once:true});img.addEventListener('error',r,{once:true});setTimeout(r,2500)});
  new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();img.loading='eager';
    const loaded=()=>new Promise(r=>{const it=document.getElementById('intro'),c=()=>!it||it.classList.contains('gone')?r():setTimeout(c,120);c()});
    ready().then(()=>img.decode?img.decode().catch(()=>{}):0).then(loaded).then(()=>requestAnimationFrame(()=>pr.classList.add('sig')))},{threshold:.25}).observe(ph);
  /* depth: tx,ty are targets in -1..1, cx,cy follow them smoothly */
  const fine=matchMedia('(pointer:fine)').matches,cl=(v,a)=>Math.max(-a,Math.min(a,v));
  let tx=0,ty=0,cx=0,cy=0,gx=0,gy=0,g0=null,b0=null,vis=false,raf=0;
  const loop=()=>{raf=0;let X=tx,Y=ty;
    if(!fine){const r=pr.getBoundingClientRect(),h=r.width*1.25;X=gx;Y=cl((r.top+h/2-innerHeight/2)/(innerHeight/2+h/2),1)*.8+gy}
    cx+=(X-cx)*.09;cy+=(Y-cy)*.09;
    ph.style.transform=`perspective(1100px) rotateX(${(-cy*5).toFixed(2)}deg) rotateY(${(cx*6).toFixed(2)}deg)`;
    img.style.translate=`${(-cx*9).toFixed(1)}px ${(-cy*11).toFixed(1)}px`;
    badge.style.translate=`${(cx*5).toFixed(1)}px ${(cy*5).toFixed(1)}px`;
    glare.style.transform=`translate3d(${(cx*28).toFixed(1)}%,${(cy*28).toFixed(1)}%,0)`;
    glare.style.opacity=Math.min(1,Math.hypot(cx,cy)*1.5).toFixed(3);
    if(vis&&(Math.abs(X-cx)>.002||Math.abs(Y-cy)>.002))raf=requestAnimationFrame(loop)};
  const kick=()=>{if(vis&&!raf)raf=requestAnimationFrame(loop)};
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;ph.classList.toggle('off',!vis);if(vis)kick();else g0=null}).observe(ph);
  if(fine){
    ph.addEventListener('pointermove',e=>{const r=pr.getBoundingClientRect();tx=cl((e.clientX-r.left)/r.width*2-1,1);ty=cl((e.clientY-r.top)/(r.width*1.25)*2-1,1);kick()});
    ph.addEventListener('pointerleave',()=>{tx=ty=0;kick()});
  }else{
    addEventListener('scroll',kick,{passive:true});
    /* phone tilt where the browser gives it without a permission prompt (Android); iPhone uses scroll only */
    if('DeviceOrientationEvent' in window&&typeof DeviceOrientationEvent.requestPermission!=='function'){
      /* map the phone's tilt to the screen's left/right and up/down, also in landscape */
      const ang=()=>((screen.orientation&&screen.orientation.angle)||window.orientation||0);
      addEventListener('orientationchange',()=>{g0=null;gx=gy=0;kick()});
      addEventListener('deviceorientation',e=>{if(e.gamma==null||e.beta==null||!vis)return;const a=ang();
        const x=a==90?e.beta:(a==-90||a==270)?-e.beta:e.gamma,y=a==90?-e.gamma:(a==-90||a==270)?e.gamma:e.beta;
        if(g0==null){g0=x;b0=y}
        g0+=(x-g0)*.015;b0+=(y-b0)*.015;gx=cl((x-g0)/18,1);gy=cl((y-b0)/18,1)*.6;kick()},{passive:true});
    }
  }
}catch(e){pr.classList.remove('sig-ready')}

/* NAV */
const nav=$('#nav');const onS=()=>nav.classList.toggle('solid',scrollY>30);onS();
let tick=0;addEventListener('scroll',()=>{if(tick)return;tick=requestAnimationFrame(()=>{tick=0;onT();onS()})},{passive:true});
const dr=$('#drawer');$('#menuBtn').onclick=()=>dr.classList.add('open');$('#menuClose').onclick=()=>dr.classList.remove('open');
dr.querySelectorAll('a').forEach(a=>a.onclick=()=>dr.classList.remove('open'));

/* ROTATING WORD */
const sw=$('#swap'),words=['AI films','motion graphics','logo motion','2D animation','branding','packaging'];let wi=0;
/* the 3D logo at the very end loads only when it is near */
{const im=document.querySelector('.l3-obj img[data-src]');if(im)new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){o.disconnect();im.src=im.dataset.src;im.closest('.logo3d').classList.add('on')}},{rootMargin:'900px 0px'}).observe(im.closest('.logo3d'))}
if(!reduce)setInterval(()=>{wi=(wi+1)%words.length;sw.style.opacity=0;setTimeout(()=>{sw.textContent=words[wi];sw.style.opacity=1},250)},2300);
$('#yr').textContent=new Date().getFullYear();

/* INTRO */
const intro=$('#intro');
/* open on a fresh frame, restyle the page one frame later so the split starts clean; hide the intro when the halves finish */
const finish=()=>requestAnimationFrame(()=>{intro.classList.add('open');requestAnimationFrame(()=>document.body.classList.add('loaded'));
  let done=0;const gone=()=>{if(done)return;done=1;intro.classList.add('gone')};
  intro.querySelector('.half.t').addEventListener('transitionend',e=>{if(e.propertyName==='transform')gone()});setTimeout(gone,1600)});
let seen=false;try{seen=!!sessionStorage.getItem('seen');sessionStorage.setItem('seen','1')}catch(e){}
if(reduce)intro.classList.add('gone'),document.body.classList.add('loaded');
else setTimeout(finish,seen?150:1650);
started=true;
})();

/* never show an empty card: if a cover fails, fall back to a titled card */
document.addEventListener('error',e=>{const im=e.target;if(im.tagName!=='IMG')return;
  /* a small cover copy is missing: use the full cover */
  if(im.srcset&&!im.dataset.fs){im.dataset.fs=1;im.removeAttribute('srcset');im.removeAttribute('sizes');return}
  if(/assets\/covers\/sm\//.test(im.getAttribute('src')||'')){im.src=im.getAttribute('src').replace('assets/covers/sm/','assets/covers/');return}
  if(im.closest('.tile')&&!im.dataset.fb){im.dataset.fb=1;im.src='assets/og.jpg'}},true);

/* 3D logo at the end: follows the pointer a little (desktop, motion allowed) */
(()=>{const w=document.getElementById('logo3d');if(!w||matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(hover:hover)').matches)return;
const img=w.querySelector('.l3-obj')||w.querySelector('img');let raf=0;
addEventListener('pointermove',e=>{const r=w.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{
const x=(e.clientX-(r.left+r.width/2))/innerWidth,y=(e.clientY-(r.top+r.height/2))/innerHeight;
img.style.setProperty('--ry',(x*28).toFixed(2)+'deg');img.style.setProperty('--rx',(-y*22).toFixed(2)+'deg');img.style.setProperty('--lx',(50+x*90).toFixed(1)+'%');img.style.setProperty('--ly',(40+y*80).toFixed(1)+'%')})},{passive:true})})();

/* email: assembled on click-ready so scrapers don't read it from the HTML */
document.querySelectorAll('[data-m]').forEach(el=>{el.href='mailto:'+el.dataset.m.split('').reverse().join('');});
