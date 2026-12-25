Object.assign(COURSE,{
 id:'infi1-lev-5787', title:'אינפי 1 למבחן', fonts:'Assistant:wght@400;600;700&family=Frank+Ruhl+Libre:wght@700', short:'אינפי 1', exam:'2027-01-27', updated:'25.12.2026', links:[['when-thm','book','כל המשפטים, עם הוכחות מלאות']],
 search:'Hebrew exam-prep page for the Calculus 1 course at Machon Lev. One idea at a time, with graphs to move, how to write it in the exam, and real past exam questions with hints and full solutions. Includes a builder for limit definitions, line by line proofs, and full mock exams in the old and new format. Tracks progress. Looks like a squared maths notebook with an orange punched strip.',
 freqN:33,
 freq:{lim:24,def:31,seq:12,cont:22,deriv:32,tan:13,inv:30,asy:28,ext:8,eq:19,int:33,defint:18,area:17,proofs:23},
 groups:[
  {t:'מתחילים מאפס',hue:'green',ch:['base']},
  {t:'גבולות',hue:'blue',ch:['lim','def','seq']},
  {t:'רציפות ונגזרת',hue:'teal',ch:['cont','deriv','tan']},
  {t:'חוקרים פונקציה',hue:'purple',ch:['inv','asy','ext','eq']},
  {t:'אינטגרלים',hue:'orange',ch:['int','defint','area']},
  {t:'הוכחות',hue:'pink',ch:['proofs']}],
 info:[
  {t:'איך נראה המבחן',hue:'blue',html:R`<p><b>בתשפ״ו (ארבעת המועדים):</b> 180 דקות. חלק א׳: עונים על 2 מתוך 3 שאלות פתוחות, 20 נקודות לכל אחת. חלק ב׳: 7 שאלות אמריקאיות, 10 נקודות לכל אחת, עד 60 נקודות.</p><p><b>בתשפ״ג עד תשפ״ה:</b> 180 דקות, 5 מתוך 6 שאלות פתוחות, 20 נקודות לכל אחת.</p><p>עוד לא ידוע לנו איזה מבנה יהיה בתשפ״ז. במבחני הדמה יש את שניהם. בכל השנים מצורף דף נוסחאות, ומותר מחשבון פשוט.</p>`},
  {t:'אם יש לך רק כמה שעות',hue:'orange',html:R`<p>יש נושאים שהופיעו כמעט בכל מבחן שמיינו:</p><ul><li><a href="#int">אינטגרל לא מסוים</a>: 33 מתוך 33.</li><li><a href="#deriv">גזירות ונגזרת</a>: 32.</li><li><a href="#def">הגדרת הגבול</a>: 31.</li><li><a href="#inv">חקירת פונקציה</a>: 30.</li><li><a href="#asy">אסימפטוטות</a>: 28, וגם בכל 16 המבחנים האחרונים.</li></ul><p>ואז לעבור על <a href="#when">מתי עושים מה</a>: מה רואים בשאלה, ומה הצעד הראשון.</p>`},
  {t:'מה אומרים הצבעים והסימנים',hue:'green',html:R`<p>לכל צבע יש משמעות, והוא אותו צבע במשפט, בנוסחה ובגרף.</p><ul><li><b class="c-blue">כחול</b>: הפונקציה, או מה שנתון.</li><li><b class="c-orange">כתום</b>: השיפוע והנגזרת. בהגדרת הגבול: ה־$\og{\varepsilon}$ של היריב.</li><li><b class="c-purple">סגול</b>: מה שאתה בוחר. $\pu{\delta}$, הצבה $\pu{t}$, או הטריק בהוכחה.</li><li><b class="c-pink">ורוד</b>: מה שזז או משתנה, כמו $\pk{h}$, חזקה או $\pk{dt}$.</li><li><b class="c-green">ירוק</b>: התשובה, או הגבול.</li><li><b class="c-red">אדום</b>: המקום שטועים בו.</li></ul><p>כשיש שני צדדים, כמו שמאל וימין או עליון ותחתון, אחד כחול ואחד כתום.</p><p>ליד נוסחאות יש סימן:</p><ul><li>[[s:tr_cosm]] הנוסחה נמצאת בדף הנוסחאות הרשמי. לוחצים ורואים אותה כמו שהיא כתובה שם.</li><li>[[x]] היא לא תהיה מולך במבחן.</li></ul>`},
 {t:'שאלות שחזרו כמעט מילה במילה',hue:'purple',html:R`<ul><li>השטח בין $y^2=4x+8$ לבין $y=x-1$: תשע״ח, תשע״ט ותשפ״ב.</li><li>$\int e^{\sqrt x}dx$: תשע״ט, תשפ״ג ותשפ״ד.</li><li>הגבול של $\frac{1-2^x}{1+2^x}$ עם הוכחה: תשע״ח ותשפ״ו.</li><li>$\int x^3\ln^2x\,dx$: תשע״ח ותשפ״ה.</li><li>$\int \arcsin x\,dx$: תשפ״ג ותשפ״ה.</li><li>$|\sin x-\sin y|\le|x-y|$: תשע״ח ותשפ״ה.</li><li>להוכיח שאם $f'=0$ אז $f$ קבועה: תשע״ח, ופעמיים בתשפ״ה.</li></ul>`},
  {t:'מאיפה החומר, ותודות',hue:'teal',html:R`<p>השאלות ממבחנים אמיתיים, והקישור למבחן מופיע ליד כל שאלה. את מבחני סמסטר ב׳ של תשפ״ו יש לנו רק בצרפתית, והתרגום שלנו.</p><p>ההסברים נשענים גם על סיכומים של סטודנטים. מתחת לכל "הסבר מאפס" כתוב לפי איזה סיכום הוא נכתב, עם קישור לקובץ. תודה ל<b>מיכל טישלר</b> (הזומים והתרגולים של מוריה סגרון, וההרצאות של יפית מעיין), <b>מירי</b> (הרצאות של איבי קדרון), <b>מאיר וינשטאט</b>, <b>שירה קפלין</b>, <b>יאיר יהב</b> (משפטים להוכחה, תשפ״ה), ולמי שהעלה את "אינפי קורס". טבלת הנגזרות עם $u$ היא לפי הטבלה ששלחו בקבוצה.</p><p><a href="https://drive.google.com/drive/folders/1FqleqnZDw7t-l74boTlWk26qxZ3Pdq-D" target="_blank" rel="noopener">התיקייה המשותפת עם כל הסיכומים</a></p><p>מצאת טעות? תכתוב למאיר.</p>`}],
 sheetNote:'זה הדף הרשמי שמצורף למבחן. השווינו אותו לדף שבסוף מבחני תשפ״ג עד תשפ״ו, והוא זהה. בהסברים יש סימן ליד נוסחאות שנמצאות בו.'
});
const D='https://drive.google.com/file/d/',ex=(k,y,s,id,n)=>EXAMS[k]=[y,s,id?D+id+'/view':'',n||''];
const s1='סמסטר א׳, מועד א׳',s2='סמסטר א׳, מועד ב׳',s3='סמסטר ב׳, מועד א׳',s4='סמסטר ב׳, מועד ב׳',fr='תורגם מצרפתית.';
const of='הקישור כולל את הצעת הפתרון הרשמית.';ex('e86a','תשפ״ו',s1,'1uzN_mP6VHSE8gKpuHLCC1L1y5NJWY-uU',of);ex('e86b','תשפ״ו',s2,'1X_Le5HxFQ3jMzANuqIEUtZ4Q57VKmO1X',of);ex('e86c','תשפ״ו',s3,'1vEiDLCxTfBQKvQgSkE7S1hiCncI-7MLk',fr);ex('e86d','תשפ״ו',s4,'1-GMdl6zUNu2-03OFBs-7nM5pVo_8E_sz',fr);
ex('e85a','תשפ״ה',s1,'1dMAraUfM-0FNSrsu-0lAoVSYbI6Fj-FB');ex('e85b','תשפ״ה',s2,'1Tr4qsKVhUyXtylRd1eFDnpTxxJhKJ0Yd');ex('e85c','תשפ״ה',s3,'1NOTJdT9nshd48L8NYMhZct74Bv8iAGHv');ex('e85d','תשפ״ה',s4,'1on5sDwoZqA6N3YpDgDe4SXRiwES3ScrD');
ex('e84a','תשפ״ד',s1,'1eLrQHZbsryUSah-z9IKpz8DuZOuZyPpZ');ex('e84b','תשפ״ד',s2,'1LV_RvbWFOSVV1Irkayt2lfV1ksZ3c3Qa');ex('e84c','תשפ״ד',s3,'1G1b3A4_4_Q9u7_n5qmaLBpYNkPRxhsBv');ex('e84d','תשפ״ד',s4,'1M4ewyNRwjhQeQizGTPUM_aX9z5OYiD5O');
ex('e83a','תשפ״ג',s1,'1ZY7_Llpg39B4flHEHPQNyG1wkeVIAUdu');ex('e83b','תשפ״ג',s2,'1gbEVCdZmOjgq3Ln89RNh_4F60xId9Xea');ex('e83c','תשפ״ג',s3,'1XwBLUHbzmOE19aN-HbdoeT1RCYmxrpqX');ex('e83d','תשפ״ג',s4,'12hGOu3a7gO-hN5ujdJldhT81RehOstH7');
ex('e82a','תשפ״ב',s1,'1K7gXFwxCTmG5YK0O1ljQRyrqEuz_t7_7');ex('e82b','תשפ״ב',s2);ex('e82c','תשפ״ב',s3,'1zQdX07TqW9R4Ibw45bWVAc6-yoFIRhOt');
ex('e81a','תשפ״א',s1,'16_KhoVmWRyQLB_eSQ2pdgW_7mDv2ixCq');ex('e80a','תש״פ',s1,'1U84BmgkyidQ5jGwWrKl-hIqYWyfCSS61');
ex('e79a','תשע״ט',s1,'1xmS10wAscv7dqQkfmokCK7_BTd9kkSk-');ex('e79b','תשע״ט',s2,'1HZO6Yth2yHOsohtBcdw77ki9eCbsTWd1');ex('e79c','תשע״ט',s3,'1qWAo1Yo85CDB3R2_3Dvt3iRrEt4ZmTi1');ex('e79d','תשע״ט',s4,'1YoVNtJ-_AZeqwumiajzG_AS-jRNaz77w');
ex('e78a','תשע״ח',s1,'1OmYDUO4AKAyAcYR2YzFrnefGbEmSVof8');ex('e78b','תשע״ח',s2,'14haLMi-l-OTAW0qNLAzXO62IEIGjsfW9');ex('e78c','תשע״ח',s3,'11EDcSR_YEvlMP6id6W1jKUF1K7BM0f9U');ex('e78d','תשע״ח',s4,'1NtjOL8CMWqbxYjKj2X4OY8MGqoIcCsYI');
const F='https://drive.google.com/drive/folders/';
Object.assign(SRC,{
 mich:['הערות מהתרגולים של מוריה, מיכל טישלר',F+'1TGVqCs-QkhrssvstTvHncFnAQpgAKYq4'],
 zoom:['סיכומי הזומים של מוריה, מיכל טישלר',F+'15Yi-ogbuY6eLdzBpAY9RIVImB441vnof'],
 yaf:['סיכומי ההרצאות של יפית מעיין, מיכל טישלר',F+'1QVYckC9wnBz5O6nn4DfyXJxm_r_AUeIh'],
 shira:['סיכום הקורס, שירה קפלין',''],
 meir:['סיכומי שיעורים, מאיר וינשטאט',F+'1WqvxAtGd4whBr6FKfjj1BoI99z2g9njZ'],
 yahav:['משפטים להוכחה, יאיר יהב (תשפ״ה)',''],
 syl:['סילבוס הקורס, תשפ״ז','']});
// the official formula sheet, word for word. checked against the last page of the 5783-5786 exams. ids are used by [[s:id]] in the texts
const FS=COURSE.fs={
 der_pow:R`(x^a)'=ax^{a-1}`,der_ln:R`(\ln x)'=\dfrac1x`,der_log:R`(\log_ax)'=\dfrac{1}{x\ln a}`,der_exp:R`(e^x)'=e^x`,der_ax:R`(a^x)'=a^x\ln a`,
 der_sin:R`(\sin x)'=\cos x`,der_cos:R`(\cos x)'=-\sin x`,der_tan:R`(\tan x)'=\dfrac{1}{\cos^2x}`,der_cot:R`(\cot x)'=-\dfrac{1}{\sin^2x}`,
 der_asin:R`(\arcsin x)'=\dfrac{1}{\sqrt{1-x^2}}`,der_acos:R`(\arccos x)'=-\dfrac{1}{\sqrt{1-x^2}}`,der_atan:R`(\arctan x)'=\dfrac{1}{1+x^2}`,der_acot:R`(\text{arccot}\,x)'=-\dfrac{1}{1+x^2}`,
 der_sinh:R`(\sinh x)'=\cosh x`,der_cosh:R`(\cosh x)'=\sinh x`,
 int_pow:R`\int x^adx=\dfrac{x^{a+1}}{a+1}+C\ \ (a\ne-1)`,int_x:R`\int\dfrac{dx}{x}=\ln|x|+C`,int_sin:R`\int\sin x\,dx=-\cos x+C`,int_cos:R`\int\cos x\,dx=\sin x+C`,
 int_cos2:R`\int\dfrac{dx}{\cos^2x}=\tan x+C`,int_sin2:R`\int\dfrac{dx}{\sin^2x}=-\cot x+C`,int_ax:R`\int a^xdx=\dfrac{a^x}{\ln a}+C`,int_exp:R`\int e^xdx=e^x+C`,
 int_atan1:R`\int\dfrac{dx}{1+x^2}=\arctan x+C`,int_atan:R`\int\dfrac{dx}{a^2+x^2}=\dfrac1a\arctan\dfrac xa+C`,int_asin1:R`\int\dfrac{dx}{\sqrt{1-x^2}}=\arcsin x+C`,int_asin:R`\int\dfrac{dx}{\sqrt{a^2-x^2}}=\arcsin\dfrac xa+C`,
 int_rootp:R`\int\dfrac{dx}{\sqrt{x^2+a^2}}=\ln\left|x+\sqrt{x^2+a^2}\right|+C`,int_rootm:R`\int\dfrac{dx}{\sqrt{x^2-a^2}}=\ln\left|x+\sqrt{x^2-a^2}\right|+C`,
 int_ln1:R`\int\dfrac{dx}{1-x^2}=\dfrac12\ln\left|\dfrac{1+x}{1-x}\right|+C`,int_ln:R`\int\dfrac{dx}{a^2-x^2}=\dfrac{1}{2a}\ln\left|\dfrac{a+x}{a-x}\right|+C`,int_sinh:R`\int\sinh x\,dx=\cosh x+C`,int_cosh:R`\int\cosh x\,dx=\sinh x+C`,
 tr_sum:R`\sin(x+y)=\sin x\cos y+\sin y\cos x`,tr_csum:R`\cos(x+y)=\cos x\cos y-\sin x\sin y`,tr_tsum:R`\tan(x+y)=\dfrac{\tan x+\tan y}{1-\tan x\tan y}`,
 tr_sin2:R`\sin2x=2\sin x\cos x`,tr_tan2:R`\tan2x=\dfrac{2\tan x}{1-\tan^2x}`,tr_cos2:R`\cos2x=\cos^2x-\sin^2x`,tr_cos2b:R`\cos2x=1-2\sin^2x=2\cos^2x-1`,
 tr_sinp:R`\sin x+\sin y=2\sin\dfrac{x+y}2\cos\dfrac{x-y}2`,tr_sinm:R`\sin x-\sin y=2\sin\dfrac{x-y}2\cos\dfrac{x+y}2`,tr_cosp:R`\cos x+\cos y=2\cos\dfrac{x+y}2\cos\dfrac{x-y}2`,tr_cosm:R`\cos x-\cos y=-2\sin\dfrac{x+y}2\sin\dfrac{x-y}2`,
 sum1:R`\sum\limits_{k=1}^nk=\dfrac{n(n+1)}2`,sum2:R`\sum\limits_{k=1}^nk^2=\dfrac{n(n+1)(2n+1)}6`,sum3:R`\sum\limits_{k=1}^nk^3=\dfrac{n^2(n+1)^2}4`};
const rows=(...a)=>a.map(l=>`<p>${l.split(' ').map(k=>`<span id="f-${k}" class="fl">$${FS[k]}$</span>`).join('')}</p>`).join('');
SHEET.push(
 {t:'נגזרות',html:rows('der_pow','der_ln der_log','der_exp der_ax','der_sin der_cos','der_tan der_cot','der_asin der_acos','der_atan der_acot','der_sinh der_cosh')},
 {t:'אינטגרלים לא מסוימים',html:rows('int_pow','int_x','int_sin int_cos','int_cos2 int_sin2','int_ax int_exp','int_atan1','int_atan','int_asin1','int_asin','int_rootp','int_rootm','int_ln1','int_ln','int_sinh int_cosh')},
 {t:'זהויות טריגונומטריות',html:rows('tr_sum','tr_csum','tr_tsum','tr_sin2','tr_tan2','tr_cos2','tr_cos2b','tr_sinp','tr_sinm','tr_cosp','tr_cosm')},
 {t:'נוסחאות סכימה',html:rows('sum1','sum2','sum3')});
COURSE.memo=[
 ['גבולות',[R`$\displaystyle\lim_{x\to0}\frac{\sin x}x=1$`,R`$f^g=e^{g\ln f}$`,R`$\sqrt{x^2}=|x|$, ולכן במינוס אינסוף $-x$`,R`$\sqrt[n]a\to1$ לכל $a>0$`,'כל הגדרות הגבול. <a href="#def">לפרק</a>']],
 ['נגזרת',[R`$\displaystyle f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$`,R`$(fg)'=f'g+fg'$`,R`$\left(\dfrac fg\right)'=\dfrac{f'g-fg'}{g^2}$`,R`$\left(f(g(x))\right)'=f'(g(x))\cdot g'(x)$`,R`$(f^{-1})'(b)=\dfrac1{f'(a)}$ כאשר $f(a)=b$`,R`משיק: $y=f(a)+f'(a)(x-a)$`,R`נורמל: השיפוע $-\dfrac1{f'(a)}$`]],
 ['אסימפטוטה משופעת',[R`$a=\lim\dfrac{f(x)}x$`,R`$b=\lim\,(f(x)-ax)$`]],
 ['אינטגרלים',[R`$\int uv'=uv-\int u'v$`,R`$\int\dfrac{f'(x)}{f(x)}dx=\ln|f(x)|+C$`,R`$\Delta x=\dfrac{b-a}n,\quad x_k=a+k\Delta x$`,R`שטח: עליון פחות תחתון, או ימני פחות שמאלי`]],
 ['אלגברה',[R`$\sin^2x+\cos^2x=1$`,R`$a^2-b^2=(a-b)(a+b)$`,R`$a^3\pm b^3=(a\pm b)(a^2\mp ab+b^2)$`,'כל המשפטים. <a href="#when-thm">לרשימה</a>']]];
