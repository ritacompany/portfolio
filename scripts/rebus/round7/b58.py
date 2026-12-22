import sys,os; sys.path.insert(0,'/tmp/claude-0/s/078110508237/scratchpad/gen')
from common import board, T, COL
f='/tmp/claude-0/s/078110508237/scratchpad/gen/shift58'; SH=float(open(f).read()) if os.path.exists(f) else 0
def lt(letter,w,h,bg,rad='50%',extra=''):
    return f'<span data-picture-slot data-letter="{letter}" class="x" style="width: {w}px; height: {h}px; background: {bg}; border-radius: {rad}; margin: {-(h-120)//2}px 4px;{extra}"></span>'
def ob(w,h,bg,rad,extra=''):
    return f'<span data-picture-slot class="ob" style="width: {w}px; height: {h}px; background: {bg}; border-radius: {rad};{extra}"></span>'
EYE=lambda l: lt(l,120,170,'radial-gradient(circle at 50% 55%, #040405 0 12%, #dfec90 13% 34%, #f2f1f8 35% 62%, transparent 63%), #9090f7','46% 46% 50% 50%')
HIVE=lambda l: lt(l,150,200,'repeating-linear-gradient(#9090f7 0 16px, #301687 16px 20px)','48% 48% 14% 14%')
HAND=lambda l: lt(l,160,150,'linear-gradient(135deg,#f47f97,#d2142a)','60% 30% 50% 40%','transform: rotate(-12deg);')
BALL=lambda l: lt(l,130,130,'radial-gradient(circle at 35% 35%, #f2f1f8 0 10%, #01f76c 11%)','50%')
lines=[
 ('Systems<br>thinker', 'E', ob(150,120,'#f47f97','30% 70% 60% 40%')),
 ('Coll'+EYE('a')+'borative', 'E', ob(110,150,'#dfec90','50% 50% 12% 12%')),
 ('Occasional<br>idiot', 'E', ob(170,110,'#d236fd','999px')),
 ('Future-minded', 'E', ob(130,150,'#01f76c','40% 60% 30% 70%','transform: rotate(10deg);')),
 ('Cat dad', 'E', ob(190,170,'#9090f7','50% 50% 40% 60%')),
 ('Imp'+HIVE('a')+'ct-driven', 'S', ob(120,160,'#f47f97','60% 40% 50% 50%','transform: rotate(-14deg);')),
 ('Pe'+BALL('o')+'ple-focused', 'S', ob(140,110,'#dfec90','999px')),
 ('Nuance-led', 'S', ob(160,160,'#d2142a','30% 70% 70% 30%')),
 ('Int'+HAND('e')+'ntional<br>design', 'S', ob(110,140,'#9090f7','50%')),
 ('Verbal<br>processor', 'S', ob(150,130,'#01f76c','40% 60% 50% 50%')),
 ('Pattern<br>finder', 'S', ob(130,170,'#d236fd','50% 50% 16% 16%')),
]
rows=''
for t,p,o in lines:
    rows+='<div class="l">'+(o if p=='S' else '')+f'<span class="t">{t}</span>'+(o if p=='E' else '')+'</div>\n'
body=f'''<div class="nav"><span class="hb"></span><span class="wm"></span><span class="lg"></span></div>
<span data-label class="sd" style="left: 32px;">01</span><span data-label class="sd" style="right: 42px;">11</span>
<div class="blk" style="transform: translateX({SH}px);">
{rows}</div>
<div class="btns"><span></span><span></span><span></span></div>
<span data-picture-slot class="birds"></span>'''
css='''.nav{position:absolute;left:459px;top:16px;width:512px;height:50px;background:#1c1c21;display:flex;align-items:center;justify-content:space-between;padding:0 20px;box-sizing:border-box}
.hb{width:32px;height:12px;border-top:2px solid #f2f1f8;border-bottom:2px solid #f2f1f8}.wm{width:220px;height:18px;background:#f2f1f8;border-radius:2px}.lg{width:22px;height:22px;background:#f2f1f8;clip-path:polygon(50% 0,100% 100%,0 100%)}
.sd{position:absolute;top:1420px;font-size:22px;font-weight:700;letter-spacing:-0.02em}
.blk{position:absolute;left:0;top:250px;width:1440px;display:flex;flex-direction:column;align-items:center}
.l{display:flex;align-items:center;gap:6px;white-space:nowrap;transform:scaleX(0.78)}
.t{font-weight:500;font-size:160px;line-height:142px;letter-spacing:-0.03em;text-align:center;display:block}
.x{display:inline-block;vertical-align:middle;position:relative}
.ob{display:block;flex:none}
.btns{position:absolute;left:460px;top:2760px;display:flex;gap:2px}
.btns span{display:block;width:168px;height:46px;border:2px solid #f2f1f8;box-sizing:border-box}
.birds{position:absolute;left:880px;top:150px;width:170px;height:90px;border-radius:60% 80% 10% 10%;background:linear-gradient(90deg,#9090f7,#d236fd)}'''
board('Things.dc.html','58 objects stand in for letters, from The Rechabite',2860,css,body)
