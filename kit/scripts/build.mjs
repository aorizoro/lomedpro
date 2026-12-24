// node build.mjs <course folder> : joins the course data with the template into <course folder>/index.html
// Data files are every *.js in the folder: course.js first, then by name. Formulas are checked when katex is
// installed there (npm i katex@0.16.9 --no-save).
import fs from 'node:fs';import path from 'node:path';import{createRequire}from'node:module';import{fileURLToPath}from'node:url';
const dir=path.resolve(process.argv[2]||'.'),tpl=path.join(path.dirname(fileURLToPath(import.meta.url)),'../template');
const own=f=>fs.existsSync(path.join(dir,'template',f))?path.join(dir,'template',f):path.join(tpl,f); // a course may override a template file
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort((a,b)=>(b==='course.js')-(a==='course.js')||a.localeCompare(b));
const HEAD='const R=String.raw,COURSE={},CH=[],Q=[],FIG={},EXAMS={},SRC={},MOCK=[],SHEET=[];';
const data=HEAD+'\n'+files.map(f=>`{ // ${f}\n${fs.readFileSync(path.join(dir,f),'utf8').trim()}\n}`).join('\n');
let D;try{D=new Function(data+'\nreturn{COURSE,CH,Q,FIG,EXAMS,SRC,MOCK,SHEET}')()}catch(e){for(const f of files)try{new Function(HEAD+fs.readFileSync(path.join(dir,f),'utf8'))}catch(x){console.error('syntax error in',f+':',x.message)}console.error(e.message);process.exit(1)}
const bad=[],warn=[],err=m=>bad.push(m),{COURSE,CH,Q,FIG,EXAMS,SRC,MOCK}=D;
for(const k of['id','title','short','groups','search'])if(!COURSE[k])err('COURSE.'+k+' is missing');
const ks=CH.map(c=>c.k),inG=(COURSE.groups||[]).flatMap(g=>g.ch),RES=['when','home','start','tests','exam','drill','wrong','cards','traps','sheet','track','plan','fast'];
const dup=a=>a.filter((x,i)=>a.indexOf(x)!==i);
for(const k of dup(ks))err('chapter twice: '+k);for(const k of ks){if(!/^[a-z][a-z0-9]*$/.test(k)||RES.includes(k))err('bad chapter key: '+k);if(!inG.includes(k))err('chapter not in COURSE.groups: '+k)}
for(const k of inG)if(!ks.includes(k))err('COURSE.groups names a chapter that does not exist: '+k);
const quiz=(q,w)=>{if(!q.p)err(w+': no question text');if(q.o){if(!(q.i>=0&&q.i<q.o.length))err(w+': i does not point at an option');if(dup(q.o).length)err(w+': two equal options')}else if(q.a===undefined&&!q.sol)err(w+': needs o+i, a, or sol');if(q.fig&&!FIG[q.fig])err(w+': no figure '+q.fig);
 if(q.sol){if(!['off','calc','me'].includes(q.ver))err(w+': ver must be off, calc or me');if(q.help&&q.help.g){const s=q.help.g.reduce((a,x)=>a+x[0],0);if(s!==100)err(w+': help.g sums to '+s)}if(!q.help)warn.push(w+': no help buttons')}};
for(const c of CH){if(!c.ideas||!c.ideas.length){err(c.k+': no ideas');continue}for(const i of dup(c.ideas.map(x=>x.id)))err(c.k+': idea id twice: '+i);
 for(const x of c.ideas){const w=c.k+'.'+x.id;for(const f of['id','t','say','now'])if(!x[f])err(w+': no '+f);if(x.fig&&!FIG[x.fig])err(w+': no figure '+x.fig);if(!x.fig)warn.push(w+': no figure');if(!x.write)warn.push(w+': no "how to write it"');if(x.ask)quiz(x.ask,w+'.ask')}
 if(c.check)quiz(c.check,c.k+'.check');else warn.push(c.k+': no check question');for(const[s]of c.src||[])if(!SRC[s])err(c.k+': no source '+s);for(const d of[].concat(c.demo||[])){if(d.fig&&!FIG[d.fig])err(c.k+': demo figure '+d.fig)}
 for(const t of c.traps||[])for(const f of['h','bad','good','why'])if(!t[f])err(c.k+': a trap has no '+f)}
for(const i of dup(Q.map(q=>q.id)))err('question id twice: '+i);
for(const q of Q){quiz(q,'Q '+q.id);if(!q.t)err('Q '+q.id+': no title t');if(!q.T||!q.T.length)err('Q '+q.id+': no chapters T');for(const k of q.T||[])if(!ks.includes(k))err('Q '+q.id+': no chapter '+k);if(q.e&&!EXAMS[q.e])err('Q '+q.id+': no exam '+q.e);if(q.src&&!SRC[q.src])err('Q '+q.id+': no source '+q.src);if(q.e&&!q.r)err('Q '+q.id+': r (which question in the exam) is missing')}
for(const m of MOCK){if(!/^[a-z0-9]+$/.test(m.id))err('bad mock id '+m.id);for(const[g,p]of m.q){const G=[].concat(g);if([].concat(p).length!==G.length)err('mock '+m.id+': points do not match '+G);for(const q of G)if(!Q.some(z=>z.id===q))err('mock '+m.id+': no question '+q)}}
// [[s:id]] marks and q.fs must name a formula of COURSE.fs, #links must lead somewhere
{const F=COURSE.fs||{},w2=(v,w)=>{if(typeof v==='string'){for(const m of v.matchAll(/\[\[([^\]]*)\]\]/g)){if(m[1]==='x')continue;if(!m[1].startsWith('s:'))err(w+': bad mark '+m[0]);else for(const k of m[1].slice(2).split(','))if(!F[k])err(w+': no formula '+k)}}else if(v&&typeof v==='object')for(const k in v)w2(v[k],w+'.'+(v[k]&&v[k].id||k))};w2(CH,'CH');w2(Q,'Q');w2(COURSE,'COURSE');for(const q of Q)for(const k of(q.fs||'').split(' ').filter(Boolean))if(!F[k])err('Q '+q.id+': no formula '+k);
for(const n of['when','thm','cex'])for(const x of COURSE[n]||[])if(!ks.includes(x.ch))err('COURSE.'+n+': no chapter '+x.ch)}
// the summaries an explanation names must exist
{const FL=COURSE.files||{},ok=(z,w)=>{for(const c of(z||'').split(' ').filter(Boolean))if(!FL[c]||!(COURSE.by||{})[c[0]])err(w+': no file '+c)};let nz=0;for(const c of CH){for(const x of c.ideas){ok(x.zs,c.k+'.'+x.id);if(x.zero)nz++;else if(COURSE.files&&c.k!=='base')warn.push(c.k+'.'+x.id+': no from-zero explanation')}for(const t of[...c.traps||[],...c.drills||[]])ok(t.src,c.k)}for(const[k,a]of Object.entries(COURSE.read||{})){if(!ks.includes(k))err('COURSE.read: no chapter '+k);for(const[c]of a)ok(c,'read.'+k)}for(const[,a]of COURSE.du||[])for(const[f,m]of a)if(m&&!COURSE.fs[m])err('COURSE.du: no formula '+m);console.log(nz,'from-zero explanations')}
// every formula must parse
let katex=null;for(const b of[dir,process.cwd()])try{katex=createRequire(path.join(b,'x.js'))('katex');break}catch(e){}
if(katex){const mac={};for(const m of['bl','tl','gn','pu','pk','rd','og','yl'])mac['\\'+m]='#1';let n=0;const walk=(v,w)=>{if(typeof v==='string'){const one=(x,d)=>{n++;try{katex.renderToString(x.replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/&amp;/g,'&'),{displayMode:d,macros:{...mac},strict:false})}catch(e){err(w+': formula '+x.slice(0,60)+' : '+e.message.slice(0,90))}};const r=v.replace(/\$\$([\s\S]+?)\$\$/g,(_,x)=>(one(x,true),'')).replace(/\$([^$\n]+?)\$/g,(_,x)=>(one(x,false),''));if(r.includes('$'))err(w+': a $ without a pair: '+v.slice(0,60))}else if(v&&typeof v==='object')for(const k in v)walk(v[k],w+(Array.isArray(v)?'['+k+']':'.'+(v.id&&k!=='id'?v.id+'.':'')+k))};
 for(const n2 of['COURSE','CH','Q','SHEET'])walk(D[n2],n2);for(const[,a]of COURSE.du||[])for(const[f,,e]of a){walk('$'+f+'$','du');walk('$'+e+'$','du')}console.log(n,'formulas checked')}else warn.push('katex is not installed, so formulas were not checked');
const E=new Set(Q.filter(q=>q.e).map(q=>q.e)).size;
console.log(`${CH.length} chapters, ${CH.reduce((a,c)=>a+(c.ideas||[]).length,0)} ideas, ${Object.keys(FIG).length} figures, ${Q.length} questions (${Q.filter(q=>q.e).length} real, from ${E} exams), ${MOCK.length} mock exams`);
for(const c of CH)console.log('  '+c.k.padEnd(12),'ideas',(c.ideas||[]).length,'| exams',new Set(Q.filter(q=>q.e&&q.T.includes(c.k)).map(q=>q.e)).size+'/'+E,'| questions',Q.filter(q=>q.T.includes(c.k)).length,'| traps',(c.traps||[]).length,'| cards',(c.cards||[]).length);
warn.slice(0,25).forEach(w=>console.log('note:',w));if(warn.length>25)console.log('note: and',warn.length-25,'more');
if(bad.length){bad.forEach(b=>console.error('ERROR',b));process.exit(1)}
const put={WHEN:COURSE.when?'<a href="#when">מתי מה</a>':'',ID:COURSE.id,TITLE:COURSE.title,SEARCH:COURSE.search.replace(/"/g,'&quot;'),STYLE:fs.readFileSync(own('style.css'),'utf8')+(fs.existsSync(path.join(dir,'theme.css'))?'\n'+fs.readFileSync(path.join(dir,'theme.css'),'utf8'):''),FONTS:COURSE.fonts||'Assistant:wght@400;600;700&family=Rubik:wght@600;800',DATA:data.replace(/<\/script/gi,'<\\/script'),ENGINE:fs.readFileSync(own('engine.js'),'utf8')};
fs.writeFileSync(path.join(dir,'index.html'),fs.readFileSync(own('shell.html'),'utf8').replace(/\{\{(\w+)\}\}/g,(m,k)=>put[k]??m));console.log('built',path.join(dir,'index.html'));
