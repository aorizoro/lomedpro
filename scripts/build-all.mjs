// builds the whole site into dist/: every folder in courses/, the front page, fonts and KaTeX. nothing is loaded from other sites.
import fs from 'node:fs';import path from 'node:path';import{execFileSync}from'node:child_process';import{createHash}from'node:crypto';import makeFront from './front.mjs';
const R=path.resolve(import.meta.dirname,'..'),D=R+'/dist',NM=R+'/node_modules',V='/v';
const rd=f=>fs.readFileSync(f,'utf8'),wr=(f,s)=>{fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s)},cp=(a,b)=>{fs.mkdirSync(path.dirname(b),{recursive:true});fs.copyFileSync(a,b)};
fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D);
// fonts: only Hebrew and Latin, only the weights the pages use
const F=[['assistant','Assistant',[400,600,700]],['rubik','Rubik',[600,800]],['frank-ruhl-libre','Frank Ruhl Libre',[700]],['jetbrains-mono','JetBrains Mono',[400,700]],['secular-one','Secular One',[400]]];
const UR={hebrew:'U+0307-0308,U+0590-05FF,U+200C-2010,U+20AA,U+25CC,U+FB1D-FB4F',latin:'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-200B,U+2011-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'};
let css='';for(const[p,n,ws]of F)for(const w of ws)for(const s of['hebrew','latin']){const f=`${p}-${s}-${w}-normal.woff2`,a=`${NM}/@fontsource/${p}/files/${f}`;if(!fs.existsSync(a))continue;cp(a,`${D}${V}/f/${f}`);css+=`@font-face{font-family:"${n}";font-weight:${w};font-display:swap;src:url(${V}/f/${f}) format("woff2");unicode-range:${UR[s]}}\n`}
wr(D+V+'/fonts.css',css);
const kx=NM+'/katex/dist';cp(kx+'/katex.min.js',D+V+'/katex/katex.min.js');wr(D+V+'/katex/katex.min.css',rd(kx+'/katex.min.css').replace(/,url\([^)]*\.(?:woff|ttf)\) format\("(?:woff|truetype)"\)/g,''));for(const f of fs.readdirSync(kx+'/fonts'))if(f.endsWith('.woff2'))cp(kx+'/fonts/'+f,D+V+'/katex/fonts/'+f);
cp(NM+'/qrcode-generator/dist/qrcode.js',D+V+'/qr.js');cp(NM+'/JSCPP/dist/JSCPP.es5.min.js',D+V+'/jscpp.js');cp(R+'/site/sync.js',D+V+'/sync.js');cp(R+'/site/keep.js',D+V+'/keep.js');cp(R+'/site/sw.js',D+'/sw.js');
const tag=createHash('sha256').update(rd(R+'/site/sync.js')+rd(R+'/site/keep.js')+css).digest('hex').slice(0,8);
// links to Google Fonts and the CDN become our own copies
const local=h=>h.replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/g,`<link rel="stylesheet" href="${V}/fonts.css?${tag}">`).replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/katex@[\d.]+\/dist\//g,V+'/katex/')
 .replace(/'https:\/\/cdn\.jsdelivr\.net\/npm\/JSCPP@[^']*'/g,`location.origin+'${V}/jscpp.js'`)
 // on the site the devices are connected from the front page
 .replace('ההתקדמות נשמרת בחשבון שלך ומופיעה בכל המכשירים.','ההתקדמות נשמרת, גם למכשירים שחיברת.').replace('למעבר למכשיר אחר: מעתיקים גיבוי ומדביקים שם.','מכשיר נוסף? <a href="/#devices">מחברים פעם אחת</a>.');
const kept=h=>{if(!h.includes('</head>'))throw new Error('no </head>');return h.replace('</head>',`<script src="${V}/keep.js?${tag}" defer></script></head>`)};
const list=[];
for(const id of fs.readdirSync(R+'/courses').sort()){const dir=`${R}/courses/${id}`,mf=dir+'/course.json';if(id[0]==='_'||!fs.existsSync(mf))continue;
const m=JSON.parse(rd(mf));if(m.id!==id||!/^[a-z0-9-]{2,40}$/.test(id))throw new Error(`courses/${id}: "id" in course.json must be the folder name`);
let h;if(fs.existsSync(dir+'/page.html'))h=rd(dir+'/page.html');else{execFileSync('node',[R+'/kit/scripts/guard.mjs',dir],{stdio:'inherit'});execFileSync('node',[R+'/kit/scripts/build.mjs',dir],{stdio:'inherit'});h=rd(dir+'/index.html')}
const k=m.key||(/id:\s*'([\w-]+)'/.exec(rd(dir+'/course.js'))||[])[1]+'-v1';if(!k||k.startsWith('undefined'))throw new Error(id+': no storage key');
h=local(h).replace('<meta charset="utf-8">',`<meta charset="utf-8"><script src="${V}/sync.js?${tag}" data-c="${id}" data-k="${k}"></script>`);
wr(`${D}/${id}/index.html`,kept(h));list.push({...m,key:k});console.log(id,(h.length/1024|0)+' KB')}
const{front,build}=makeFront(R,list);wr(D+'/index.html',kept(local(front)));wr(D+'/build/index.html',kept(local(build)));
for(const f of['404.html','numbers.html'])if(fs.existsSync(R+'/site/'+f))wr(D+'/'+f,local(rd(R+'/site/'+f)));
// a page can load and send only to this site itself. even a mistake in a course file cannot send anything out
wr(D+'/_headers',`/*
  Content-Security-Policy: default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; worker-src 'self' blob:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Alt-Svc: clear
/sw.js
  Cache-Control: no-cache
/v/f/*
  Cache-Control: public, max-age=31536000, immutable
/v/katex/*
  Cache-Control: public, max-age=2592000
`);
console.log(list.length,'courses');
