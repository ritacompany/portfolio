import sys,os; sys.path.insert(0,'/tmp/claude-0/s/078110508237/scratchpad/gen')
from common import board, T, COL
f='/tmp/claude-0/s/078110508237/scratchpad/gen/shift56'; SH=float(open(f).read()) if os.path.exists(f) else 0
L=lambda: '<span data-picture-slot class="d" style="width: 84px;"></span>'
P=lambda: '<span data-picture-slot class="d" style="width: 42px; border-radius: 9px; background: linear-gradient(#e6f2ee,#bfe3d6);"></span>'
S=lambda: '<span data-picture-slot class="d" style="width: 64px;"></span>'
shots=[P,L,S,L,P,L,S,P,L,L]
def w(t): return f'<span class="w">{t}</span>' if (t=='Cat dad' or '-' in t) else t
h=L()+' '
for i,t in enumerate(T):
    h+=w(t)
    if i<10: h+=' '+shots[i]()+' '
body=f'''<div class="top"><span class="logo"></span><span class="tabs"><span data-label>01</span><span data-label>02</span><span data-label>03</span><span data-label>04</span></span><span class="btn"></span></div>
<div class="cl"><span data-label>{T[10]}</span><br><span data-label>01</span></div>
<div class="cr"><span data-label>{T[0]}</span><br><span data-label>11</span></div>
<div class="hl" style="transform: translateX({SH}px);">{h}</div>
<div class="par"><span></span><span style="width: 470px;"></span></div>
<div class="logos"><span></span><span></span><span></span><span></span><span></span></div>
<div class="sc"><span data-label>01</span><br><span data-label>11</span></div><span class="arr"></span>'''
css='''.top{position:absolute;left:80px;top:16px;width:1280px;height:40px;display:flex;align-items:center}
.logo{width:138px;height:22px;background:#040405;border-radius:3px}
.tabs{position:absolute;left:438px;width:404px;height:40px;border-radius:8px;background:#e9e9ee;display:flex;align-items:center;justify-content:space-around;font-family:ui-monospace,Menlo,monospace;font-size:14px;color:#55555c}
.btn{margin-left:auto;width:182px;height:40px;border-radius:6px;background:#040405}
.cl,.cr{position:absolute;top:104px;font-family:ui-monospace,Menlo,monospace;font-size:12px;line-height:16px;letter-spacing:0.02em;color:#55555c}
.cl{left:80px}.cr{right:80px;text-align:right}
.hl{position:absolute;left:170px;top:300px;width:1100px;text-align:center;font-weight:500;font-size:80px;line-height:84px;letter-spacing:-0.045em}
.w{white-space:nowrap}
.d{display:inline-block;vertical-align:middle;height:58px;border-radius:6px;background:#1b2330;margin:0 6px;position:relative;top:-5px}
.par{position:absolute;left:380px;top:1166px;width:680px;display:flex;flex-direction:column;align-items:center;gap:10px}
.par span{display:block;width:680px;height:14px;background:#d9d9df;border-radius:3px}
.logos{position:absolute;left:400px;top:1440px;width:640px;display:flex;justify-content:space-between}
.logos span{display:block;width:80px;height:22px;background:#c6c6cc;border-radius:4px}
.sc{position:absolute;right:104px;top:1430px;text-align:right;font-family:ui-monospace,Menlo,monospace;font-size:12px;line-height:16px;color:#55555c}
.arr{position:absolute;right:80px;top:1430px;width:1px;height:30px;background:#040405}'''
board('Devices.dc.html','56 a headline with small product shots inside it, from Uxerflow',1520,css,body)
p='/tmp/claude-0/s/078110508237/scratchpad/canvas/project/Devices.dc.html'; s=open(p).read()
s=s.replace('background: #040405; color: #f2f1f8; font-family: Satoshi','background: #f2f1f8; color: #040405; font-family: Satoshi'); open(p,'w').write(s)
