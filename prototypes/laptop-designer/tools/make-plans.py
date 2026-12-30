# keyboard plans in the same coordinates as data.json: x -13.614..13.614, y -1.23..9.63, gaps .249/.25
import json
X0,X1,Y0,Y1,G=-13.614,13.614,-1.23,9.63,.25
def plan(rows):  # rows top to bottom: (height share, [(width share, label, group)])
    H=Y1-Y0-G*(len(rows)-1); hs=sum(r[0] for r in rows); y=Y1; out=[]
    for h,ks in rows:
        kh=H*h/hs; W=X1-X0-G*(len(ks)-1); ws=sum(k[0] for k in ks); x=X0
        for w,l,g in ks:
            kw=W*w/ws
            if g>=0: out.append([round(x,3),round(x+kw,3),round(y-kh,3),round(y,3),l,g])
            x+=kw+G
        y-=kh+G
    return out
L=lambda s,g=0:[(1,c,g) for c in s]
P=lambda *a:[(1,list(p),0) for p in a]
num=P('!1','@2','#3','$4','%5','^6','&7','*8','(9',')0','_-','+=')
F=lambda n,g:[(1,f'^F{i}',g) for i in range(1,n+1)]
plans={}
# grey with green stick, and beige: thin top row, darker outer keys and a darker column down the right
plans['full']=plan([(.62,[(1,'<esc',2)]+F(12,2)+[(1,'',2),(1,'',2),(1,'',2)]),
 (1,[(1,['~','`'],1)]+num+[(1.9,'>back',1),(1.05,'',1)]),
 (1,[(1.5,'<tab',1)]+L('QWERTYUIOP')+P('{[','}]')+[(1.4,['|','\\'],1),(1.05,'',1)]),
 (1,[(1.8,'<caps',1)]+L('ASDFGHJKL')+P(':;','"\'')+[(2.1,'>enter',1),(1.05,'',1)]),
 (1,[(2.3,'<shift',1)]+L('ZXCVBNM')+P('<,','>.','?/')+[(1.6,'>shift',1),(1,'*up',1),(1.05,'',1)]),
 (1,[(1.4,'<ctrl',1),(1.3,'<fn',1),(1.3,'<alt',1),(6,'',3),(1,['|','\\'],0),(1,'',1),(1,'',1),(1,'*left',1),(1,'*down',1),(1.05,'*right',1)])])
# beige: the same, with a two wide block of darker keys on the right
plans['block']=plan([(.8,[(1,'<esc',1)]+F(10,2)+[(1,'^F11',2),(1,'^F12',2),(1,'',1),(1,'',1)]),
 (1,[(1,['~','`'],1)]+num[:10]+[(1.9,'>back',0),(1,'',1),(1,'',1)]),
 (1,[(1.5,'<tab',1)]+L('QWERTYUIO')+[(1,'P',0),(1.4,['|','\\'],0),(1,'',1),(1,'',1)]),
 (1,[(1.8,'<caps',1)]+L('ASDFGHJKL')+[(2.1,'>enter',0),(1,'',1),(1,'',1)]),
 (1,[(2.2,'<shift',1)]+L('ZXCVBNM')+P('<,')+[(1.7,'>shift',0),(1,'*up',1),(1,'',1)]),
 (1,[(1.2,'<ctrl',1),(1,'<fn',1),(1,'<alt',1),(5.2,'',3),(1,'',1),(1,'',1),(1,'*left',1),(1,'*down',1),(1,'*right',1),(1,'',1)])])
# no top row at all: the two small Apple laptops
plans['small']=plan([
 (1,[(1,['~','`'],0)]+num+[(1.5,'<delete',1)]),
 (1,[(1.45,'<tab',1)]+L('QWERTYUIOP')+P('{[','}]')+[(1.05,['|','\\'],0)]),
 (1,[(1.75,'<caps lock',1)]+L('ASDFGHJKL')+P(':;','"\'')+[(1.75,'<return',1)]),
 (1,[(2.25,'<shift',1)]+L('ZXCVBNM')+P('<,','>.','?/')+[(2.25,'<shift',1)]),
 (1,[(1.1,'<ctrl',1),(1.1,'<option',1),(1.75,'<command',1),(1,'<esc',1),(5.6,'',3),(1.1,'<enter',1),(1,'*left',1),(1,'*right',1),(1,'*down',1),(1,'*up',1)])])
# silver with the round pad: a half height top row, then five rows of wide flat keys
plans['flat']=plan([(.58,[(1,'<esc',2)]+F(12,2)+[(1,'',2),(1,'',2)]),
 (1,[(1,['~','`'],0)]+num+[(1.7,'>back',1)]),
 (1,[(1.5,'<tab',1)]+L('QWERTYUIOP')+P('{[','}]')+[(1.2,['|','\\'],0)]),
 (1,[(1.8,'<caps',1)]+L('ASDFGHJKL')+P(':;','"\'')+[(1.9,'>enter',1)]),
 (1,[(2.3,'<shift',1)]+L('ZXCVBNM')+P('<,','>.','?/')+[(1.4,'>shift',1),(1,'*up',1)]),
 (1,[(1,'<fn',1),(1,'<ctrl',1),(1,'',1),(1,'<alt',1),(5.7,'',3),(1,'<alt',1),(1,'',1),(1,'*left',1),(1,'*down',1),(1,'*right',1)])])
D=json.load(open('src/data.json')); ok=set(D['thin'])
for n,p in plans.items():
    for k in p:
        l=k[4]; s=''.join(l) if isinstance(l,list) else ('' if l[:1]=='*' and len(l)>2 else l.lstrip('<>^') if len(l)>1 else l)
        assert set(s)<=ok,(n,l,set(s)-ok)
    print(n,len(p))
open('src/plans.json','w').write('{'+',\n'.join(json.dumps(n)+': '+json.dumps(p,separators=(',',':')) for n,p in plans.items())+'}\n')
