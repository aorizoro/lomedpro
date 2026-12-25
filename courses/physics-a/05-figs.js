// drawings of this course. g = 10 everywhere
const D2R=Math.PI/180,sin=x=>Math.sin(x*D2R),cos=x=>Math.cos(x*D2R),r2=x=>Math.round(x*100)/100,S=Math.sqrt;
// a still sketch: ['l'ine] ['a'rrow] ['b'ox] ['c'ircle] ['t'ext] ['s'pring] ['p'ath] ['h'atched ground]
const sk=(w,h,I)=>{const o=[],f=x=>(+x).toFixed(1);
const T=(x,y,t,c,an='middle',sz=15)=>o.push(`<text x="${f(x)}" y="${f(y)}" text-anchor="${an}" style="fill:var(--${c||'ink'});font-size:${sz}px;font-weight:700;paint-order:stroke;stroke:var(--bg);stroke-width:3px">${t}</text>`);
for(const[k,...a]of I){if(k==='l')o.push(`<line x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}" class="${a[4]||'ln'}"/>`);
else if(k==='a'){const[x,y,X,Y,c='blue',t,tx,ty]=a,A=Math.atan2(Y-y,X-x),p=z=>f(X-9*Math.cos(A+z))+' '+f(Y-9*Math.sin(A+z));o.push(`<path d="M${f(x)} ${f(y)}L${f(X)} ${f(Y)}M${p(.45)}L${f(X)} ${f(Y)}L${p(-.45)}" fill="none" stroke="var(--${c})" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`);if(t)T(tx??X+Math.cos(A)*12,ty??Y+Math.sin(A)*12+5,t,c)}
else if(k==='b'){const[x,y,W,H,r=0,t,c='m']=a;o.push(`<g transform="translate(${f(x)} ${f(y)}) rotate(${r})"><rect x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" rx="3" class="${c}"/></g>`);if(t)T(x,y+5,t)}
else if(k==='c'){const[x,y,r,t,c='m']=a;o.push(`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`);if(t)T(x,y+5,t)}
else if(k==='t')T(...a);
else if(k==='s'){const[x,y,X,Y,n=7,m=7]=a,L=Math.hypot(X-x,Y-y),ux=(X-x)/L,uy=(Y-y)/L,P=[[x,y]];for(let j=0;j<=2*n;j++){const q=.1+.8*j/(2*n),z=j===0||j===2*n?0:(j%2?m:-m);P.push([x+(X-x)*q-uy*z,y+(Y-y)*q+ux*z])}P.push([X,Y]);o.push(`<polyline points="${P.map(p=>p.map(f).join(',')).join(' ')}" class="sp"/>`)}
else if(k==='p')o.push(`<path d="${a[0]}" class="${a[1]||'gr'}"/>`);
else if(k==='h'){const[x,X,y]=a;o.push(`<line x1="${x}" y1="${y}" x2="${X}" y2="${y}" class="gr"/>`);for(let q=x+4;q<X;q+=11)o.push(`<line x1="${q}" y1="${y+8}" x2="${q+6}" y2="${y}" class="ln"/>`)}}
return`<svg class="dg" viewBox="0 0 ${w} ${h}" style="max-width:${Math.round(w*1.25)}px" role="img" aria-label="שרטוט">${o.join('')}</svg>`};
COURSE.$.sk=sk;
// sketches that are used more than once
COURSE.$.dr={
 plane:()=>sk(330,190,[['p','M40 26L66 26L58 14M66 26L72 34L30 34L22 18L30 18L36 26Z','m'],['a',78,30,124,30,'blue','v₀',138,34],['p','M52 36Q170 44 286 162','da'],['h',10,320,164],['l',52,40,52,160,'da'],['t',30,104,'h'],['a',210,86,238,110,'orange'],['t',170,182,'x','blue']]),
 incl:(a='A',b='B',th='θ')=>sk(300,190,[['p','M20 170L220 170L220 62Z','gr'],['t',66,164,th],['b',128,97,44,32,-28.4,a],['c',234,50,13,'','g'],['l',220,62,234,50,'gr'],['l',148,86,227,43.5,'on'],['l',247,50,247,110,'on'],['b',247,126,34,32,0,b]]),
 inclF:()=>sk(300,215,[['p','M20 190L270 190L270 55Z','gr'],['t',80,184,'θ'],['b',150,103,46,32,-28.4],['a',150,103,150,178,'blue','mg',168,176],['a',150,103,118,44,'green','N',106,42],['a',150,103,188,82.5,'orange','T',200,76],['a',150,103,114,122.5,'pink'],['t',92,120,'mg sinθ','pink','end',13]]),
 track:()=>sk(340,120,[['p','M14 96L120 96C160 96 170 46 210 46L326 46','gr'],['l',14,96,14,70,'gr'],['l',326,46,326,20,'gr'],['s',14,86,52,86,6,6],['b',66,86,28,20,0,''],['s',270,36,326,36,6,6],['l',120,96,310,96,'da'],['a',250,94,250,50,'mute'],['a',250,50,250,94,'mute'],['t',274,78,'0.2 m','ink','middle',13],['t',16,114,'A'],['t',120,114,'B'],['t',208,36,'C'],['t',326,14,'D']]),
 bul:()=>sk(320,170,[['h',130,190,14],['l',160,14,160,104],['b',160,118,44,28,0,'M'],['t',172,62,'R'],['a',30,118,86,118,'blue','v',58,108],['p','M88 114L98 114Q106 118 98 122L88 122Z','m'],['a',222,118,264,118,'blue','v/2',244,108],['p','M266 114L276 114Q284 118 276 122L266 122Z','m'],['p','M182 112Q250 96 256 24','da']]),
 loop:()=>sk(330,190,[['p','M30 30L84 158Q90 170 104 170L320 170','gr'],['c',210,115,55,'','g'],['c',26,22,8],['l',14,30,14,170,'da'],['t',6,104,'h'],['l',210,115,265,115,'da'],['t',238,108,'R'],['t',210,186,'A'],['t',276,120,'B'],['t',210,52,'C']]),
 pend:()=>sk(330,175,[['h',150,210,20],['l',180,20,52,20],['c',44,20,11,'','m'],['l',180,20,180,128,'da'],['p','M46 34Q60 130 166 138','da'],['c',170,140,10,'','g'],['b',196,136,28,28],['h',160,250,151],['p','M250 151L316 40','gr'],['t',160,170,'A'],['t',250,170,'B'],['t',322,34,'C'],['t',268,144,'60°','ink','start',13]]),
};
FIG.vt={alt:'גרף של מהירות כנגד זמן',sliders:[{k:'u',l:'מהירות התחלתית',min:-10,max:20,step:1,v:15},{k:'a',l:'תאוצה',min:-5,max:5,step:.5,v:-2.5},{k:'t',l:'זמן',min:0,max:8,step:.25,v:4}],view:[0,8,-24,34],
 draw({u,a,t},g){const f=x=>u+a*x;g.area(f,0,t,'blue');g.fn(f,'blue');g.pt(t,f(t),'orange')},
 reads:({u,a,t})=>[['המהירות עכשיו',u+a*t,'orange'],['השיפוע = התאוצה',a,'pink'],['השטח = ההעתק',u*t+a*t*t/2,'blue']],
 say:({u,a,t})=>{const v=u+a*t;return Math.abs(v)<.01?{ok:true,t:'המהירות 0. כאן הגוף עוצר לרגע, ואם התאוצה ממשיכה הוא מסתובב.'}:a===0?{t:'תאוצה 0: המהירות קבועה, והגרף ישר ושטוח.'}:v*a>0?{t:'למהירות ולתאוצה אותו סימן: הגוף **מאיץ**.'.replace(/\*\*/g,'')}:{t:'למהירות ולתאוצה סימנים הפוכים: הגוף מאט.'}}};
FIG.up={alt:'כדור שנזרק למעלה מגג מגדל',h:300,axes:false,sliders:[{k:'t',l:'זמן',min:0,max:6.45,step:.05,v:1}],view:[-60,74,-8,110],
 draw({t},g){g.rect(-30,0,-6,80,'purple');g.line(-60,0,74,0,'ink');const y=80+20*t-5*t*t,v=20-10*t;g.line(-6,100,60,100,'mute',{dash:1,w:1.5});g.text(62,102,'100','mute');g.text(-40,82,'80','mute');g.pt(6,Math.max(y,0),'orange',{r:8});if(Math.abs(v)>.6)g.arrow(6,y,6,y+v*.8,'blue');g.arrow(26,y+6,26,y-8,'pink');g.text(38,y,'a = −10','pink')},
 reads:({t})=>[['גובה',80+20*t-5*t*t,'orange'],['מהירות',20-10*t,'blue'],['תאוצה',-10,'pink']],
 say:({t})=>Math.abs(t-2)<.03?{ok:true,t:'שיא הגובה: המהירות 0, אבל התאוצה עדיין 10 כלפי מטה.'}:Math.abs(t-4)<.03?{ok:true,t:'חזר לגובה שממנו נזרק. אותה מהירות כמו בהתחלה, רק כלפי מטה.'}:t<2?{t:'עולה ומאט. בכל שנייה המהירות קטנה ב־10.'}:{t:'יורד ומאיץ. בכל שנייה המהירות משתנה ב־10 כלפי מטה.'}};
FIG.comp={alt:'וקטור ושני הרכיבים שלו',sliders:[{k:'r',l:'גודל',min:1,max:9,step:.5,v:7},{k:'q',l:'זווית',min:0,max:355,step:5,v:35}],view:[-14.17,14.17,-10,10],
 draw({r,q},g){const x=r*cos(q),y=r*sin(q);g.arrow(0,0,x,0,'blue');g.arrow(x,0,x,y,'orange');g.arrow(0,0,x,y,'purple',{w:4})},
 reads:({r,q})=>[['רכיב x = r·cosθ',r*cos(q),'blue'],['רכיב y = r·sinθ',r*sin(q),'orange']],
 say:({q})=>q<90?{t:'רביע ראשון: שני הרכיבים חיוביים, והמחשבון נותן זווית נכונה.'}:q<270?{ok:false,t:'הרכיב $x$ שלילי. כשחוזרים מהרכיבים לזווית, המחשבון טועה, וצריך להוסיף לו 180 מעלות.'}:{t:'רביע רביעי: המחשבון ייתן זווית שלילית. מוסיפים 360.'}};
FIG.proj={alt:'חבילה שנזרקת ממטוס שטס ישר',sliders:[{k:'v',l:'מהירות המטוס',min:10,max:60,step:5,v:40},{k:'t',l:'זמן',min:0,max:4.45,step:.05,v:2}],view:[0,283,-12,120],
 draw({v,t},g){const x=v*t,y=Math.max(0,100-5*t*t);g.fn(X=>100-5*(X/v)**2,'mute',{to:v*S(20),dash:1,w:2});g.line(0,0,283,0,'ink');g.line(x,100,x,y,'mute',{dash:1,w:1.5});g.rect(x-9,97,x+9,103,'purple');g.pt(x,y,'orange',{r:7});g.arrow(x,y,x+v*.7,y,'blue');if(t>.15)g.arrow(x,y,x,y-t*5.5,'pink')},
 reads:({v,t})=>[['מהירות ב־x',v,'blue'],['מהירות ב־y',10*t,'pink'],['המהירות הכוללת',S(v*v+100*t*t),'orange'],['מרחק אופקי',v*t,'purple']],
 say:({t})=>t>4.4?{ok:true,t:'פגעה בקרקע אחרי 4.47 שניות. הזמן הזה לא תלוי במהירות המטוס. תשנה ותבדוק.'}:{t:'החבילה תמיד בדיוק מתחת למטוס: לשניהם אותה מהירות אופקית.'}};
FIG.incl={alt:'מישור משופע עם גלגלת ושתי מסות',axes:false,sliders:[{k:'q',l:'זווית המישור',min:0,max:60,step:5,v:30},{k:'A',l:'מסה A (על המישור)',min:1,max:6,step:.5,v:3},{k:'B',l:'מסה B (תלויה)',min:.5,max:6,step:.5,v:1}],view:[0,14.17,0,10],
 draw({q,A,B},g){const L=Math.min(8.5,7.2/Math.max(sin(q),.01)),x0=1,y0=1,x1=x0+L*cos(q),y1=y0+L*sin(q),mx=x0+(L*.55)*cos(q)-.55*sin(q),my=y0+(L*.55)*sin(q)+.55*cos(q),a=(A*10*sin(q)-B*10)/(A+B);
  g.line(x0,y0,x1,y1,'ink',{w:3});g.line(x0,y0,x1,y0,'ink',{w:3});g.line(x1,y0,x1,y1,'ink',{w:3});
  const px=x1+.5,py=y1+.65;g.line(mx,my,px-.2,py+.35,'mute');g.line(px+.45,py,px+.45,Math.max(y0+1.2,py-3),'mute');g.pt(px,py,'mute',{r:9,hole:1});
  g.pt(mx,my,'purple',{r:9+A*1.3});g.text(mx,my,'A','ink',{dy:5});const by=Math.max(y0+1.2,py-3);g.pt(px+.45,by,'blue',{r:9+B*1.3});g.text(px+.45,by,'B','ink',{dy:5});
  if(Math.abs(a)>.01){const s=a>0?-1:1,k=1.6;g.arrow(mx+s*.9*cos(q),my+s*.9*sin(q)+.9,mx+s*(.9+k)*cos(q),my+s*(.9+k)*sin(q)+.9,'pink');g.arrow(px+1.7,by+s*.8,px+1.7,by-s*.8,'pink')}},
 reads:({q,A,B})=>[['A מושכת במורד',A*10*sin(q),'purple'],['B מושכת',B*10,'blue'],['תאוצה',Math.abs((A*10*sin(q)-B*10)/(A+B)),'pink'],['מתיחות',B*(10+(A*10*sin(q)-B*10)/(A+B)),'orange']],
 say:({q,A,B})=>{const d=A*10*sin(q)-B*10;return Math.abs(d)<.01?{ok:true,t:'שני הצדדים מושכים אותו דבר. אין תאוצה.'}:d>0?{t:'A מנצחת: היא גולשת למטה, ו־B עולה.'}:{t:'B מנצחת: היא יורדת, ו־A נמשכת במעלה המישור.'}}};
FIG.fric={alt:'כוח החיכוך כנגד הכוח שדוחפים',sliders:[{k:'F',l:'הכוח שדוחפים',min:0,max:24,step:1,v:6}],view:[0,25,0,18],
 draw({F},g){g.line(0,0,12,12,'blue',{w:3.5});g.line(12,9,25,9,'orange',{w:3.5});g.line(12,12,12,9,'mute',{dash:1});g.pt(F,F<=12?F:9,F<=12?'blue':'orange')},
 reads:({F})=>[['הכוח שלך',F,'purple'],['החיכוך',F<=12?F:9,F<=12?'blue':'orange'],['הכוח השקול',F<=12?0:F-9,'pink']],
 say:({F})=>F<12?{t:'הארגז לא זז. החיכוך הסטטי שווה **בדיוק** לכוח שלך.'.replace(/\*\*/g,'')}:F===12?{ok:true,t:'הרגע שלפני התנועה. החיכוך הסטטי הגיע למקסימום שלו.'}:{t:'הארגז זז. החיכוך הקינטי קבוע, 9, גם אם דוחפים יותר חזק.'}};
FIG.circ={alt:'גוף שנע במעגל',axes:false,sliders:[{k:'v',l:'מהירות',min:1,max:8,step:.5,v:4},{k:'r',l:'רדיוס',min:1,max:4,step:.5,v:3},{k:'q',l:'איפה הגוף',min:0,max:355,step:5,v:40}],view:[-7.08,7.08,-5,5],
 draw({v,r,q},g){g.fn(x=>S(r*r-x*x),'mute',{from:-r,to:r,w:2});g.fn(x=>-S(r*r-x*x),'mute',{from:-r,to:r,w:2});const x=r*cos(q),y=r*sin(q),a=Math.min(v*v/r,16)/16*r*.95;g.pt(0,0,'mute',{r:3});g.arrow(x,y,x-v*.32*sin(q),y+v*.32*cos(q),'blue');g.arrow(x,y,x-Math.max(a,.35)*cos(q),y-Math.max(a,.35)*sin(q),'pink');g.pt(x,y,'green',{r:8})},
 reads:({v,r})=>[['תאוצה למרכז',v*v/r,'pink'],['זמן סיבוב',2*Math.PI*r/v,'blue'],['ω',v/r,'purple']],
 say:({v,r})=>v*v/r>12?{t:'מהר ובמעגל קטן: תאוצה גדולה, וצריך כוח גדול שימשוך פנימה.'}:{t:'גודל המהירות קבוע, אבל הכיוון משתנה כל הזמן. לכן יש תאוצה, והיא תמיד למרכז.'}};
FIG.track={alt:'כדור על מסלול בלי חיכוך',sliders:[{k:'x',l:'איפה הכדור',min:0,max:10,step:.1,v:0}],view:[0,10,0,7.06],
 draw({x},g){const f=z=>5*Math.exp(-((z)**2)/3.2)+2.6*Math.exp(-((z-6)**2)/1.5)+.35;g.fn(f,'mute');g.line(0,5.35,10,5.35,'green',{dash:1,w:1.5});g.line(x,f(x),x,5.35,'orange',{w:5});g.line(x,0,x,f(x),'blue',{w:5});g.pt(x,f(x)+.22,'purple',{r:8})},
 reads:({x})=>{const f=5*Math.exp(-(x**2)/3.2)+2.6*Math.exp(-((x-6)**2)/1.5)+.35,k=Math.max(0,5.35-f);return[['אנרגיית גובה (1 ק״ג)',10*f,'blue'],['אנרגיית תנועה',10*k,'orange'],['הסכום',53.5,'green'],['מהירות',S(20*k),'purple']]},
 say:({x})=>x<.3?{t:'בהתחלה הכול אנרגיית גובה. הכדור משוחרר ממנוחה.'}:{t:'הגובה יורד, האנרגיה הופכת לתנועה. הסכום לא משתנה, ולא חשוב איזו צורה יש למסלול.'}};
FIG.hooke={alt:'כוח של קפיץ כנגד ההתארכות',sliders:[{k:'k',l:'קבוע הקפיץ k',min:50,max:400,step:50,v:100},{k:'x',l:'התארכות (מטר)',min:0,max:.5,step:.05,v:.2}],view:[0,.52,0,110],
 draw({k,x},g){g.area(z=>k*z,0,x,'green');g.fn(z=>k*z,'blue');g.pt(x,k*x,'orange')},
 reads:({k,x})=>[['הכוח',k*x,'orange'],['האנרגיה = השטח',k*x*x/2,'green']],
 say:({k,x})=>x===0?{t:'קפיץ רפוי: אין כוח ואין אנרגיה.'}:{t:`הכוח גדל ישר עם ההתארכות. האנרגיה היא השטח של המשולש: חצי כפול ${r2(x)} כפול ${r2(k*x)}. אם מכפילים את ההתארכות פי 2, האנרגיה גדלה פי 4.`}};
FIG.loop={alt:'גוף על חוט במעגל אנכי',h:260,axes:false,sliders:[{k:'v',l:'המהירות למטה',min:0,max:13,step:.5,v:8}],view:[-3.4,3.4,-2.6,2.6],
 draw({v},g){const R=2,E=v*v/20;g.fn(x=>S(R*R-x*x),'mute',{from:-R,to:R,w:1.5,dash:1});g.fn(x=>-S(R*R-x*x),'mute',{from:-R,to:R,w:1.5,dash:1});
  let q;if(v*v>=100)q=180;else if(v*v<=40)q=Math.acos(1-E/R)/D2R;else q=Math.acos(-(v*v-40)/60)/D2R;const c=v*v>=100?'green':v*v<=40?'blue':'red',P=[];for(let k=0;k<=40;k++){const z=q*k/40;P.push([R*sin(z),-R*cos(z)])}for(let k=1;k<P.length;k++)g.line(...P[k-1],...P[k],c,{w:4});const[x,y]=P[40];g.line(0,0,x,y,'mute');g.pt(0,0,'mute',{r:3});g.pt(x,y,c,{r:9});g.pt(0,-R,'mute',{r:6,hole:1})},
 reads:({v})=>[['v² למטה',v*v,'blue'],['v² בקצה העליון',v*v>=80?v*v-80:'לא מגיע',v*v>=100?'green':'red'],['מה שצריך שם',20,'orange']],
 say:({v})=>v*v>=100?{ok:true,t:'סיבוב שלם. בקצה העליון נשאר $v^2$ של לפחות $gR=20$, והחוט נשאר מתוח.'}:v*v<=40?{t:'לא הגיע לגובה של נקודת התלייה. הוא מתנדנד הלוך וחזור.'}:{ok:false,t:'עבר את הגובה של נקודת התלייה, אבל לאט מדי. כאן החוט מתרופף והגוף נופל פנימה.'}};
FIG.coll={alt:'שני גופים לפני ואחרי התנגשות',axes:false,h:230,sliders:[{k:'m',l:'מסה 1',min:1,max:6,step:1,v:2},{k:'M',l:'מסה 2',min:1,max:6,step:1,v:4},{k:'v',l:'מהירות 1',min:1,max:9,step:1,v:6},{k:'e',l:'סוג: 0 פלסטית, 1 אלסטית',min:0,max:1,step:1,v:0}],view:[0,14,0,9.5],
 draw({m,M,v,e},g){const u1=e?(m-M)/(m+M)*v:m*v/(m+M),u2=e?2*m/(m+M)*v:u1,s=q=>.55+q*.13,bx=(x,y,q,c)=>g.rect(x-s(q),y,x+s(q),y+2*s(q),c),ar=(x,y,w,c)=>Math.abs(w)>.05&&g.arrow(x,y,x+w*.42,y,c);
  g.line(0,5.4,14,5.4,'ink');g.line(0,.7,14,.7,'ink');g.text(13.2,8.7,'לפני','mute');g.text(13.2,4,'אחרי','mute');bx(2.5,5.4,m,'blue');bx(8,5.4,M,'orange');ar(2.5,8.6,v,'blue');
  const a=e?5:6.2,b=e?8.4:6.2+s(m)+s(M);bx(a,.7,m,'blue');bx(b,.7,M,'orange');ar(a,3.9,u1,'blue');ar(b,e?3.3:3.9,u2,'orange')},
 reads:({m,M,v,e})=>{const u1=e?(m-M)/(m+M)*v:m*v/(m+M),u2=e?2*m/(m+M)*v:u1;return[['מהירות 1 אחרי',u1,'blue'],['מהירות 2 אחרי',u2,'orange'],['התנע (לפני = אחרי)',m*v,'purple'],['אנרגיה שאבדה',m*v*v/2-m*u1*u1/2-M*u2*u2/2,'red']]},
 say:({m,M,e})=>e?(m===M?{ok:true,t:'מסות שוות בהתנגשות אלסטית: הגופים מתחלפים במהירויות.'}:m<M?{t:'הקל פוגע בכבד וחוזר אחורה. האנרגיה נשמרת.'}:{t:'הכבד ממשיך קדימה. האנרגיה נשמרת.'}):{t:'נדבקו, ולכן מהירות אחת לשניהם. התנע נשמר, אבל חלק מהאנרגיה הלך לחום.'}};
FIG.shm={alt:'גרף של תנודה: מקום כנגד זמן',sliders:[{k:'A',l:'משרעת A',min:.1,max:.5,step:.05,v:.4},{k:'T',l:'זמן מחזור T',min:1,max:4,step:.25,v:2.5},{k:'t',l:'זמן',min:0,max:4,step:.05,v:.5}],view:[0,4,-.6,.6],
 draw({A,T,t},g){const w=2*Math.PI/T,f=x=>A*Math.cos(w*x);g.line(0,A,4,A,'mute',{dash:1,w:1.5});g.line(0,-A,4,-A,'mute',{dash:1,w:1.5});g.fn(f,'green');g.pt(t,f(t),'orange')},
 reads:({A,T,t})=>{const w=2*Math.PI/T;return[['x',A*Math.cos(w*t),'green'],['v',-w*A*Math.sin(w*t),'blue'],['a',-w*w*A*Math.cos(w*t),'pink'],['ω = 2π/T',w,'purple']]},
 say:({A,T,t})=>{const c=Math.cos(2*Math.PI*t/T);return Math.abs(Math.abs(c)-1)<.02?{ok:true,t:'קצה: עומד לרגע, והתאוצה הכי גדולה (חזרה פנימה).'}:Math.abs(c)<.07?{ok:true,t:'אמצע: המהירות הכי גדולה, והתאוצה 0.'}:{t:'בין הקצה לאמצע. התאוצה תמיד הפוכה בסימן ל־$x$.'}}};
