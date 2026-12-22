# Builds the harness round 1 artboards, the Master with already built in it, and the index. Usage: python3 the-harness-build.py OUT [masterH y]
import json,sys,re,os
here=os.path.dirname(os.path.abspath(__file__)); out=sys.argv[1]; MH=int(sys.argv[2]) if len(sys.argv)>2 else 5000; Y=int(sys.argv[3]) if len(sys.argv)>3 else 4000
H=json.loads(sys.argv[4]) if len(sys.argv)>4 else {'a':1500,'b':1500,'c':1500}
d=json.load(open(here+'/the-harness-r1.json')); live=here+'/../handoff-pickup/live-canvas/'
G,W,B='#90909d','#f2f1f8','#d2d2db'
def p(t,c=B,x=''): return f'<p style="margin: 0; font-size: 16px; line-height: 22px; letter-spacing: -0.01em; color: {c}{x}">{t}</p>'
def lab(t): return f'<p style="margin: 0; font-size: 14px; line-height: 18px; letter-spacing: 0.06em; text-transform: uppercase; color: {G}">{t}</p>'
def h3(t,c=W): return f'<h3 style="margin: 0; font-size: 20px; line-height: 26px; font-weight: 500; color: {c}">{t}</h3>'
def col(gap,*k): return f'<div style="display: flex; flex-direction: column; gap: {gap}px">'+''.join(k)+'</div>'
def grid(n,gap,*k): return f'<div style="display: grid; grid-template-columns: repeat({n}, minmax(0, 1fr)); column-gap: 24px; row-gap: {gap}px">'+''.join(k)+'</div>'
def head(v): return col(24,f'<h2 style="margin: 0; font-size: 20px; line-height: 26px; font-weight: 500; color: {G}">{v["eyebrow"]}</h2>',f'<p style="margin: 0; max-width: 720px; font-size: 40px; line-height: 46px; font-weight: 500; letter-spacing: -0.04em; color: {W}">{v["headline"]}</p>')
def slot(t,r): return f'<div data-picture-slot="" style="width: 100%; aspect-ratio: {r}; box-sizing: border-box; border: 1px dashed #4a4a52; border-radius: 12px; background: #0c0c0f; display: flex; align-items: center; justify-content: center; padding: 24px; text-align: center; font-size: 14px; line-height: 20px; color: {G}">{t}</div>'
def intro(v): return f'<div style="display: flex; gap: 80px; align-items: flex-end"><div style="flex: 1">{head(v)}</div><div style="width: 473px; flex: none">{col(16,*[p(b) for b in v["body"]])}</div></div>'
def item(l,t): return col(8,lab(l),p(t,W))
def page(name,inner,h):
    t=open(live+'built-c.dc.html').read(); pre=t[:t.index('<div style="width: 1440px')].replace('Already built · C',f'The harness · {name}')
    post=t[t.index('</x-dc>'):].replace('"height":1100',f'"height":{h}')
    return pre+f'<div style="width: 1440px; min-height: {h}px; box-sizing: border-box; background: #000000; font-family: Satoshi, system-ui, sans-serif; display: flex; flex-direction: column">\n<div style="padding: 120px 40px; display: flex; flex-direction: column; gap: 64px">{inner}</div>\n</div>\n'+post
a,b,c=d['A'],d['B'],d['C']
A=intro(a)+slot(a['slot'],'16 / 7')+grid(5,48,*[col(12,lab(l),h3(n),p(t)) for l,n,t in a['parts']])
Bv='<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px">'+slot(b['slot'],'1 / 1')+'<div style="display: flex; flex-direction: column; justify-content: space-between; gap: 40px; padding-left: 24px">'+head(b)+f'<div style="max-width: 473px">{col(16,*[p(x) for x in b["body"]])}</div></div></div>'+grid(3,48,*[col(32,h3(g),*[item(*i) for i in its]) for g,its in b['groups']])
l=c['last']
C=intro(c)+'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px">'+slot(c['slot'],'1 / 1')+'<div style="display: flex; flex-direction: column; justify-content: space-between; gap: 48px; padding-left: 24px">'+''.join(col(20,h3(g,G),grid(2,24,*[item(*i) for i in its])) for g,its in c['groups'])+'</div></div>'+f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; align-items: end">{col(12,h3(l[0],G),lab(l[1]))}<div style="padding-left: 24px"><p style="margin: 0; font-size: 24px; line-height: 30px; font-weight: 500; letter-spacing: -0.04em; color: {W}">{l[2]}</p></div></div>'
os.makedirs(out,exist_ok=True)
for n,k,s in (('a','A',A),('b','B',Bv),('c','C',C)): open(f'{out}/harness-{n}.dc.html','w').write(page(k,s,H[n]))
# Master: already built C goes in between the system I designed and setting it up, with the 19 Dec notes applied (no strokes, labels in capitals); the sources line comes out.
m=open(live+'Main.dc.html').read(); bc=open(live+'built-c.dc.html').read()
i=bc.index('<div style="padding: 120px 40px; display: flex; flex-direction: column; gap: 64px; height: 860px">'); blk=bc[i:bc.index('\n</div>\n</x-dc>')]
blk=blk.replace('border-top: 1px solid #2c2c33; ','').replace('; border-top: 1px solid #2c2c33','').replace('padding-top: 20px','padding-top: 0').replace('padding-top: 12px','padding-top: 0')
cap=f'<p style="margin: 0; font-size: 14px; line-height: 18px; letter-spacing: 0.06em; text-transform: uppercase; color: {G}">'
blk=re.sub(r'<p style="margin: 0; font-size: 16px; line-height: 22px; letter-spacing: -0.01em; color: #90909d">(Components|Text styles|Colours in the palette)(&nbsp;)?</p>',lambda k:cap+k[1]+'</p>',blk)
blk=re.sub(r'<p style="margin: 0; font-size: 16px; line-height: 22px; letter-spacing: -0.01em; color: #f2f1f8">([^<]*)</p>',lambda k:cap.replace(G,W)+k[1]+'</p>',blk)

assert 'solid' not in blk
src='<p style="margin: 0; font-size: 12px; line-height: 16px; color: #90909d">Sources: Mondai design decision log; my design chats.</p>'
su='<div style="padding: 160px 40px 120px; display: flex; flex-direction: column; gap: 64px">'
assert m.count(src)==1 and m.count(su)==1
m=m.replace(src,'').replace(su,blk+'\n\n'+su).replace('min-height: 3700px',f'min-height: {MH}px').replace('"height":3700',f'"height":{MH}')
open(out+'/Main.dc.html','w').write(m)
x=json.load(open(live+'canvas.json')); x['boards']={'Main.dc.html':{**x['boards']['Main.dc.html'],'h':MH}}
notes={'s-master':{**x['notes']['s-master'],'text':"Already built is in the Master with your notes applied.\nThe harness, round 1: my pick is A. It opens on your line from the talk and shows all ten parts at one glance."}}
notes['harness-title']={'kind':'title1','maxW':4480,'text':'The harness, round 1','w':240,'x':-4560,'y':Y-720}
T={'a':('A · all ten at once','Opens on your line from the talk. One wide picture, then the ten parts with the names from your slide. 01 says Reliability here, because Harness engineering is also the name of the whole.'),'b':('B · one screen going through it','Opens on what AI needs to know. The ten parts sit before, while and after a screen is drawn.'),'c':('C · what comes back to me','Opens on your role. The ten parts are grouped by what the harness does and end on your final say.')}
for k,n in enumerate('abc'):
    X=-1520*(k+1); x['boards'][f'harness-{n}.dc.html']={'h':H[n],'title':f'The harness · {n.upper()}','w':1440,'x':X,'y':Y}
    notes['harness-'+n.upper()]={'fill':'gray','size':40,'text':T[n][0]+'\n'+T[n][1],'w':640,'x':X,'y':Y-460}
x['notes']=notes; x['noteOrder']=list(notes); x['order']=['Main.dc.html']+[f'harness-{n}.dc.html' for n in 'abc']
json.dump(x,open(out+'/canvas.json','w'),indent=2,ensure_ascii=False)
