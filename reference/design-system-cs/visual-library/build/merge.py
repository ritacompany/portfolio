import json,re,os
R='/home/user/portfolio/reference/design-system-cs/visual-library'
B='/tmp/claude-0/s/898371123191/scratchpad'
L=json.load(open(R+'/library.json'))
NEW=[('annotated-plates','Annotated plates: a rule with its caption'),('token-chain','Token chains: value to role'),('name-anatomy','Name anatomy'),('component-anatomy','Component anatomy: parts labelled')]
cats=NEW+[c for c in L['cats'] if c[0] not in {n for n,_ in NEW}]
DEV={'rule plates':'annotated-plates','token chain':'token-chain','name anatomy':'name-anatomy','component anatomy':'component-anatomy','state matrix':'components-sheet','layer rows':'token-structure','library map':'system-diagram','structure diagram':'system-diagram','flow diagram':'system-diagram','decision table':'system-diagram','theme comparison':'one-screen-many-contexts','brand comparison':'one-screen-many-contexts','token table':'token-structure','before and after':'before-after','agent output':'ai-tooling','audit board':'audit-inventory','duplicate gallery':'audit-inventory','number tiles':'results-metrics','chart':'results-metrics','timeline':'process-timeline','screens in context':'components-in-context'}
ANN={'rule plates','token chain','name anatomy','component anatomy','state matrix','layer rows','structure diagram','token table'}
# my own entries that are annotated: move into the new categories
MINE={('wise','25.jpg'):'component-anatomy',('wise','23.jpg'):'token-chain',('wise','30.jpg'):'token-chain',('jasha-mds','03.jpg'):'token-chain',('veroduplex','02.jpg'):'component-anatomy',('marques','02.jpg'):'annotated-plates',('currents','07.jpg'):'token-chain',('linear','09.jpg'):'annotated-plates',('meghanrose','08.jpg'):'annotated-plates',('currents','11.jpg'):'annotated-plates',('vivo','10.jpg'):'annotated-plates'}
for p in L['pages']:
    p['set']='18 Dec'
    for v in p['visuals']:
        k=(p['id'],v['file'])
        if k in MINE:
            old=v['category'];v['category']=MINE[k]
            if not v.get('also'): v['also']=old
        v['annotated']= v['category'] in {n for n,_ in NEW} or v['composition'] in ('annotated screen','diagram','flow','table','ramp','specimen')
        v['img']=f"images/{p['id']}/{v['file']}"
# hand checked picks from the November set, looked at full size on 18 Dec
STRONG={'05-musterhall-23','12-bitsight-2','12-bitsight-4','12-bitsight-3','12-bitsight-1','14-holzprofi24-6','18-esignature-5','18-esignature-2','16-jwplayer-21','01-wise-30','01-wise-35','11-bupa-17','16-jwplayer-12','14-holzprofi24-5','07-wellsky-3','08-anorbank-4','13-nxt-9','05-musterhall-25','01-wise-33'}
cat=json.load(open(B+'/nov25/catalogue.json'))
byurl={p['url'].rstrip('/'):p for p in L['pages']}
for x in cat:
    u=x['url'].rstrip('/')
    p=byurl.get(u)
    if not p:
        p=dict(id='n'+x['page'][:2]+'-'+x['page'][3:],url=x['url'],title=x['pageName'],author=x['author'],kind='portfolio',set='25 Nov',story='From the 25 Nov image study; see research/examples/VISUAL-EXAMPLES.md on branch claude/design-system-cs-images.',visual_strength='',visuals=[])
        L['pages'].append(p);byurl[u]=p
    ext=os.path.splitext(x['file'])[1]
    v=dict(file=os.path.basename(x['file']),src='',shows=x['note'],composition=x['device'],section=x['heading'] or '',story_position='',category=DEV.get(x['device'],'components-in-context'),also='',worth=3 if x['id'] in STRONG else 2,note=(x['caption'] or '')[:200],annotated=x['device'] in ANN,img='nov/'+os.path.basename(x['file']),nov=x['file'],from_set='25 Nov')
    p['visuals'].append(v)
L['cats']=cats
# drop list: CASSI and IndiGo now have usable images from November
for k in ('cassi','indigo'):
    if k in L['dropped'] and any(q['url'].rstrip('/')==u for q in L['pages'] for u in [] ): pass
json.dump(L,open(R+'/library.json','w'),indent=1)
n=sum(len(p['visuals']) for p in L['pages']);a=sum(v['annotated'] for p in L['pages'] for v in p['visuals'])
print(len(L['pages']),'pages',n,'visuals',a,'annotated')
