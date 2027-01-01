# Round 9 as the canvas artboard, in the look of the built case studies. Starts from the live round 8 frame; its three moving pictures are kept as they are.
# Usage: python3 canvas.py HEIGHT   (writes harness-a.dc.html and canvas.json here)
import json,sys,os,re,subprocess
here=os.path.dirname(os.path.abspath(__file__)); H=int(sys.argv[1]); live=here+'/../../design-canvas/project/'
d=json.load(open(here+'/canvas-copy.json')); r8=json.load(open(here+'/../the-harness-r8.json')); G,W,B='#90909d','#f2f1f8','#d2d2db'
t=open(here+'/round-8.dc.html').read(); art=json.loads(subprocess.check_output(['node',here+'/art2.mjs'],text=True))
X=lambda n: round((n-1)*(1360+40)/12)            # left edge of a column, inside the 40 margin
p=lambda s,w=None: f'<p style="margin: 0; {f"max-width: {w}px; " if w else ""}font-size: 16px; line-height: 22px; letter-spacing: -0.01em; color: {B}">{s}</p>'
h3=lambda s: f'<h3 style="margin: 0; font-size: 20px; line-height: 26px; font-weight: 500; letter-spacing: -0.02em; color: {W}">{s}</h3>'
cap=lambda s: f'<h3 style="margin: 0; font-size: 14px; line-height: 14px; font-weight: 400; letter-spacing: 0.06em; text-transform: uppercase; color: {G}">{s}</h3>'
col=lambda g,*k: f'<div style="display: flex; flex-direction: column; gap: {g}px">'+''.join(k)+'</div>'
def head(e,h,at,w=720): return f'<div style="margin-left: {X(at)}px; display: flex; flex-direction: column; gap: 24px"><h2 style="margin: 0; font-size: 20px; line-height: 26px; font-weight: 500; letter-spacing: -0.02em; color: {G}">{e}</h2><p style="margin: 0; max-width: {w}px; font-size: 40px; line-height: 46px; font-weight: 500; letter-spacing: -0.04em; color: {W}">{h}</p></div>'
sec=lambda *k,gap=136: f'<div style="padding: 64px 40px 164px; display: flex; flex-direction: column; gap: {gap}px">'+''.join(k)+'</div>'
beside=lambda text,pic: f'<div style="display: grid; grid-template-columns: {X(4)-40}px minmax(0, 1fr); column-gap: 40px; margin-right: -40px"><div style="padding-top: 40px">{text}</div>{pic}</div>'
pics={}
for k in('02','07','09'):
    i=t.index(f'<div class="ca hxfig h{k}'); z=t.index('<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 24px',i); pics[k]=t[i:z]
    assert pics[k].count('<div')==pics[k].count('</div>')
two=lambda *k: '<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 40px">'+''.join(k)+'</div>'
out=[]
out.append(sec(head(d['eyebrow'],d['headline'],3),beside(col(64,col(14,*[p(b) for b in d['body']]),col(14,h3(d['idea'][0]),p(d['idea'][1]))),art['blank'])))
s=d['screen']; out.append(sec(head(s['eyebrow'],s['headline'],2),'<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); column-gap: 40px">'+''.join(col(32,a,col(16,cap(f'0{i+1}. {n}'),p(b,290))) for i,(a,(n,b)) in enumerate(zip(art['steps'],s['steps'])))+'</div>'))
out.append(sec(f'<div style="display: grid; grid-template-columns: {X(8)-40}px minmax(0, 1fr); column-gap: 40px; align-items: center; margin-right: -40px">{head(d["me"]["eyebrow"],d["me"]["headline"],1)}{art["me"]}</div>'))
out.append(art["board"]+'<div style="height: 64px"></div>')   # the ten parts are named inside the picture, so nothing is said over it
for k in('02','07'):
    v=d['parts'][k]; out.append(sec(col(32,head(v['eyebrow'],v['headline'],v['at']),f'<div style="margin-left: {X(v["at"])}px">{p(v["body"][0],473)}</div>'),pics[k],two(*[col(14,h3(a),p(b,473)) for a,b in v['items']]),gap=88))
v=r8['full']['09']; at=d['parts']['09']['at']
out.append(sec(col(32,head(v['eyebrow'],v['headline'],at),f'<div style="margin-left: {X(at)}px">{col(14,*[p(b,473) for b in v["body"]])}</div>'),pics['09'],two(*[col(20,h3(a),col(12,*[p(x) for x in xs])) for a,xs in v['lists']]),gap=88))
lp=r8['loop']; out.append(sec(col(32,head(lp['eyebrow'],lp['headline'],d['loop']['at']),f'<div style="margin-left: {X(d["loop"]["at"])}px">{p(d["loop"]["body"][0],473)}</div>')))
a=t.index('<div style="width: 1440px'); z=t.index('</x-dc>')
body=f'<div style="width: 1440px; min-height: {H}px; box-sizing: border-box; background: #000000; font-family: Satoshi, system-ui, sans-serif; display: flex; flex-direction: column">\n'+'\n'.join(out)+'\n</div>\n'
open(here+'/harness-a.dc.html','w').write(t[:a]+body+re.sub(r'"height":\d+',f'"height":{H}',t[z:]))
x=json.load(open(live+'canvas.json')); x['boards']['harness-a.dc.html']['h']=H; n=x['notes']
n['s-master']['text']='The harness, round 9, is to the left.'; n['harness-title']['text']='The harness, round 9'
n['harness-A']['text']='A, with a full opening\nIt now says what the harness is and follows one screen through it before the ten parts. The cycle and the checkpoint are shorter, so nothing is said twice.\nLook at the opening and the four steps first.'
json.dump(x,open(here+'/canvas.json','w'),indent=2,ensure_ascii=False)
