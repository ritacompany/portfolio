import json, os
P='/tmp/claude-0/s/078110508237/scratchpad/canvas/project/'
FONT='''@font-face{font-family:"Satoshi";src:url("/_blob/a7a05ede7089ef4927f19af1bd87070c") format("woff2");font-weight:500}
@font-face{font-family:"Satoshi";src:url("/_blob/173a78441da44ff5b5d28d24afe2ff98") format("woff2");font-weight:700}
body{margin:0}'''
SERIF='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif&amp;display=swap">\n'
def board(name,title,h,css,body,serif=False):
    s=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Rebus {title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{SERIF if serif else ''}<style>
{FONT}
{css}
</style>
</helmet>
<div style="position: relative; width: 1440px; height: {h}px; overflow: hidden; background: #040405; color: #f2f1f8; font-family: Satoshi, sans-serif; text-transform: uppercase;">
{body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1440,"height":{h}}}}}'>
class Component extends DCLogic {{
renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''
    open(P+name,'w').write(s)
T=["Systems thinker","Collaborative","Occasional idiot","Future-minded","Cat dad","Impact-driven","People-focused","Nuance-led","Intentional design","Verbal processor","Pattern finder"]
COL=lambda n: round(40+n*1400/12,2)
def slot(w,h,extra=''):
    return f'<span data-picture-slot class="p" style="width: {w}px; height: {h}px;{extra}"></span>'


# 51 Bands, from GASS Records. Patterns: A tag+tile, D tile+tag+tile, C tile+tag, B tag alone
bands=[('#d2142a','#040405'),('#040405','#f2f1f8'),('#301687','#dfec90'),('#d2142a','#040405'),('#040405','#9090f7'),('#301687','#f2f1f8'),('#d2142a','#040405'),('#040405','#f2f1f8'),('#301687','#dfec90'),('#d2142a','#040405'),('#040405','#f2f1f8')]
pat=[('A',0),('D',2),('A',0),('C',1),('D',4),('A',0),('C',1),('C',3),('D',1),('A',0),('B',2)]
def tile(bg,flex=True,w=0):
    c="#f47f97" if bg!="#d2142a" else "#2a2a2f"
    sz='flex: 1; min-width: 110px;' if flex else f'width: {w}px;'
    return f'<span data-picture-slot class="p" style="{sz} height: 96px; border-radius: 30px; background: {c};"></span>'
rows=''
for i,t in enumerate(T):
    bg,fg=bands[i]; p,c=pat[i]
    tag=f'<span class="t">{t}</span>'
    if p=='A': inner=tag+tile(bg); pl=COL(c)
    elif p=='B': inner=tag; pl=COL(c)
    else:
        lw=round(COL(c)-40-28,2) if c>0 else 0
        left=tile(bg,False,lw) if c>0 else ''
        inner=left+tag+(tile(bg) if p=='D' else ''); pl=40
    if p=='D' and c==0:
        inner=tag+tile(bg); pl=40
    rows+=f'<div class="b" style="background: {bg}; color: {fg}; padding-left: {pl}px;">{inner}</div>\n'
board('Bands.dc.html','51 bands of tags with a picture tile in each, from GASS Records',1600,
'''.b{height:145.45px;display:flex;align-items:center;gap:28px;padding-right:40px;box-sizing:border-box}
.t{white-space:nowrap;font-weight:500;font-size:104px;line-height:1;letter-spacing:-0.055em}
.p{flex:none}''', rows)

# 52 Rows, from Possible Monuments
pat=[('A',0,200),('D',2,130),('A',0,210),('A',0,280),('D',4,340),('A',0,360),('A',0,230),('D',3,170),('B',0,0),('C',1,0),('C',2,0)]
rows=''
for i,t in enumerate(T):
    p,c,w=pat[i]
    left=''
    if p in 'CD':
        lw=round(COL(c)-20,2); tw=round(lw-60,2)
        left=f'<div class="c l" style="width: {lw}px;"><span data-picture-slot class="p" style="width: {tw}px;"></span></div>'
    right=''
    if p in 'AD':
        right=f'<div class="c r2"><span data-picture-slot class="p" style="width: {w}px;"></span></div>'
    pad=20 if p in 'CD' else 40
    rows+=f'<div class="r">{left}<span class="t" style="padding-left: {pad}px;">{t}</span>{right}</div>\n'
board('Names.dc.html','52 rows of serif names with a photo cell, from Possible Monuments',2860,
'''.r{height:260px;display:flex;align-items:center;border-bottom:1px solid #2a2a2f;box-sizing:border-box}
.c{height:260px;display:flex;align-items:center;box-sizing:border-box}
.l{flex:none;border-right:1px solid #2a2a2f;padding-left:40px}
.r2{flex:1;border-left:1px solid #2a2a2f;padding-left:20px;margin-left:20px}
.p{flex:none;height:200px;background:#2a2a2f}
.t{white-space:nowrap;font-family:"Instrument Serif",serif;font-weight:400;font-size:170px;line-height:1;letter-spacing:-0.01em}''',
rows, serif=True)

# 53 Imagine, from Replicate
spec=[('t',0,None),('st',2,None),('t',0,None),('st',2,'#9090f7'),('st',3,None),('t',0,'#d2142a'),('t',0,None),('st',4,'#dfec90'),('t',0,None),('t',0,'#9090f7'),('t0',3,None)]
rows=''
for i,t in enumerate(T):
    p,c,colr=spec[i]
    tag=f'<span class="t">{t}</span>'
    fl=f'<span data-picture-slot class="p" style="flex: 1;{" background: "+colr+";" if colr else ""}"></span>'
    if p=='t': inner=tag+fl; pl=40
    elif p=='t0': inner=tag; pl=COL(c)
    else:
        lw=round(COL(c)-40-32,2)
        inner=f'<span data-picture-slot class="p" style="width: {lw}px;"></span>'+tag+fl; pl=40
    rows+=f'<div class="r" style="padding-left: {pl}px;">{inner}</div>\n'
board('Imagine.dc.html','53 rows held edge to edge by pictures, from Replicate',2800,
'''.w{position:absolute;left:0;top:120px;width:1440px;display:flex;flex-direction:column;gap:56px}
.r{display:flex;align-items:center;gap:32px;padding-right:40px;box-sizing:border-box}
.t{white-space:nowrap;font-weight:500;font-size:120px;line-height:1;letter-spacing:-0.05em}
.p{flex:none;height:170px;min-width:120px;background:#2a2a2f}''', '<div class="w">\n'+rows+'</div>')

# 54 Editorial, from Editorial Story
hs=[124,96,150,90,132,108,146,100,124,116]
ws=[190,140,124,200,100,176,150,216,116,166]
body=''
for i,t in enumerate(T):
    body+=(f'<span class="w">{t}</span>' if (t=='Cat dad' or '-' in t) else t)
    if i<10:
        body+=f' <span data-picture-slot class="p" style="width: {ws[i]}px; height: {hs[i]}px;{" background: #301687;" if i in (2,7) else ""}"></span> '
board('Editorial.dc.html','54 one sentence with photos between the words, from Editorial Story',1600,
'''.s{position:absolute;left:156.67px;top:260px;width:1243px;font-weight:500;font-size:80px;line-height:1.5;letter-spacing:-0.04em}
.w{white-space:nowrap}
.p{display:inline-block;vertical-align:middle;margin:0 6px;border-radius:16px;background:#2a2a2f;position:relative;top:-8px}''',
'<div class="s">'+body+'</div>')

# 55 Pills, from Video in Text
cols=[2,2,2,2,4,2,2,3,1,1,2]
shapes=[(84,84),(170,84),(84,84),(150,84),(84,84),(190,84),(84,84),(140,84),(84,84),(170,84)]
rows=''
for i,t in enumerate(T):
    pill='' if i==10 else f'<span data-picture-slot class="p" style="width: {shapes[i][0]}px; height: {shapes[i][1]}px;"></span>'
    rows+=f'<div class="l" style="padding-left: {COL(cols[i])}px;"><span>{t}</span>{pill}</div>\n'
board('Pills.dc.html','55 heavy italic lines with a pill after each, from Video in Text',1600,
'''.k{position:absolute;left:0;top:250px;width:1440px;font-weight:500;font-style:italic;font-size:100px;line-height:0.96;letter-spacing:-0.05em}
.l{display:flex;align-items:center;gap:34px;white-space:nowrap}
.p{flex:none;border-radius:999px;background:#2a2a2f}''', '<div class="k">\n'+rows+'</div>')

# 56 Devices, from Uxerflow
dev=[(112,80,8),(44,80,10),(80,80,10),(112,80,8),(44,80,10),(112,80,8),(80,80,10),(44,80,10),(112,80,8),(80,80,10)]
body=''
for i,t in enumerate(T):
    body+=f'<span class="w">{t}</span>'
    if i<10:
        w,h,r=dev[i]
        body+=f' <span data-picture-slot class="p" style="width: {w}px; height: {h}px; border-radius: {r}px;"></span> '
LEFTDEV=open('/tmp/claude-0/s/078110508237/scratchpad/gen/leftdev').read().strip() if os.path.exists('/tmp/claude-0/s/078110508237/scratchpad/gen/leftdev') else '98.5'
board('Devices.dc.html','56 a headline with small product shots inside it, from Uxerflow',1600,
'''.s{position:absolute;left:LEFTDEVpx;top:440px;width:1243px;text-align:center;font-weight:500;font-size:84px;line-height:1.12;letter-spacing:-0.045em}
.w{white-space:nowrap}
.p{display:inline-block;vertical-align:middle;margin:0 4px;background:#2a2a2f;position:relative;top:-6px}''',
'<div class="s">'+body+'</div>')
import re as _re
_p=P+'Devices.dc.html'; _s=open(_p).read(); open(_p,'w').write(_s.replace('LEFTDEV',LEFTDEV))

# 57 Swap, from ROVE
def sw(letter,shape,color,w=96,h=104):
    clip={'circle':'border-radius: 50%;','clover':'clip-path: polygon(50% 0, 64% 30%, 100% 36%, 72% 58%, 80% 100%, 50% 78%, 20% 100%, 28% 58%, 0 36%, 36% 30%);','tri':'clip-path: polygon(50% 0, 100% 100%, 0 100%);','arch':'border-radius: 999px 999px 0 0;'}[shape]
    return f'<span data-picture-slot data-letter="{letter}" class="x" style="width: {w}px; height: {h}px; background: {color}; {clip}"></span>'
lines=[
 'Systems thinker',
 'C'+sw('o','circle','#dfec90')+'llaborative',
 'Occasional idi'+sw('o','clover','#9090f7')+'t',
 'Future-minded',
 'Cat dad',
 'Imp'+sw('a','tri','#d2142a',100)+'ct-driven',
 'Pe'+sw('o','circle','#9090f7')+'ple-focused',
 'Nu'+sw('a','arch','#dfec90',96,108)+'nce-led',
 'Intentional<br>design',
 'Verbal<br>process'+sw('o','circle','#d2142a')+'r',
 'Pattern finder']
stamps=[('#2a2a2f','border-radius: 50%;',104),('#2a2a2f','',104),('#2a2a2f','border-radius: 999px 999px 0 0;',96),('#2a2a2f','border-radius: 50%;',104),('#2a2a2f','',140),('#2a2a2f','border-radius: 50%;',104),('#2a2a2f','',104),('#2a2a2f','border-radius: 999px 999px 0 0;',96),('#2a2a2f','border-radius: 50%;',104),('#2a2a2f','',120)]
body=''
for i,l in enumerate(lines):
    st='' if i==10 else f' <span data-picture-slot class="p" style="width: {stamps[i][2]}px; height: 104px; background: {stamps[i][0]}; {stamps[i][1]}"></span>'
    body+=f'<div class="l">{l}{st}</div>\n'
board('Swap.dc.html','57 heavy caps with a picture for one letter, from ROVE',2000,
'''.k{position:absolute;left:40px;top:180px;font-weight:500;font-size:136px;line-height:0.88;letter-spacing:-0.045em}
.l{white-space:nowrap}
.x,.p{display:inline-block;vertical-align:baseline;margin:0 2px}
.p{margin-left:14px}''', '<div class="k">\n'+body+'</div>')

# 58 Objects, from The Rechabite
def ob(letter,shape,color,h,w=None):
    w=w or h
    cl={'eye':'border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;','hive':'border-radius: 46% 46% 12% 12%;','hand':'border-radius: 60% 30% 50% 40%;','blob':'border-radius: 38% 62% 55% 45% / 45% 40% 60% 55%;'}[shape]
    return f'<span data-picture-slot data-letter="{letter}" class="o" style="width: {w}px; height: {h}px; background: {color}; {cl}"></span>'
def bt(shape,color,h,w=None):
    w=w or h
    cl={'blob':'border-radius: 42% 58% 50% 50% / 55% 45% 55% 45%;','pill':'border-radius: 999px;','sq':'border-radius: 18px;'}[shape]
    return f'<span data-picture-slot class="o" style="width: {w}px; height: {h}px; background: {color}; {cl}"></span>'
L=[(0,'Systems thinker'+bt('blob','#2a2a2f',122,139)),
   (1,'C'+ob('o','eye','#dfec90',205,147)+'llaborative'),
   (0,bt('pill','#2a2a2f',98,164)+'Occasional idiot'+bt('sq','#2a2a2f',98,98)),
   (1,'Future-minded'+bt('blob','#f47f97',155,122)),
   (3,'Cat dad'+bt('sq','#2a2a2f',106,106)),
   (1,'Imp'+ob('a','hive','#9090f7',245,155)+'ct-driven'),
   (0,bt('blob','#2a2a2f',114,147)+'People-f'+ob('o','blob','#01f76c',188,164)+'cused'),
   (3,bt('pill','#2a2a2f',90,131)+'Nuance-led'),
   (2,bt('sq','#2a2a2f',98,98)+'Intenti'+ob('o','eye','#f47f97',196,139)+'nal'),
   (5,'design'+bt('blob','#d2142a',139,122)),
   (0,'Verbal processor'+bt('pill','#2a2a2f',98,180)),
   (1,'P'+ob('a','hand','#d2142a',213,164)+'ttern finder')]
body=''
for c,l in L: body+=f'<div class="l" style="padding-left: {COL(c)}px;">{l}</div>\n'
board('Things.dc.html','58 objects stand in for letters, from The Rechabite',1960,
'''.k{position:absolute;left:0;top:220px;width:1440px;font-weight:500;font-size:124px;line-height:1.1;letter-spacing:-0.05em}
.l{white-space:nowrap;display:flex;align-items:center;gap:0}
.o{flex:none;margin:-50px 8px}''', '<div class="k">\n'+body+'</div>')

# 59 Stamps, from Geoform
def st(shape,color,w=110,h=110,letter=None):
    cl={'arch':'border-radius: 999px 999px 0 0;','circle':'border-radius: 50%;','tri':'clip-path: polygon(50% 0, 100% 100%, 0 100%);','pill':'border-radius: 999px;','quarter':'border-radius: 100% 0 0 0;','sq':''}[shape]
    lt=f' data-letter="{letter}"' if letter else ''
    return f'<span data-picture-slot{lt} class="s1" style="width: {w}px; height: {h}px; background: {color}; {cl}"></span>'
parts=['Systems thinker',st('arch','#d236fd',90),'C'+st('circle','#01f76c',104,104,'o')+'llaborative',st('tri','#d2142a',120),'Occasional idiot',st('arch','#dfec90',90),
 'Future-minded',st('sq','#f47f97',110),'Cat dad',st('pill','#9090f7',56),'Impact-driven',st('quarter','#9090f7',110),
 'Pe'+st('circle','#d2142a',104,104,'o')+'ple-focused',st('arch','#dfec90',90),'Nuance-led',st('circle','#01f76c',110),'Intentional design',st('pill','#d236fd',56),
 'Verbal pr'+st('circle','#9090f7',104,104,'o')+'cessor',st('tri','#9090f7',120),'Pattern finder']
body=''
for p in parts:
    if p.startswith('<span data-picture-slot class'): body+=' '+p+' '
    elif p.startswith('Cat dad') or '-' in __import__('re').sub(r'<[^>]+>','',p): body+=f'<span class="w">{p}</span>'
    else: body+=p
board('Stamps.dc.html','59 a wall of words with shape stamps, from Geoform',2180,
'''.k{position:absolute;left:40px;top:80px;width:1360px;font-weight:500;font-size:158px;line-height:0.98;letter-spacing:-0.055em}
.w{white-space:nowrap}
.s1{display:inline-block;vertical-align:baseline;margin:0 8px}''', '<div class="k">'+body+'</div>')
