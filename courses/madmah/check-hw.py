# python3 courses/madmah/check-hw.py [folder for screenshots] : clicks through the homework, on a phone and a computer, today and after the due dates
import sys,os
from playwright.sync_api import sync_playwright
P='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'page.html'));shots=sys.argv[1] if len(sys.argv)>1 else None;bad=[]
if shots:os.makedirs(shots,exist_ok=True)
WIDE='''()=>{const w=document.documentElement.clientWidth,o=[];if(document.documentElement.scrollWidth>w+1)o.push('page '+document.documentElement.scrollWidth);document.querySelectorAll('.hwq,.hwb,.hwi,.hwg').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.left<-1||r.right>w+1))o.push(e.className+' '+(e.dataset.hw||''))});return o}'''
with sync_playwright() as pw:
    b=pw.chromium.launch()
    for w in(360,1200):
        for late in(0,1):
            c=b.new_context(viewport={'width':w,'height':800});c.add_init_script("Date.now=()=>new Date('2035-01-01').getTime()" if late else '');pg=c.new_page();pg.on('pageerror',lambda e:bad.append(str(e)))
            pg.goto(P+'#hw');pg.wait_for_timeout(400);ids=pg.evaluate('HW.map(s=>s.id)');n=0;lock=0
            if shots and not late:pg.screenshot(path=f'{shots}/{w}-hw.png',full_page=True)
            for i in ids+pg.evaluate("CH.map(c=>(c.k==='p'?'pointers2':/^\\d$/.test(c.k)?'ch'+c.k:c.k)+'-t')"):
                pg.evaluate('h=>{location.hash=h}','hw-'+i if i in ids else i);pg.wait_for_timeout(120)
                if i not in ids:pg.evaluate("document.querySelectorAll('#hwp details').forEach(d=>d.open=true)");pg.wait_for_timeout(120)
                pg.evaluate("document.querySelectorAll('[data-in]').forEach(b=>b.click())")
                for k in 'hs':
                    r=pg.evaluate("k=>{let e=0,l=0;document.querySelectorAll('.hwq [data-b='+k+']').forEach(b=>{b.click();const x=b.closest('.hwq').querySelector('.hwb');if(!x.textContent.trim())e++;if(/ייפתח כאן/.test(x.textContent))l++;if(/לא נכתב|undefined|\\*\\*/.test(b.closest('.hwq').textContent.replace(/char\\*\\*/g,'')))e++});return[e,l,document.querySelectorAll('.hwq').length]}",k)
                    if r[0]:bad.append(f'{w} {i} {k}: {r[0]} empty')
                    if k=='s' and i in ids:n+=r[2];lock+=r[1]
                    o=pg.evaluate(WIDE)
                    if o:bad.append(f'{w} {i} {k}: too wide {o[:3]}')
                    if shots and i in ids and k=='s' and late:pg.screenshot(path=f'{shots}/{w}-{i}.png',full_page=True)
            if late and lock:bad.append(f'{lock} solutions stay locked after the date')
            print(w,'after the dates' if late else 'today',n,'exercises,',lock,'locked');c.close()
    b.close()
print('\n'.join(dict.fromkeys(bad)) or 'ok')
