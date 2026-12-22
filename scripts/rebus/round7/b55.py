import sys; sys.path.insert(0,'/tmp/claude-0/s/078110508237/scratchpad/gen')
from common import board, T, COL
SH=float(open('/tmp/claude-0/s/078110508237/scratchpad/gen/shift55').read()) if __import__('os').path.exists('/tmp/claude-0/s/078110508237/scratchpad/gen/shift55') else 0
def c(): return '<span data-picture-slot class="v" style="width: 44px;"></span>'
def p(w=96): return f'<span data-picture-slot class="v" style="width: {w}px;"></span>'
lines=[[T[0],c()],[T[1],p()],[T[2],c()],[T[3],p(),T[4],c()],[T[5],p(110)],[T[6],c(),T[7],p()],[T[8],c()],[T[9],p(88)],[T[10]]]
txt=''
for l in lines:
    txt+='<div class="l">'+''.join(x if x.startswith('<') else f'<span class="t">{x}</span>' for x in l)+'</div>\n'
body=f'''<div class="bar"><span class="dd"></span><span class="bk"></span><span class="tabs"><span data-label>01</span><span data-label>02</span><span data-label>03</span><span data-label>04</span></span><span class="srch"></span></div>
<div class="card"><div class="blk" style="transform: translateX({SH}px);">
{txt}</div></div>
<div class="below"><span class="h1"></span><span class="h2"></span><span class="tx"></span><span class="tx"></span><span class="tx" style="width: 520px;"></span></div>
<div class="side"><span class="av"></span><span class="sl"></span><span class="sl" style="width: 90px;"></span></div>'''
css='''.bar{position:absolute;left:0;top:0;width:1440px;height:50px;border-bottom:1px solid #1c1c21;display:flex;align-items:center;padding:0 24px 0 10px;box-sizing:border-box}
.dd{width:118px;height:30px;border-radius:8px;background:#1c1c21}.bk{width:30px;height:30px;border-radius:8px;background:#1c1c21;margin-left:12px}
.tabs{position:absolute;left:50%;transform:translateX(-50%);display:flex;gap:22px;font-size:13px;color:#8a8a93;letter-spacing:0}
.srch{margin-left:auto;width:240px;height:30px;border-radius:8px;background:#1c1c21}
.card{position:absolute;left:113px;top:50px;width:1200px;height:1210px;border-radius:0 0 24px 24px;background:#0f0f13;display:flex;align-items:center;justify-content:center}
.blk{display:flex;flex-direction:column;align-items:center}
.l{display:flex;align-items:center;gap:6px;white-space:nowrap;height:62px}
.t{font-style:italic;font-weight:500;font-size:60px;line-height:1;letter-spacing:-0.06em;padding-right:4px}
.v{display:block;flex:none;height:46px;border-radius:999px;background:linear-gradient(135deg,#301687,#d236fd 60%,#2a2a2f)}
.below{position:absolute;left:113px;top:1320px;display:flex;flex-direction:column;gap:16px}
.below span{display:block;background:#1c1c21;border-radius:4px}
.h1{width:224px;height:30px}.h2{width:160px;height:18px;margin-top:8px}.tx{width:740px;height:14px}
.side{position:absolute;left:993px;top:1300px;width:320px;height:200px;border-radius:16px;background:#0f0f13;padding:24px;box-sizing:border-box}
.av{display:block;width:34px;height:34px;border-radius:8px;background:#2a2a2f}.sl{display:block;width:140px;height:12px;background:#1c1c21;margin-top:12px}'''
board('Pills.dc.html','55 heavy italic lines with a pill after each, from Video in Text',1600,css,body)
