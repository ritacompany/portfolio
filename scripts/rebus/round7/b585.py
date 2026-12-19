import sys; sys.path.insert(0,'/tmp/claude-0/s/078110508237/scratchpad/gen')
from common import board, T, COL
S=0.78; TOP=200; P=150
W="#f2f1f8"; G="#38383d"
def sw(letter,shape,w=104,h=108):
    cl={'circle':'border-radius: 50%;','tri':'clip-path: polygon(50% 0,100% 100%,0 100%);'}[shape]
    return f'<span data-picture-slot data-letter="{letter}" class="x" style="width: {w/S:.1f}px; height: {h}px; background: {W}; {cl}"></span>'
def tail(w,shape):
    cl={'circle':'border-radius: 50%;','sq':'','half':'border-radius: 999px 999px 0 0;','pill':'border-radius: 999px;'}[shape]
    return f'<span data-picture-slot class="e" style="width: {w/S:.1f}px; {cl}"></span>'
def row(k,c,inner):
    return f'<div class="r" style="top: {TOP+k*P}px; left: {COL(c):.2f}px;">{inner}</div>\n'
def two(k,x,w,rad):
    return f'<span data-picture-slot class="two" style="top: {TOP+k*P+14}px; left: {x:.2f}px; width: {w:.2f}px; height: {2*P-28}px; border-radius: {rad};"></span>\n'
t=lambda s: f'<span class="t">{s}</span>'
b=''
b+=row(0,2,t(T[0])+tail(92,'circle'))
b+=two(1,40,COL(2)-40-34,'0 999px 999px 0')                       # A: rows 2 and 3, left
b+=row(1,3,t('C'+sw('o','circle')+'llaborative')+tail(60,'pill'))
b+=row(2,2,t(T[2])+tail(66,'sq'))
b+=row(3,1,t(T[3]))
b+=two(3,COL(9),1400-COL(9),'999px 999px 0 0')                     # B: rows 4 and 5, right
b+=row(4,4,t(T[4])+tail(64,'half'))
b+=row(5,3,t('Imp'+sw('a','tri',112)+'ct-driven')+tail(100,'circle'))
b+=row(6,0,t(T[6]))
b+=two(6,COL(9),1400-COL(9),'50%')                                 # C: rows 7 and 8, right
b+=row(7,2,t(T[7])+tail(66,'circle'))
b+=row(8,1,t(T[8])+tail(48,'pill'))
b+=row(9,0,t('Verbal pr'+sw('o','circle')+'cessor')+tail(220,'pill'))
b+=row(10,3,t(T[10]))
css=f'''.r{{position:absolute;height:{P}px;display:flex;align-items:center;gap:30px;white-space:nowrap;transform:scaleX({S});transform-origin:0 50%}}
.t{{font-weight:500;font-size:150px;line-height:1;letter-spacing:-0.03em}}
.x{{display:inline-block;vertical-align:-4px;margin:0 3px}}
.e{{display:block;flex:none;height:108px;background:{W}}}
.two{{position:absolute;background:{G}}}'''
board('Hybrid.dc.html','58.5 tall caps between 58 and 59, rows on different columns, objects two rows tall',2000,css,b)
