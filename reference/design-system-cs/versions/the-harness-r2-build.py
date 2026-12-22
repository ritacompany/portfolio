# Builds the harness round 2: version A alone, with its animation. Usage: python3 the-harness-r2-build.py OUT HEIGHT
import json,sys,os,math
here=os.path.dirname(os.path.abspath(__file__)); out,H=sys.argv[1],int(sys.argv[2]); live=here+'/../design-canvas/project/'
d=json.load(open(here+'/the-harness-r2.json')); G,W,B,ACC='#90909d','#f2f1f8','#d2d2db','#39f145'
def p(t,c=B): return f'<p style="margin: 0; font-size: 16px; line-height: 22px; letter-spacing: -0.01em; color: {c}">{t}</p>'
def lab(t): return f'<p style="margin: 0; font-size: 14px; line-height: 18px; letter-spacing: 0.06em; text-transform: uppercase; color: {G}">{t}</p>'
def h3(t): return f'<h3 style="margin: 0; font-size: 20px; line-height: 26px; font-weight: 500; color: {W}">{t}</h3>'
def col(g,*k): return f'<div style="display: flex; flex-direction: column; gap: {g}px">'+''.join(k)+'</div>'
def grid(n,g,*k): return f'<div style="display: grid; grid-template-columns: repeat({n}, minmax(0, 1fr)); column-gap: 24px; row-gap: {g}px">'+''.join(k)+'</div>'
def intro(v):
    head=col(24,f'<h2 style="margin: 0; font-size: 20px; line-height: 26px; font-weight: 500; color: {G}">{v["eyebrow"]}</h2>',f'<p style="margin: 0; max-width: 720px; font-size: 40px; line-height: 46px; font-weight: 500; letter-spacing: -0.04em; color: {W}">{v["headline"]}</p>')
    return f'<div style="display: flex; gap: 80px; align-items: flex-end"><div style="flex: 1">{head}</div><div style="width: 473px; flex: none">{col(16,*[p(b) for b in v["body"]])}</div></div>'
# ---- the animation: CSS only, finished state is the markup, one 24 s loop
T=24.0; css=[]
def kf(name,stops,prop=None):
    css.append(f'@keyframes {name}{{'+''.join(f'{max(0,min(100,t/T*100)):.3f}%{{{s}}}' for t,s in stops)+'}')
    css.append(f'.{name}{{animation:{name} {T:g}s linear infinite}}')
E1=';animation-timing-function:cubic-bezier(.22,1,.36,1)'; END=23.3
CX,CY,R,SW=680,312,214,72; N=10; GAP=52; STEP=(360-GAP)/N; A0=180+GAP/2
pt=lambda r,a:(CX+r*math.sin(math.radians(a)),CY-r*math.cos(math.radians(a)))
def arc(r,a,b): x,y=pt(r,a); u,v=pt(r,b); return f'M{x:.2f} {y:.2f}A{r} {r} 0 0 1 {u:.2f} {v:.2f}'
def svg(cls,path,stroke,w,cap='butt'): return f'<svg class="{cls}" aria-hidden="true" viewBox="0 0 1360 700" style="position: absolute; left: 0; top: 0; width: 1360px; height: 700px; pointer-events: none"><path d="{path}" fill="none" stroke="{stroke}" stroke-width="{w}" stroke-linecap="{cap}"></path></svg>'
start=2.0; gap=1.1; meAt=13.4; loop0,loop1=16.2,20.4; changed={2,5,7}
fig=[]
for i,(l,name,_) in enumerate(d['parts']):
    a=A0+i*STEP; b=a+STEP; m=(a+b)/2; t=start+i*gap; pas=loop0+(loop1-loop0)*(((m-180)%360)/360)
    lit='opacity:1'; fig.append(svg(f'hs{i}',arc(R,a+.7,b-.7),'#26262c',SW))
    kf(f'hs{i}',[(0,'opacity:.55'),(t,'opacity:.55'+E1),(t+.9,lit),(END,lit),(T,'opacity:.55')])
    # a light flash as a part lands; green only on the parts a sprint changes
    fig.append(svg(f'hw{i}',arc(R,a+.7,b-.7),'#4a4a55',SW).replace('style="','style="opacity: 0; ')); kf(f'hw{i}',[(0,'opacity:0'),(t,'opacity:0'),(t+.18,'opacity:1'),(t+gap+.35,'opacity:0'),(T,'opacity:0')])
    fl=[(0,'opacity:0')]
    if i in changed: fl+=[(pas-.1,'opacity:0'),(pas+.15,'opacity:1'),(pas+1.3,'opacity:0')]
    if i in changed: fig.append(svg(f'hf{i}',arc(R,a+.7,b-.7),'#12401a',SW).replace('style="','style="opacity: 0; ')); kf(f'hf{i}',fl+[(T,'opacity:0')])
    if i in changed:
        fig.append(svg(f'hc{i}',arc(R+SW/2+8,a+1.4,b-1.4),ACC,4,'round')); kf(f'hc{i}',[(0,'opacity:0'),(pas-.1,'opacity:0'+E1),(pas+.6,lit),(END,lit),(T,'opacity:0')])
    x,y=pt(R,m); fig.append(f'<div class="hn{i}" style="position: absolute; left: {x-30:.0f}px; top: {y-13:.0f}px; width: 60px; text-align: center; font-size: 20px; line-height: 26px; font-weight: 500; color: {W}">{i+1:02d}</div>')
    kf(f'hn{i}',[(0,'opacity:.55'),(t,'opacity:.55'+E1),(t+.9,lit),(END,lit),(T,'opacity:.55')])
    x,y=pt(R+SW/2+40,m); left=i<5; pos=f'left: {x-220:.0f}px; text-align: right' if left else f'left: {x:.0f}px; text-align: left'
    fig.append(f'<div class="hl{i}" style="position: absolute; {pos}; top: {y-13:.0f}px; width: 220px; font-size: 20px; line-height: 26px; font-weight: 500; color: {W}">{name}</div>')
    k='opacity:1;transform:translateY(0)'; o='opacity:0;transform:translateY(8px)'; kf(f'hl{i}',[(0,o),(t+.1,o+E1),(t+1,k),(END,k),(T,o)])
fig.append(f'<div style="position: absolute; left: {CX-84}px; top: {CY-84}px; width: 168px; height: 168px; box-sizing: border-box; border: 2px dashed #5c5c66; border-radius: 50%; background: #0c0c0f; display: flex; align-items: center; justify-content: center; font-size: 32px; line-height: 38px; font-weight: 500; letter-spacing: -0.04em; color: {W}">AI</div>')
# the dot that goes round once a sprint, from me and back to me
RI=R-SW/2-22
fig.append(f'<div class="hdot" style="position: absolute; left: {CX}px; top: {CY}px; width: 0; height: 0; opacity: 0; transform: rotate(180deg)"><div style="position: absolute; left: -7px; top: {-RI-7:.0f}px; width: 14px; height: 14px; border-radius: 50%; background: {ACC}"></div></div>')
r='transform:rotate({}deg)'.format; kf('hdot',[(0,'opacity:0;'+r(180)),(loop0-.4,'opacity:0;'+r(180)),(loop0,'opacity:1;'+r(180)),(loop1,'opacity:1;'+r(540)),(loop1+.4,'opacity:0;'+r(540)),(T,'opacity:0;'+r(540))])
mx,my=pt(R,180)
fig.append(f'<div class="hme" style="position: absolute; left: {mx-84:.0f}px; top: {my-38:.0f}px; width: 168px; height: 76px; border-radius: 38px; background: {ACC}; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #040405"><span style="font-size: 24px; line-height: 28px; font-weight: 500">Me</span><span style="font-size: 14px; line-height: 18px; font-weight: 500">I make the calls</span></div>')
big='opacity:1;transform:scale(1)'; sm='opacity:0;transform:scale(.6)'; pul='opacity:1;transform:scale(1.05)'
kf('hme',[(0,sm),(meAt,sm+E1),(meAt+.7,big),(loop1-.05,big),(loop1+.2,pul),(loop1+.7,big),(END,big),(T,sm)])
ca=d['captions']; at=[0,start,meAt,loop0-.2,T]
for i,c in enumerate(ca):
    s,e=at[i],at[i+1]; o0='opacity:0'; st=[(0,lit if i==0 else o0)]
    if i: st+=[(s,o0),(s+.4,lit)]
    st+=[(e-.3 if i<3 else END,lit),(e,o0)]+([(T,lit if i==0 else o0)] if i<3 and i else [])
    if i==0: st+=[(END,o0),(T,lit)]
    fig.append(f'<div class="hk{i}" style="position: absolute; left: 0; top: 636px; width: 1360px; text-align: center; font-size: 20px; line-height: 26px; font-weight: 500; color: {B}; opacity: {1 if i==3 else 0}">{c}</div>'); kf(f'hk{i}',st)
css.append('@media (prefers-reduced-motion: reduce){.hfig [class^="h"]{animation:none}}')
alt='A ring of ten numbered parts builds up around AI, starting and ending at me. Once it is complete, a dot goes round it for each sprint and some of the parts change.'
figure=f'<div class="hfig" role="img" aria-label="{alt}" data-picture-slot="" style="position: relative; width: 1360px; height: 700px; overflow: hidden">'+''.join(fig)+'</div>'
lp=d['loop']
one=f'<div style="padding: 120px 40px; display: flex; flex-direction: column; gap: 64px">{intro(d)}{figure}{grid(5,48,*[col(12,lab(l),h3(n),p(t)) for l,n,t in d["parts"]])}</div>'
two=f'<div style="padding: 40px 40px 120px; display: flex; flex-direction: column; gap: 64px">{intro(lp)}{grid(3,48,*[col(12,lab(l),h3(n),p(t)) for l,n,t in lp["changes"]])}</div>'
t=open(live+'built-frame.html').read() if os.path.exists(live+'built-frame.html') else open(here+'/../handoff-pickup/live-canvas/built-c.dc.html').read()
pre=t[:t.index('<div style="width: 1440px')].replace('Already built · C','The harness · A').replace('</style>','\n'.join(css)+'\n</style>',1); post=t[t.index('</x-dc>'):].replace('"height":1100',f'"height":{H}')
os.makedirs(out,exist_ok=True)
open(out+'/harness-a.dc.html','w').write(pre+f'<div style="width: 1440px; min-height: {H}px; box-sizing: border-box; background: #000000; font-family: Satoshi, system-ui, sans-serif; display: flex; flex-direction: column">\n{one}\n{two}\n</div>\n'+post)
open(out+'/Main.dc.html','w').write(open(live+'Main.dc.html').read())
x=json.load(open(live+'canvas.json')); x['boards']={k:v for k,v in x['boards'].items() if k in('Main.dc.html','harness-a.dc.html')}; x['boards']['harness-a.dc.html']['h']=H
Y=x['boards']['harness-a.dc.html']['y']; n=x['notes']
n['s-master']['text']="The harness, round 2, is to the left. B and C are off the canvas."
n['harness-title'].update(text='The harness, round 2',x=-1520,maxW=1440)
n['harness-A'].update(text='A, with your notes\nThe picture moves: the ten parts build up around AI, then a dot goes round for each sprint. How it changes is its own section underneath.')
for k in ('harness-B','harness-C'): n.pop(k,None)
x['noteOrder']=list(n); x['order']=list(x['boards']); json.dump(x,open(out+'/canvas.json','w'),indent=2,ensure_ascii=False)
