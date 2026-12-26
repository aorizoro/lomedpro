"""python3 check.py <course folder> [shots folder] : opens the built page like a student, on a phone and on a computer.
Needs playwright and a Chrome. KaTeX is served from <course folder>/node_modules (npm i katex@0.16.9 --no-save)."""
import sys, os, re, shutil
from playwright.sync_api import sync_playwright
D = os.path.abspath(sys.argv[1]); SH = os.path.abspath(sys.argv[2]) if len(sys.argv) > 2 else None
URL = 'file://' + D + '/index.html'; KX = next((p for p in (D + '/node_modules/katex/dist/', os.getcwd() + '/node_modules/katex/dist/') if os.path.isdir(p)), D + '/node_modules/katex/dist/')
if SH: os.makedirs(SH, exist_ok=True)
errs, bad = [], []
OVF = """()=>{const W=document.documentElement.clientWidth,o=[];if(document.documentElement.scrollWidth>W+1)o.push('PAGE');document.querySelectorAll('#app *,#nav *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.right>W+2||r.left<-2)&&!e.closest('pre,.scroll,.katex-display,svg,textarea,.bg .no,.bg .yes,.les>table,.katex'))o.push(e.tagName+'.'+e.className+': '+(e.textContent||'').slice(0,40))});
document.querySelectorAll('.katex').forEach(k=>{const r=k.getBoundingClientRect();if(r.width&&!k.closest('.katex-display,.bg .no,.bg .yes')&&(r.right>W+2||r.left<-2))o.push('wide inline formula: '+k.textContent.slice(0,40))});document.querySelectorAll('.katex-display').forEach(k=>{if(k.clientWidth&&(k.scrollWidth>k.clientWidth+3||[...k.children].some(z=>z.scrollWidth>z.clientWidth+4&&k.classList.contains('fms'))))o.push('formula too wide for a phone, split it into lines: '+k.textContent.slice(0,50))});return o.slice(0,3)}"""
TXT = """()=>{const c=document.querySelector('#app').cloneNode(true);c.querySelectorAll('.katex').forEach(x=>x.remove());const t=c.textContent,o=[];for(const r of[/undefined|NaN|\\[object/,/&(#\\d+|lt|gt|quot);/,/\\$[^$]{1,40}\\$/,/\\\\(frac|lim|to|cdot)/,/\\*\\*[א-ת]/])if(r.test(t))o.push(t.match(r)[0]);if(document.querySelector('#app .katex-error'))o.push('formula error: '+document.querySelector('.katex-error').title.slice(0,80));return o}"""
def route(r):
    u = r.request.url
    if u.startswith('file:') or u.startswith('data:') or u.startswith('blob:'): return r.continue_()
    m = re.search(r'katex@[\d.]+/dist/(.+?)(?:\?|$)', u)
    if m and os.path.exists(KX + m[1]): return r.fulfill(path=KX + m[1], headers={'Access-Control-Allow-Origin': '*'})
    return r.abort()
with sync_playwright() as pw:
    exe = next((p for p in ('/usr/bin/google-chrome', shutil.which('chromium') or '', shutil.which('chromium-browser') or '') if p and os.path.exists(p)), None)
    b = pw.chromium.launch(executable_path=exe, args=['--no-sandbox']) if exe else pw.chromium.launch()
    for w in (360, 1200):
        c = b.new_context(viewport={'width': w, 'height': 780}, color_scheme='dark' if w > 1000 else 'light'); c.route('**/*', route); p = c.new_page()
        p.on('pageerror', lambda e: errs.append(str(e))); p.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'ERR_FAILED' not in m.text else None)
        def see(tag):
            p.wait_for_timeout(60)
            for x in p.evaluate(OVF) + p.evaluate(TXT): bad.append(f'{w}px {tag}: {x}')
        def go(h): p.evaluate('h=>{location.hash=h}', h); p.wait_for_timeout(70)
        def shot(n):
            if SH: p.screenshot(path=f'{SH}/{n}-{w}.png', full_page=True)
        p.goto(URL); p.wait_for_timeout(300)
        if not p.evaluate('!!window.katex'): bad.append('katex did not load: formulas were not seen')
        see('start'); shot('start')
        for h in ('home', 'tests', 'sheet', 'sheet-x', 'when', 'when-thm', 'when-cex', 'track', 'plan', 'fast', 'traps', 'cards', 'drill', 'wrong'):
            go(h); p.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)"); see(h)
            if p.locator('#app .fs[data-fs]').count(): p.evaluate("document.querySelectorAll('#app .fs[data-fs]').forEach(b=>b.click())"); see(h + ' with formulas open')
        ks = p.evaluate("(location.hash='home',new Promise(r=>setTimeout(()=>r([...document.querySelectorAll('.map a')].map(a=>a.hash.slice(1))),80)))")
        n = {'ideas': 0, 'questions': 0, 'sliders': 0}
        for k in ks:
            go(k + '-l'); dots = p.locator('.dots button').count(); shot(k + '-idea')
            for i in range(dots):
                p.locator('.dots button').nth(i).click(); p.wait_for_timeout(30)
                for q in p.locator('.rest>.hp [data-hp]').all(): q.click(); see(f'{k} idea {i+1}')
                for s in p.locator('.idea input[type=range]').all():
                    n['sliders'] += 1
                    for v in ('min', 'max'): s.evaluate("(e,v)=>{e.value=e[v];e.dispatchEvent(new Event('input',{bubbles:true}))}", v); see(f'{k} idea {i+1} slider {v}')
                p.locator('.got').click(); n['ideas'] += 1; p.wait_for_timeout(30)
            if p.locator('#kn .know').count() != 1: bad.append(f'{k}: the "what you know now" list did not appear')
            see(k + ' end of lesson')
            for s in p.evaluate("[...document.querySelectorAll('#steps a')].map(a=>a.dataset.s)"):
                go(f'{k}-{s}'); see(f'{k}-{s}')
                if s == 'd':
                    for m in p.locator('.dm').all():
                        while m.locator('.nxs:enabled').count(): m.locator('.nxs').click()
                    see(k + ' worked solution'); shot(k + '-steps')
                if s == 'x':
                    for d in p.locator('.ex[data-id]').all():
                        d.locator('summary').first.click(); p.wait_for_timeout(30); n['questions'] += 1; i = d.get_attribute('data-id'); see('Q ' + i + ' open')
                        for q in d.locator('[data-hp]').all(): d.locator(f'[data-hp="{q.get_attribute("data-hp")}"]').click(); see('Q ' + i)
                        if d.locator('.solve.main').count():
                            d.locator('.solve').click(); g = d.locator('[data-hp=g]')
                            if g.count():
                                g.click()
                                for x in range(d.locator('[data-g]').count()): d.locator('[data-g]').nth(x).check()
                                if '100%' not in d.locator('.sum').inner_text(): bad.append(f'Q {i}: the points do not reach 100%')
                            see('Q ' + i + ' solution'); d.locator('.yes').click()
                    shot(k + '-questions')
        for h in p.evaluate("(location.hash='tests',new Promise(r=>setTimeout(()=>r([...document.querySelectorAll('a[href^=\"#exam-\"]')].map(a=>a.hash.slice(1))),80)))"):
            go(h); p.click('#go'); see(h); p.click('#sb2'); p.click('#sb2'); p.wait_for_timeout(60); see(h + ' submitted')
        go('track'); before = p.locator('.big').inner_text(); see('track'); shot('track'); p.reload(); p.wait_for_timeout(250)
        if p.locator('.big').inner_text() != before or before == '0%': bad.append(f'{w}px: progress was not kept ({before})')
        go('home'); see('home with progress'); shot('home'); print(w, 'px:', len(ks), 'chapters', n, 'tracker', before)
        # homework: every sheet twice, once as today and once after all the dates, with every intro, hint and solution open
        go('hw'); hs = p.evaluate("[...document.querySelectorAll('#app .hwl a')].map(a=>a.hash.slice(1))"); see('hw'); shot('hw')
        if hs:
            nq = 0
            for late in (0, 1):
                if late:
                    p = c.new_page(); p.on('pageerror', lambda e: errs.append(str(e)))
                    p.add_init_script("Date.now=()=>+new Date('2035-01-01')"); p.goto(URL); p.wait_for_timeout(300)
                for h in hs + [k + '-t' for k in ks]:
                    go(h); p.evaluate("document.querySelectorAll('#hwp details').forEach(d=>d.open=true)"); p.wait_for_timeout(60); see(h + ' homework')
                    p.evaluate("document.querySelectorAll('[data-in]').forEach(b=>b.click())"); see(h + ' homework intros')
                    for t in ('h', 's'):
                        p.evaluate("t=>document.querySelectorAll('.hwq [data-b='+t+']').forEach(b=>b.click())", t); see(h + (' homework hints' if t == 'h' else ' homework solutions'))
                    if late: nq += p.locator('.hwq').count() if h in hs else 0
                    if late and h in hs: shot(h)
                    if late:
                        for x in p.evaluate("[...document.querySelectorAll('.hwq')].filter(q=>!q.querySelector('.yes')).map(q=>q.dataset.hw)"): bad.append('no solution: ' + x)
            print(w, 'px:', len(hs), 'homework sheets', nq, 'exercises')
    b.close()
for x in dict.fromkeys(errs): print('SCRIPT ERROR', x)
for x in dict.fromkeys(bad): print('PROBLEM', x)
print('ok' if not errs and not bad else f'{len(set(errs))} script errors, {len(set(bad))} problems'); sys.exit(bool(errs or bad))
