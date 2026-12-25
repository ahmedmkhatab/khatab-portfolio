// Safety gate: Vercel runs this before every release. If something is broken the release stops and the live site stays as it is.
// Run by hand: node check.mjs
import fs from 'node:fs';import vm from 'node:vm';import crypto from 'node:crypto';
const bad=[],warn=[],has=p=>fs.existsSync(p)&&fs.statSync(p).size>0;
const need=(p,w)=>{if(p&&!/^https?:/.test(p)&&!has(p.replace(/^\//,'').split('?')[0]))bad.push(`missing file: ${p}  (${w})`)};
let P={items:[],clients:[],sections:[]};
try{const c={window:{}};vm.runInNewContext(fs.readFileSync('projects.js','utf8'),c);P=c.window.PROJECTS}catch(e){bad.push('projects.js does not read: '+e.message)}
const app=fs.readFileSync('assets/app.js','utf8'),html=fs.readFileSync('index.html','utf8');
try{new vm.Script(app)}catch(e){bad.push('assets/app.js: '+e.message)}
const hash=crypto.createHash('md5').update(app).digest('hex').slice(0,8);
if(!html.includes(`assets/app.js?v=${hash}"`))bad.push(`index.html must load assets/app.js?v=${hash} (run bash scripts/build.sh)`);
const secs=new Set(P.sections.map(s=>s.key)),slugs=new Set();
const slugify=t=>String(t||'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60).replace(/-+$/,'');
if(!P.items.length)bad.push('no works in projects.js');
P.items.forEach((it,i)=>{const t=it.title||`work ${i+1}`;
  if(!it.title)bad.push(`work ${i+1} has no title`);
  if(!secs.has(it.section))bad.push(`${t}: unknown section "${it.section}"`);
  if(!['video','image','pdf','link'].includes(it.kind))bad.push(`${t}: unknown kind "${it.kind}"`);
  const c=it.cover||(it.drive?`assets/covers/${it.drive}.webp`:'');
  if(!c)bad.push(`${t}: no cover`);else{need(c,t+' cover');if(/^assets\/covers\/[^/]+\.webp$/.test(c)&&!has(c.replace('covers/','covers/sm/')))warn.push(`${t}: no small cover`)}
  need(it.file,t);need(it.img,t);if(typeof it.preview==='string')need(it.preview,t+' hover preview');
  if(it.kind==='video'&&!it.file&&!it.embed&&!it.vimeo&&!it.drive)bad.push(`${t}: no video`);
  (it.episodes||[]).forEach(e=>need(e.file,t));(it.gallery||[]).forEach(g=>{need(g.src,t);need(g.src.replace(/\/([^/]+)$/,'/t/$1'),t+' thumb')});(it.views||[]).forEach(v=>need(v.img,t));
  let s=slugify(it.title)||'work-'+(i+1);if(slugs.has(s))s+='-'+it.section;let n=2;const b=s;while(slugs.has(s))s=b+'-'+n++;slugs.add(s);
  if(!has(`w/${s}.html`))warn.push(`${t}: no page w/${s} yet (run bash scripts/build.sh)`)});
P.clients.forEach(c=>need(c.logo,c.name));
if(P.showreel){need(P.showreel.file,'showreel');need(P.showreel.still,'showreel still')}
for(const f of ['index.html','ar.html','showreel.html','404.html']){if(!has(f)){bad.push('missing '+f);continue}
  for(const m of fs.readFileSync(f,'utf8').matchAll(/(?:src|srcset|href|poster|data-src)="(\/?assets\/[^"\s]+)|url\((\/?assets\/[^)]+)\)/g))need(m[1]||m[2],f)}
warn.forEach(w=>console.log('! '+w));bad.forEach(b=>console.error('✗ '+b));
if(bad.length){console.error(`\n${bad.length} problem(s): this version was NOT released, the live site did not change.`);process.exit(1)}
console.log(`✓ ${P.items.length} works, ${P.clients.length} clients: all good`);
