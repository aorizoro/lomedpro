// node hwlock.mjs <course folder> : solutions of homework that still has to be handed in never go to GitHub as text.
// Two ways to write them, both in private/ (git ignores it):
//   private/hw-open.js      HWO.t4={'3א':'…solution…'}
//   private/hw4.src.js      a whole sheet in the text form of COURSE.hws (see courses/infi/72-hw.js). It is copied to 76-hw4.js without the locked solutions
// The locked ones are packed into 78-hw-lock.js, and the page opens them by itself after the date in due.
import fs from 'node:fs';import path from 'node:path';
const dir=path.resolve(process.argv[2]||'.'),priv=path.join(dir,'private'),R=String.raw,HWO={},HW=[],COURSE={},A=['R','COURSE','CH','Q','FIG','EXAMS','SRC','MOCK','SHEET','HW','HWL'];
const run=t=>new Function(...A,t)(R,COURSE,[],[],{},{},{},[],[],HW,{});
for(const f of fs.readdirSync(dir).filter(f=>/^(course|\d+-hw)\.js$/.test(f)))try{run(fs.readFileSync(path.join(dir,f),'utf8'))}catch(e){}HW.length=0;
const open=path.join(priv,'hw-open.js');if(fs.existsSync(open))new Function('HWO','R','$',fs.readFileSync(open,'utf8'))(HWO,R,COURSE.$||{});
if(COURSE.hws){const make=COURSE.hws;for(const f of fs.readdirSync(priv).filter(f=>/^hw\d+\.src\.js$/.test(f)).sort()){let out='';COURSE.hws=(o,must,text)=>{HW.length=0;make(o,must,text);const s=HW[0],n=new Set(o.due&&Date.now()<+new Date(o.due)?s.g.flatMap(g=>g.q).filter(q=>q[1]&&q[5]).map(q=>q[0]):[]);
if(n.size)HWO[o.id]=Object.fromEntries(s.g.flatMap(g=>g.q).filter(q=>n.has(q[0])).map(q=>[q[0],q[5]]));
const all=s.g.flatMap(g=>g.q);let k=0;const t=text.split(/\n(?=@ |## )/).map(b=>{if(!b.trim().startsWith('@ '))return b;const q=all[k++];return n.has(q[0])?b.split('¦').slice(0,4).join('¦').trimEnd():b}).join('\n');
out+=`COURSE.hws(${JSON.stringify(o)},${JSON.stringify(must)},R\`${t}\`);\n`};run(fs.readFileSync(path.join(priv,f),'utf8'));const num=/\d+/.exec(f)[0];fs.writeFileSync(path.join(dir,`76-hw${num}.js`),'// written by hwlock.mjs\n'+out)}}
const o=['// packed by hwlock.mjs: solutions that open after the date the sheet has to be handed in'];
for(const k in HWO)o.push(`HWL.${k}='${Buffer.from(JSON.stringify(HWO[k]),'utf8').toString('base64')}';`);
fs.writeFileSync(path.join(dir,'78-hw-lock.js'),o.join('\n')+'\n');console.log(Object.entries(HWO).map(([k,v])=>k+': '+Object.keys(v).length+' solutions locked').join(', '));
