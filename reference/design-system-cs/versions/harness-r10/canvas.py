# Round 10 as two canvas artboards. A: one section whose smaller headers step through one picture. B: the short one, one picture and three columns.
# Usage: python3 canvas.py HEIGHT_A HEIGHT_B   (writes harness-a.dc.html, harness-b.dc.html and canvas.json here)
import json,sys,os,re,subprocess
here=os.path.dirname(os.path.abspath(__file__)); r9=here+'/../harness-r9'; HA,HB=map(int,sys.argv[1:3])
d=json.load(open(here+'/copy.json')); old=json.load(open(r9+'/canvas-copy.json')); r8=json.load(open(here+'/../the-harness-r8.json')); G,W,B='#90909d','#f2f1f8','#d2d2db'
t=open(r9+'/round-8.dc.html').read(); board=json.loads(subprocess.check_output(['node',r9+'/art2.mjs'],text=True))['board']
X=lambda n: round((n-1)*(1360+40)/12)
p=lambda s,w=None: f'<p style="margin: 0; {f"max-width: {w}px; " if w else ""}font-size: 16px; line-height: 22px; letter-spacing: -0.01em; color: {B}">{s}</p>'
h3=lambda s: f'<h3 style="margin: 0; font-size: 20px; line-height: 26px; font-weight: 500; letter-spacing: -0.02em; color: {W}">{s}</h3>'
small=lambda s: f'<h3 style="margin: 0; font-size: 16px; line-height: 22px; font-weight: 500; letter-spacing: -0.01em; color: {G}">{s}</h3>'
lead=lambda s: f'<p style="margin: 0; font-size: 24px; line-height: 28px; font-weight: 500; letter-spacing: -0.04em; color: {W}">{s}</p>'
col=lambda g,*k: f'<div style="display: flex; flex-direction: column; gap: {g}px">'+''.join(k)+'</div>'
def head(e,h,at,w=720): return f'<div style="margin-left: {X(at)}px; display: flex; flex-direction: column; gap: 24px"><h2 style="margin: 0; font-size: 20px; line-height: 26px; font-weight: 500; letter-spacing: -0.02em; color: {G}">{e}</h2><p style="margin: 0; max-width: {w}px; font-size: 40px; line-height: 46px; font-weight: 500; letter-spacing: -0.04em; color: {W}">{h}</p></div>'
sec=lambda *k,gap=136: f'<div style="padding: 64px 40px 164px; display: flex; flex-direction: column; gap: {gap}px">'+''.join(k)+'</div>'
beside=lambda text,pic: f'<div style="display: grid; grid-template-columns: {X(5)-80}px minmax(0, 1fr); column-gap: 40px; align-items: center; margin-right: -40px"><div>{text}</div>{pic}</div>'
ON={'all':None,'look':['The briefing','The checkpoint'],'works':['The notebook','The final say']}
def state(k):
    if not ON[k]: return board
    css=f'.r10-{k} [data-name="Board"]>g'+''.join(f':not([data-name="{n}"])' for n in ON[k])+':not([data-name^="AI"]){opacity:.22}'
    return re.sub(r'(<svg[^>]*>)([\s\S]*)</svg>\s*$',lambda m:f'{m[1]}<style>{css}</style><g class="r10-{k}">{m[2]}</g></svg>',board,count=1)
two=lambda *k: '<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 40px">'+''.join(k)+'</div>'
a=d['a']; out=[sec(head(a['eyebrow'],a['headline'],3),beside(col(20,lead(a['lead']),col(14,*[p(x) for x in a['intro']])),state('all')),*[beside(col(20,col(14,small(s['small']),lead(s['lead'])),col(14,*[p(x) for x in s['body']])),state(k)) for s,k in zip(a['steps'],('look','works'))])]
pics={}
for k in('02','07','09'):
    i=t.index(f'<div class="ca hxfig h{k}'); z=t.index('<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 24px',i); pics[k]=t[i:z]
c=old['parts']['02']; c['body']=['It usually takes a few rounds of my notes before a screen is right.']; c['items']=[]   # out: the empty and error versions (he called that "not the point") and My changes, which the opening now says
r8['full']['09']['lists'][1][1].remove('Facts it can look up')   # not a decision, two of three readers
for k in('02','07'):
    v=old['parts'][k]; out.append(sec(col(32,head(v['eyebrow'],v['headline'],v['at']),f'<div style="margin-left: {X(v["at"])}px">{p(v["body"][0],473)}</div>'),pics[k],*([two(*[col(14,h3(q),p(b,473)) for q,b in v['items']])] if v['items'] else []),gap=88))
v=r8['full']['09']; at=old['parts']['09']['at']
out.append(sec(col(32,head(v['eyebrow'],v['headline'],at),f'<div style="margin-left: {X(at)}px">{col(14,*[p(b,473) for b in v["body"]])}</div>'),pics['09'],two(*[col(20,h3(q),col(12,*[p(x) for x in xs])) for q,xs in v['lists']]),gap=88))
lp=r8['loop']; out.append(sec(col(32,head(lp['eyebrow'],lp['headline'],old['loop']['at']),f'<div style="margin-left: {X(old["loop"]["at"])}px">{p(old["loop"]["body"][0],473)}</div>')))
b=d['b']; outb=[sec(head(b['eyebrow'],b['headline'],1),f'<div style="margin: 0 -40px">{board}</div>','<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 40px">'+''.join(col(14,lead(q),p(x,380)) for q,x in b['cols'])+'</div>',gap=88)]
i=t.index('<div style="width: 1440px'); z=t.index('</x-dc>')
for f,o,H in(('a',out,HA),('b',outb,HB)):
    body=f'<div style="width: 1440px; min-height: {H}px; box-sizing: border-box; background: #000000; font-family: Satoshi, system-ui, sans-serif; display: flex; flex-direction: column">\n'+'\n'.join(o)+'\n</div>\n'
    open(f'{here}/harness-{f}.dc.html','w').write(t[:i]+body+re.sub(r'"height":\d+',f'"height":{H}',t[z:]))
# 8000 is the frame height saved on the live canvas, kept as it is; the content is shorter
x=json.load(open(here+'/round-9.canvas.json')); bo=x['boards']; bo['harness-a.dc.html']['h']=8000; x['order']=['Main.dc.html','harness-a.dc.html']   # A picked 2 Jan; B stays here as a file only
n=x['notes']; n['s-master']['text']='The harness, round 10, is to the left.'; n['harness-title']['text']='The harness, round 10'
n['harness-A']['text']='A, one section you step through\nOne headline, then smaller headers that open on a bolder first line. The same picture stays and different parts light up.\nThe cycle, the checkpoint, the final say and how it changes are below, and their words are not approved yet.'
n['harness-A']['y']=3932   # where the live canvas has it, 2 Jan
x['noteOrder']=['s-master','harness-title','harness-A']
json.dump(x,open(here+'/canvas.json','w'),indent=2,ensure_ascii=False)
