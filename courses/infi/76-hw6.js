// written by hwlock.mjs
COURSE.hws({"id":"t6","n":6,"t":"אינטגרל לא מסוים","file":"1fk8oqDWPhmYbhUmXyHJF8RqSkBiZDJdH","due":"2027-01-18T20:00","soon":1,"note":"את כל התשובות בדקנו בגזירה חזרה. כדאי שגם אתם: גוזרים את התשובה, וצריך לצאת מה שהיה באינטגרל."},{"1":"4 5 6 8 10 12 14 17","2":"3 6 8 10 13 20 26 28 30 32 34 36 37","3":"2 5 8 10 11 12 15 17 19 21","4":"2 3 5 7 13 14 18","5":"2 4 6"},R`
## מיידי: קודם מסדרים, ואז קוראים מהטבלה
nw: הפעולה ההפוכה לגזירה. עוד אין שיטות, רק טבלה ואלגברה.
in: אין כלל לאינטגרל של מנה או מכפלה. לכן **קודם מפרקים**:
- פותחים סוגריים ומחלקים איבר איבר
- שורש הופך לחזקה: $\int x^adx=\frac{x^{a+1}}{a+1}+C$
- מונה ומכנה מאותה חזקה: מוסיפים ומחסירים
בסוף תמיד $+C$.
see: int.which
p: חשב:
@ 1 1 ¦ int ¦ $\int\left(2x^3+\frac3x\right)dx$ ¦ $\int\frac1xdx=\ln|x|$ ¦ $\frac{x^4}2+3\ln|x|+C$
@ 1 2 ¦ int ¦ $\int\frac{x^2+4x-1}xdx$ ¦ חלק כל איבר ב-$x$. ¦ $\int\left(x+4-\frac1x\right)dx=\frac{x^2}2+4x-\ln|x|+C$
@ 1 3 ¦ int ¦ $\int\frac{(x+3)^2}xdx$ ¦ פתח סוגריים ואז חלק. ¦ $\int\left(x+6+\frac9x\right)dx=\frac{x^2}2+6x+9\ln|x|+C$
@ 1 4 ¦ int ¦ $\int\frac{(x-2)^3}{x^2}dx$ ¦ $(x-2)^3=x^3-6x^2+12x-8$
@ 1 6 ¦ int ¦ $\int\sqrt[3]x(\sqrt x+2)dx$ ¦ בכפל מחברים חזקות: $\frac13+\frac12$.
@ 1 7 ¦ int ¦ $\int(x^e+e^x)dx$ ¦ אחד מהם הוא חזקה ואחד מעריכית. ¦ $\frac{x^{e+1}}{e+1}+e^x+C$
@ 1 5 ¦ int ¦ $\int\frac{x^2}{x^2+1}dx$ ¦ הוסף והחסר 1 במונה.
## מיידי עם זהות טריגונומטרית
nw: הביטוי לא בטבלה, אבל אחרי זהות אחת הוא כן.
in: שלוש זהויות מספיקות:
- $\cos^2a=\frac{1+\cos2a}2$, $\sin^2a=\frac{1-\cos2a}2$
- $\tan^2a=\frac1{\cos^2a}-1$
- $\cos2a=\cos^2a-\sin^2a$
see: int.which
p: חשב:
@ 1 11 ¦ int ¦ $\int\frac1{\sin^2x}dx$ ¦ ישר מהטבלה. ¦ $-\cot x+C$
@ 1 10 ¦ int ¦ $\int\tan^2x\,dx$ ¦ $\tan^2x=\frac1{\cos^2x}-1$
@ 1 8 ¦ int ¦ $\int\cos^2\frac x2dx$ ¦ הזווית מוכפלת: $2\cdot\frac x2=x$.
@ 1 9 ¦ int ¦ $\int\left(\cos\frac x2+\sin\frac x2\right)^2dx$ ¦ $\cos^2+\sin^2=1$ ¦ $\int(1+\sin x)dx=x-\cos x+C$
@ 1 12 ¦ int ¦ $\int\frac{\cos2x}{\sin^2x\cos^2x}dx$ ¦ כתוב את המונה כהפרש, ופצל לשני שברים.
@ 1 13 ¦ int ¦ $\int2\sinh x\,dx$ ¦ $(\cosh x)'=\sinh x$ ¦ $2\cosh x+C$
## מיידי עם שורש במכנה
nw: תבניות חדשות מהטבלה: arcsin ו-ln עם שורש.
in: $\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa$, $\int\frac{dx}{a^2+x^2}=\frac1a\arctan\frac xa$, $\int\frac{dx}{\sqrt{x^2±a^2}}=\ln\left|x+\sqrt{x^2±a^2}\right|$.
המקדם של $x^2$ חייב להיות 1. אם לא, מוציאים אותו החוצה.
see: int.which
p: חשב:
@ 1 14 ¦ int ¦ $\int\frac{dx}{\sqrt{1-x^2}}$ ¦ ישר מהטבלה.
@ 1 15 ¦ int ¦ $\int\frac{dx}{\sqrt{x^2-1}}$ ¦ ישר מהטבלה, $a=1$. ¦ $\ln\left|x+\sqrt{x^2-1}\right|+C$
@ 1 16 ¦ int ¦ $\int\frac3{x^2+16}dx$ ¦ $a=4$ ¦ $\frac34\arctan\frac x4+C$
@ 1 18 ¦ int ¦ $\int\frac8{\sqrt{x^2-16}}dx$ ¦ $a=4$ ¦ $8\ln\left|x+\sqrt{x^2-16}\right|+C$
@ 1 17 ¦ int ¦ $\int\frac{dx}{\sqrt{16-4x^2}}$ ¦ הוצא 4 מהשורש. הוא יוצא כ-2.
## הצבה: בפנים ביטוי לינארי
nw: שיטת ההצבה, במקרה הקל ביותר: בפנים יש $ax+b$.
in: אם $\int f(x)dx=F(x)$, אז $\int f(ax+b)dx=\frac1aF(ax+b)$.
פשוט מחלקים ב-$a$. זה עובד **רק** כשבפנים לינארי.
see: int.sub
p: חשב:
@ 2 1 ¦ int ¦ $\int(3x+4)^5dx$ ¦ מחלקים ב-6 וגם ב-3. ¦ $\frac{(3x+4)^6}{18}+C$
@ 2 2 ¦ int ¦ $\int\left(3e^{-x}-2e^{4-3x}\right)dx$ ¦ $a=-1$, ואז $a=-3$. ¦ $-3e^{-x}+\frac23e^{4-3x}+C$
@ 2 3 ¦ int ¦ $\int\left(\frac3{2x+1}-\frac{2x+1}3\right)dx$ ¦ הראשון לוגריתם, השני סתם פולינום.
@ 2 4 ¦ int ¦ $\int(3\sin5x-4\cos6x)dx$ ¦ חלק ב-5 וב-6. ¦ $-\frac35\cos5x-\frac23\sin6x+C$
@ 2 5 ¦ int ¦ $\int\frac{dx}{\cos^23x}$ ¦ טנגנס, חלקי 3. ¦ $\frac13\tan3x+C$
@ 2 6 ¦ int ¦ $\int\tan^22x\,dx$ ¦ קודם הזהות, אחר כך חלק ב-2.
@ 2 28 ¦ int ¦ $\int\left(2\sin^23x+5\cos^24x\right)dx$ ¦ הקטנת חזקה: הזווית מוכפלת.
## הצבה: הנגזרת של הפנים כבר כתובה
nw: בפנים יש ביטוי לא לינארי, ולכן חייבים לראות את הנגזרת שלו בחוץ.
in: מסמנים $t$ = הפנים, ואז $dt=t'dx$. אם $t'$ מופיע (עד כדי מספר), זה עובד.
המקרה הנפוץ: $\int\frac{f'}fdx=\ln|f|+C$. כשהמונה הוא נגזרת המכנה, זה לוג.
see: int.sub
p: חשב:
@ 2 14 ¦ int ¦ $\int\frac{x^2}{x^3+4}dx$ ¦ $(x^3+4)'=3x^2$ ¦ $\frac13\ln|x^3+4|+C$
@ 2 15 ¦ int ¦ $\int\frac{e^x}{1+e^x}dx$ ¦ המונה הוא נגזרת המכנה. ¦ $\ln(1+e^x)+C$
@ 2 16 ¦ int ¦ $\int\frac{x+x^3}{x^4+2x^2}dx$ ¦ $(x^4+2x^2)'=4(x^3+x)$ ¦ $\frac14\ln(x^4+2x^2)+C$
@ 2 17 ¦ int ¦ $\int\frac{\sin2x}{3+\cos2x}dx$ ¦ נגזרת המכנה: $-2\sin2x$ ¦ $-\frac12\ln(3+\cos2x)+C$
@ 2 19 ¦ int ¦ $\int\frac{x+e^{2x}}{x^2+e^{2x}}dx$ ¦ נגזרת המכנה: $2x+2e^{2x}$ ¦ $\frac12\ln(x^2+e^{2x})+C$
@ 2 25 ¦ int ¦ $\int\tan x\,dx$ ¦ $\frac{\sin x}{\cos x}$ ¦ $-\ln|\cos x|+C$
@ 2 24 ¦ int ¦ $\int\frac{dx}{x\ln x}$ ¦ $t=\ln x$ ¦ $\int\frac{dt}t=\ln|\ln x|+C$
@ 2 34 ¦ int ¦ $\int\frac{\tan(\ln x)}xdx$ ¦ $t=\ln x$, ואז סעיף 25.
@ 2 10 ¦ int ¦ $\int\frac x{\sqrt{16-4x^2}}dx$ ¦ $t=16-4x^2$. (בלי ה-$x$ במונה זה היה arcsin.)
@ 2 11 ¦ int ¦ $\int\frac{3x}{\sqrt{x^2-16}}dx$ ¦ $t=x^2-16$ ¦ $\frac32\int t^{-1/2}dt=3\sqrt{x^2-16}+C$
@ 2 13 ¦ int ¦ $\int\frac{4x}{\sqrt[3]{x^2+7}}dx$ ¦ $t=x^2+7$
@ 2 20 ¦ int ¦ $\int\frac{\sin\sqrt x}{\sqrt x}dx$ ¦ $t=\sqrt x$
@ 2 21 ¦ int ¦ $\int(x+1)(2x^2+4x-5)^6dx$ ¦ נגזרת הפנים: $4(x+1)$ ¦ $\frac14\cdot\frac{t^7}7=\frac{(2x^2+4x-5)^7}{28}+C$
@ 2 22 ¦ int ¦ $\int\frac{2x+3}{(x^2+3x+1)^{10}}dx$ ¦ $\int t^{-10}dt$. זה לא לוג! ¦ $-\frac1{9(x^2+3x+1)^9}+C$
@ 2 23 ¦ int ¦ $\int\frac{e^{\arctan x}}{1+x^2}dx$ ¦ $t=\arctan x$ ¦ $e^{\arctan x}+C$
@ 2 18 ¦ int ¦ $\int\frac{e^x}{1+e^{2x}}dx$ ¦ $e^{2x}=(e^x)^2$ ¦ $t=e^x$: $\int\frac{dt}{1+t^2}=\arctan(e^x)+C$
## לפצל את המונה
nw: המונה הוא תערובת: חלק ממנו לוג, וחלק arctan.
in: מכנה $x^2+a^2$ בלי פירוק: את ה-$x$ שבמונה שולחים ל-$\ln$, ואת המספר ל-$\arctan$.
אם חזקת המונה גדולה או שווה למכנה, קודם מחלקים.
see: int.sq
p: חשב:
@ 2 7 ¦ int ¦ $\int\frac{2x+1}{x^2+16}dx$ ¦ $\frac{2x}{x^2+16}+\frac1{x^2+16}$ ¦ $\ln(x^2+16)+\frac14\arctan\frac x4+C$
@ 2 12 ¦ int ¦ $\int\frac{x+4}{x^2+7}dx$ ¦ $a=\sqrt7$ ¦ $\frac12\ln(x^2+7)+\frac4{\sqrt7}\arctan\frac x{\sqrt7}+C$
@ 2 8 ¦ int ¦ $\int\frac{x^2}{x^2+9}dx$ ¦ הוסף והחסר 9.
@ 2 9 ¦ int ¦ $\int\frac{x^4}{x^2+4}dx$ ¦ $x^4=(x^2+4)(x^2-4)+16$ ¦ $\int\left(x^2-4+\frac{16}{x^2+4}\right)dx=\frac{x^3}3-4x+8\arctan\frac x2+C$
## מכפלות של סינוס וקוסינוס
nw: שתי זהויות חדשות: מכפלה לסכום, ו"לשמור אחד בצד".
in: **זוויות שונות** ($\sin2x\cos3x$): הופכים מכפלה לסכום.
**אותה זווית, ויש חזקה אי זוגית:** שומרים גורם אחד בשביל $dt$, ואת השאר מעבירים עם $\sin^2+\cos^2=1$.
see: int.sub
p: חשב:
@ 2 29 ¦ int ¦ $\int\sin2x\cos3x\,dx$ ¦ $\sin a\cos b=\frac12(\sin(a+b)+\sin(a-b))$ ¦ $\frac12\int(\sin5x-\sin x)dx=-\frac1{10}\cos5x+\frac12\cos x+C$
@ 2 30 ¦ int ¦ $\int\sin2x\sin5x\,dx$ ¦ $\sin a\sin b=\frac12(\cos(a-b)-\cos(a+b))$
@ 2 31 ¦ int ¦ $\int(\cos3x-\cos x)^2dx$ ¦ פתח סוגריים. באמצע: $2\cos3x\cos x=\cos4x+\cos2x$ ¦ $\int\left(1+\frac12\cos6x-\cos4x-\frac12\cos2x\right)dx$
$=x+\frac1{12}\sin6x-\frac14\sin4x-\frac14\sin2x+C$
@ 2 33 ¦ int ¦ $\int\sin x\cos^5x\,dx$ ¦ $t=\cos x$ ¦ $-\int t^5dt=-\frac{\cos^6x}6+C$
@ 2 32 ¦ int ¦ $\int\frac{\sin x}{\cos^7x}dx$ ¦ $t=\cos x$, $dt=-\sin x\,dx$
@ 2 35 ¦ int ¦ $\int\tan x\cdot\frac1{\cos^2x}dx$ ¦ $t=\tan x$ ¦ $\frac{\tan^2x}2+C$ (אם יצא $\frac1{2\cos^2x}$, גם נכון: ההבדל הוא קבוע.)
@ 2 37 ¦ int ¦ $\int\cos^3x\,dx$ ¦ $\cos^2x\cdot\cos x$
@ 2 36 ¦ int ¦ $\int\sin^3x\cos^2x\,dx$ ¦ מי בחזקה אי זוגית? שמור ממנו אחד.
## הצבה שמעלימה שורש
nw: הנגזרת לא מופיעה. מציבים כדי להיפטר מהשורש, ומחליפים גם את $x$ וגם את $dx$.
in: $t=\sqrt{\ldots}$, מבודדים $x$, וגוזרים כדי לקבל $dx$.
$\sqrt{1-x^2}$: מציבים $x=\sin t$.
see: int.sub
p: חשב:
@ 2 26 ¦ int ¦ $\int\frac{dx}{x+3\sqrt x}$ ¦ $t=\sqrt x$, $x=t^2$, $dx=2t\,dt$
@ 2 27 ¦ int ¦ $\int x^2\sqrt{x+3}\,dx$ ¦ $t=\sqrt{x+3}$, $x=t^2-3$ ¦ $\int(t^2-3)^2\cdot t\cdot2t\,dt=2\int(t^6-6t^4+9t^2)dt=\frac27t^7-\frac{12}5t^5+6t^3+C$, כאשר $t=\sqrt{x+3}$.
@ 2 38 ¦ int ¦ $\int\sqrt{1-x^2}\,dx$ (הצב $x=\sin t$) ¦ $\cos t\cdot\cos t\,dt$ ¦ $\int\cos^2t\,dt=\frac t2+\frac{\sin t\cos t}2=\frac12\left(\arcsin x+x\sqrt{1-x^2}\right)+C$
## בחלקים: פולינום כפול משהו
nw: שיטה חדשה למכפלה, כשהצבה לא עובדת.
in: $\int uv'=uv-\int u'v$. בוחרים $u$ = מה ש**נהיה פשוט יותר כשגוזרים**.
פולינום כפול $\sin,\cos,e^x$: $u$ הוא הפולינום. חזקה 2? פעמיים בחלקים.
see: int.parts
p: חשב:
@ 3 1 ¦ int ¦ $\int x\sin2x\,dx$ ¦ $u=x$ ¦ $-\frac x2\cos2x+\frac14\sin2x+C$
@ 3 3 ¦ int ¦ $\int xe^{-x}dx$ ¦ $v=-e^{-x}$ ¦ $-xe^{-x}-e^{-x}+C$
@ 3 10 ¦ int ¦ $\int x\sinh2x\,dx$ ¦ $u=x$, $v=\frac12\cosh2x$
@ 3 2 ¦ int ¦ $\int x^2\cos3x\,dx$ ¦ פעמיים. בכל פעם $u$ הוא הפולינום.
@ 3 16 ¦ int ¦ $\int x^3e^{2x}dx$ ¦ שלוש פעמים. ¦ $e^{2x}\left(\frac{x^3}2-\frac{3x^2}4+\frac{3x}4-\frac38\right)+C$
@ 3 8 ¦ int ¦ $\int\frac x{\cos^2x}dx$ ¦ $v=\tan x$
@ 3 9 ¦ int ¦ $\int\frac x{\sinh^2x}dx$ ¦ $v=-\coth x$ ¦ $-x\coth x+\int\frac{\cosh x}{\sinh x}dx=-x\coth x+\ln|\sinh x|+C$
## בחלקים: ln, arctan ו-arcsin
nw: עכשיו הפולינום הוא $v'$, ומי שגוזרים הוא ה-$\ln$ או ה-$\arctan$. גם כשהם לבד.
in: אם יש רק $\ln x$, כותבים $1\cdot\ln x$ עם $v'=1$, $v=x$.
אחרי הגזירה נעלמת הפונקציה המסובכת ונשאר שבר.
see: int.parts
p: חשב:
@ 3 7 ¦ int ¦ $\int\ln x\,dx$ ¦ $1\cdot\ln x$ ¦ $x\ln x-\int x\cdot\frac1xdx=x\ln x-x+C$
@ 3 4 ¦ int ¦ $\int x\ln x\,dx$ ¦ $u=\ln x$ ¦ $\frac{x^2}2\ln x-\frac{x^2}4+C$
@ 3 5 ¦ int ¦ $\int x^2\ln x\,dx$ ¦ $u=\ln x$
@ 3 6 ¦ int ¦ $\int\frac{\ln x}{x^2}dx$ ¦ $v=-\frac1x$ ¦ $-\frac{\ln x}x+\int\frac{dx}{x^2}=-\frac{\ln x+1}x+C$
@ 3 15 ¦ int ¦ $\int\ln^2x\,dx$ ¦ $(\ln^2x)'=\frac{2\ln x}x$. בפעם השנייה יש לך כבר סעיף 7.
@ 3 11 ¦ int ¦ $\int\arctan x\,dx$ ¦ $1\cdot\arctan x$
@ 3 12 ¦ int ¦ $\int x\arctan x\,dx$ ¦ אחרי החלקים מופיע $\frac{x^2}{1+x^2}$.
@ 3 13 ¦ int ¦ $\int\arcsin x\,dx$ ¦ $1\cdot\arcsin x$ ¦ $x\arcsin x-\int\frac x{\sqrt{1-x^2}}dx=x\arcsin x+\sqrt{1-x^2}+C$
@ 3 14 ¦ int ¦ $\int x\arcsin x\,dx$ ¦ $\frac{x^2}{\sqrt{1-x^2}}=\frac1{\sqrt{1-x^2}}-\sqrt{1-x^2}$, ושאלה 2 סעיף 38. ¦ $\frac{x^2}2\arcsin x-\frac12\int\frac{x^2}{\sqrt{1-x^2}}dx=\left(\frac{x^2}2-\frac14\right)\arcsin x+\frac x4\sqrt{1-x^2}+C$
## בחלקים: האינטגרל חוזר לעצמו
nw: אף אחד לא נהיה פשוט יותר. אבל אחרי פעמיים מקבלים שוב את מה שהתחלנו ממנו, ופותרים משוואה.
in: קוראים לאינטגרל $I$. אחרי שתי פעמים בחלקים (באותה בחירה!) יוצא $I=\ldots-kI$. מעבירים אגף.
see: int.parts
p: חשב:
@ 3 18 ¦ int ¦ $\int e^x\sin2x\,dx$ ¦ פעמיים, $u$ הוא תמיד $e^x$ או תמיד הטריגונומטרי. ¦ $I=e^x\sin2x-2\int e^x\cos2x\,dx=e^x\sin2x-2e^x\cos2x-4I$
$I=\frac{e^x(\sin2x-2\cos2x)}5+C$
@ 3 19 ¦ int ¦ $\int e^{3x}\cos4x\,dx$ ¦ כמו הסעיף הקודם. שים לב למקדמים $\frac13$ ו-4.
@ 3 20 ¦ int ¦ $\int\sin(\ln x)dx$ ¦ $1\cdot\sin(\ln x)$, פעמיים. ¦ $I=x\sin(\ln x)-\int\cos(\ln x)dx=x\sin(\ln x)-x\cos(\ln x)-I$
$I=\frac x2(\sin(\ln x)-\cos(\ln x))+C$
@ 3 21 ¦ int ¦ $\int\cos(\ln x)dx$ ¦ כמו הסעיף הקודם.
@ 3 17 ¦ int ¦ $\int e^{\sqrt x}dx$ ¦ קודם הצבה $t=\sqrt x$, ורק אחר כך בחלקים.
## שברים חלקיים: רק גורמים לינאריים
nw: מכנה שמתפרק לגמרי. מפרקים שבר אחד גדול לכמה קטנים, וכל אחד הוא לוג.
in: **קיצור:** כדי למצוא את המקדם של $\frac A{x-a}$, מכסים את $(x-a)$ במכנה ומציבים $x=a$ במה שנשאר.
קודם בודקים: חזקת המונה **קטנה** מהמכנה? אם לא, מחלקים.
see: int.pf
p: חשב:
@ 4 16 ¦ int ¦ $\int\frac{3x-4}{x+1}dx$ ¦ $3x-4=3(x+1)-7$ ¦ $3x-7\ln|x+1|+C$
@ 4 1 ¦ int ¦ $\int\frac{20}{(2x+1)(x-2)}dx$ ¦ הצב $x=2$ ו-$x=-\frac12$. ¦ $\frac{-8}{2x+1}+\frac4{x-2}$
$-4\ln|2x+1|+4\ln|x-2|+C$
@ 4 2 ¦ int ¦ $\int\frac{4x^2-3x-4}{x(x-1)(x+2)}dx$ ¦ שלושה גורמים: הצב 0, 1, $-2$.
@ 4 3 ¦ int ¦ $\int\frac{x^2+5x+5}{x(x^2-25)}dx$ ¦ $x^2-25=(x-5)(x+5)$
@ 4 17 ¦ int ¦ $\int\frac{x^2+4x+5}{x^2-4x+3}dx$ ¦ חזקות שוות: קודם מוציאים 1. ¦ $1+\frac{8x+2}{(x-1)(x-3)}=1-\frac5{x-1}+\frac{13}{x-3}$
$x-5\ln|x-1|+13\ln|x-3|+C$
@ 4 10 ¦ int ¦ $\int\frac3{(2x-3)(x+1)^2}dx$ ¦ גורם בריבוע נותן שני שברים: $\frac B{x+1}+\frac C{(x+1)^2}$ ¦ $\frac{12/25}{2x-3}-\frac{6/25}{x+1}-\frac{3/5}{(x+1)^2}$
$\frac6{25}\ln|2x-3|-\frac6{25}\ln|x+1|+\frac3{5(x+1)}+C$
@ 4 13 ¦ int ¦ $\int\frac{x^2-4}{(x-1)(x+5)^2}dx$ ¦ $\frac A{x-1}+\frac B{x+5}+\frac C{(x+5)^2}$. את $B$ מוצאים לפי מקדם $x^2$.
## מכנה ריבועי שלא מתפרק
nw: אין שורשים, אז אין לוגים של גורמים. משלימים לריבוע, ומקבלים $\ln$ ועוד $\arctan$.
in: 1. כותבים את המונה כ: מספר כפול (נגזרת המכנה) ועוד מספר.
2. החלק הראשון הוא $\ln$ של המכנה.
3. לחלק השני משלימים ריבוע: $x^2+2x+5=(x+1)^2+4$, ומקבלים $\arctan$.
see: int.sq
p: חשב:
@ 4 6 ¦ int ¦ $\int\frac{x+3}{x^2+6x+13}dx$ ¦ $(x^2+6x+13)'=2(x+3)$ ¦ $\frac12\ln(x^2+6x+13)+C$
@ 4 4 ¦ int ¦ $\int\frac{3x-4}{x^2+5}dx$ ¦ פצל לשני שברים. ¦ $\frac32\ln(x^2+5)-\frac4{\sqrt5}\arctan\frac x{\sqrt5}+C$
@ 4 5 ¦ int ¦ $\int\frac{3x-4}{x^2+2x+5}dx$ ¦ $3x-4=\frac32(2x+2)-7$
@ 4 15 ¦ int ¦ $\int\frac{2x^3-4x+3}{x^2+1}dx$ ¦ חילוק: $2x$, ושארית $-6x+3$. ¦ $x^2-3\ln(x^2+1)+3\arctan x+C$
@ 4 18 ¦ int ¦ $\int\frac{x^2-4x+3}{x^2+4x+5}dx$ ¦ קודם הוצא 1. המכנה: $(x+2)^2+1$
## הכול ביחד: גורם לינארי וגם ריבועי
nw: משלבים את שתי הקבוצות הקודמות באותו שבר.
in: מעל גורם ריבועי שלא מתפרק כותבים $Bx+C$, לא מספר בלבד.
מוצאים את $A$ בכיסוי, את $B$ לפי החזקה הגבוהה, ואת $C$ בהצבת $x=0$.
see: int.sq
p: חשב:
@ 4 9 ¦ int ¦ $\int\frac{x^2+5x+2}{(1+x^2)(1+x)}dx$ ¦ $\frac A{x+1}+\frac{Bx+C}{x^2+1}$ ¦ $A=-1,\ B=2,\ C=3$
$-\ln|x+1|+\ln(x^2+1)+3\arctan x+C$
@ 4 14 ¦ int ¦ $\int\frac{5x^3-3x^2+2x-1}{x^2(x^2+1)}dx$ ¦ $\frac Ax+\frac B{x^2}+\frac{Cx+D}{x^2+1}$. השווה מקדמים.
@ 4 11 ¦ int ¦ $\int\frac{2x-3}{(x^2+2x+2)(x+1)}dx$ ¦ $A=-5$ ¦ $\frac{-5}{x+1}+\frac{5x+7}{x^2+2x+2}$, ו-$5x+7=\frac52(2x+2)+2$
$-5\ln|x+1|+\frac52\ln(x^2+2x+2)+2\arctan(x+1)+C$
@ 4 12 ¦ int ¦ $\int\frac{x^2-3x-8}{(x^2+4x+5)(x+1)}dx$ ¦ $A=-2$ ¦ $\frac{-2}{x+1}+\frac{3x+2}{x^2+4x+5}$, ו-$3x+2=\frac32(2x+4)-4$
$-2\ln|x+1|+\frac32\ln(x^2+4x+5)-4\arctan(x+2)+C$
@ 4 7 ¦ int ¦ $\int\frac{2x-1}{x^3+1}dx$ ¦ $x^3+1=(x+1)(x^2-x+1)$. הריבועי לא מתפרק.
@ 4 8 ¦ int ¦ $\int\frac{4x+6}{x^3-8}dx$ ¦ $(x-2)(x^2+2x+4)$ ¦ $\frac{7/6}{x-2}-\frac{7x+4}{6(x^2+2x+4)}$, ו-$7x+4=\frac72(2x+2)-3$
$\frac76\ln|x-2|-\frac7{12}\ln(x^2+2x+4)+\frac1{2\sqrt3}\arctan\frac{x+1}{\sqrt3}+C$
## הצבה, ואז שברים חלקיים
nw: מסכם את הדף: קודם מזהים הצבה, ומגיעים לשבר מהקבוצות הקודמות.
in: מחפשים ביטוי שחוזר ($e^x$, $\sin x$, $\tan x$, $\ln x$) ושהנגזרת שלו נמצאת במונה. קוראים לו $t$, ומה שנשאר הוא שבר רגיל.
see: int.which
p: חשב:
@ 5 1 ¦ int ¦ $\int\frac{2e^{2x}+3e^x}{e^{2x}-5e^x+6}dx$ ¦ $t=e^x$ ¦ $\int\frac{2t+3}{(t-2)(t-3)}dt=-7\ln|e^x-2|+9\ln|e^x-3|+C$
@ 5 2 ¦ int ¦ $\int\frac{\sin2x-\cos x}{\sin^2x-2\sin x}dx$ ¦ $\sin2x=2\sin x\cos x$, והוצא $\cos x$.
@ 5 3 ¦ int ¦ $\int\frac{1+\tan^2x}{\tan^2x-4}dx$ ¦ $1+\tan^2x=\frac1{\cos^2x}$ ¦ $t=\tan x$: $\int\frac{dt}{t^2-4}=\frac14\ln\left|\frac{\tan x-2}{\tan x+2}\right|+C$
@ 5 4 ¦ int ¦ $\int\frac{3e^x}{\sqrt{1-e^{2x}}}dx$ ¦ $t=e^x$. איזו תבנית זו?
@ 5 5 ¦ int ¦ $\int\frac2{x\ln^2x+9x}dx$ ¦ הוצא $x$ במכנה. ¦ $t=\ln x$: $\int\frac{2\,dt}{t^2+9}=\frac23\arctan\frac{\ln x}3+C$
@ 5 6 ¦ int ¦ $\int\frac{3+2\ln x}{x\ln^2x-9x}dx$ ¦ הוצא $x$ במכנה, ואז שברים חלקיים.`);
