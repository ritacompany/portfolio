import sys; sys.path.insert(0,'/tmp/claude-0/s/078110508237/scratchpad/gen')
from common import board, T, COL
W={"Systems thinker":997,"Collaborative":907,"Occasional idiot":1023,"Future-minded":901,"Cat dad":469,"Impact-driven":841,"People-focused":936,"Nuance-led":707,"Intentional design":1156,"Verbal processor":1088,"Pattern finder":890}
# L: name from the left, photo cell, label cell at right.  R: label cell, photo cell, name, a photo cell running off the right edge.
plan=['L','R3','L','R3','L','R3','L','R4','N','N','R3']
rows=''
for i,t in enumerate(T):
    p=plan[i]; lab=f'<div class="lc"><span data-label>{i+1:02d}</span><br><span data-label>{t}</span></div>'
    if p=='N':
        rows+=f'<div class="row"><div class="nc" style="padding-left: 40px; padding-right: 38px;"><span class="nm">{t}</span></div><div class="pc" style="flex: 1; border-right: 0; border-left: 1px solid #040405;"><span data-picture-slot class="ph" style="width: 100%;"></span></div></div>\n'
    elif p=='L':
        pw=min(260,1232-40-W[t]-38)+(45.2 if i==0 else 0)
        nw=1232-pw
        rows+=f'<div class="row"><div class="nc" style="width: {nw:.2f}px; justify-content: flex-end; padding-right: 38px;"><span class="nm">{t}</span></div><div class="pc" style="width: {pw}px;"><span data-picture-slot class="ph" style="width: {pw-34}px;"></span></div>{lab.replace("lc","lc rc",1)}</div>\n'
    else:
        c=int(p[1]); x=COL(c); pw=x-38-208
        trail='' if i==10 else f'<div class="pc tail"><span data-picture-slot class="ph" style="width: 420px;"></span></div>'
        rows+=f'<div class="row">{lab}<div class="pc" style="width: {pw:.2f}px;"><span data-picture-slot class="ph" style="width: {pw-34:.2f}px;"></span></div><div class="nc" style="padding-left: 38px;"><span class="nm">{t}</span></div>{trail}</div>\n'
foot=' / '.join(T)
body=f'''<div class="hd"><span data-label>01</span><span data-label class="mid">{T[0]}</span><span class="rt"><span data-label>11</span><span class="dot"></span></span></div>
{rows}<div class="ft"><span data-label>{foot}</span><span class="up"></span></div>'''
css='''.hd{height:47px;border-bottom:1px solid #040405;display:flex;align-items:center;justify-content:space-between;padding:0 24px 0 40px;font-size:16px;letter-spacing:0.01em;box-sizing:border-box;position:relative}
.mid{position:absolute;left:50%;transform:translateX(-50%)}
.rt{display:flex;align-items:center;gap:22px;font-size:13px}.dot{display:block;width:24px;height:24px;border-radius:50%;background:#040405}
.row{height:240px;border-bottom:1px solid #040405;display:flex;box-sizing:border-box;overflow:hidden}
.lc{width:207px;flex:none;border-right:1px solid #040405;padding:20px 0 0 19px;box-sizing:border-box;font-size:13px;line-height:17px;letter-spacing:0.01em}
.rc{border-right:0;border-left:1px solid #040405;padding-left:20px}
.pc{flex:none;border-right:1px solid #040405;box-sizing:border-box;padding:16px 0 16px 16px;display:flex;align-items:stretch}
.tail{border-right:0;border-left:1px solid #040405;margin-left:38px}
.ph{display:block;height:207px;background:#2a2a2f}
.nc{flex:none;display:flex;align-items:center;box-sizing:border-box;white-space:nowrap}
.nm{font-weight:500;font-size:116px;line-height:1;letter-spacing:-0.035em;position:relative;top:4px}
.ft{height:48px;display:flex;align-items:center;justify-content:center;font-size:12px;letter-spacing:0.02em;position:relative;white-space:nowrap}
.up{position:absolute;right:16px;top:14px;width:22px;height:22px;border-left:2px solid #040405;border-top:2px solid #040405;transform:translateY(6px) rotate(45deg)}'''
board('Names.dc.html','52 rows of names with a photo cell, from Possible Monuments',2736,css,body)
s=open('/tmp/claude-0/s/078110508237/scratchpad/canvas/project/Names.dc.html').read()
s=s.replace('background: #040405; color: #f2f1f8; font-family: Satoshi','background: #f2f1f8; color: #040405; font-family: Satoshi')
open('/tmp/claude-0/s/078110508237/scratchpad/canvas/project/Names.dc.html','w').write(s)
