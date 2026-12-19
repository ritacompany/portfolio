import sys; sys.path.insert(0,'/tmp/claude-0/s/078110508237/scratchpad/gen')
from common import board, T, COL
# rows as Replicate: words and outlined pictures fill the measure (40 to 1400) exactly; pictures share the row centre
# pattern per row: list of 'w' (the tag) and 'p' (picture, flex)
rows_spec=[['w','p'],['p','w','p'],['w','p'],['p','w','p'],['p','w','p'],['w','p'],['p','w','p'],['w','p','p'],['w','p'],['p','w'],['p','w']]
lead_w=[0,156.67-40-32,0,273.33-40-32,390-40-32,0,156.67-40-32,0,0,233.34-40-32+40,390-40-32]
rows=''
for i,t in enumerate(T):
    parts=''
    for k,x in enumerate(rows_spec[i]):
        if x=='w': parts+=f'<span class="w">{t}</span>'
        elif k==0: parts+=f'<span data-picture-slot class="p" style="flex: none; width: {lead_w[i]:.2f}px;"></span>'
        else: parts+='<span data-picture-slot class="p"></span>'
    rows+=f'<div class="r">{parts}</div>\n'
body=f'''<div class="logo"><span class="ln" style="left: 10px;"></span><span class="ln" style="left: 38px;"></span><span data-picture-slot class="sq"></span></div>
<div class="rows">
{rows}</div>
<div class="para"><span></span><span></span><span></span><span style="width: 60px;"></span></div>
<div class="btn"></div>'''
css='''.logo{position:absolute;left:40px;top:0;width:67px;height:150px}
.ln{position:absolute;top:0;width:1px;height:84px;background:linear-gradient(#f2f1f8,#d2142a)}
.sq{position:absolute;left:0;top:84px;width:67px;height:67px;background:#d2142a}
.rows{position:absolute;left:40px;top:250px;width:1360px;display:flex;flex-direction:column;gap:40px}
.r{display:flex;align-items:center;gap:32px;height:156px}
.w{flex:none;white-space:nowrap;font-size:108px;line-height:1;letter-spacing:-0.035em;font-weight:500}
.p{flex:1;min-width:90px;height:156px;box-sizing:border-box;border:1px solid #040405;background:#2a2a2f}
.para{position:absolute;left:40px;top:2450px;width:440px;display:flex;flex-direction:column;gap:12px}
.para span{display:block;height:16px;background:#c9c8d1;width:440px}
.btn{position:absolute;left:40px;top:2584px;width:111px;height:42px;background:#040405}'''
board('Imagine.dc.html','53 rows held edge to edge by pictures, from Replicate',2720,css,body)
p='/tmp/claude-0/s/078110508237/scratchpad/canvas/project/Imagine.dc.html'; s=open(p).read()
s=s.replace('background: #040405; color: #f2f1f8; font-family: Satoshi','background: #f2f1f8; color: #040405; font-family: Satoshi'); open(p,'w').write(s)
