import sys; sys.path.insert(0,'/tmp/claude-0/s/078110508237/scratchpad/gen')
from common import board, T, COL
INK='#301687'
def sw(letter,kind):
    st={'T':f'clip-path: polygon(0 0,100% 0,100% 24%,64% 24%,64% 100%,36% 100%,36% 24%,0 24%); background: linear-gradient({INK} 0 24%, #dfec90 24%, #d236fd 100%); width: 72px;',
        'O':'background: radial-gradient(circle at 50% 27%, #9090f7 26%, transparent 27%), radial-gradient(circle at 73% 50%, #9090f7 26%, transparent 27%), radial-gradient(circle at 50% 73%, #9090f7 26%, transparent 27%), radial-gradient(circle at 27% 50%, #9090f7 26%, transparent 27%), radial-gradient(circle at 50% 50%, #9090f7 22%, transparent 23%); width: 88px; height: 88px;',
        'A':f'clip-path: polygon(50% 0,100% 100%,0 100%); background: linear-gradient(#d236fd,#dfec90); width: 88px;',
        'I':f'border-radius: 999px; background: #9090f7; width: 30px;'}[kind]
    return f'<span data-picture-slot data-letter="{letter}" class="x" style="{st}"></span>'
shapes=['border-radius: 50%;','border-radius: 14px;','border-radius: 999px 999px 0 0;','border-radius: 50% 50% 50% 0;']
fill=lambda c='#2a2a2f',k=0: f'<span data-picture-slot class="f" style="background: {c}; {shapes[k%4]}"></span>'
L=[('Systems '+sw('t','T')+'hinker','E'),
   ('C'+sw('o','O')+'llaborative','E'),
   ('Occasional '+sw('i','I')+'diot','E'),
   ('Future-minded','E'),
   ('Cat dad','S'),
   ('Imp'+sw('a','A')+'ct-driven','S'),
   ('Pe'+sw('o','O')+'ple-focused','S'),
   ('Nuance-led','S'),
   ('In'+sw('t','T')+'entional design','S'),
   ('Verbal pr'+sw('o','O')+'cessor','S'),
   ('P'+sw('a','A')+'ttern finder','S')]
cols=['#301687','#2a2a2f','#301687','#2a2a2f']
def blk(lines, top, k0):
    h=f'<div class="b" style="top: {top}px;">'
    for k,(t,p) in enumerate(lines):
        c=cols[(k0+k)%4]
        h+='<div class="l">'+(fill(c,k0+k) if p=='S' else '')+f'<span class="t">{t}</span>'+(fill(c,k0+k) if p=='E' and k0+k<10 else '')+'</div>'
    h+='</div>'
    return h
foot=lambda top: f'<div class="para" style="top: {top}px;"><span></span><span></span><span style="width: 560px;"></span></div><div class="lnk" style="top: {top+18}px;"><span class="lt"></span><span class="ub"><i></i><i></i><i></i></span></div>'
body='<span class="logo"></span><span class="menu"></span>'
body+=blk(L[0:4],180,0)+foot(180+4*100+60)
body+=blk(L[4:8],980,4)+foot(980+4*100+60)
body+=blk(L[8:11],1780,8)+foot(1780+3*100+60)
body+='<span class="o1"></span><span class="o2"></span>'
css=f'''.logo{{position:absolute;left:64px;top:38px;width:136px;height:32px;background:{INK};border-radius:4px}}
.menu{{position:absolute;right:64px;top:24px;width:85px;height:58px;border-radius:999px;background:#d236fd}}
.b{{position:absolute;left:156.67px;width:1243.33px}}
.l{{display:flex;align-items:center;gap:20px;height:98px;white-space:nowrap}}
.t{{font-weight:500;font-size:116px;line-height:1;letter-spacing:-0.035em;color:{INK};display:block}}
.x{{display:inline-block;height:84px;margin:0 2px;vertical-align:-2px}}
.f{{display:block;flex:none;width:84px;height:84px}}
.para{{position:absolute;left:156.67px;width:760px;display:flex;flex-direction:column;gap:9px}}
.para span{{display:block;width:760px;height:12px;background:rgba(48,22,135,.28);border-radius:2px}}
.lnk{{position:absolute;right:40px;width:240px}}
.lt{{display:block;width:240px;height:24px;background:{INK};border-radius:2px}}
.ub{{display:flex;margin-top:10px;height:6px}}.ub i{{flex:1}}.ub i:nth-child(1){{background:#9090f7}}.ub i:nth-child(2){{background:{INK}}}.ub i:nth-child(3){{background:#f2f1f8}}
.o1{{position:absolute;right:170px;bottom:0;width:150px;height:130px;border-radius:999px 999px 0 0;background:#9090f7;transform:rotate(-24deg)}}
.o2{{position:absolute;right:20px;bottom:-10px;width:160px;height:110px;border-radius:999px 999px 0 0;background:#d236fd;transform:rotate(18deg)}}'''
board('Swap.dc.html','57 heavy caps with a picture for one letter, from ROVE',2400,css,body)
p='/tmp/claude-0/s/078110508237/scratchpad/canvas/project/Swap.dc.html'; s=open(p).read()
s=s.replace('background: #040405; color: #f2f1f8; font-family: Satoshi',f'background: #f47f97; color: {INK}; font-family: Satoshi'); open(p,'w').write(s)
