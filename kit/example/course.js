// Example course: one full chapter, to show the level and the style. Copy the shape, not the content.
Object.assign(COURSE,{
 id:'infi-example',            // stays the same forever: saved progress hangs on it
 title:'אינפי 1 למבחן', short:'אינפי 1', exam:'', updated:'24.12.2026',
 search:'Hebrew exam-prep page for a first calculus course. One idea at a time: a plain sentence, a graph with sliders, how to write it in the exam, then real past exam questions with hints. Tracks progress. Calm pastel page with a light and dark switch.',
 groups:[{t:'נגזרות',hue:'blue',ch:['deriv']}],
 info:[{t:'איך נראה המבחן',html:'<p>לפי תשפ״ה, סמסטר א׳: 180 דקות. עונים על 5 מתוך 6 שאלות, 20 נקודות לכל שאלה. מותר דף הנוסחאות המצורף ומחשבון פשוט.</p>'}],
 sheetNote:'חלק מהנוסחאות שמצורפות למבחן, לפי תשפ״ה.'
});
const DR='https://drive.google.com/file/d/';
Object.assign(EXAMS,{
 a85:['תשפ״ה','סמסטר א׳, מועד א׳',DR+'1dMAraUfM-0FNSrsu-0lAoVSYbI6Fj-FB/view'],
 b85:['תשפ״ה','סמסטר א׳, מועד ב׳',DR+'1Tr4qsKVhUyXtylRd1eFDnpTxxJhKJ0Yd/view']
});
Object.assign(SRC,{
 sola:['הצעת פתרון, תשפ״ה סמסטר א׳ מועד א׳',DR+'103ZJ_LdqFykzDt2yZw-NhsAAXAPzAtzy/view'],
 solb:['הצעת פתרון, תשפ״ה סמסטר א׳ מועד ב׳',DR+'19rxPF_SaUoUevB8BRItWp_juRvayHTE9/view']
});
SHEET.push({t:'נגזרות',hue:'teal',html:R`<p>$(x^a)'=ax^{a-1}$</p><p>$(\sin x)'=\cos x$</p><p>$(\arctan x)'=\dfrac{1}{1+x^2}$</p>`});
MOCK.push({id:'m1',t:'מבחן קצר לדוגמה',mins:40,pick:2,q:[['a1a',10],['b1b',12],['s1',5]]});
