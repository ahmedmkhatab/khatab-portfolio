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
const preview=it=>it.kind==='video'&&!it.embed?(it.preview||it.file||(it.drive?`assets/previews/${it.drive}.mp4`:'')):'';
const openUrl=it=>it.url||it.file||(it.drive?`https://drive.google.com/file/d/${it.drive}/view`:'#');
const pad=n=>String(n).padStart(2,'0');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>/^(https:\/\/|assets\/|#)/.test(u||'')?u:'#';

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
  items.forEach((it,i)=>{
    const idx=flat.push(it)-1;
    const a=document.createElement('a');a.className='tile'+(s.layout==='wide'&&i===0?' feat':'');a.href=safeUrl(openUrl(it));a.target='_blank';a.rel='noopener';
    if(i>=LIM[s.layout||'wide'])a.hidden=true;
    const pv=preview(it);
    const cv=cover(it),tb=thumb(cv),feat=s.layout==='wide'&&i===0;
    a.innerHTML=`<div class="th"><img src="${esc(cv)}"${tb!==cv&&!feat?` srcset="${esc(tb)} 480w, ${esc(cv)} 1000w" sizes="${SIZES[s.layout||'wide']}"`:''} alt="${esc(it.title)}"${it.pos?` style="object-position:${esc(it.pos)}"`:''} loading="lazy" decoding="async" referrerpolicy="no-referrer">${it.views&&it.views[1]?`<img class="alt" src="assets/covers/${esc(it.views[1].drive)}.webp" alt="" loading="lazy" decoding="async"><span class="views">${it.views.map(v=>esc(v.label)).join(' · ')}</span>`:''}${pv&&hover?`<video muted loop playsinline preload="none" data-src="${esc(pv)}"></video>`:''}<span class="no">${pad(i+1)}</span>${it.badge?`<span class="badge">★ ${esc(it.badge)}</span>`:''}<span class="kind">${it.kind==='video'?'▶':it.kind==='link'?'↗':'⤢'}</span></div>
      <div class="meta"><h4>${esc(it.title)}</h4><p>${[it.client,it.type,it.year].filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join('')}</p></div>`;
    if(it.kind!=='link')a.addEventListener('click',e=>{e.preventDefault();openLB(idx)});
    if(pv&&hover){const v=a.querySelector('video');
      a.addEventListener('mouseenter',()=>{if(!v.src)v.src=v.dataset.src;v.play().then(()=>a.classList.add('playing')).catch(()=>{})});
      a.addEventListener('mouseleave',()=>{v.pause();a.classList.remove('playing')});}
    g.appendChild(a);
  });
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

/* LIGHTBOX */
const lb=$('#lb'),lbm=$('#lbm');let cur=-1;
function openLB(i){
  const it=flat[i];if(!it)return;if(it.kind==='link'){window.open(it.url,'_blank');return}cur=i;lb.classList.remove('cert');
  lbm.className='lb-media'+(it.kind==='image'?' img':'');
  lbm.innerHTML=it.embed?`<iframe src="${esc(it.embed)}" allow="autoplay; fullscreen" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;background:#000"></iframe>`:it.file?`<video src="${esc(it.file)}" poster="${esc(cover(it))}" preload="auto" controls autoplay playsinline controlslist="nodownload" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000"></video>`:it.kind==='image'?`<img src="https://drive.google.com/thumbnail?id=${it.drive}&sz=w2000" alt="${it.title}" referrerpolicy="no-referrer">`
    :`<iframe src="https://drive.google.com/file/d/${it.drive}/preview" allow="autoplay; fullscreen" allowfullscreen title="${it.title}"></iframe>`;
  {const im=lbm.querySelector('img');if(im)im.addEventListener('error',()=>{im.src=cover(it)},{once:true})}
  if(it.views&&it.views.length>1){const bar=document.createElement('div');bar.className='lb-views';
    bar.innerHTML=it.views.map((v,k)=>`<button type="button" data-k="${k}"${k?'':' class="on"'}>${esc(v.label)}</button>`).join('');
    bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const v=it.views[+b.dataset.k],im=lbm.querySelector('img');
      im.src=`https://drive.google.com/thumbnail?id=${v.drive}&sz=w2000`;im.onerror=()=>{im.onerror=null;im.src=`assets/covers/${v.drive}.webp`};
      bar.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))});lbm.appendChild(bar)}
  $('#lbt').textContent=it.title;$('#lbmeta').textContent=[it.client,it.type,it.year].filter(Boolean).join(' · ');$('#lbo').href=safeUrl(openUrl(it));$('#lbo').style.display=(it.file&&!it.url)?'none':'';$('#lbo').textContent=it.url&&/behance/.test(it.url)?'Case study on Behance ↗':'Open original ↗';
  lb.classList.add('open');document.body.style.overflow='hidden';
}
const step=d=>{if(cur<0)return;let j=cur;do{j=(j+d+flat.length)%flat.length}while(flat[j].kind==='link'&&j!==cur);openLB(j)};
const closeLB=()=>{lb.classList.remove('open','cert');lbm.innerHTML='';document.body.style.overflow=''};
$('#lbx').onclick=closeLB;$('#lbp').onclick=()=>step(-1);$('#lbn').onclick=()=>step(1);
lb.addEventListener('click',e=>{if(e.target===lb)closeLB()});
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')closeLB();if(lb.classList.contains('cert'))return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});

/* CERTIFICATES */
document.querySelectorAll('a.cert').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();cur=-1;
  lbm.className='lb-media img';lbm.innerHTML=`<img src="${esc(a.getAttribute('href'))}" alt="${esc(a.dataset.title)}" decoding="async">`;
  $('#lbt').textContent=a.dataset.title;$('#lbmeta').textContent=a.dataset.meta||'';
  const o=$('#lbo');if(a.dataset.verify){o.href=safeUrl(a.dataset.verify);o.textContent=a.dataset.label||'Verify ↗';o.style.display=''}else o.style.display='none';
  lb.classList.add('open','cert');document.body.style.overflow='hidden'}));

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
/* LATEST WORK */
const latest=flat.find(i=>i.latest)||flat.find(i=>i.kind==='video');
if(latest){const li=flat.indexOf(latest);$('#latestTitle').textContent=latest.title;
  $('#latestThumb').innerHTML=`<img src="${esc(thumb(cover(latest)))}" alt="">`+(preview(latest)&&!reduce&&!mobile?`<video src="${esc(preview(latest))}" muted loop playsinline autoplay preload="metadata"></video>`:'');
  $('#latest').onclick=()=>openLB(li);}
/* BACK TO TOP */
const tp=$('#totop');let docH=0;const measure=()=>{docH=document.documentElement.scrollHeight-innerHeight};measure();
if(window.ResizeObserver)new ResizeObserver(()=>{measure();onT()}).observe(document.body);addEventListener('resize',measure,{passive:true});
const onT=()=>{const h=docH;tp.classList.toggle('show',scrollY>innerHeight*.8);tp.style.setProperty('--sp',(h>0?scrollY/h*100:0)+'%')};
onT();tp.onclick=()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'});

/* REVEAL + COUNTERS */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');
  const b=e.target.querySelector('b[data-to]');
  if(b&&!b.done&&!b.dataset.plain){b.done=1;const to=+b.dataset.to,suf=b.dataset.suf||'',t0=performance.now();
    const f=t=>{const k=Math.min(1,(t-t0)/1400),v=Math.round(to*(1-Math.pow(1-k,3)));b.innerHTML=v+(suf?`<em>${suf}</em>`:'');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
  io.unobserve(e.target)}),{threshold:.12});
document.querySelectorAll('.rv,.tile:not([hidden])').forEach(el=>io.observe(el));

/* NAV */
const nav=$('#nav');const onS=()=>nav.classList.toggle('solid',scrollY>30);onS();
let tick=0;addEventListener('scroll',()=>{if(tick)return;tick=requestAnimationFrame(()=>{tick=0;onT();onS()})},{passive:true});
const dr=$('#drawer');$('#menuBtn').onclick=()=>dr.classList.add('open');$('#menuClose').onclick=()=>dr.classList.remove('open');
dr.querySelectorAll('a').forEach(a=>a.onclick=()=>dr.classList.remove('open'));

/* ROTATING WORD */
const sw=$('#swap'),words=['AI films','motion graphics','logo motion','2D animation','branding','packaging'];let wi=0;
if(!reduce)setInterval(()=>{wi=(wi+1)%words.length;sw.style.opacity=0;setTimeout(()=>{sw.textContent=words[wi];sw.style.opacity=1},250)},2300);
$('#yr').textContent=new Date().getFullYear();

/* INTRO */
const intro=$('#intro');
const finish=()=>{document.body.classList.add('loaded');intro.classList.add('open');setTimeout(()=>intro.classList.add('gone'),1400)};
let seen=false;try{seen=!!sessionStorage.getItem('seen');sessionStorage.setItem('seen','1')}catch(e){}
if(reduce)intro.classList.add('gone'),document.body.classList.add('loaded');
else setTimeout(finish,seen?150:1650);
})();

/* never show an empty card: if a cover fails, fall back to a titled card */
document.addEventListener('error',e=>{const im=e.target;if(im.tagName!=='IMG')return;
  /* a small cover copy is missing: use the full cover */
  if(im.srcset&&!im.dataset.fs){im.dataset.fs=1;im.removeAttribute('srcset');im.removeAttribute('sizes');return}
  if(/assets\/covers\/sm\//.test(im.getAttribute('src')||'')){im.src=im.getAttribute('src').replace('assets/covers/sm/','assets/covers/');return}
  if(im.closest('.tile')&&!im.dataset.fb){im.dataset.fb=1;im.src='assets/og.jpg'}},true);
