#!/usr/bin/env python3
# every drawing of a course in one picture: as it opens, and after one move. look at it, then fix.
# python3 kit/scripts/figs.py courses/<id> out.png [id,id,...] [dark]
import sys, os, re, shutil
from playwright.sync_api import sync_playwright

folder, out = os.path.abspath(sys.argv[1]), sys.argv[2]
ids = sys.argv[3].split(',') if len(sys.argv) > 3 and sys.argv[3] else []
exe = next((p for p in map(shutil.which, ('google-chrome', 'chromium', 'chromium-browser')) if p), None)
KX = next((q for q in (folder + '/node_modules/katex/dist/', os.getcwd() + '/node_modules/katex/dist/') if os.path.isdir(q)), '')
def route(r):
    u = r.request.url
    m = re.search(r'katex@[\d.]+/dist/(.+?)(?:\?|$)', u)
    if u.startswith(('file:', 'data:', 'blob:')): return r.continue_()
    if m and KX and os.path.exists(KX + m[1]): return r.fulfill(path=KX + m[1], headers={'Access-Control-Allow-Origin': '*'})
    return r.abort()
JS = '''ids=>{if(!ids.length)ids=Object.keys(FIG);
const w=document.createElement('div');w.id='zz';w.style.cssText='position:absolute;top:0;left:0;z-index:9999;background:var(--bg);display:grid;grid-template-columns:repeat(4,340px);gap:16px;padding:10px;direction:rtl';document.body.append(w);const L=[];
for(const id of ids)for(const st of [0,1]){const d=document.createElement('div'),h=document.createElement('b'),o=document.createElement('div');h.textContent=id;o.append(h,d);w.append(o);figure(d,id);
 if(st){const M=d.querySelector('.modes'),I=d.querySelector('input[type=range]'),B=d.querySelector('[data-a]');
  if(M)[...M.querySelectorAll('button')].pop().click();else if(I){I.value=+I.value===+I.max?I.min:I.max;I.dispatchEvent(new Event('input',{bubbles:true}))}else if(B)B.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
 if(d.scrollWidth>d.clientWidth+1)L.push(id+': wider than a phone');if(/NaN|undefined|Infinity/.test(d.innerHTML))L.push(id+': a broken number');if(/\\*\\*/.test(d.textContent))L.push(id+': a raw **')}
return[...new Set(L)]}'''
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=exe, args=['--no-sandbox']) if exe else pw.chromium.launch()
    p = b.new_page(viewport={'width': 1450, 'height': 900}, color_scheme='dark' if 'dark' in sys.argv else 'light')
    errs = []
    p.on('pageerror', lambda e: errs.append(str(e)[:200]))
    p.route('**/*', route)
    p.goto('file://' + folder + '/index.html')
    p.wait_for_timeout(1500)
    bad = p.evaluate(JS, ids)
    p.wait_for_timeout(400)
    p.locator('#zz').screenshot(path=out)
    b.close()
print('\n'.join(bad + errs) or 'ok')
