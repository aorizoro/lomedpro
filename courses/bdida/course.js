Object.assign(COURSE,{
 id:'bdida-lev-5787', title:'בדידה למבחן', short:'בדידה', exam:'2027-02-10', updated:'27.12.2026',
 search:'Hebrew exam-prep page for the Discrete Mathematics course at Machon Lev (120302). From zero: counting, permutations, stars and bars, binomial identities, inclusion-exclusion, recurrences, sets, relations, equivalence and order, functions, cardinalities, and the proofs asked in the exam. Real past exam questions and all the exercise sheets, each with a hint and a full checked solution.',
 // the order of the syllabus (120302), topics 1 to 7. question 1 of the exam comes last. quizzes never change the order, only the marks below
 groups:[
  {t:'קבוצות ויחסים',hue:'green',ch:['sets','rel','eq','ord']},
  {t:'פונקציות ועוצמות',hue:'orange',ch:['fun','card']},
  {t:'קומבינטוריקה',hue:'blue',ch:['count','arr','bars','binom']},
  {t:'רקורסיה, הכלה והדחה',hue:'purple',ch:['rec','solve','ie']},
  {t:'שאלה 1 במבחן',hue:'pink',ch:['proofs']}],
 marks:{until:'2027-01-05',count:'לבוחן 5.1',arr:'לבוחן 5.1',bars:'לבוחן 5.1',binom:'לבוחן 5.1',rec:'אולי לבוחן 5.1',solve:'אולי לבוחן 5.1',ie:'אולי לבוחן 5.1'},
 // counted over 24 exams, with the questions of 5775 to 5777 that were read and not taken
 freqN:24,freq:{count:14,arr:20,bars:23,binom:13,rec:15,solve:10,ie:23,sets:23,rel:20,eq:22,ord:19,fun:23,card:22,proofs:6},
 links:[['when-thm','book','כל המשפטים, עם הוכחות מלאות']],
 first:['rec','solve','count','arr','bars','ie','card','proofs'],
 firstWhy:'קודם מה שבטוח נמצא במבחן של השנה: רקורסיה, קומבינטוריקה, עוצמות ושאלת ההוכחה. אחר כך מה שחוזר הכי הרבה.',
 hwNote:'שבעת דפי האימון שבמודל, כל הסעיפים. הם לא להגשה: מה שמגישים אלה התרגילים הממוחשבים במודל (על כל הנושאים), ואת השאלות שלהם אין לנו. מי שעובר על הדפים האלה מוכן גם אליהם.<br><b>חדש: ארבעה דפי הוכחות.</b> 61 הוכחות שתמר, רכזת הקורס, נתנה במודל, משלוש רמות: קבוצות, שקילות, סדר ופונקציות. בכל אחת אפשר לבנות את ההוכחה לבד, שורה אחרי שורה.',
 info:[
  {t:'איך נראה המבחן השנה',hue:'orange',html:'<p>לפי מסמך המבנה שבמודל:</p><ul><li><b>שאלה 1:</b> הגדרה (3) והוכחת משפט (12)</li><li><b>שאלה 2:</b> רקורסיה (15)</li><li><b>שאלות 3 עד 6:</b> פתוחות, מכל נושאי הקורס (15 כל אחת)</li><li><b>שאלה 7, חובה:</b> חמישה סעיפים קצרים בקומבינטוריקה (3 כל אחד)</li><li><b>שאלה 8, חובה:</b> שלושה סעיפים קצרים בעוצמות (5 כל אחד)</li></ul><p>מתוך שאלות 1 עד 6 בוחרים 5. שלוש שעות, בלי חומר עזר.</p><p><b>מה זה אומר:</b> רקורסיה, קומבינטוריקה ועוצמות הן 45 נקודות שיודעים מראש. עליהן חוזרים הכי הרבה.</p>'},
  {t:'הבוחן',hue:'blue',html:'<p>הבוחן הקרוב הוא ב־5.1 (התאריך לא אותו דבר בכל הקבוצות, לבדוק במודל). לפי מה ששמענו הוא על קומבינטוריקה, ואולי גם רקורסיה: תרגילים 5 ו־6. הפרקים האלה מסומנים ברשימה למעלה ב"לבוחן 5.1" או ב"אולי לבוחן 5.1". הכלה והדחה היא תרגיל נפרד (7), אז כדאי לשאול את המרצה אם היא נכנסת.</p><p>הבוחן על פונקציות כבר היה. סדר הפרקים הוא לפי הסילבוס, ולא לפי הבחנים.</p><p>יש כאן שלושה תרגולים עם שעון, רק על החומר הזה: <a href="#exam-mq1">ראשון</a>, <a href="#exam-mq2">שני</a> ו<a href="#exam-mq3">שלישי</a>.</p><p>לקבוצות שונות יש תאריכים ונושאים שונים. מה שהמרצה אמר קובע.</p>'},
  {t:'מאיפה החומר',hue:'green',html:'<p>24 מבחנים: מתשע״ה עד תשפ״ו, והמבחן לדוגמה של תשפ״ז. מתשעת הישנים (תשע״ה עד תשע״ח) לקחנו רק שאלות שמוסיפות משהו. שבעת דפי האימון שבמודל. הסיכומים הרשמיים, וסיכומים של סטודנטים שמופיעים בכל פרק תחת "רוצה לקרוא עוד".</p><p>סדר הפרקים הוא הסדר של הסילבוס. את הדרך לזהות סוג שאלה וחלק מהרעיונות לציורים לקחנו מהדף של רועי. כל תשובה חושבה מחדש.</p>'}],
 sheetNote:'במבחן אין דף נוסחאות ואין חומר עזר. את כל מה שכתוב כאן צריך לזכור.'
});
// ---- small writing helpers for this course. used by the other files as COURSE.$ ----
// a formula in short writing: C(12,5), A∪B ⊆ C, 3,628,800  ->  latex
const SY={'∈':'\\in ','∉':'\\notin ','⊆':'\\subseteq ','⊈':'\\nsubseteq ','⊇':'\\supseteq ','⊂':'\\subset ','∪':'\\cup ','∩':'\\cap ','⋃':'\\bigcup ','⋂':'\\bigcap ','∅':'\\varnothing ','∀':'\\forall ','∃':'\\exists ','≤':'\\le ','≥':'\\ge ','≠':'\\ne ','→':'\\to ','⇒':'\\Rightarrow ','⇐':'\\Leftarrow ','⇔':'\\Leftrightarrow ','∘':'\\circ ','×':'\\times ','·':'\\cdot ','…':'\\ldots ','ℵ':'\\aleph ','ℕ':'\\mathbb N ','ℤ':'\\mathbb Z ','ℚ':'\\mathbb Q ','ℝ':'\\mathbb R ','ℂ':'\\mathbb C ','∞':'\\infty ','∼':'\\sim ','△':'\\mathbin{\\triangle} ','≈':'\\approx ','±':'\\pm ','π':'\\pi ','−':'-','φ':'\\varphi '};
// a long formula may break after a comma, but not inside a short group such as (2,3) or \{1,2\}
const brk=s=>{const st=[],end=[];[...s].forEach((c,k)=>{if('([{'.includes(c))st.push(k);else if(')]}'.includes(c)&&st.length)end.push([st.pop(),k])});return[...s].map((c,k)=>{if(c!==','||s[k-1]==='{'&&s[k+1]==='}'||s[k+1]==='}')return c;const g=end.filter(([a,b])=>a<k&&k<b).sort((x,y)=>(x[1]-x[0])-(y[1]-y[0]))[0];return g&&g[1]-g[0]<12?c:',\\allowbreak '}).join('')};
const tex=s=>{s=s.replace(/C\(([^(),]+),([^(),]+)\)/g,'\\binom{$1}{$2}').replace(/(\d),(?=\d{3}(?!\d))/g,'$1{,}').replace(/(\{,\}\d{3}),(?=\d{3}(?!\d))/g,'$1{,}').replace(/(\{,\}\d{3}),(?=\d{3}(?!\d))/g,'$1{,}');if(s.length>26)s=brk(s);return s.replace(/[∈∉⊆⊈⊇⊂∪∩⋃⋂∅∀∃≤≥≠→⇒⇐⇔∘×·…ℵℕℤℚℝℂ∞∼△≈±π−φ]/g,c=>SY[c]).replace(/</g,'&lt;').replace(/>/g,'&gt;').trim()};
const HUE={b:'blue',o:'orange',g:'green',p:'purple',k:'pink',r:'red',t:'teal'};
// a minus or a sum next to Hebrew jumps to its other side, so it gets a small left-to-right box
const neg=h=>String(h).split(/(<svg[\s\S]*?<\/svg>|<bdi[\s\S]*?<\/bdi>|\$\$[^$]*\$\$|\$[^$]*\$|<[^>]*>)/).map((x,k)=>k%2?x:x.replace(/(^|[\s(=,:])[-−](\d+(?:\.\d+)?)(?![\d-])/g,'$1<bdi dir="ltr">−$2</bdi>').replace(/(^|[^\w.>−])(\d+(?:\.\d+)?(?:\s*[+×·=]\s*\d+(?:\.\d+)?)+)/g,'$1<bdi dir="ltr">$2</bdi>')).join('');
// one line: **bold**, [b:colour], $short formula$
const i=s=>neg(s.replace(/\$\$?([^$]+)\$\$?/g,(m,x)=>m.startsWith('$$')?'$$'+tex(x)+'$$':'$'+tex(x)+'$').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\[([bogpkrt]):((?:[^\[\]]|\[[^\]]*\])+)\]/g,(_,h,x)=>`<b class="c-${HUE[h]}">${x}</b>`).replace(/([א-ת])-(?=[\d$A-Za-z(])/g,'$1־'));
// a block: paragraphs, "- " lists, "1. " lists, "> " key line, "| a | b |" tables (first row is the head)
const m=s=>{const o=[],L=s.trim().split('\n');for(let k=0;k<L.length;){const l=L[k].trim();
 if(l.startsWith('|')){const T=[];while(k<L.length&&L[k].trim().startsWith('|'))T.push(L[k++].trim().replace(/^\||\|$/g,'').split('|').map(c=>i(c.trim())));o.push(tt(T[0],T.slice(1)))}
 else if(/^(- |\d+\. )/.test(l)){const n=!l.startsWith('- '),T=[];while(k<L.length&&(n?/^\d+\. /:/^- /).test(L[k].trim()))T.push('<li>'+i(L[k++].trim().replace(/^(- |\d+\. )/,''))+'</li>');o.push(n?`<ol>${T.join('')}</ol>`:`<ul>${T.join('')}</ul>`)}
 else if(l.startsWith('> ')){o.push('<p class="know">'+i(l.slice(2))+'</p>');k++}
 else if(l.startsWith('<')){o.push(i(l));k++}
 else{if(l){const f=/^\$([^$]+)\$(\.?)$/.exec(l);o.push('<p>'+(f&&/frac|sum/.test(f[1])?i('$\\displaystyle '+f[1]+'$')+f[2]:i(l))+'</p>')}k++}}return o.join('')};
// a table. mark a cell with ! at the start to colour it, ? for a quiet one
function tt(head,rows,cls=''){const c=(x,t)=>{x=String(x);const hot=/^!(?!=)/.test(x),q=x.startsWith('?');if(hot||q)x=x.slice(1);return`<${t}${hot?' class="hot1"':q?' class="qu"':''}>${neg(x)}</${t}>`};return`<div class="tw"><table class="tt ${cls}">${head?`<thead><tr>${head.map(x=>c(x,'th')).join('')}</tr></thead>`:''}<tbody>${rows.map(r=>`<tr>${r.map(x=>c(x,'td')).join('')}</tr>`).join('')}</tbody></table></div>`}
COURSE.$={m,i,neg,tt,tex};
// texts of this course are written short (see i and m above). add() turns a chapter or a question into what the page needs
const RAW=new Set(['id','k','fig','fs','e','src','ver','T','a','hue','glyph','zs','html']),BLK=new Set(['body','again','sol','s','b','k2']);
const fx=(v,key)=>typeof v==='string'?(RAW.has(key)?v:v.includes('\n')||BLK.has(key)?(v.trim().startsWith('<')&&!v.trim().includes('\n')?i(v):m(v)):i(v)):Array.isArray(v)?v.map(x=>fx(x,key==='cards'||key==='opts'?'':key)):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,k==='help'?hp(x):k==='why'&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([a,b])=>[a,i(b)])):fx(x,k)])):v;
const hp=h=>({...h,a:h.a&&m(h.a),b:h.b&&m(h.b),k:h.k&&m(h.k),g:h.g&&h.g.map(([p,t])=>[p,i(t)])});
COURSE.$.add=c=>CH.push(fx(c));COURSE.$.ask=(...L)=>L.forEach(q=>Q.push(fx(q)));COURSE.$.fx=fx;
// parts (1. 2. or alef, bet) of a question go on their own lines
const seq=(t,L)=>{let k=0;const r=t.replace(new RegExp('(^|\\s)(['+L+'])\\.(?= \\S)','g'),(m,b,c)=>c===L[k]?(k++,'\n'+c+'.'):m);return k>1?r.trim():t},parts=t=>seq(t,'אבגדהוזח').split('\n').map(x=>/^[1-9]\. /.test(x)?x:seq(x,'123456')).join('\n'),partS=t=>t.replace(/ (?=\*\*[א-ח]\.)/g,'\n');
// a homework sheet written as one text. ## group / nw: / in: / see: / p: / @ source ¦ chapters ¦ text ¦ hint ¦ solution
COURSE.$.sheet=(o,text)=>{const g=[];let k=null;for(const l of text.split('\n')){const h=/^(nw|in|see|p): ?(.*)$/.exec(l);if(l.startsWith('## ')){g.push({t:l.slice(3).trim(),q:[]});k=null}else if(l.startsWith('@ ')){g[g.length-1].q.push(l.slice(2));k='q'}else if(h){g[g.length-1][k=h[1]]=h[2]}else if(k){const G=g[g.length-1];if(k==='q')G.q[G.q.length-1]+='\n'+l;else G[k]+='\n'+l}}
 HW.push({...o,g:g.map(G=>({t:i(G.t),nw:i(G.nw||''),in:m(G.in||''),see:(G.see||'').trim(),...(G.p?{p:m(G.p)}:{}),q:G.q.map(s=>{const a=s.split('¦').map(x=>x.trim());if(a.length!==5)throw new Error(o.id+' '+a[0]+': '+a.length+' parts');return[a[0],0,a[1],m(parts(a[2])),m(a[3]),m(partS(a[4]))]})}))})};
// exam questions written as text. "@ number ¦ chapters ¦ points ¦ title ¦ ver", then lines that start with p: h: k: a: o: s:
// a longer solution in place of the short one: "@ question id", then the text
COURSE.$.full=text=>text.trim().split(/\n?^@ /m).slice(1).forEach(b=>{const n=b.indexOf('\n'),id=b.slice(0,n).trim(),q=Q.find(x=>x.id===id);if(!q)throw new Error('full: '+id);q[q.sol?'sol':'s']=m(b.slice(n+1).trim())});
COURSE.$.exam=(e,text)=>{let q=null,k='';const L=[];for(const l of text.split('\n')){if(l.startsWith('@ ')){const[n,T,pts,t,ver]=l.slice(2).split('¦').map(x=>x.trim());q={n,T:T.split(' '),pts:+pts,t,ver:ver||'calc'};L.push(q);k='';continue}const h=/^([phkaos]): ?(.*)$/.exec(l);if(h){k=h[1];q[k]=h[2]}else if(k&&l.trim())q[k]+='\n'+l}
 for(const x of L){const o={id:e+'_'+x.n.replace(/א/g,'a').replace(/ב/g,'b').replace(/ג/g,'c').replace(/ד/g,'d').replace(/ה/g,'e').replace(/ו/g,'f').replace(/ז/g,'g').replace(/[^0-9a-g]/g,''),e,T:x.T,t:i(x.t),r:'שאלה '+x.n,pts:x.pts,ch:1,p:m(parts(x.p))};if(x.o){o.o=x.o.split('//').map(z=>i(z.trim()));o.i=0;if(o.o.length===2)o.keep=1;o.hint=x.h&&i(x.h);o.s=m(partS(x.s||''))}else if(x.a){const a=x.a.split('//').map(z=>z.trim());o.a=a.length>1?a:a[0];o.show='$'+tex(a[0])+'$';o.hint=x.h&&i(x.h);o.s=m(partS(x.s||''))}else{o.sol=m(partS(x.s));o.ver=x.ver;o.help={b:m(x.h||''),...(x.k?{k:m(x.k)}:{})}}Q.push(o)}};
