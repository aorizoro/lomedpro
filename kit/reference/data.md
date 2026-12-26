# The data

Every `*.js` in the course folder is joined into one script: `course.js` first, then by name, each file in its own scope. The arrays below already exist; push into them. `R` is `String.raw`. Text fields are HTML with formulas. `kit/example/` uses every common field, and `courses/infi/` is a full course.

**Keep ids** (`COURSE.id`, chapter `k`, idea `id`, question `id`) once the page is out: saved progress hangs on them.

```js
Object.assign(COURSE,{ id, title, short,          // short goes after "ב": "במבחן באינפי 1"
  exam:'2027-02-01' or '', updated:'24.12.2026', search:'2-4 English sentences on the page',
  groups:[{t:'גבולות', hue:'blue', ch:['lim','cont']}],   // order of the chapters. up to 5 in a group
  info:[{t:'איך נראה המבחן', hue, html}],          // folded lines at the bottom of the home page
  steps, helpLabels, sheetNote })                 // optional: rename the steps or the help buttons
EXAMS.a85=['תשפ״ה','סמסטר א׳, מועד א׳','https://…'];   SRC.hw3=['תרגיל 3','https://…'];
SHEET.push({t, hue, html});                       // the formula sheet given in the exam
```

hues: blue teal green purple pink red orange yellow.

## Chapter

```js
CH.push({ k:'deriv', t, glyph:"$f'(x)$", opt:1?,   // k: a-z0-9. opt: not counted in the progress
  ideas:[{id, t, say, fig?, body?, write?:[[hebrew, formula]], wh?:[title of column 1, title of column 2], again?, ask?:question, now}],
  keys:['לזכור למבחן'],
  demo:{t, p, fig?, lines:[[say, formula?]]},      // or an array. opens line by line
  traps:[{h, bad, good, why}],
  check:question,                                 // answering it marks the chapter as done. a must: without it the step 'practice' (drills, homework, cards) is not shown. It is also the chapter's question in "מה אני כבר יודע?", so it tests the main skill of the chapter and stands alone, without the lesson
  drills:[{p, s}],                                // the method, easy to hard
  cards:[{f, b}, {f, v:0|1, b}],                  // flip card, or true/false
  src:[['hw3','שאלה 2']] })
```

A step with no data disappears from that chapter. An idea is done when he presses "הבנתי, הלאה".

### From zero, and where to read

```js
idea.zero = '<p>…</p>'                            // the "explain from zero" panel: for whoever understood nothing. every idea should have one
COURSE.files={M01:['name of the summary','Drive id']}, COURSE.by={M:'who wrote it'}   // first letter of the code = the writer
idea.zs='M01 T05'   trap.src / drill.src='M01'    // which files it leans on
COURSE.read={deriv:[['M01','what is good in it, pages 63 to 70']]}, COURSE.readTitle='…'   // up to five for a chapter, best first
```

## Question

```js
Q.push({ id, T:['deriv'], t:'short title', p,
  e:'a85', r:'שאלה 1א', pts:10, ch:1?,            // a real exam question. ch: wording shortened
  src:'hw3',                                      // or from homework or a lecture. neither: "בסגנון מבחן"
  o:[…], i:0, why:{1:'…'}, keep:1?,               // options. shuffled unless keep
  a:'3/2' or ['3/2','1.5'], show:'$\\frac32$',    // or a short answer. numbers and fractions are compared by value
  sol, ver:'off'|'calc'|'me', help:{a,b,k,g,gv},  // or a full solution on paper, with the help buttons
  hint, s, fig })                                 // hint and explanation for options and short answers
```

`ver`: off = the course's own solution, calc = recomputed by you, me = your proof.
The home page shows by itself in how many exams each chapter appears, counted from `e`. So put in a question from every sorted exam, or the count is wrong.

### The formula sheet and the exam

```js
COURSE.fs={der_ln:'(\\ln x)\'=\\frac1x'}          // one formula of the official sheet by name
'… [[s:der_ln]] … [[x]]'                          // inside a text: a mark "on the sheet" that opens it, or "not on the sheet, remember it"
q.fs='der_ln int_x'                               // which formulas help in this question
COURSE.freq={deriv:28}, COURSE.freqN:29           // in how many exams a topic appears, when not every exam is in Q
COURSE.links=[["when-thm","book","text"]]   // optional: extra buttons on the home page
COURSE.first=["rec","card"], COURSE.firstWhy:"קודם מה שבטוח במבחן"   // optional: these chapters open the short list, before the order by number of exams
COURSE.when=[{g:'group', ch, s:'what you see in the question', d:'what you do', m:'where people fall'}]   // the "what when" page
COURSE.thm=[{t, ch, y:"when it was asked", c:"conditions", r:"claim", w:"when to use", b:"what breaks without a condition", k:"the trick of the proof", pf:"title of a line-by-line proof in some chapter.demo, or its number in the demo list of x.ch, or [['why',R`$$line$$`],…]", g:0}], COURSE.thmG=[["group title","one line"]], COURSE.thmHead="top line", COURSE.cex=[{ch, c:'false claim', x:'counterexample'}], COURSE.chain=[['A','>','B']]
```

`theme.css` in the course folder is added after the page's own style: change the colour variables there. `COURSE.fonts` replaces the Google Fonts list.

## Homework

Every exercise sheet of the course, in the order that is easiest to learn. The page makes a "ש״ב" screen from it, and puts each exercise in the practice step of its chapters.

```js
COURSE.hwNote='where the sheets come from'        // one line under the list
HW.push({ id:'t3', n:3, t:'רציפות', file:'<drive id>', note:'what is not included',   // id: keep it, the progress hangs on it
  due:'2026-12-31T23:55', soon:1?,                // still open: solutions of what is להגשה stay locked until then. soon: not published yet, due is a guess
  why:'…'?,                                       // instead of the usual sentence about a locked solution
  g:[{ t:'what we do in this group', nw:'what is new here', in:'short intro', see:'cont.jump', p:'common instruction'?,
    q:[['2ג', 1, 'cont asy', text, hint, solution]] }] })   // number in the sheet, 1 = להגשה, chapters, …
HWL.t4='…'                                        // packed solutions. written by hwlock.mjs, never by hand
```

Texts: a new line is a new paragraph, `- ` and `1. ` make lists, `**bold**`, `$formula$`, `<pre>` for code.

**The text form.** `COURSE.hws({id,n,t,file,due}, {1:'*', 3:'א ג'}, R`…`)` writes a whole sheet as one text (see `kit/start/70-hw.js`, and `courses/infi/73-hw1.js`). The second argument is what had to be handed in: `*` = the whole exercise.

**A sheet that is still open:** write it whole in `private/hw4.src.js` (text form), or only the solutions in `private/hw-open.js` as `HWO.t4={'2ג':'…'}`. Then `node kit/scripts/hwlock.mjs courses/<id>` writes the public files. The build stops when an exercise has no solution and is not locked.

## Mock exam

`MOCK.push({id:'m1', t, mins:180, pick:5, q:[['a1a',10],['b1b',12]]})`: question id and points. `pick`: he answers that many of them. `pickIn:[0,6]`: he chooses only among questions 1 to 6, the rest are compulsory. `capIn:[0,8,60]`: questions 1 to 8 together give at most 60. `quiz:1`: a midterm quiz. It is listed separately and stays out of the day plan. Order the list with the exams closest to this year's first: the day plan takes the first ones, and leaves the very first for last. The grade never passes 100. A question with parts: `[['a1a','a1b'],[12,8]]`. `cap`: the most points the multiple choice part can give. `about`: one line on the format.

## Figure

```js
FIG.secant={ alt, h:240?, axes:false?,
  sliders:[{k:'h', l:'מרחק h', min, max, step, v}],
  view:[x0,x1,y0,y1] or v=>[…],
  draw(v,g){ g.fn(x=>x*x,'blue',{from,to,dash}); g.pt(x,y,'green',{hole:1}); g.line(x1,y1,x2,y2,hue,{dash}); g.slope(x,y,m,hue);
    g.arrow(x1,y1,x2,y2,hue); g.area(f,a,b,hue); g.rect(x1,y1,x2,y2,hue); g.band(a,b,hue,'x'|'y'); g.text(x,y,'ε',hue,{dx,dy}) },
  reads:v=>[['שיפוע', 2+v.h, 'orange']],          // numbers under the graph
  say:v=>({ok:true|false|undefined, t:'…'}) }
FIG.kmap={ custom(el,{rich,tx,ic,esc}){ … } }     // anything else: build it inside el, no fixed ids
```

`custom` uses the page's colours (`var(--blue)`, tint `var(--blue-t)`, line `var(--blue-l)`), 44px targets, and must fit 320px.

## What the page does by itself

Tracker, "continue where I stopped", today's summary, wrong-answer list, random questions, cards, all traps, plan by days (Saturday off by default), short route by exam frequency, backup code, account sync, dark mode, text size, focus mode, first-visit page. There is nothing to write for these.
