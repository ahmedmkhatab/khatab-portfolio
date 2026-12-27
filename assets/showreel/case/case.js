/* Motion of the presentation under the film. Without this file everything still shows as pictures. */
(()=>{
const C=document.getElementById('case');if(!C)return;
const $=(s,r=C)=>r.querySelector(s),$$=(s,r=C)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,save=navigator.connection&&navigator.connection.saveData;
const small=()=>innerWidth<700;
/* videos: made when close to the screen, playing only while on it, taken out again when far away */
if(!calm&&!save){
  const near=new IntersectionObserver(l=>l.forEach(({target:d,isIntersecting:on})=>{
    let v=$('video',d);
    if(on&&!v){v=document.createElement('video');v.muted=v.defaultMuted=true;v.loop=true;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.tabIndex=-1;v.disablePictureInPicture=true;v.preload='auto';
      v.addEventListener('playing',()=>v.classList.add('go'),{once:true});v.src=small()&&d.dataset.m||d.dataset.src;d.append(v);if(d.seen)v.play().catch(()=>{})}
    else if(!on&&v){v.pause();v.removeAttribute('src');v.load();v.remove()}
  }),{rootMargin:'70% 0px'});
  const seen=new IntersectionObserver(l=>l.forEach(({target:d,isIntersecting:on})=>{d.seen=on;const v=$('video',d);if(v)on?v.play().catch(()=>{}):v.pause()}));
  $$('.v').forEach(d=>{near.observe(d);seen.observe(d)});
}
/* one clock for everything that runs, awake only while something is on screen */
const jobs=new Set();let raf=0,last=0;
const tick=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;jobs.forEach(f=>f(t/1000,dt));raf=jobs.size?requestAnimationFrame(tick):0};
const watch=(el,f)=>{if(calm)return;new IntersectionObserver(l=>{l[l.length-1].isIntersecting?jobs.add(f):jobs.delete(f);if(jobs.size&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}}).observe(el)};
const pose=(s,i)=>{if(s._i!==i)s.style.setProperty('--i',s._i=i)};
const RUN=[2,3,4,3],foot=t=>RUN[Math.floor(t*9)%4];
/* clay to final */
const ba=$('.ba');
if(ba){const r=$('input',ba),set=v=>{ba.style.setProperty('--p',v+'%')};let own=false,t0=0;
  r.addEventListener('input',()=>{own=true;set(r.value)});r.addEventListener('pointerdown',()=>own=true);
  watch(ba,(t,dt)=>{if(own)return;t0+=dt;const v=50+42*Math.sin(t0*.9);set(v.toFixed(2));r.value=v})}
/* loading bar */
const bar=$('.bar');if(bar)new IntersectionObserver((l,o)=>l.forEach(e=>{if(e.isIntersecting){bar.classList.add('go');o.disconnect()}}),{threshold:.6}).observe(bar);
/* level 3: an endless run over the reels */
$$('.run').forEach(R=>{
  const P=$$('.pc',R),K=$$('.cn',R),S=$('.sp',R),n=P.length,dir=R.classList.contains('back')?-1:1;let W,step,tops,px,sh,sw,cw,cam=0;
  const size=()=>{W=P[0].offsetWidth;step=W*1.1;tops=P.map(p=>p.offsetTop);sh=S.offsetHeight;sw=S.offsetWidth;cw=K[0].offsetWidth;px=R.offsetWidth*(small()?.42:.4)};
  const draw=(t,dt)=>{
    cam+=dt*step/1.9;const L=n*step;
    /* world x grows to the right for the first row, to the left for the second */
    P.forEach((p,i)=>{let x=((i*step-cam)%L+L)%L;if(x>L-step)x-=L;const X=dir>0?x:R.offsetWidth-x-W;p._x=x;p.style.transform=`translate3d(${X.toFixed(1)}px,0,0)`});
    const w=cam+px,i=Math.floor(w/step),u=w/step-i,a=((i%n)+n)%n,b=(a+1)%n;let y=tops[a],air=false;
    if(u>.62||u<.24){const from=u>.62?a:(a-1+n)%n,to=u>.62?b:a,q=(u>.62?u-.62:u+.38)/.62;air=true;y=tops[from]+(tops[to]-tops[from])*q-W*.42*4*q*(1-q)}
    pose(S,air?5:foot(t));const X=(dir>0?px:R.offsetWidth-px)-sw/2;S.style.transform=`translate3d(${X.toFixed(1)}px,${(y-sh+S.offsetHeight/26).toFixed(1)}px,0) scaleX(${dir})`;
    K.forEach((c,k)=>{const x=P[k]._x+W+W*.05-0,y0=(tops[k]+tops[(k+1)%n])/2-W*.42-sh*.62,taken=x<px,g=px-x;const f=[1,.6,.2,.6][Math.floor(t*7+k)%4];
      c.style.opacity=taken&&g>W*.12?0:1;c.style.transform=`translate3d(${((dir>0?x:R.offsetWidth-x)-cw/2).toFixed(1)}px,${(y0-(taken?g*.8:0)).toFixed(1)}px,0) scaleX(${f})`})};
  size();addEventListener('resize',()=>{size();draw(0,0)});draw(0,0);watch(R,draw)});
/* the end: back and forth over the letters, one coin each way */
const J=$('.jump');
if(J){const S=$('.sp',J),B=$('.bk',J),K=$('.cn',J);
  const f=t=>{const u=S.offsetWidth/20,D=J.offsetWidth/2-12*u,T=7,p=(t%(2*T))/T,back=p>=1,q=back?p-1:p,e=Math.min(1,Math.max(0,(q-.1)/.8)),x=(-1+2*e)*D*(back?-1:1),near=Math.abs(x)/(15*u),air=near<1,y=air?16*u*(1-near*near):0,hit=(e-.5)*.8*T;
    pose(S,air?5:e<=0||e>=1?((t%2.2)<.12?1:0):foot(t));S.style.transform=`translate(${x.toFixed(1)}px,${(-y).toFixed(1)}px) scaleX(${back?-1:1})`;
    const h=hit>=0&&hit<.16?Math.sin(hit/.16*Math.PI)*3*u:0;B.style.transform=`translateY(${-h}px)`;
    const c=hit>=0&&hit<.8;K.style.opacity=c?1:0;if(c)K.style.transform=`translateY(${(-Math.sin(Math.min(1,hit/.8)*Math.PI*.7)*16*u).toFixed(1)}px)`};
  $('.cn',J).style.animation='none';if(calm)S.style.transform='none';watch(J,f)}
/* progress line */
const H=$('.hud'),hl=$('.px',H),hs=$('.sp',H),coins=$$('s',H),lv=$$('.lv'),trk=$('.trk',H);let was=0,stop;
const prog=()=>{const y=innerHeight*.45;let k=0,f=0;lv.forEach((s,i)=>{const b=s.getBoundingClientRect();if(b.top<=y){k=i;f=Math.min(1,(y-b.top)/b.height)}});
  const p=(k+f)/lv.length,x=p*trk.offsetWidth-hs.offsetWidth/2;if(Math.abs(x-was)<.3&&hl.textContent)return;
  hs.style.transform=`translateX(${x.toFixed(1)}px) scaleX(${x<was?-1:1})`;pose(hs,RUN[Math.abs(Math.floor(x/5))%4]);was=x;hl.textContent='LEVEL '+k;coins.forEach((c,i)=>c.classList.toggle('x',p>=(i+.6)/5));clearTimeout(stop);stop=setTimeout(()=>pose(hs,0),160)};
let q=0;addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(()=>{q=0;prog()})},{passive:true});addEventListener('resize',prog);prog();
})();
