// node scripts/build-all.mjs            -> dist/  : what Cloudflare publishes
// node scripts/build-all.mjs --pages    -> pages/ : what GitHub Pages publishes (the pages there talk to the server on Cloudflare)
// node scripts/build-all.mjs --moved    -> dist/  : only "we moved" pages that send people to GitHub. the server itself stays
// builds the whole site into dist/: every folder in courses/, the front page, fonts and KaTeX. nothing is loaded from other sites.
import fs from 'node:fs';import path from 'node:path';import{execFileSync}from'node:child_process';import{createHash}from'node:crypto';import makeFront from './front.mjs';
const R=path.resolve(import.meta.dirname,'..'),GH=process.argv.includes('--pages'),W=JSON.parse(fs.readFileSync(R+'/site/where.json','utf8')),PG=process.env.LP_PAGES||W.pages,SV=process.env.LP_SERVER||W.server,BG=process.env.LP_BRIDGE||W.bridge,D=R+(GH?'/pages':'/dist'),NM=R+'/node_modules',V='/v';
const rd=f=>fs.readFileSync(f,'utf8'),wr=(f,s)=>{fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s)},cp=(a,b)=>{fs.mkdirSync(path.dirname(b),{recursive:true});fs.copyFileSync(a,b)};
fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D);
if(process.argv.includes('--moved')){const h=rd(R+'/site/moved.html').replaceAll('/*PAGES*/',PG);
for(const p of['index.html','404.html','build/index.html','numbers.html',...fs.readdirSync(R+'/courses').filter(d=>fs.existsSync(`${R}/courses/${d}/course.json`)).map(d=>d+'/index.html')])wr(D+'/'+p,h);
cp(R+'/site/sw-off.js',D+'/sw.js');wr(D+'/_headers',`/*\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: DENY\n  Cache-Control: no-cache\n`);console.log('moved pages, to',PG);process.exit()}
// fonts: only Hebrew and Latin, only the weights the pages use
const F=[['assistant','Assistant',[400,600,700]],['rubik','Rubik',[600,800]],['frank-ruhl-libre','Frank Ruhl Libre',[700]],['jetbrains-mono','JetBrains Mono',[400,700]],['secular-one','Secular One',[400]]];
const UR={hebrew:'U+0307-0308,U+0590-05FF,U+200C-2010,U+20AA,U+25CC,U+FB1D-FB4F',latin:'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-200B,U+2011-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'};
let css='';for(const[p,n,ws]of F)for(const w of ws)for(const s of['hebrew','latin']){const f=`${p}-${s}-${w}-normal.woff2`,a=`${NM}/@fontsource/${p}/files/${f}`;if(!fs.existsSync(a))continue;cp(a,`${D}${V}/f/${f}`);css+=`@font-face{font-family:"${n}";font-weight:${w};font-display:swap;src:url(${V}/f/${f}) format("woff2");unicode-range:${UR[s]}}\n`}
wr(D+V+'/fonts.css',css);
const kx=NM+'/katex/dist';cp(kx+'/katex.min.js',D+V+'/katex/katex.min.js');wr(D+V+'/katex/katex.min.css',rd(kx+'/katex.min.css').replace(/,url\([^)]*\.(?:woff|ttf)\) format\("(?:woff|truetype)"\)/g,''));for(const f of fs.readdirSync(kx+'/fonts'))if(f.endsWith('.woff2'))cp(kx+'/fonts/'+f,D+V+'/katex/fonts/'+f);
cp(NM+'/qrcode-generator/dist/qrcode.js',D+V+'/qr.js');cp(NM+'/JSCPP/dist/JSCPP.es5.min.js',D+V+'/jscpp.js');cp(R+'/site/sync.js',D+V+'/sync.js');cp(R+'/site/keep.js',D+V+'/keep.js');for(const f of['api.js','phone.js'])cp(R+'/site/'+f,D+V+'/'+f);cp(R+'/site/sw.js',D+'/sw.js');
const tag=createHash('sha256').update(rd(R+'/site/sync.js')+rd(R+'/site/keep.js')+rd(R+'/site/api.js')+rd(R+'/site/phone.js')+css).digest('hex').slice(0,8);
// links to Google Fonts and the CDN become our own copies
const local=h=>h.replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/g,`<link rel="stylesheet" href="${V}/fonts.css?${tag}">`).replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/katex@[\d.]+\/dist\//g,V+'/katex/')
 .replace(/'https:\/\/cdn\.jsdelivr\.net\/npm\/JSCPP@[^']*'/g,`location.origin+'${V}/jscpp.js'`)
 // on the site the devices are connected from the front page
 .replace('ההתקדמות נשמרת בחשבון שלך ומופיעה בכל המכשירים.','ההתקדמות נשמרת, גם למכשירים שחיברת.').replace('למעבר למכשיר אחר: מעתיקים גיבוי ומדביקים שם.','מכשיר נוסף? <a href="/#devices">מחברים פעם אחת</a>.');
// the logo: files in site/brand, and the lines in every page that point to them (tab, home screen, link preview in WhatsApp)
const SITE=GH?PG:SV,B=V+'/b',BR=fs.readdirSync(R+'/site/brand');for(const f of BR)cp(R+'/site/brand/'+f,D+B+'/'+f);
const bt=createHash('sha256').update(BR.map(f=>fs.readFileSync(R+'/site/brand/'+f,'base64')).join()).digest('hex').slice(0,8),at=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
wr(D+B+'/app.webmanifest',JSON.stringify({name:'LomedPro',short_name:'LomedPro',description:'דפי לימוד למבחנים',lang:'he',dir:'rtl',id:'/',start_url:'/',scope:'/',display:'standalone',background_color:'#ffffff',theme_color:'#1b1f3b',
 icons:[['icon-192.png',192,'any'],['icon-512.png',512,'any'],['icon-mask-512.png',512,'maskable']].map(([f,z,p])=>({src:`${B}/${f}?${bt}`,sizes:`${z}x${z}`,type:'image/png',purpose:p}))}));
const brand=(h,t,d,u)=>{if(!h.includes('</title>'))throw new Error('no </title>');return h.replaceAll(`${B}/logo.svg"`,`${B}/logo.svg?${bt}"`).replace('</title>',`</title>
<link rel="icon" href="${B}/favicon.svg?${bt}" type="image/svg+xml"><link rel="icon" href="${B}/favicon-32.png?${bt}" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="${B}/apple-touch-icon.png?${bt}"><link rel="manifest" href="${B}/app.webmanifest?${bt}"><meta name="apple-mobile-web-app-title" content="LomedPro">`+(u?`
<meta property="og:type" content="website"><meta property="og:site_name" content="LomedPro"><meta property="og:title" content="${at(t)}"><meta property="og:description" content="${at(d)}"><meta property="og:url" content="${SITE+u}"><meta property="og:image" content="${SITE+B}/share.jpg?${bt}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">`:''))};
// a page can load and send only to this site itself (and to our server). even a mistake in a course file cannot send anything out.
// on Cloudflare it is a header, and on GitHub, which has no headers, a line at the top of every page
const CSP=`default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'${GH?' '+SV+' '+BG:''}; manifest-src 'self'; worker-src 'self' blob:; base-uri 'none'; form-action 'none'`;
const top=(h,more='')=>{if(!h.includes('<meta charset="utf-8">'))throw new Error('no charset line');return h.replace('<meta charset="utf-8">',`<meta charset="utf-8">${GH?`<meta http-equiv="Content-Security-Policy" content="${CSP}">`:''}<script src="${V}/api.js?${tag}"${GH?` data-api="${SV}/api/x" data-api2="${BG}/api/x"`:''}></script>${more}${GH?`<script src="${V}/phone.js?${tag}"></script>`:''}`)};
const kept=h=>{if(!h.includes('</head>'))throw new Error('no </head>');return h.replace('</head>',`<script src="${V}/keep.js?${tag}" defer></script></head>`)};
// the numbers page shows names, and the counters hold only short keys (worker/index.js). a course made with the kit gives its names by itself
const names={},namesOf=dir=>{if(fs.existsSync(dir+'/names.json'))return JSON.parse(rd(dir+'/names.json'));
const fl=fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort((a,b)=>(b==='course.js')-(a==='course.js')||a.localeCompare(b)),{CH,Q,EXAMS}=new Function('const R=String.raw,COURSE={},CH=[],Q=[],FIG={},EXAMS={},SRC={},MOCK=[],SHEET=[],HW=[],HWL={};\n'+fl.map(f=>`{${rd(dir+'/'+f)}\n}`).join('\n')+'\nreturn{CH,Q,EXAMS}')();
return{ch:CH.map(c=>[c.k,c.t,c.ideas.map(x=>[x.id,x.t])]),q:Object.fromEntries(Q.map(q=>['x'+q.id,[q.t,q.e?`${EXAMS[q.e][0]} ${EXAMS[q.e][1]}, ${q.r}`:'בסגנון מבחן',q.T[0]]]))}};
// "under construction": what is still missing, from site/catalog.json. need = on the home view, thin = {chapter key: text} at the top of that chapter
const CAT=JSON.parse(rd(R+'/site/catalog.json')).courses,ALERT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3h4l5 15H5zM3 21h18M8.3 9h7.4M6.6 14h10.8"/></svg>';
const under=(h,m)=>{const c=CAT.find(x=>x.id===m.id)||{},wip=m.status!=='מוכן',need=Array.isArray(c.need)?c.need:[],thin=c.thin||{};if(!wip&&!need.length&&!Object.keys(thin).length)return h;if(!h.includes('<main id="app"></main>'))throw new Error(m.id+': no <main id="app">');
return h.replace('<main id="app"></main>',()=>`<style>#bld,#bldc{background:var(--yellow-t);color:var(--ink);padding:10px var(--pad);margin:0;border-bottom:1px solid var(--yellow-l,var(--line));font-size:16px;line-height:1.5}#bld[hidden],#bldc[hidden]{display:none}#bld summary{cursor:pointer;list-style:none;display:flex;gap:10px;align-items:center;min-height:28px}#bld summary::-webkit-details-marker{display:none}#bld svg,#bldc svg{width:22px;height:22px;flex:none;fill:none;stroke:var(--yellow);stroke-width:2;stroke-linejoin:round;stroke-linecap:round}#bld u{white-space:nowrap}#bld ul{margin:10px 0;padding-inline-start:20px;max-width:68ch}#bld li{margin-bottom:4px}#bld p{margin:0 0 4px}#bldc{display:flex;gap:10px;align-items:center}</style>
<details id="bld"><summary>${ALERT}<span><b>${wip?'הדף עוד בבנייה.</b> אפשר כבר ללמוד ממנו.':'הדף מוכן, ועדיין משתפר.</b>'} ${need.length?'<u>מה חסר לנו?</u>':''}</span></summary>${need.length?`<ul>${need.map(([a,b])=>`<li><b>${at(a)}.</b> ${at(b)}.</li>`).join('')}</ul>`:''}<p>יש לכם משהו מזה? ${c.folder?`<a href="https://drive.google.com/drive/folders/${c.folder}" target="_blank" rel="noopener">להעלות קובץ</a> או `:''}<a href="/#c-${c.k||m.id}">לכתוב לנו</a>.</p></details><p id="bldc" hidden>${ALERT}<span></span></p>
<main id="app"></main><script>{const T=${JSON.stringify(thin).replace(/</g,'\\u003c')},b=document.getElementById('bld'),c=document.getElementById('bldc'),f=()=>{const h=location.hash.slice(1),k=h.split('-')[0].replace(/^ch(?=\\d$)/,'').replace(/^pointers2$/,'p');b.hidden=!/^(home|start)?$/.test(h);c.hidden=!T[k];c.lastChild.innerHTML='<b>הפרק הזה עוד בבנייה.</b> '+(T[k]||'')};addEventListener('hashchange',f);f()}</script>`)};
const list=[];
for(const id of fs.readdirSync(R+'/courses').sort()){const dir=`${R}/courses/${id}`,mf=dir+'/course.json';if(id[0]==='_'||!fs.existsSync(mf))continue;
const m=JSON.parse(rd(mf));if(m.draft){console.log(id+': draft, not published');continue}if(m.id!==id||!/^[a-z0-9-]{2,40}$/.test(id))throw new Error(`courses/${id}: "id" in course.json must be the folder name`);
let h;if(fs.existsSync(dir+'/page.html'))h=rd(dir+'/page.html');else{execFileSync('node',[R+'/kit/scripts/guard.mjs',dir],{stdio:'inherit'});execFileSync('node',[R+'/kit/scripts/build.mjs',dir],{stdio:'inherit'});h=rd(dir+'/index.html')}
const k=m.key||(/id:\s*'([\w-]+)'/.exec(rd(dir+'/course.js'))||[])[1]+'-v1';if(!k||k.startsWith('undefined'))throw new Error(id+': no storage key');
h=under(h,m);
h=top(local(h),`<script src="${V}/sync.js?${tag}" data-c="${id}" data-k="${k}"></script>`);
wr(`${D}/${id}/index.html`,kept(brand(h,m.name+' למבחן, LomedPro','מסבירים כל נושא מאפס, ואז מתרגלים על שאלות ממבחנים אמיתיים.',`/${id}/`)));list.push({...m,key:k});names[id]={n:m.name,c:m.color,...namesOf(dir)};console.log(id,(h.length/1024|0)+' KB')}
wr(D+V+'/names.json',JSON.stringify(names));
const seen=(h,c)=>h.replace('</body>',`<script>lpHit('${c}')</script></body>`),{front,build,thanks}=makeFront(R,list);wr(D+'/thanks/index.html',kept(brand(top(local(thanks)),'תודות, LomedPro','האנשים שמאחורי הסיכומים, הפתרונות וההערות.','/thanks/')));wr(D+'/index.html',kept(brand(top(local(seen(front,'site'))),'LomedPro','דפי לימוד למבחנים במכון לב. מסבירים מאפס, מתרגלים על שאלות אמיתיות, וזוכרים איפה עצרתם.','/')));wr(D+'/build/index.html',kept(brand(top(local(seen(build,'build'))),'איך בונים קורס, LomedPro','בונים דף לימוד לקורס שלכם ביחד עם הקלוד שלכם. לא צריך לדעת לתכנת.','/build/')));
for(const f of['404.html','numbers.html'])if(fs.existsSync(R+'/site/'+f))wr(D+'/'+f,brand((f==='numbers.html'?top:x=>x)(local(rd(R+'/site/'+f)))));
// a page can load and send only to this site itself. even a mistake in a course file cannot send anything out
// the same repository is also on Vercel, only as the bridge: /api/x goes to the server, and anyone who opens a page there is sent to GitHub
if(GH){wr(D+'/.nojekyll','');wr(D+'/vercel.json',JSON.stringify({rewrites:[{source:'/api/x',destination:SV+'/api/x'}],redirects:[{source:'/((?!api/).*)',destination:PG+'/$1',permanent:false}]},null,1)+'\n')}
else wr(D+'/_headers',`/*
  Content-Security-Policy: ${CSP}; frame-ancestors 'none'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
/sw.js
  Cache-Control: no-cache
/v/f/*
  Cache-Control: public, max-age=31536000, immutable
/v/katex/*
  Cache-Control: public, max-age=2592000
/v/b/*
  Cache-Control: public, max-age=604800
`);
console.log(list.length,'courses');
