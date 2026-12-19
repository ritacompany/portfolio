import sys; sys.path.insert(0,'/tmp/claude-0/s/078110508237/scratchpad/gen')
from common import board, T, COL
# Entries alternate: red band with near black type, near black band with lavender type (GASS: red/dark green, dark green/pale blue)
A=('#d2142a','#040405'); B=('#040405','#9090f7')
# per band: (leading tile width or 0, column for the tag, trailing tile width or 0). Tiles bleed off the frame edge.
spec=[(0,0,620),(1,2,600),(1,1,0),(1,2,600),(1,4,600),(1,3,600),(1,2,600),(1,3,600),(0,0,600),(1,1,0),(1,2,600)]
rows=''
for i,t in enumerate(T):
    bg,fg=(A,B)[i%2]
    lead,c,trail=spec[i]
    x=COL(c)
    els=''
    if lead: els+=f'<span data-picture-slot class="tile" style="margin-left: -300px; width: {x-24+300:.2f}px;"></span><span class="big" style="margin-left: 24px;">{t}</span>'
    else: els+=f'<span class="big" style="margin-left: {x:.2f}px;">{t}</span>'
    if trail: els+=f'<span data-picture-slot class="tile" style="margin-left: 24px; width: {trail}px;"></span>'
    rows+=f'''<div class="entry" style="background: {bg}; color: {fg};">
<div class="lab" style="border-bottom-color: {fg};"><span data-label class="n">{i+1:02d}</span><span class="vr" style="background: {fg};"></span><span data-label class="lt">{t}</span></div>
<div class="band">{els}</div>
</div>
'''
head='''<div class="head">
<span data-picture-slot class="logo"></span><span class="vr2"></span>
<div class="nav"><span data-label>01</span><span data-label>02</span><span data-label>03</span><span data-label>04</span></div>
<div class="nav"><span data-label>05</span><span data-label>06</span><span data-label>07</span><span data-label>08</span></div>
<div class="nav"><span data-label>09</span><span data-label>10</span><span data-label>11</span></div>
<span class="check"></span>
</div>
'''
css='''.head{height:77px;background:#9090f7;color:#040405;display:flex;align-items:flex-start;padding:12px 0 0 18px;box-sizing:border-box;gap:0}
.logo{display:block;width:82px;height:52px;background:#040405;border-radius:26px 6px 26px 6px;flex:none}
.vr2{display:block;width:1px;height:52px;background:#040405;margin:0 22px 0 18px;flex:none}
.nav{display:grid;grid-template-columns:repeat(2,30px);gap:0 18px;font-size:11px;line-height:13px;font-weight:500;letter-spacing:0;margin-right:40px;flex:none}
.check{flex:1;height:52px;margin-right:0;background:repeating-conic-gradient(#040405 0 25%, #f2f1f8 0 50%) 0 0/12px 12px}
.entry{position:relative}
.lab{height:30px;border-bottom:1px solid;display:flex;align-items:center;font-size:11px;font-weight:500;letter-spacing:0;line-height:1;white-space:nowrap}
.n{width:96px;padding-left:40px;flex:none;box-sizing:content-box}
.vr{display:block;width:1px;height:16px;flex:none;margin-right:9px}
.band{position:relative;height:120px;overflow:hidden;display:flex;align-items:flex-end;flex-wrap:nowrap}
.big{flex:none;margin-bottom:-0.07em;font-size:130px;line-height:1;letter-spacing:-0.05em;font-weight:500;white-space:nowrap}
.tile{flex:none;display:block;height:106px;border-radius:28px 28px 0 0;background:#f47f97}
.tr{left:auto}
.obj{position:absolute;right:28px;top:200px;width:38px;height:410px;border-radius:19px 19px 4px 4px;background:linear-gradient(#f2f1f8 0 72%, #dfec90 72%)}'''
body=head+rows+'<div style="height: 22px; background: #040405;"></div>\n<span data-picture-slot class="obj"></span>\n'
board('Bands.dc.html','51 bands of tags with a picture tile in each, from GASS Records',1760,css,body)
