const ln=Math.log,P=Math.PI;
FIG.secant={alt:'ישר דרך שתי נקודות על גרף',
 sliders:[{k:'h',l:'מרחק h',min:.05,max:1.5,step:.05,v:1.2}],view:[-1,3.2,-1,6.5],
 draw({h},g){const f=x=>x*x;g.fn(f);g.line(-1,1-2*(2+h),4,1+3*(2+h),'orange');g.line(1,1,1+h,1,'mute',{dash:1});g.line(1+h,1,1+h,f(1+h),'mute',{dash:1});g.pt(1,1);g.pt(1+h,f(1+h),'orange')},
 reads:({h})=>[['שיפוע הישר',2+h,'orange'],['המרחק h',h,'pink']],
 say:({h})=>h<=.1?{ok:true,t:'הישר כמעט נוגע בגרף בנקודה אחת. השיפוע שואף ל־2.'}:{t:'הזז את $h$ לכיוון 0 וראה לאן השיפוע הולך.'}};
FIG.join={alt:'שני חלקים של פונקציה נפגשים בנקודה',
 sliders:[{k:'A',l:'שיפוע A',min:-2,max:5,step:.5,v:4},{k:'z',l:'זום',min:1,max:12,step:1,v:1}],
 view:({z})=>[1-2.8/z,1+2.8/z,1-2/z,1+2/z],
 draw({A},g){g.fn(x=>x*x,'blue',{to:1});g.fn(x=>1+A*(x-1),'orange',{from:1});g.pt(1,1,A===2?'green':'yellow')},
 reads:({A})=>[['שיפוע מימין',A,'orange'],['שיפוע משמאל',2,'blue']],
 say:({A})=>A===2?{ok:true,t:'עובר חלק, בלי שפיץ. גזירה!'}:{ok:false,t:'מחובר, אבל יש שפיץ. לא גזירה.'}};
FIG.gap={alt:'שורש פחות x מתקרב לישר',
 sliders:[{k:'X',l:'x',min:1,max:60,step:1,v:3}],view:({X})=>[0,Math.max(8,X*1.15),0,3],
 draw({X},g){g.line(0,1.5,99,1.5,'green',{dash:1});g.fn(x=>Math.sqrt(x*x+3*x)-x,'blue',{from:.001});g.pt(X,Math.sqrt(X*X+3*X)-X,'orange')},
 reads:({X})=>[['השורש',Math.sqrt(X*X+3*X),'blue'],['x',X,'mute'],['ההפרש',Math.sqrt(X*X+3*X)-X,'orange']],
 say:({X})=>X>=40?{ok:true,t:'שני הגדלים ענקיים, אבל ההפרש ביניהם נעצר ליד 1.5.'}:{t:'הגדל את $x$. השורש וגם $x$ בורחים לאינסוף. מה קורה להפרש?'}};
FIG.expo={alt:'אחת ועוד משהו קטן, בחזקה גדולה',
 sliders:[{k:'k',l:'k',min:-2,max:2,step:1,v:1},{k:'X',l:'x',min:1,max:100,step:1,v:3}],view:({k,X})=>[0,Math.max(12,X*1.15),0,k===2?9:k===1?3.6:1.6],
 draw({k,X},g){const f=x=>Math.pow(1+k/x,x);g.line(0,Math.exp(k),200,Math.exp(k),'green',{dash:1});g.fn(f,'blue',{from:Math.max(.05,-k+.05)});if(X+k>0)g.pt(X,f(X),'orange')},
 reads:({k,X})=>[['הבסיס',1+k/X,'blue'],['החזקה',X,'pink'],['התוצאה',X+k>0?Math.pow(1+k/X,X):0,'orange']],
 say:({k,X})=>k===0?{t:'הבסיס בדיוק 1, אז התוצאה 1. זה המקרה המשעמם.'}:X>=60?{ok:true,t:`הבסיס כמעט 1, אבל החזקה ענקית. התוצאה מתקרבת ל־$e^{${k}}$ ולא ל־1.`}:{t:'הגדל את $x$: הבסיס מתקרב ל־1 והחזקה גדלה. לאן הולכת התוצאה?'}};
FIG.sinx={alt:'סינוס x חלקי x',sliders:[{k:'z',l:'זום החוצה',min:1,max:12,step:1,v:1}],view:({z})=>[-3*z,3*z,-.6,1.4],
 draw({z},g){g.line(-99,0,99,0,'mute');g.fn(x=>Math.abs(x)<1e-9?1:Math.sin(x)/x,'blue');g.pt(0,1,'orange',{hole:1})},
 say:({z})=>z<=2?{t:'ליד 0 הגרף מתקרב ל־1. זה הגבול המפורסם.'}:{ok:true,t:'רחוק מ־0, הסינוס תקוע בין $-1$ ל־$1$ ומחלקים אותו במספר ענק. לכן הולכים ל־0.'}};
FIG.eps={alt:'פס של אפסילון סביב הגבול ופס של דלתא סביב הנקודה',
 sliders:[{k:'e',l:'ε (היריב בוחר)',min:.2,max:2,step:.1,v:1},{k:'d',l:'δ (אתה עונה)',min:.05,max:1.2,step:.05,v:.9}],view:[-1,3,-1,7],
 draw({e,d},g){g.band(3-e,3+e,'orange');g.band(1-d,1+d,'purple','x');const f=x=>2*x+1;g.fn(f);g.fn(f,d<=e/2+1e-9?'green':'red',{from:1-d,to:1+d,w:6});g.pt(1,3,'blue',{hole:1});g.text(-.75,3,'L=3','orange',{dy:5,a:'start'})},
 reads:({e,d})=>[['ε',e,'orange'],['δ',d,'purple'],['הסטייה הכי גדולה',2*d,d<=e/2+1e-9?'green':'red']],
 say:({e,d})=>d<=e/2+1e-9?{ok:true,t:'כל הקטע המודגש בתוך הפס הכתום. ה־$\\delta$ הזה עובד.'}:{ok:false,t:'יש חלק שיוצא מהפס. צריך $\\delta$ קטן יותר.'}};
FIG.epsinf={alt:'גבול באינסוף עם פס אפסילון',
 sliders:[{k:'e',l:'ε (היריב בוחר)',min:.05,max:1,step:.05,v:.4},{k:'B',l:'B (אתה עונה)',min:0,max:7,step:.1,v:1}],view:[-2,9,-1.6,1.4],
 draw({e,B},g){const f=x=>(1-2**x)/(1+2**x),ok=2/(1+2**B)<=e+1e-9;g.band(-1-e,-1+e,'orange');g.band(B,9,'purple','x');g.fn(f);g.fn(f,ok?'green':'red',{from:B,w:6});g.line(-9,-1,9,-1,'orange',{dash:1})},
 reads:({e,B})=>[['ε',e,'orange'],['B',B,'purple'],['המרחק מהגבול',2/(1+2**B),2/(1+2**B)<=e+1e-9?'green':'red']],
 say:({e,B})=>2/(1+2**B)<=e+1e-9?{ok:true,t:'מכאן והלאה הגרף לא יוצא מהפס. ה־$B$ הזה עובד.'}:{ok:false,t:'אחרי $B$ הגרף עוד מחוץ לפס. תתחיל מאוחר יותר.'}};
// builds the text of the limit definition for every case
FIG.defs={custom(el,{rich}){const X=[['a',R`x\to a`,R`$\delta>0$`,R`$0<|x-a|<\delta$`],['ap',R`x\to a^+`,R`$\delta>0$`,R`$a<x<a+\delta$`],['am',R`x\to a^-`,R`$\delta>0$`,R`$a-\delta<x<a$`],['inf',R`x\to+\infty`,R`$B$`,R`$x>B$`],['minf',R`x\to-\infty`,R`$B$`,R`$x<B$`]],
 Y=[['L','L',R`$\varepsilon>0$`,R`$|f(x)-L|<\varepsilon$`],['pi',R`+\infty`,R`$M$`,R`$f(x)>M$`],['mi',R`-\infty`,R`$M$`,R`$f(x)<M$`]];let a=2,b=1;
 const draw=()=>{const x=X[a],y=Y[b];el.innerHTML=rich(`<div class="fig"><p style="margin:0 0 6px"><b class="c-purple">לאן $x$ הולך?</b></p><div class="modes pu">${X.map((t,i)=>`<button data-a="${i}" aria-pressed="${i===a}">$${t[1]}$</button>`).join('')}</div><p style="margin:0 0 6px"><b class="c-orange">מה הגבול?</b></p><div class="modes">${Y.map((t,i)=>`<button data-b="${i}" aria-pressed="${i===b}">$${t[1]}$</button>`).join('')}</div>$$\\lim_{\\pu{${x[1]}}}f(x)=\\og{${y[1]}}$$<p class="verd dfn"><span class="c-orange">לכל ${y[2]}</span><span class="c-purple">קיים ${x[2]}</span><span class="c-purple">כך שלכל $x$ שמקיים ${x[3]}</span><span class="c-orange">מתקיים ${y[3]}</span></p></div>`)};
 el.onclick=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.a)a=+t.dataset.a;if(t.dataset.b)b=+t.dataset.b;draw()};draw()}};
FIG.seqs={alt:'איברי סדרה מתקרבים ל־3',sliders:[{k:'n',l:'כמה איברים',min:1,max:9,step:1,v:2}],view:[0,10,1.8,3.5],
 draw({n},g){g.line(0,3,10,3,'green',{dash:1});let a=Math.sqrt(6);for(let i=1;i<=n;i++){g.pt(i,a,i===n?'orange':'blue',{r:5});a=Math.sqrt(6+a)}},
 reads:({n})=>{let a=Math.sqrt(6);for(let i=1;i<n;i++)a=Math.sqrt(6+a);return[['n',n,'mute'],['האיבר האחרון',a.toFixed(4),'orange']]},
 say:({n})=>n<5?{t:'הוסף איברים. הסדרה עולה או יורדת? היא עוברת משהו?'}:{ok:true,t:'עולה כל הזמן, ולא עוברת את 3. לכן היא חייבת להתכנס.'}};
FIG.jump={alt:'שני חלקים של גרף ונקודה ביניהם',sliders:[{k:'c',l:'גובה החלק הימני',min:-1,max:2,step:.5,v:1},{k:'v',l:'ערך הנקודה f(1)',min:0,max:3,step:.5,v:2}],view:[-1,3,-1.2,5],
 draw({c,v},g){g.fn(x=>x*x,'blue',{to:1});g.fn(x=>1+c+(x-1)*.8,'orange',{from:1});g.pt(1,1,'blue',{hole:1});g.pt(1,1+c,'orange',{hole:1});g.pt(1,v,'green')},
 reads:({c,v})=>[['גבול משמאל',1,'blue'],['גבול מימין',1+c,'orange'],['f(1)',v,'green']],
 say:({c,v})=>c!==0?{ok:false,t:'הגבולות החד־צדדיים שונים: <b>אי רציפות מסוג ראשון</b> (קפיצה). שום ערך לא יציל את זה.'}:v===1?{ok:true,t:'גבול משמאל, גבול מימין וערך: שלושתם שווים. <b>רציפה!</b>'}:{ok:false,t:'הגבול קיים, אבל הערך במקום אחר: <b>אי רציפות סליקה</b> (חור). אם נזיז את הנקודה, זה יתוקן.'}};
FIG.tang={alt:'משיק ונורמל לפרבולה',sliders:[{k:'a',l:'הנקודה a',min:-1.5,max:1.5,step:.1,v:.8}],view:[-3,3,-2,3.6],
 draw({a},g){g.fn(x=>x*x);const y=a*a,m=2*a;g.line(-5,y+m*(-5-a),5,y+m*(5-a),'orange');if(Math.abs(m)>.01)g.line(-5,y-(-5-a)/m,5,y-(5-a)/m,'purple',{dash:1});else g.line(a,-9,a,9,'purple',{dash:1});g.pt(a,y)},
 reads:({a})=>[['שיפוע המשיק',2*a,'orange'],['שיפוע הנורמל',Math.abs(a)<.01?'אנכי':-1/(2*a),'purple']],
 say:({a})=>Math.abs(a)<.01?{ok:true,t:'משיק אופקי: השיפוע 0. הנורמל אנכי.'}:{t:'המשיק והנורמל ניצבים. כופלים את השיפועים ומקבלים $-1$.'}};
FIG.fsign={alt:'נקודה זזה על גרף והשיפוע משתנה',sliders:[{k:'x',l:'x',min:-2.4,max:2.4,step:.1,v:-2}],view:[-2.8,2.8,-3.2,3.2],
 draw({x},g){const f=t=>t*t*t/2-1.5*t*1.0;g.fn(f);g.slope(x,f(x),1.5*x*x-1.5,'orange',{len:1.1});g.pt(x,f(x))},
 reads:({x})=>[['\u2066f \u2032\u2069',1.5*x*x-1.5,'orange'],['\u2066f \u2033\u2069',3*x,'purple']],
 say:({x})=>{const d=1.5*x*x-1.5,s=3*x;return{t:`${Math.abs(d)<.02?'שיפוע 0: נקודה חשודה כקיצון.':d>0?"$f'>0$, עולה.":"$f'<0$, יורדת."} ${Math.abs(s)<.02?'כאן מתחלפת הקמירות: נקודת פיתול.':s>0?"$f''>0$, השיפועים גדלים: קמורה, כמו חיוך.":"$f''<0$, השיפועים קטנים: קעורה, כמו פרצוף עצוב."}`}}};
FIG.slant={alt:'פונקציה מתקרבת לישר משופע',sliders:[{k:'x',l:'x',min:2.2,max:30,step:.2,v:3}],view:({x})=>[-2,Math.max(9,x*1.1),-9,Math.max(10,x*1.1)],
 draw({x},g){const f=t=>(t*t-5*t+7)/(t-2);g.line(2,-99,2,99,'purple',{dash:1});g.line(-9,-12,99,96,'orange',{dash:1});g.fn(f,'blue',{to:1.99});g.fn(f,'blue',{from:2.01});g.pt(x,f(x),'green')},
 reads:({x})=>[['f(x)',(x*x-5*x+7)/(x-2),'blue'],['הישר x−3',x-3,'orange'],['ההפרש',1/(x-2),'green']],
 say:({x})=>x>18?{ok:true,t:'ההפרש כמעט 0. הישר $y=x-3$ הוא אסימפטוטה משופעת.'}:x<2.6?{t:'ליד $x=2$ הגרף בורח לאינסוף. הישר $x=2$ הוא אסימפטוטה אנכית.'}:{t:'הזז ימינה. מה קורה למרחק בין הגרף לישר?'}};
FIG.comp={alt:'פונקציה על קטע סגור',sliders:[{k:'b',l:'סוף הקטע b',min:0,max:2.4,step:.1,v:1.5}],view:[-2.4,2.8,-3.2,7],
 draw({b},g){const f=x=>x*x*x-3*x;g.band(-2,b,'yellow','x');g.fn(f,'mute',{w:1.5});g.fn(f,'blue',{from:-2,to:b});const c=[-2,-1,b].concat(b>1?[1]:[]),v=c.map(f),M=Math.max(...v),m=Math.min(...v);c.forEach((x,i)=>g.pt(x,v[i],Math.abs(v[i]-M)<1e-9?'green':Math.abs(v[i]-m)<1e-9?'red':'yellow'))},
 reads:({b})=>[['f(−2)',-2,'mute'],['f(−1)',2,'mute'],['f(1)',b>1?-2:'מחוץ לקטע','mute'],['f(b)',b*b*b-3*b,'mute']],
 say:({b})=>{const f=b*b*b-3*b;return{t:f>2+1e-9?'המקסימום עבר לקצה הימני! לכן תמיד בודקים קצוות.':'ירוק: הכי גבוה. אדום: הכי נמוך. הגדל את $b$ וראה מתי הקצה מנצח.'}}};
FIG.roots={alt:'כמה פעמים הגרף חותך את הציר',sliders:[{k:'m',l:'m',min:-2,max:3,step:.5,v:3},{k:'c',l:'גובה c',min:-4,max:4,step:.5,v:0}],view:[-3,3,-7,7],
 draw({m,c},g){const f=x=>x*x*x-m*x+c;g.fn(f);let p=f(-3);for(let i=1;i<=1200;i++){const x=-3+i/200,y=f(x);if(p*y<0||Math.abs(y)<1e-9)g.pt(x,0,'green',{r:5});p=y}},
 reads:({m,c})=>{const D=4*m*m*m-27*c*c;return[['מספר הפתרונות',Math.abs(D)<1e-9?(m===0?1:2):D>0?3:1,'green']]},
 say:({m})=>m<=0?{ok:true,t:'הפונקציה רק עולה. לא משנה מה תעשה עם $c$, יש בדיוק פתרון אחד.'}:{t:'הפונקציה עולה, יורדת ושוב עולה. לכן יכולים להיות 1, 2 או 3 פתרונות. נסה $m=0$.'}};
FIG.lagr={alt:'משיק מקביל למיתר',sliders:[{k:'c',l:'הנקודה c',min:.1,max:2.9,step:.05,v:.6}],view:[-.4,3.6,-1.2,4],
 draw({c},g){const f=x=>x*x*x/9;g.fn(f,'blue',{from:0,to:3});g.line(0,0,3,3,'purple');g.slope(c,f(c),c*c/3,Math.abs(c*c/3-1)<.03?'green':'orange',{len:1.3});g.pt(0,0,'purple');g.pt(3,3,'purple');g.pt(c,f(c),'orange')},
 reads:({c})=>[['שיפוע המיתר',1,'purple'],['שיפוע המשיק',c*c/3,'orange']],
 say:({c})=>Math.abs(c*c/3-1)<.03?{ok:true,t:'המשיק מקביל למיתר. זאת הנקודה $c$ שלגרנז׳ מבטיח.'}:{t:'חפש נקודה שבה המשיק מקביל לקו הסגול.'}};
FIG.rolle={alt:'גרף על קטע סגור, ובכל ציור חסר תנאי אחר',sliders:[{k:'k',l:'ציור',min:1,max:4,step:1,v:1}],view:[-.5,4.5,-.6,4],
 draw({k},g){if(k===1){g.fn(x=>1+x*(4-x)/2,'blue',{from:0,to:4});g.line(1,3,3,3,'green');g.pt(2,3,'green')}
  if(k===2){g.fn(x=>1+x/2,'blue',{from:0,to:4});g.pt(4,3,'blue',{hole:1})}
  if(k===3)g.fn(x=>3-Math.abs(x-2),'blue',{from:0,to:4});
  if(k===4)g.fn(x=>1+x/2,'blue',{from:0,to:4});
  g.pt(0,1,'purple');g.pt(4,k===4?3:1,'purple')},
 reads:({k})=>[['תנאים שמתקיימים, מתוך 3',k===1?3:2,'purple'],['נקודות עם שיפוע 0',k===1?1:0,'green']],
 say:({k})=>k===1?{ok:true,t:'רציפה, גזירה, ואותו גובה בקצוות. לכן יש נקודה עם שיפוע 0. עכשיו תזיז ותראה מה קורה כשחסר תנאי.'}:{ok:false,t:['','','<b>לא רציפה בקצה.</b> הגרף רק עולה, ובסוף קופץ בחזרה למטה. אין שיפוע 0.','<b>לא גזירה ב־2.</b> יש פסגה, אבל היא שפיץ. השיפוע הוא 1 ואז $-1$, ואף פעם לא 0.','<b>הקצוות לא באותו גובה.</b> אפשר לעלות כל הדרך, בלי פסגה ובלי עמק.'][k]}};
FIG.riem={alt:'מלבנים מתחת לגרף',sliders:[{k:'n',l:'מספר המלבנים n',min:1,max:40,step:1,v:4}],view:[-.3,3.3,-1,10],
 draw({n},g){for(let k=1;k<=n;k++)g.rect(3*(k-1)/n,0,3*k/n,(3*k/n)**2,'orange');g.fn(x=>x*x,'blue',{from:0,to:3})},
 reads:({n})=>[['סכום המלבנים',9*(n+1)*(2*n+1)/(2*n*n),'orange'],['השטח האמיתי',9,'blue']],
 say:({n})=>n>=30?{ok:true,t:'יותר מלבנים, פחות בליטות. הסכום שואף ל־9, וזה האינטגרל.'}:{t:'הוסף מלבנים. מה קורה לבליטות מעל הגרף?'}};
FIG.strip={alt:'שטח בין פרבולה שוכבת לישר',sliders:[{k:'t',l:'גובה הפס y',min:-2,max:6,step:.25,v:2}],view:[-3.2,8.4,-4.5,7.5],
 draw({t},g){for(let y=-1.95;y<6;y+=.1){g.line((y*y)/4-2,y,y+1,y,'yellow-l',{w:3})}let p=null;for(let y=-4.4;y<=7.4;y+=.15){const q=[(y*y)/4-2,y];if(p)g.line(p[0],p[1],q[0],q[1],'blue',{w:3.2});p=q}g.line(-4,-5,9,8,'orange',{w:3.2});g.line((t*t)/4-2,t,t+1,t,'pink',{w:5});g.pt(-1,-2,'green',{r:5});g.pt(7,6,'green',{r:5})},
 reads:({t})=>[['ימין (הישר)',t+1,'orange'],['שמאל (הפרבולה)',(t*t)/4-2,'blue'],['אורך הפס',t+1-(t*t)/4+2,'pink']],
 say:()=>({t:'כל פס אופקי מתחיל בפרבולה ונגמר בישר. לכן אינטגרל אחד לפי $y$ מספיק.'})};
FIG.absf={alt:'ערך מוחלט של פונקציה',sliders:[{k:'s',l:'0: בלי ערך מוחלט, 1: עם',min:0,max:1,step:1,v:0}],view:[-.4,4.4,-7,7],
 draw({s},g){const f=x=>x*x-x-6,h=x=>s?Math.abs(f(x)):f(x);g.area(h,1,3,'orange');g.area(h,3,4,'green');g.fn(h,'blue',{from:0,to:4.2});g.pt(3,0,'pink')},
 say:({s})=>s?{ok:true,t:'החלק השלילי התהפך כלפי מעלה. לכן בקטע הראשון שמים מינוס.'}:{t:'בלי ערך מוחלט, השטח הכתום נספר בשלילי. הזז ל־1.'}};
// pattern spotting: which tool fits?
const sorter=(ask,B,I)=>({custom(el,{rich,ic}){let i=0,good=0,done=0,ch=-1;const draw=()=>{if(i>=I.length){el.innerHTML=`<div class="fig"><p class="verd yes">זיהית ${good} מתוך ${I.length} בפעם הראשונה.</p><p class="row"><button data-r="1">${ic('redo')}שוב</button></p></div>`;return}
 const[q,a,w]=I[i];el.innerHTML=`<div class="fig"><p class="tag">${ask} ${i+1} מתוך ${I.length}</p>${rich('$$'+q+'$$')}<div class="modes">${B.map((b,j)=>`<button data-j="${j}" ${ch>=0?'disabled':''} style="${ch>=0&&j===a?'border-color:var(--green);color:var(--green);font-weight:700':ch===j?'text-decoration:line-through':''}">${rich(b)}</button>`).join('')}</div>${ch>=0?`<p class="verd ${ch===a?'yes':'no'}">${rich(w)}</p><p class="row"><button class="main" data-n="1">הבא${ic('next')}</button></p>`:''}</div>`};
 el.onclick=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.j){ch=+t.dataset.j;if(ch===I[i][1])good++}else if(t.dataset.n){i++;ch=-1}else{i=good=0;ch=-1}draw()};draw()}});
FIG.sortlim=sorter('מה יוצא כשמציבים?',['מספר, סיימנו',R`$\frac00$`,R`$\frac\infty\infty$`,R`$\infty-\infty$`,R`$1^\infty$`,R`$\pm\infty$`],[
 [R`\lim_{x\to2}\frac{x^2+1}{x-1}`,0,'מציבים 2: $\\frac51=5$. אין פה מה לחשב.'],
 [R`\lim_{x\to0}\frac{\sin2x\cdot\tan3x}{x^2}`,1,'המונה והמכנה שניהם 0. צריך עבודה.'],
 [R`\lim_{x\to-\infty}\left(2x+\sqrt{4x^2+5x+6}\right)`,3,'$2x$ הולך למינוס אינסוף והשורש לאינסוף. כופלים בצמוד.'],
 [R`\lim_{x\to0}(2x+1)^{\frac1{\sin x}}`,4,'הבסיס 1 והחזקה אינסופית. עוברים ל־$e$.'],
 [R`\lim_{x\to3^-}\frac6{x-3}`,5,'מספר חלקי אפס שלילי קטן: $-\\infty$.'],
 [R`\lim_{x\to\infty}\frac{3x^2+x}{5x^2-1}`,2,'שני הצדדים אינסוף. מחלקים בחזק ביותר, $x^2$.'],
 [R`\lim_{x\to0^-}e^{\frac1x}`,0,'$\\frac1x\\to-\\infty$ ולכן $e^{-\\infty}=0$. יצא מספר.']]);
FIG.which=sorter('באיזו שיטה מתחילים?',['הצבה','בחלקים','שברים חלקיים','זהות או אלגברה'],[
 [R`\int\frac{\sin2x}{2+\sin^2x}dx`,0,R`המונה הוא בדיוק הנגזרת של המכנה. מציבים $t=\sin^2x$ או $t=2+\sin^2x$.`],
 [R`\int x^3\ln^2x\,dx`,1,R`חזקה כפול לוגריתם: גוזרים את ה־$\ln$.`],
 [R`\int\frac{dx}{(2x-1)(3x-2)}`,2,'מכנה שמתפרק לגורמים.'],
 [R`\int\sin^2(3x)dx`,3,R`זהות: $\sin^2\alpha=\frac{1-\cos2\alpha}2$.`],
 [R`\int e^{\sqrt x}dx`,0,R`קודם $t=\sqrt x$ כדי להיפטר מהשורש, ואחר כך בחלקים.`],
 [R`\int\arcsin x\,dx`,1,R`נראה שיש רק פונקציה אחת. כותבים $1\cdot\arcsin x$ וגוזרים את ה־$\arcsin$.`],
 [R`\int\frac{dx}{x\ln^3x}`,0,R`$\frac1x$ הוא הנגזרת של $\ln x$. מציבים $t=\ln x$.`],
 [R`\int\frac{4x+3}{x^2+6x+5}dx`,2,R`המכנה מתפרק: $(x+1)(x+5)$.`],
 [R`\int\cos^3x\sqrt{\sin x}\,dx`,0,R`חזקה אי זוגית של $\cos$: שומרים $\cos x$ אחד, והשאר לפי $\sin$. מציבים $t=\sin x$.`],
 [R`\int x\sin x\cos x\,dx`,3,R`קודם $\sin x\cos x=\frac12\sin2x$, ורק אז בחלקים.`]]);
FIG.outer=sorter('מה הפעולה שבחוץ, זאת שגוזרים ראשונה?',['סינוס','חזקה או שורש','$e$ או $\\ln$'],[
 [R`\sin(x^2)`,0,R`קודם מחשבים $x^2$, ובסוף סינוס. נגזרת: $\cos(x^2)\cdot2x$.`],
 [R`\sin^2x`,1,R`זה $(\sin x)^2$. בסוף מעלים בריבוע. נגזרת: $2\sin x\cos x$.`],
 [R`e^{\sin x}`,2,R`הסינוס יושב בתוך החזקה של $e$. נגזרת: $e^{\sin x}\cos x$.`],
 [R`\sqrt{\ln x}`,1,R`קודם $\ln$, ובסוף שורש. נגזרת: $\frac1{2\sqrt{\ln x}}\cdot\frac1x$.`],
 [R`\ln(1+x^3)`,2,R`נגזרת: $\frac{3x^2}{1+x^3}$.`]]);
