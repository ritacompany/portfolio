# Builds the harness round 8: version A with the picture in the animator style. Usage: python3 the-harness-r8-build.py OUT HEIGHT PICTURE.json
import json,sys,os,math
here=os.path.dirname(os.path.abspath(__file__)); out,H=sys.argv[1],int(sys.argv[2]); live=here+'/../design-canvas/project/'
d=json.load(open(here+'/the-harness-r8.json')); G,W,B,ACC='#90909d','#f2f1f8','#d2d2db','#39f145'
def p(t,c=B): return f'<p style="margin: 0; font-size: 16px; line-height: 22px; letter-spacing: -0.01em; color: {c}">{t}</p>'
def lab(t): return f'<p style="margin: 0; font-size: 14px; line-height: 18px; letter-spacing: 0.06em; text-transform: uppercase; color: {G}">{t}</p>'
def h3(t): return f'<h3 style="margin: 0; font-size: 20px; line-height: 26px; font-weight: 500; color: {W}">{t}</h3>'
def col(g,*k): return f'<div style="display: flex; flex-direction: column; gap: {g}px">'+''.join(k)+'</div>'
def grid(n,g,*k): return f'<div style="display: grid; grid-template-columns: repeat({n}, minmax(0, 1fr)); column-gap: 24px; row-gap: {g}px">'+''.join(k)+'</div>'
def intro(v):
    head=col(24,f'<h2 style="margin: 0; font-size: 20px; line-height: 26px; font-weight: 500; color: {G}">{v["eyebrow"]}</h2>',f'<p style="margin: 0; max-width: 720px; font-size: 40px; line-height: 46px; font-weight: 500; letter-spacing: -0.04em; color: {W}">{v["headline"]}</p>')
    return f'<div style="display: flex; gap: 80px; align-items: flex-end"><div style="flex: 1">{head}</div><div style="width: 473px; flex: none">{col(16,*[p(b) for b in v["body"]])}</div></div>'
# the picture comes from harness-r5/picture.cjs, which draws it with the concept animator's own player
pics=json.load(open(sys.argv[3]))
# picture labels as Chadwick set "Screen" by hand on the canvas, 24 Dec: 14px, white, on every picture
LABELS='.ca .ca__t{font-size:14px;line-height:20px;font-weight:400;letter-spacing:1px;color:#f2f1f8}.ca__node.is-dark .ca__label.is-inside .ca__t{color:var(--ca-dark-ink)}'
pics['css']='\n'.join(l.replace('color:#a4aea3','color:#f2f1f8').replace('color:#eefae8','color:#f2f1f8') if l.startswith(('@keyframes h07k22{','@keyframes h09k16{')) else l for l in pics['css'].split('\n'))+'\n'+LABELS
css=[pics['css']]; figure=pics['hub']
def after(x): return f'<div style="display: flex; gap: 80px"><div style="flex: 1">{h3(x[0])}</div><div style="width: 473px; flex: none">{p(x[1])}</div></div>'
def full(k):
    s=d['full'][k]
    if 'items' in s: more=grid(2,56,*[col(12,h3(n),f'<div style="max-width: 560px">{p(x)}</div>') for l,n,x in s['items']])
    else: more=grid(2,0,*[col(20,h3(n),col(0,*[f'<div style="padding: 0 0 12px">{p(i)}</div>' for i in xs])) for n,xs in s['lists']])
    return f'<div style="padding: 40px 40px 120px; display: flex; flex-direction: column; gap: 64px">{intro(s)}{pics[k]}{more}{after(s["after"]) if "after" in s else ""}</div>'
lp=d['loop']
one=f'<div style="padding: 120px 40px 96px; display: flex; flex-direction: column; gap: 64px">{intro(d)}{figure}</div>'+''.join(full(k) for k in d['full'])
two=f'<div style="padding: 40px 40px 120px; display: flex; flex-direction: column; gap: 64px">{intro(lp)}</div>'
t=open(live+'built-frame.html').read() if os.path.exists(live+'built-frame.html') else open(here+'/../handoff-pickup/live-canvas/built-c.dc.html').read()
pre=t[:t.index('<div style="width: 1440px')].replace('Already built · C','The harness · A').replace('</style>','\n'.join(css)+'\n</style>',1); post=t[t.index('</x-dc>'):].replace('"height":1100',f'"height":{H}')
os.makedirs(out,exist_ok=True)
open(out+'/harness-a.dc.html','w').write(pre+f'<div style="width: 1440px; min-height: {H}px; box-sizing: border-box; background: #000000; font-family: Satoshi, system-ui, sans-serif; display: flex; flex-direction: column">\n{one}\n{two}\n</div>\n'+post)
import subprocess; subprocess.run([sys.executable,here+'/harness-r8/labels.py',out+'/harness-a.dc.html'],check=True)
open(out+'/Main.dc.html','w').write(open(live+'Main.dc.html').read())
x=json.load(open(live+'canvas.json')); x['boards']={k:v for k,v in x['boards'].items() if k in('Main.dc.html','harness-a.dc.html')}; x['boards']['harness-a.dc.html']['h']=H
Y=x['boards']['harness-a.dc.html']['y']; n=x['notes']
n['s-master']['text']="The harness, round 8, is to the left. B and C are off the canvas."
n['harness-title'].update(text='The harness, round 8',x=-1520,maxW=1440)
n['harness-A'].update(text='A, in plain words\nThe intro, the cycle, the checkpoint and the final say, reworded until three cold readers passed them. Look at whether they sound like you.')
for k in ('harness-B','harness-C'): n.pop(k,None)
x['noteOrder']=list(n); x['order']=list(x['boards']); json.dump(x,open(out+'/canvas.json','w'),indent=2,ensure_ascii=False)
