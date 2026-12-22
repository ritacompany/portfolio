import sys; sys.path.insert(0,'/tmp/claude-0/s/078110508237/scratchpad/gen')
from common import board, T, COL
# three sentence blocks down the page, each in the reference's proportions: left at column 1, about 1060 wide,
# 92 px medium caps, line pitch 122, rounded photos 1.1 to 1.8 times the line height, one line opening with a photo,
# the last photo hanging below the block
def ph(w,h,c='#2a2a2f',hang=False):
    m=-(h-96)/2
    st=f'width: {w}px; height: {h}px; margin: {m:.0f}px 10px; background: {c};'
    if hang: st=f'width: {w}px; height: {h}px; margin: 6px 10px {-(h-90)}px; background: {c}; vertical-align: top;'
    return f'<span data-picture-slot class="p" style="{st}"></span>'
def w(t): return f'<span class="w">{t}</span>' if (t=='Cat dad' or '-' in t) else t
blocks=[
 [w(T[0]),ph(198,104),w(T[1]),ph(151,99,'#9090f7'),w(T[2]),ph(210,109),w(T[3]),ph(130,156,'#d2142a',True)],
 [ph(193,108),w(T[4]),ph(155,101),w(T[5]),ph(148,109,'#dfec90'),w(T[6]),ph(185,99),w(T[7]),ph(130,156,'#9090f7',True)],
 [w(T[8]),ph(171,104,'#d2142a'),w(T[9]),ph(198,109),w(T[10])],
]
tops=[320,1180,2040]
body=''
for k,b in enumerate(blocks):
    body+=f'<div class="s" style="top: {tops[k]}px;">'+' '.join(b)+'</div>\n'
body+='<span class="made"></span>'
css='''.s{position:absolute;left:156.67px;width:1243px;font-weight:500;font-size:72px;line-height:96px;letter-spacing:-0.035em}
.w{white-space:nowrap}
.p{display:inline-block;vertical-align:middle;border-radius:14px;position:relative;top:-6px}
.made{position:absolute;right:20px;bottom:20px;width:138px;height:36px;border-radius:9px;background:#f2f1f8}'''
board('Editorial.dc.html','54 one sentence with photos between the words, from Editorial Story',2700,css,body)
