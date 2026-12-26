# How to write it

## One idea

The unit of the page. It fits one screen or two on a phone, and ends with something the student can now do. Two to five in a chapter.

| Part | What it is |
|---|---|
| `say` | One sentence in plain Hebrew, no symbols: "הנגזרת אומרת כמה תלול הגרף בנקודה אחת." |
| `fig` | One thing to move, and a line of words that says what just happened ("עובר חלק. גזירה!"). Every idea has one unless there is nothing to see in it. It opens in a state that asks to be moved (a jump, a missing piece), not on the finished answer. |
| `body` | Two or three sentences that explain what he saw. |
| `write` | The bridge to the exam: each thing in Hebrew, and beside it what to write. Points are given for notation, so an idea that is examined always has it. |
| `again` | The same idea through something from daily life: a speedometer, a bicycle, a queue. A different road, not the same words again. |
| `ask` | One question that catches the usual misunderstanding, with a `why` for each wrong option. |
| `zero` | Behind a button, for whoever got nothing from the lecture: what each word and each symbol means, one tiny numeric example, and why the rule is true. It assumes only school maths. |
| `now` | "אתה יודע לפתור שאלות מסוג…" Concrete, tied to a real question type. |

The order matters: idea, picture, words, symbols. A symbol appears only after the thing it names.

## Voice

A friend who got 95 and explains it in the dorm. Second person, short sentences, a number before a letter, an example before the rule. Each symbol is explained the first time. The heavy phrase from the lecture appears once, inside `write`, so he recognises it in the exam.

Leave out history, general cases the course does not ask, and proofs that are not on the exam's list. If a paragraph would not help solve a question from the table, it goes.

## Clean

- The screen shows the question or the idea. Everything else sits behind a small button, and one thing is open at a time.
- Few words in buttons, an icon beside them. Icons where they help to recognise, not everywhere.
- Colour carries meaning. A letter keeps one colour in the formula (`\bl{} \og{} \pk{}`), in the graph, and in the text (`<b class="c-blue">`). Two or three colours in one idea.

## Questions

- `help.a`, what is asked: what is given, what is needed, what is easy to miss. Up to three lines, no method.
- `help.b`, the hint: one push in a direction, best as a question. No formula from the solution.
- `help.k`, the structure: the steps by name, without the calculations.
- `help.g`, the points: what a checker looks for, in percent, summing to 100. Say it is an estimate unless there is an official rubric (`gv:1`).
- A solution explains why each step is done, in half a sentence before the formula.

## Homework groups

- A title says what we do ("לצמצם את הגורם שמתאפס"), not the topic ("גבולות, המשך").
- `nw` compares with the group before, in one sentence: what is the one new thing. If there are two new things, make two groups.
- `in` is what to remember before starting, up to four lines. The full explanation is in the lesson, so link to it (`see`) and do not repeat it.
- The hint is a question or one push. The solution ends, where it is true, with **איפה נופלים:** and one real mistake.

## Traps

Mistakes that cost points in real exams: the wrong line, the right line, and why it is tempting.

## Formulas in Hebrew text

An arrow (→ ⇒) between Hebrew words points the wrong way for someone reading right to left. Write "לכן", "אז", "מ־… ל־…", or put the whole chain in one formula: `$a=b ⇒ c=d$`. The two directions of an "אם ורק אם" are "כיוון אחד" and "הכיוון השני".

Formulas go in `$…$` inside the sentence and `$$…$$` on their own line; use `R` (String.raw) for strings with a backslash. Keep Hebrew out of the formula and beside it. Before a number or a formula write a maqaf: `ב־$1$`. Break a long chain into two lines: the page shrinks a wide formula, but only down to 72%.
