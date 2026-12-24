# לתחזוקה: האתר, השרת וקליטת קורסים

## איך זה בנוי
- `courses/<id>/`: קורס אחד. `course.json` והקבצים, או `page.html` מוכן (מבוא למדמ״ח, שנבנה לפני המנוע).
- `kit/`: המנוע, הסקריפטים והדוגמה. תיקון במנוע מגיע לכל הקורסים בבנייה הבאה.
- `site/`: דף הבית ודף "איך בונים קורס". `catalog.json` הוא כל מה שכתוב על קורס (תואר, שנה, מה יש בתיקייה, מה חסר, עדכונים). `plan.json` הוא הקורסים לפי תוכניות הלימודים הרשמיות של תשפ״ו. `sync.js` מחבר כל דף לשרת.
- `node scripts/artifact.mjs <קובץ>`: עותק של דף הבית ל־claude.ai, עד שכולם עוברים.
- **בכל קריאה של תיקייה או של טופס העדכונים:** מעדכנים את `catalog.json` (files, what, have, need, exams, used, news, checked).
- `worker/`: השרת. `npm run build` בונה את `dist/`. כל push ל־`main` מתפרסם לבד דרך Cloudflare.

## למה כתובת נפרדת מ־MoodlePro
MoodlePro שומר את ה־token של Moodle ב־localStorage של `aorizoro.github.io`. כל דף באותה כתובת יכול לקרוא אותו, גם בתיקייה אחרת. לכן קורסים, ובמיוחד כאלה שאחרים כתבו, לא מתפרסמים לעולם תחת `aorizoro.github.io`.

## הסנכרון
- מפתח אקראי בעוגייה שהדף עצמו לא יכול לקרוא. בשרת יש רק hash שלו ואת ההתקדמות. בלי שם, מייל או סיסמה.
- מכשיר נוסף: קוד של 6 תווים, פעם אחת, ל־10 דקות.
- שמירה לכל היותר פעם בדקה, ועוד אחת כשיוצאים מהדף. שני מכשירים ששמרו במקביל מתמזגים, ואף צד לא נמחק.
- המכסה החינמית, 100,000 בקשות ביום, משותפת לכל השרתים בחשבון, כולל MoodlePro. הדפים עצמם לא נספרים. מתקרבים אליה? מעלים את `GAP` ב־`site/sync.js`.
- `/numbers`: ספירות בלי שמות, עם הקוד של אורי.
- הרעיון הבא: כניסה מ־MoodlePro שמחברת לבד. `soc_id` כבר מסתנכרן שם בין המכשירים, ואפשר לגזור ממנו מפתח (hash, לא הסוד עצמו).

## לקלוט קורס
1. ZIP נפתח בתיקייה ריקה חדשה, לא בתוך המאגר. נכנסים רק `*.js`, `*.json`, `theme.css` ו־`*.md`.
2. `guard.mjs`, `build.mjs`, `check.py`. אחר כך קוראים את הקוד של כל ציור `custom` ב־`FIG`.
3. קוראים את `HANDOFF.md`. פותרים מחדש 10 שאלות אקראיות וכל תשובה שמסומנת `me`. נמצאה טעות אחת? בודקים את כל השאלות.
4. קוראים שני פרקים כמו סטודנט שלא היה בהרצאה, ומסירים מה שלא עוזר לשאלה ממבחן.
5. מוסיפים ל־`courses/`. דף הבית מציג אותו לבד לפי `degrees` ו־`year`, עם קרדיט למי שבנה. חומר ותיקייה מוסיפים ב־`catalog.json`. הסטטוס הוא "בתהליך" עד ששני סטודנטים מהקורס למדו ממנו.
6. את `requests.md` עוברים ומחליטים מה נכנס למנוע.

## Opening without a connection
`site/sw.js` keeps each page a student has opened on the device (network first, the kept copy only when the network fails or takes over 4 seconds). `site/keep.js` turns it on. Progress never passes there: `sync.js` saves on the device and sends when the connection is back. `Alt-Svc: clear` in `_headers` asks Chrome not to use HTTP/3, which failed for the owner in the dorms with `ERR_QUIC_PROTOCOL_ERROR` (25.12.2026). A change to how files are kept: raise `CACHE` in `sw.js`. Test: open a page, stop the server, open it again.
