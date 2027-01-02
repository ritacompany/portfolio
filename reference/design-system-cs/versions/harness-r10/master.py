# The approved harness as the second frame of the Master. A frame can be 8000 high at most, and the Master with the harness in it is 11557, so it carries on in a frame right under the first.
# Usage: python3 master.py   (after canvas.py; writes Master-2.dc.html and master.canvas.json here)
import json,re,os
here=os.path.dirname(os.path.abspath(__file__)); t=open(here+'/harness-a.dc.html').read(); H=int(re.search(r'"height":(\d+)',t)[1])
open(here+'/Master-2.dc.html','w').write(t.replace('<title>The harness · A</title>','<title>Master, continued</title>',1))
x=json.load(open(here+'/canvas.json')); b=x['boards']; m=b['Main.dc.html']; b.pop('harness-a.dc.html'); b['Master-2.dc.html']={'h':H,'title':'Master','w':1440,'x':m['x'],'y':m['y']+m['h']}
x['order']=['Main.dc.html','Master-2.dc.html']; x['noteOrder']=['s-master']; n=x['notes']['s-master']; x['notes']={'s-master':n}
n['text']='The harness is in the Master now. It carries on in the frame right under this one, because one frame can only be so tall.'
json.dump(x,open(here+'/master.canvas.json','w'),indent=2,ensure_ascii=False)
