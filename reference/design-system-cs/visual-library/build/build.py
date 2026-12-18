import json,glob,os,re
B='/tmp/claude-0/s/898371123191/scratchpad/vl'
R='/home/user/portfolio/reference/design-system-cs/visual-library'
CATS=[('starting-point','Starting point or brand kit'),('colour-ranges','Colour ranges and palettes'),('neutrals-tints','Neutrals and tints'),
('type-specimen','Type specimen'),('grid-layout','Grid and layout'),('iconography-illustration','Icons and illustration'),
('components-sheet','Component sheets and states'),('components-in-context','Components in context'),('one-screen-many-contexts','One screen in many contexts'),
('before-after','Before and after'),('token-structure','Token and naming structure'),('system-diagram','System diagrams'),
('ai-tooling','AI and tooling'),('checks-tests','Checks and tests'),('results-metrics','Results and metrics'),('process-timeline','Process and timeline'),
('audit-inventory','Audit and inventory'),('docs-site','Documentation sites')]
VALID={c for c,_ in CATS}
DROP={'rakbank':'no visual explains the system: a hero, a tool logo, covers for other case studies and a blank pixel art frame',
 'indigo':'the one large image is a stock photo from images.unsplash.com; the system is shown in text and number tiles',
 'cassi':'two images, a docs page and a small component crop, both weak; kept in the structure study, not here',
 'omnipresent':'the page returned 404 when opened'}
FIX={('linear','03.jpg'):'grid-layout',('gale','07.jpg'):'components-in-context'}
pages=[];entries=[]
for f in sorted(glob.glob(B+'/desc/*.json')):
    d=json.load(open(f));
    for v in d['visuals']:
        c=v['category'];a=v.get('also','') or ''
        if a not in VALID: a=''
        if (d['id'],v['file']) in FIX: c=FIX[(d['id'],v['file'])]
        elif c not in VALID:
            c=a if a else ('one-screen-many-contexts' if 'side' in c else 'components-in-context'); a='' if a==c else a
        if c=='cover' or c=='decorative': pass
        v['category']=c;v['also']=a
        v['img']=f"images/{d['id']}/{v['file']}"
    d['visuals']=[v for v in d['visuals']]
    if d['id'] in DROP: continue
    pages.append(d)
    for v in d['visuals']:
        if v['worth']>=2 and v['category'] in VALID: entries.append(dict(page=d['id'],**v))
# authors cleanup
for p in pages:
    p['author']=re.sub(r'\s*\(.*\)','',p['author']).strip() or 'not stated'
def ox(t):
    prev=None
    while prev!=t:
        prev=t;t=re.sub(r'(, [^,.;:\n]+), (and|or) ',r'\1 \2 ',t)
    return t
for p in pages:
    for k in ('story','visual_strength','title'): p[k]=ox(p[k])
    for v in p['visuals']:
        for k in ('shows','note','section'): v[k]=ox(v.get(k,'') or '')
json.dump(dict(pages=pages,cats=CATS,dropped=DROP),open(R+'/library.json','w'),indent=1)
print(len(pages),'pages',len(entries),'entries',sum(e['worth']==3 for e in entries),'strong')
from collections import Counter;print(Counter(e['category'] for e in entries))
