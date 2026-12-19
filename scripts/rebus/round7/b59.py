import sys; sys.path.insert(0,'/tmp/claude-0/s/078110508237/scratchpad/gen')
from common import board, T, COL
SH={'arch':'border-radius: 999px 999px 0 0;','circle':'border-radius: 50%;','tri':'clip-path: polygon(50% 0, 100% 100%, 0 100%);','pill':'border-radius: 999px;','quarter':'border-radius: 100% 0 0 0;','half':'border-radius: 999px 999px 0 0;','sq':''}
def st(shape,color,w=104,h=108,letter=None):
    lt=f' data-letter="{letter}"' if letter else ''
    return f'<span data-picture-slot{lt} class="s1" style="width: {w}px; height: {h}px; background: {color}; {SH[shape]}"></span>'
R,G,Y,P,L,M,K='#d2142a','#01f76c','#dfec90','#f47f97','#9090f7','#d236fd','#301687'
p1=[('Sy'+st('arch',R,92,108,'s')+'tems',' thinker'), st('circle',G,108,108), 'C'+st('circle',L,104,104,'o')+'llaborative', st('tri',R,118),
    ('Occ'+st('half',Y,150,92,'a')+'sional',' idiot'), st('arch',M,92), 'Future-m'+st('pill',P,46,108,'i')+'nded', st('quarter',K,108),
    'Cat dad', st('circle',Y,108,108), 'Imp'+st('tri',G,112,108,'a')+'ct-driven']
p2=[st('arch',L,92), 'Pe'+st('circle',R,104,104,'o')+'ple-focused', st('sq',P,104), 'Nu'+st('quarter',M,110,108,'a')+'nce-led', st('pill',G,52),
    ('Intenti'+st('circle',Y,104,104,'o')+'nal',' design'), st('tri',L,118), ('Verbal ','pr'+st('circle',P,104,104,'o')+'cessor'), st('half',R,150,80),
    ('P'+st('arch',G,96,108,'a')+'ttern',' finder')]
def para(parts):
    out=''
    for x in parts:
        if isinstance(x,tuple):
            a,b=x
            out+=(f'<span class="w">{a}</span>{b}' if 'data-letter' in a else f'{a}<span class="w">{b}</span>'); continue
        if x.startswith('<span data-picture-slot class'): out+=' '+x+' '
        elif x=='Cat dad' or 'data-letter' in x or '-' in __import__('re').sub(r'<[^>]+>','',x): out+=f'<span class="w">{x}</span>'
        else: out+=x
    return out
body=f'<div class="k"><p>{para(p1)}</p><p>{para(p2)}</p></div>'
css='''.k{position:absolute;left:40px;top:40px;width:1380px;font-weight:500;font-size:150px;line-height:145px;letter-spacing:-0.055em;color:#040405}
.k p{margin:0 0 145px}
.w{white-space:nowrap}
.s1{display:inline-block;vertical-align:baseline;margin:0 6px}'''
board('Stamps.dc.html','59 a wall of words with shape stamps, from Geoform',2080,css,body)
p='/tmp/claude-0/s/078110508237/scratchpad/canvas/project/Stamps.dc.html'; s=open(p).read()
s=s.replace('background: #040405; color: #f2f1f8; font-family: Satoshi','background: #f2f1f8; color: #040405; font-family: Satoshi'); open(p,'w').write(s)
