import json,re
R='/home/user/portfolio/reference/design-system-cs/visual-library'
L=json.load(open(R+'/library.json'))
def c(t):
    if not isinstance(t,str): return t
    t=re.sub(r'\s*[\u2013\u2014]\s*',': ',t).replace(' -- ',': ')
    prev=None
    while prev!=t: prev=t; t=re.sub(r'(, [^,.;:\n]+), (and|or) ',r'\1 \2 ',t)
    return t
for p in L['pages']:
    for k in ('title','story','visual_strength','author'): p[k]=c(p.get(k,''))
    for v in p['visuals']:
        for k in ('shows','note','section','composition'): v[k]=c(v.get(k,''))
json.dump(L,open(R+'/library.json','w'),indent=1)
