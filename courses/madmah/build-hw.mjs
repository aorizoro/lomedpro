// node courses/madmah/build-hw.mjs : puts the homework (hw/sheets.js, hw/cpp, private/) into page.html, between the HW marks.
// private/ holds the solutions of sheets that still have to be handed in. They go into the page packed (base64), and it opens them after the date in due.
// Without private/ (a clone from GitHub) the packed part that is already in page.html is kept as it is.
import fs from 'node:fs';import path from 'node:path';import{fileURLToPath}from'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url)),rd=f=>fs.readFileSync(path.join(dir,f),'utf8'),has=f=>fs.existsSync(path.join(dir,f));
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const cpp=k=>rd(has('private/cpp/'+k+'.cpp')?'private/cpp/'+k+'.cpp':'hw/cpp/'+k+'.cpp');
const pre=s=>`<pre>${esc(s.trimEnd())}</pre>`,run=s=>`<pre class="run">${s.trim().split('\n').map(l=>l[0]==='>'?`<mark>${esc(l.slice(1))}</mark>`:esc(l)).join('\n')}</pre>`;
const full=k=>pre(cpp(k).split('//---main')[0]);
const fn=(k,name)=>{const L=cpp(k).split('\n'),i=L.findIndex(l=>/^[A-Za-z]/.test(l)&&(name.startsWith('struct')?l.startsWith(name):new RegExp('[ *&]'+name+'\\(').test(l)));if(i<0)throw Error('no function '+name+' in '+k);let a=i,b=i;while(a&&L[a-1].startsWith('//'))a--;while(!/^};?$/.test(L[b]))b++;return pre(L.slice(a,b+1).join('\n'))};
// `code` becomes <code>, but not inside a ready <pre>
const T=s=>String(s||'').split(/(<pre[\s\S]*?<\/pre>)/).map((x,i)=>i%2?x:x.replace(/`([^`]+)`/g,(_,c)=>`<code>${esc(c)}</code>`)).join('');
const HW=[],LOCK={},bad=[];
const G=(t,nw,see,intro,q)=>({t:T(t),nw:T(nw),in:T(intro),see,q:q.map(([src,must,ch,p,h,sol])=>[src,must,ch,T(p),T(h),T(sol)])});
const sheet=(o,...g)=>HW.push({...o,...(o.due?{lock:1}:{}),...(o.note?{note:T(o.note)}:{}),g});
new Function('sheet','G','pre','run','full','fn',rd('hw/sheets.js'))(sheet,G,pre,run,full,fn);
if(has('private/hw-open.js'))new Function('LOCK','pre','run','full','fn',rd('private/hw-open.js'))(LOCK,pre,run,full,fn);
let page=rd('page.html');const old=/\/\*HWL\*\/([\s\S]*?)\/\*HWL end\*\//.exec(page),pack=Object.keys(LOCK).length?Object.entries(LOCK).map(([k,v])=>`HWL.${k}='${Buffer.from(JSON.stringify(Object.fromEntries(Object.entries(v).map(([a,b])=>[a,T(b)])))).toString('base64')}';`).join('\n'):old?old[1].trim():'';
const KS=['basics','ops','cond','loops','func','1','2','3','4','5','6','p','7','8','9','files'];let n=0,m=0;
for(const s of HW)for(const g of s.g){if(!KS.includes(g.see.split('.')[0]))bad.push(s.id+': see '+g.see);for(const[src,must,ch,p,h,sol]of g.q){n++;m+=must;const w=s.id+' '+src;for(const k of ch.split(' '))if(!KS.includes(k))bad.push(w+': chapter '+k);if(!h)bad.push(w+': no hint');const l=(LOCK[s.id]||{})[src];if(!sol&&Object.keys(LOCK).length&&!l)bad.push(w+': no solution');if(sol&&must&&s.due&&!s.why&&Date.now()<+new Date(s.due))bad.push(w+': an open sheet with a solution as text');if(/`/.test(T(p)+T(h)+T(sol)+T(l)))bad.push(w+': a back quote is left')}}
for(const k in LOCK)for(const a in LOCK[k])if(!HW.find(s=>s.id===k).g.some(g=>g.q.some(q=>q[0]===a)))bad.push(k+' '+a+': a locked solution with no exercise');
if(bad.length){console.log(bad.join('\n'));process.exit(1)}
const js=`/*HW*/\nconst HWL={};\n/*HWL*/\n${pack}\n/*HWL end*/\nconst HW=${JSON.stringify(HW).replace(/<\//g,'<\\/')};\n${rd('../../kit/template/hw.js')}\n/*HW end*/`,css=`/*HWC*/\n${rd('../../kit/template/hw.css')}\n/*HWC end*/`;
const put=(a,b,x)=>{const i=page.indexOf(a),j=page.indexOf(b);if(i<0||j<0)throw Error('page.html has no '+a);page=page.slice(0,i)+x+page.slice(j+b.length)};
put('/*HW*/','/*HW end*/',js);put('/*HWC*/','/*HWC end*/',css);fs.writeFileSync(path.join(dir,'page.html'),page);
console.log(HW.length+' sheets, '+n+' exercises, '+m+' to hand in');
