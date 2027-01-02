# Round 9 of the harness: the opening made full. Everything after it is the live round 8 artboard, untouched. Usage: python3 build.py OUTDIR HEIGHT
import json,sys,os,subprocess
here=os.path.dirname(os.path.abspath(__file__)); out,H=sys.argv[1],int(sys.argv[2]); live=here+'/../../design-canvas/project/'
d=json.load(open(here+'/opening.json')); G,W,B='#90909d','#f2f1f8','#d2d2db'
def p(t,c=B): return f'<p style="margin: 0; font-size: 16px; line-height: 22px; letter-spacing: -0.01em; color: {c}">{t}</p>'
def h3(t): return f'<h3 style="margin: 0; font-size: 20px; line-height: 26px; font-weight: 500; color: {W}">{t}</h3>'
def head(e,h): return f'<div style="display: flex; flex-direction: column; gap: 24px"><h2 style="margin: 0; font-size: 20px; line-height: 26px; font-weight: 500; color: {G}">{e}</h2><p style="margin: 0; max-width: 720px; font-size: 40px; line-height: 46px; font-weight: 500; letter-spacing: -0.04em; color: {W}">{h}</p></div>'
def col(g,*k): return f'<div style="display: flex; flex-direction: column; gap: {g}px">'+''.join(k)+'</div>'
art=json.loads(subprocess.check_output(['node',here+'/art.mjs'],text=True))
s=d['screen']
steps='<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); column-gap: 40px">'+''.join(col(32,a,col(12,h3(t),p(b))) for a,(t,b) in zip(art['steps'],s['steps']))+'</div>'
around='<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 40px">'+''.join(col(12,h3(t),f'<div style="max-width: 473px">{p(b)}</div>') for t,b in d['around'])+'</div>'
ten=f'<p style="margin: 0; font-size: 24px; line-height: 30px; font-weight: 500; letter-spacing: -0.03em; color: {W}">{d["ten"]}</p>'
t=open(live+'harness-a.dc.html').read()
a=t.index('<div style="display: flex; gap: 80px; align-items: flex-end">'); z=t.index('<div class="ca hxfig hhub')
opening='<div style="display: flex; gap: 80px; align-items: flex-end"><div style="flex: 1">'+head(d['eyebrow'],d['headline'])+f'</div><div style="width: 473px; flex: none">{col(16,*[p(b) for b in d["body"]])}</div></div>'+art['board']+f'<div style="padding-top: 96px; display: flex; flex-direction: column; gap: 64px">{head(s["eyebrow"],s["headline"])}{col(0,steps,art["back"])}</div><div style="padding: 64px 0 96px">{around}</div>{ten}'
new=t[:a]+opening+t[z:]
import re
old=int(re.search(r'min-height: (\d+)px',t).group(1)); new=new.replace(f'min-height: {old}px',f'min-height: {H}px').replace(f'"height":{old}',f'"height":{H}')
os.makedirs(out,exist_ok=True); open(out+'/harness-a.dc.html','w').write(new)
x=json.load(open(live+'canvas.json')); x['boards']['harness-a.dc.html']['h']=H; n=x['notes']
n['s-master']['text']='The harness, round 9, is to the left.'; n['harness-title']['text']='The harness, round 9'
n['harness-A']['text']='A, with a full opening\nThe opening now says what the harness is and follows one screen through it before the ten parts. The rest is round 8, word for word. Look at the four steps first.'
json.dump(x,open(out+'/canvas.json','w'),indent=2,ensure_ascii=False)
