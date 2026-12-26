// puts the step by step solutions of courses/madmah/full/*.txt into page.html, in place of the short ones.
// run: node courses/madmah/build-full.mjs
// a file is blocks: "@ question id" and then lines. one line = one paragraph. `code`, **bold**, "- " list, "1. " list,
// "| a | b |" table (first row is the head), ``` before and after a piece of code.
// full/open/*.txt is for the questions where the student writes code. a block has parts, each starts with a line of its own:
// [w] how to build the answer, in words (shown before the code). [a] what is asked, one line = one point. [b] a hint.
// [k] the skeleton of the code. [g] what gives points: "30 text", together 100. only [w] is a must.
import fs from 'fs';
const D='courses/madmah/',esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const ltr=z=>{const t=z.replace(/\.$/,'');return`<bdi dir="ltr"${t.length<24?' style="white-space:nowrap"':''}>${t}</bdi>${t===z?'':'.'}`};
const inl=s=>s.split(/(`[^`]+`)/).map(x=>/^`/.test(x)&&x.length>2?'<code>'+esc(x.slice(1,-1)).replace(/\*\*/g,'\u0001')+'</code>':esc(x).replace(/(^|[\s(])-(\d+)(?![\d-])/g,'$1<bdi dir="ltr">−$2</bdi>').replace(/[A-Za-z_]\w*(?:\[[^\[\]]*(?:\[[^\]]*\])?\])+/g,ltr).replace(/(?<![\w&.])[\w.]+(?: *[+*×=] *[\w.]+)+/g,ltr).replace(/(?<![\w&.=+*] ?)\d+(?: \d+)+(?![\w.]| ?[=+*])/g,ltr)).join('').replace(/\*\*([\s\S]+?)\*\*/g,'<b>$1</b>').replace(/\u0001/g,'**');
// the columns of a table that has only digits and single letters after its first cell are read from left to right
const table=L=>{const R=L.map(l=>l.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim())),strip=R.length===2||R.length===3?R[0].length>5:false,cell=(c,t)=>`<${t}>${inl(c)}</${t}>`;
 if(R.some(r=>r.length!==R[0].length))throw new Error('table with uneven rows: '+L[0]);
 return strip?`<div class="scroll"><table dir="ltr"><tbody>${R.map(r=>`<tr>${r.map((c,i)=>cell(c,i?'td':'th')).join('')}</tr>`).join('')}</tbody></table></div>`:`<div class="scroll"><table><thead><tr>${R[0].map(c=>cell(c,'th')).join('')}</tr></thead><tbody>${R.slice(1).map(r=>`<tr>${r.map(c=>cell(c,'td')).join('')}</tr>`).join('')}</tbody></table></div>`};
const md=t=>{const o=[],L=t.split('\n');for(let k=0;k<L.length;){const l=L[k].trim();
 if(!l){k++;continue}
 if(l==='```'){const u=[];for(k++;L[k].trim()!=='```';k++)u.push(L[k]);k++;o.push('<pre>'+esc(u.join('\n'))+'</pre>')}
 else if(l[0]==='|'){const u=[];while(k<L.length&&L[k].trim()[0]==='|')u.push(L[k++]);o.push(table(u))}
 else if(/^(- |\d+\. )/.test(l)){const n=l[0]!=='-',u=[],re=n?/^\d+\. /:/^- /;while(k<L.length&&re.test(L[k].trim()))u.push('<li>'+inl(L[k++].trim().replace(re,''))+'</li>');o.push(n?`<ol>${u.join('')}</ol>`:`<ul>${u.join('')}</ul>`)}
 else{o.push('<p>'+inl(l)+'</p>');k++}}return o.join('')};
let s=fs.readFileSync(D+'page.html','utf8');const A='/*FULL*/',B='/*END FULL*/',F={};
for(const f of fs.readdirSync(D+'full').filter(f=>f.endsWith('.txt')).sort())for(const b of fs.readFileSync(D+'full/'+f,'utf8').trim().split(/\n?^@ /m).slice(1)){const n=b.indexOf('\n'),id=b.slice(0,n).trim();if(F[id])throw new Error('twice: '+id);F[id]=md(b.slice(n+1).trim())}
const H={},W={};
for(const f of fs.readdirSync(D+'full/open').filter(f=>f.endsWith('.txt')).sort())for(const b of fs.readFileSync(D+'full/open/'+f,'utf8').trim().split(/\n?^@ /m).slice(1)){const n=b.indexOf('\n'),id=b.slice(0,n).trim(),P={};if(W[id])throw new Error('twice: '+id);
 const parts=b.slice(n+1).split(/^\[([abkgw])\]\n/m);for(let i=1;i<parts.length;i+=2)P[parts[i]]=parts[i+1].replace(/\s+$/,'');
 if(!P.w)throw new Error('no [w]: '+id);W[id]=md(P.w);const h={};
 if(P.a)h.a=P.a.split('\n').map(inl);if(P.b)h.b=inl(P.b);if(P.k)h.k=P.k;
 if(P.g){h.g=P.g.split('\n').map(l=>{const m=l.match(/^(\d+) (.+)$/);return[+m[1],inl(m[2])]});if(h.g.reduce((x,y)=>x+y[0],0)!==100)throw new Error('points: '+id)}
 if(Object.keys(h).length)H[id]=h}
const js=o=>JSON.stringify(o).replace(/<\//g,'<\\/').replace(/","/g,'",\n"');
const code=`${A}\n// step by step solutions, written by build-full.mjs from full/*.txt\n{const FS=${JSON.stringify(F).replace(/<\//g,'<\\/').replace(/","/g,'",\n"')};for(const[k,v]of Object.entries(FS)){const q=XQ.find(x=>x.id===k)||FR.B.find(x=>x.id===k);if(!q)throw new Error('full: '+k);q.s=v}\nconst OW=${js(W)},OH=${js(H)};for(const[k,v]of Object.entries(OW)){const q=XQ.find(x=>x.id===k);if(!q||!q.sol)throw new Error('open: '+k);q.how=v}for(const[k,v]of Object.entries(OH)){if(HELP[k])throw new Error('help twice: '+k);HELP[k]=v}}\n${B}`;
const a=s.indexOf(A),b=s.indexOf(B);
if(a>=0)s=s.slice(0,a)+code+s.slice(b+B.length);else{const at=s.indexOf("const REAL=[['");if(at<0)throw new Error('no place');s=s.slice(0,at)+code+'\n'+s.slice(at)}
fs.writeFileSync(D+'page.html',s);console.log('full solutions:',Object.keys(F).length,'how to build:',Object.keys(W).length);
