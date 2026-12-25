Object.assign(COURSE,{
 id:'physics-a-lev-5787', title:'פיזיקה א׳ למבחן', short:'פיזיקה', exam:'2027-02-04', updated:'25.12.2026',
 search:'Hebrew exam-prep page for Physics for Computer Engineering (141001) at Machon Lev, taken by software engineering students. From zero: motion on a line, free fall, vectors, horizontal throw, Newton\'s laws, inclines and pulleys, friction, circular motion, work and energy, springs, vertical circle, momentum, collisions, simple harmonic motion. Interactive figures, the sample exam solved in full, and the course exercise sheets.',
 groups:[
  {t:'תנועה',hue:'blue',ch:['line','fall','vec','proj']},
  {t:'כוחות',hue:'orange',ch:['force','nwt','fric','circ']},
  {t:'אנרגיה',hue:'green',ch:['work','spring','loop']},
  {t:'תנע ותנודות',hue:'purple',ch:['mom','coll','shm']}],
 first:['proj','nwt','spring','work','coll','loop','shm','line','force'],
 firstWhy:'קודם הנושאים של חמש השאלות במבחן לדוגמה, כי זה המבחן היחיד שיש לנו.',
 hwNote:'הדפים הידניים מהמודל, וגם "שאלה רבת סעיפים" על זריקה אנכית. התרגילים הממוחשבים לא כאן, אין לנו את השאלות שלהם. ליד כל תשובה שמופיעה בדף בדקנו שיצא לנו אותו דבר.',
 info:[
  {t:'איך נראה המבחן',hue:'orange',html:'<p>יש לנו רק <b>מבחן לדוגמה אחד</b> מהמודל, בלי פתרון: 5 שאלות פתוחות, כל אחת בערך 33 נקודות.</p><ol><li>זריקה אופקית</li><li>מישור משופע עם גלגלת</li><li>קפיצים ומסלול</li><li>קליע, בול עץ וסיבוב שלם</li><li>תנועה הרמונית</li></ol><p>לפי הניקוד כנראה עונים על 3 מתוך 5, אבל זה לא כתוב. כדאי לשאול את המרצה. במבחן יש דף נוסחאות.</p><p><b>הציון:</b> מבחן 80 (צריך לפחות 55), ובוחן אמצע 20 שהוא מגן. כדי לגשת למבחן צריך להגיש 80% מהתרגילים.</p><p><b>מועד א׳:</b> 4.2.2027. לבדוק בלב־נט.</p>'},
  {t:'אם יש לך רק כמה שעות',hue:'blue',html:'<ul><li><a href="#proj">זריקה אופקית</a>: מתכון אחד קצר, ושאלה שלמה.</li><li><a href="#nwt">מישור משופע וגלגלת</a>: אותה שיטה בכל שאלה.</li><li><a href="#work">אנרגיה</a> ו<a href="#spring">קפיצים</a>: נכנסות לשתיים מחמש השאלות.</li><li>אחרי זה לפתור את <a href="#exam-m87">המבחן לדוגמה</a>.</li><li>נשאר זמן? יש <a href="#tests">15 שאלות אמיתיות עם פתרון רשמי</a>, מהבגרות במכניקה.</li></ul>'},
  {t:'לשים לב: איזו פיזיקה זאת',hue:'red',html:'<p>הדף הוא לקורס <b>141001</b>, שנקרא במודל "פיזיקה להנדסת מחשבים". בקורסים אחרים של פיזיקה א׳ החומר רחב וקשה יותר (זריקה בזווית, קואורדינטות פולריות, גוף מסתובב). סיכום מחבר בחוג אחר? לבדוק קודם שהנושא נמצא כאן.</p><p>בכל הדף $g=10$, כמו בדפים של הקורס.</p>'},
  {t:'מאיפה החומר',hue:'green',html:'<p>הסילבוס, דף הנוסחאות, המבחן לדוגמה, דפי התרגיל והמצגות של חיים ברנר מהמודל. את ההסברים כתבנו מחדש, וכל מספר חושב כאן שוב.</p><p>יש גם קישורים ל־15 שאלות מהבגרות במכניקה ולפתרונות של משרד החינוך. חלק מהמלכודות מבוססות על הטעויות הנפוצות שהם פרסמו.</p><p><b>מה חסר:</b> מבחנים אמיתיים משנים קודמות, סיכום של תנועה הרמונית, ופתרון של המרצה למבחן לדוגמה. יש לך? <a href="https://drive.google.com/drive/folders/1RR7fOjC1NmW_aj3G93UlIsEgoVheYU-P">תעלה לכאן</a>.</p>'}],
 sheetNote:'אלה הנוסחאות שבדף הנוסחאות של הקורס (2025), לפי נושא. מה שלא נמצא בו מופיע למטה, תחת "לא בדף, לזכור".'
});
// ---- small writing helpers for this course. used by the other files as COURSE.$ ----
// a formula in short writing: C(12,5), A∪B ⊆ C, 3,628,800  ->  latex
const SY={'∈':'\\in ','∉':'\\notin ','⊆':'\\subseteq ','⊈':'\\nsubseteq ','⊇':'\\supseteq ','⊂':'\\subset ','∪':'\\cup ','∩':'\\cap ','⋃':'\\bigcup ','⋂':'\\bigcap ','∅':'\\varnothing ','∀':'\\forall ','∃':'\\exists ','≤':'\\le ','≥':'\\ge ','≠':'\\ne ','→':'\\to ','⇒':'\\Rightarrow ','⇐':'\\Leftarrow ','⇔':'\\Leftrightarrow ','∘':'\\circ ','×':'\\times ','·':'\\cdot ','…':'\\ldots ','ℵ':'\\aleph ','ℕ':'\\mathbb N ','ℤ':'\\mathbb Z ','ℚ':'\\mathbb Q ','ℝ':'\\mathbb R ','ℂ':'\\mathbb C ','∞':'\\infty ','∼':'\\sim ','△':'\\mathbin{\\triangle} ','≈':'\\approx ','±':'\\pm ','π':'\\pi ','−':'-','φ':'\\varphi ','θ':'\\theta ','μ':'\\mu ','ω':'\\omega ','Δ':'\\Delta ','Σ':'\\Sigma ','α':'\\alpha ','ℓ':'\\ell ','°':'^{\\circ}','½':'\\tfrac12 '};
const tex=s=>{s=s.replace(/‹([^›]+)›/g,(_,u)=>'\\,\\text{'+u.replace(/²/g,'}^2\\text{').replace(/·/g,'}\\cdot\\text{')+'}').replace(/C\(([^(),]+),([^(),]+)\)/g,'\\binom{$1}{$2}').replace(/(\d),(?=\d{3}(?!\d))/g,'$1{,}').replace(/(\{,\}\d{3}),(?=\d{3}(?!\d))/g,'$1{,}').replace(/(\{,\}\d{3}),(?=\d{3}(?!\d))/g,'$1{,}');if(s.length>26)s=s.replace(/([^{\\]),(?!\})\s*/g,'$1,\\allowbreak ');return s.replace(/[∈∉⊆⊈⊇⊂∪∩⋃⋂∅∀∃≤≥≠→⇒⇐⇔∘×·…ℵℕℤℚℝℂ∞∼△≈±π−φθμωΔΣαℓ°½]/g,c=>SY[c]).replace(/</g,'&lt;').replace(/>/g,'&gt;').trim()};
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
 else{if(l){const f=/^\$([^$]+)\$(\.?)$/.exec(l);o.push('<p>'+(f&&/frac|sum|sqrt/.test(f[1])?i('$\\displaystyle '+f[1]+'$')+f[2]:i(l))+'</p>')}k++}}return o.join('')};
// a table. mark a cell with ! at the start to colour it, ? for a quiet one
function tt(head,rows,cls=''){const c=(x,t)=>{x=String(x);const hot=/^!(?!=)/.test(x),q=x.startsWith('?');if(hot||q)x=x.slice(1);return`<${t}${hot?' class="hot1"':q?' class="qu"':''}>${neg(x)}</${t}>`};return`<div class="tw"><table class="tt ${cls}">${head?`<thead><tr>${head.map(x=>c(x,'th')).join('')}</tr></thead>`:''}<tbody>${rows.map(r=>`<tr>${r.map(x=>c(x,'td')).join('')}</tr>`).join('')}</tbody></table></div>`}
COURSE.$={m,i,neg,tt,tex};
// texts of this course are written short (see i and m above). add() turns a chapter or a question into what the page needs
const RAW=new Set(['id','k','fig','fs','e','src','ver','T','a','hue','glyph','zs','html']),BLK=new Set(['body','again','sol','s','b','k2']);
const fx=(v,key)=>typeof v==='string'?(RAW.has(key)?v:v.includes('\n')||BLK.has(key)?(v.trim().startsWith('<')&&!v.trim().includes('\n')?i(v):m(v)):i(v)):Array.isArray(v)?v.map(x=>fx(x,key==='cards'||key==='opts'?'':key)):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,k==='help'?hp(x):k==='why'&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([a,b])=>[a,i(b)])):fx(x,k)])):v;
const hp=h=>({...h,a:h.a&&m(h.a),b:h.b&&m(h.b),k:h.k&&m(h.k),g:h.g&&h.g.map(([p,t])=>[p,i(t)])});
COURSE.$.add=c=>CH.push(fx(c));COURSE.$.ask=(...L)=>L.forEach(q=>Q.push(fx(q)));COURSE.$.fx=fx;
// a homework sheet written as one text. ## group / nw: / in: / see: / p: / @ source ¦ chapters ¦ text ¦ hint ¦ solution
COURSE.$.sheet=(o,text)=>{const g=[];let k=null;for(const l of text.split('\n')){const h=/^(nw|in|see|p): ?(.*)$/.exec(l);if(l.startsWith('## ')){g.push({t:l.slice(3).trim(),q:[]});k=null}else if(l.startsWith('@ ')){g[g.length-1].q.push(l.slice(2));k='q'}else if(h){g[g.length-1][k=h[1]]=h[2]}else if(k){const G=g[g.length-1];if(k==='q')G.q[G.q.length-1]+='\n'+l;else G[k]+='\n'+l}}
 HW.push({...o,g:g.map(G=>({t:i(G.t),nw:i(G.nw||''),in:m(G.in||''),see:(G.see||'').trim(),...(G.p?{p:m(G.p)}:{}),q:G.q.map(s=>{const a=s.split('¦').map(x=>x.trim());if(a.length!==5)throw new Error(o.id+' '+a[0]+': '+a.length+' parts');return[a[0],0,a[1],m(a[2]),m(a[3]),m(a[4])]})}))})};
// exam questions written as text. "@ number ¦ chapters ¦ points ¦ title ¦ ver", then lines that start with p: h: k: a: o: s:
COURSE.$.exam=(e,text)=>{let q=null,k='';const L=[];for(const l of text.split('\n')){if(l.startsWith('@ ')){const[n,T,pts,t,ver]=l.slice(2).split('¦').map(x=>x.trim());q={n,T:T.split(' '),pts:+pts,t,ver:ver||'calc'};L.push(q);k='';continue}const h=/^([phkaos]): ?(.*)$/.exec(l);if(h){k=h[1];q[k]=h[2]}else if(k&&l.trim())q[k]+='\n'+l}
 for(const x of L){const o={id:e+'_'+x.n.replace(/א/g,'a').replace(/ב/g,'b').replace(/ג/g,'c').replace(/ד/g,'d').replace(/ה/g,'e').replace(/ו/g,'f').replace(/ז/g,'g').replace(/[^0-9a-g]/g,''),e,T:x.T,t:i(x.t),r:'שאלה '+x.n,pts:x.pts,ch:1,p:m(x.p)};if(x.o){o.o=x.o.split('//').map(z=>i(z.trim()));o.i=0;if(o.o.length===2)o.keep=1;o.hint=x.h&&i(x.h);o.s=m(x.s||'')}else if(x.a){const a=x.a.split('//').map(z=>z.trim());o.a=a.length>1?a:a[0];o.show='$'+tex(a[0])+'$';o.hint=x.h&&i(x.h);o.s=m(x.s||'')}else{o.sol=m(x.s);o.ver=x.ver;o.help={b:m(x.h||''),...(x.k?{k:m(x.k)}:{})}}Q.push(o)}};
