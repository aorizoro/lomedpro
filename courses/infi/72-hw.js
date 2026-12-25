// homework of infi: how the sheets are written here. a sheet is one text:
//   ## group / nw: what is new / in: short intro / see: chapter.idea / p: common instruction
//   @ source ¦ chapters ¦ text ¦ hint ¦ solution     (a new line = a new paragraph)
// lim[n] is n to infinity, lim[x,0] is x to 0. must: what had to be handed in, '*' = the whole exercise.
COURSE.hws=(o,must,text)=>{const br=x=>x.replace(/(^|[^t\\])\(([^(),\\{}]{1,13})\)/g,(z,a,b)=>/[-+]/.test(b)&&!/left$|right$/.test(a)?`${a}{(${b})}`:z).replace(/(\)\}(?:\^(?:\w|\{[^}]*\}))?)(?=\{\()/g,'$1\\allowbreak '),L=s=>s.trim().replace(/=\$ \*\*\$([^$]+)\$\*\*/g,'=\\gn{$1}$').replace(/\$([^$]+)\$/g,(z,x)=>'$'+br(x)+'$').replace(/lim\[(\w),([^\]]+)\]/g,'\\displaystyle\\lim_{$1\\to $2}').replace(/lim\[(\w)\]/g,'\\displaystyle\\lim_{$1\\to\\infty}').replace(/([א-ת])-(?=[\d$(])/g,'$1־'),one=s=>L(s).split('\n').map(l=>l.replace(/^((?:\d+\. |- )?)\$([^$]+)\$(\.?)$/,(z,a,x,b)=>/\\displaystyle/.test(x)?z:`${a}$\\displaystyle ${x}$${b}`)).join('\n'),g=[];let k=null;
const M=src=>{const[,n,r]=/^(\d+) ?(.*)$/.exec(src),v=must[n];return v&&(v==='*'||v.split(' ').includes(r))?1:0};
for(const l of text.split('\n')){const h=/^(nw|in|see|p): ?(.*)$/.exec(l);if(l.startsWith('## ')){g.push({t:l.slice(3).trim(),q:[]});k=null}else if(l.startsWith('@ ')){g[g.length-1].q.push(l.slice(2));k='q'}else if(h){g[g.length-1][k=h[1]]=h[2]}else if(k){const G=g[g.length-1];if(k==='q')G.q[G.q.length-1]+='\n'+l;else G[k]+='\n'+l}}
HW.push({...o,g:g.map(G=>({t:L(G.t),nw:L(G.nw||''),in:one(G.in||''),see:(G.see||'').trim(),...(G.p?{p:L(G.p)}:{}),q:G.q.map(s=>{const[a,c,p,h,z]=s.split('¦').map(x=>x.trim());return[a.replace(/^(\d+) (?=[א-ת])/,'$1').replace(/^(\d+) (\d+)$/,'$1 ($2)'),M(a),c,one(p),one(h||''),z?one(z):undefined]})}))})};

COURSE.hwNote='השאלות הן מדפי התרגיל של הקורס (נתנאל אלטשולר). ההקדמות, הרמזים והפתרונות נכתבו כאן מחדש ונבדקו בחישוב, ואינם פתרון רשמי.';
