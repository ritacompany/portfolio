# Writes data.json: the 78 real keys in reading order with their labels, and the letter shapes at the thinnest and the
# heaviest weight (every weight between is a straight mix of the two). The page and the Blender script both read it.
# Usage: python make-data.py      (needs: pip install fonttools brotli)
import json, os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.basePen import BasePen
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.join(here, '../../..')
raw = [[round(v * 100, 3) for v in k[:4]] for k in json.load(open(os.path.join(root, 'prototypes/laptop-board/styles/keys.json')))['keys']]
rows = {}
for k in raw: rows.setdefault(round((k[2] + k[3]) / 2, 1), []).append(k)
rows = [sorted(rows[r]) for r in sorted(rows, reverse=True)]
S = lambda s: [list(p) for p in s.split()]        # "!1" is a key with ! over 1
L = [['<esc'] + [f'^F{i}' for i in range(1, 13)] + [''],
     S('~` !1 @2 #3 $4 %5 ^6 &7 *8 (9 )0 _- +=') + ['>delete'],
     ['<tab', *'QWERTYUIOP', *S('{[ }] |\\')],
     ['<caps lock', *'ASDFGHJKL', *S(':; "\''), '>return'],
     ['<shift', *'ZXCVBNM', *S('<, >. ?/'), '>shift'],
     ['*up'], ['<fn', '<control', '<option', '<command', '', '>command', '>option'], ['*left', '*down', '*right']]
keys = []
for r, l in zip(rows, L):
    assert len(r) == len(l), (len(r), len(l))
    keys += [k + [t] for k, t in zip(r, l)]
class Flat(BasePen):                              # curves as short straight pieces, the same count at every weight
    def __init__(s, g): super().__init__(g); s.c = []
    def _moveTo(s, p): s.c.append([p])
    def _lineTo(s, p): s.c[-1].append(p)
    def _curveToOne(s, a, b, c):
        p = s.c[-1][-1]
        for i in range(1, 6): t = i / 5; s.c[-1].append(tuple((1-t)**3*p[q] + 3*(1-t)**2*t*a[q] + 3*(1-t)*t*t*b[q] + t**3*c[q] for q in (0, 1)))
    def _qCurveToOne(s, a, c):
        p = s.c[-1][-1]
        for i in range(1, 5): t = i / 4; s.c[-1].append(tuple((1-t)**2*p[q] + 2*(1-t)*t*a[q] + t*t*c[q] for q in (0, 1)))
chars = sorted({c for k in keys for c in (''.join(k[4]) if isinstance(k[4], list) else k[4].lstrip('<>^*') if not k[4].startswith('*') and len(k[4]) > 1 else k[4] if len(k[4]) == 1 else '')})
def glyphs(w):
    f = instantiateVariableFont(TTFont(os.path.join(root, 'site/assets/fonts/heebo-var-latin.woff2')), {'wght': w}); gs, cm = f.getGlyphSet(), f.getBestCmap(); out = {}
    for c in chars:
        p = Flat(gs); g = gs[cm[ord(c)]]; g.draw(p); out[c] = [round(g.width / 2048, 4), [[[round(v / 2048, 4) for v in q] for q in k] for k in p.c]]
    return out
a, b = glyphs(100), glyphs(900)
for c in chars: assert [len(k) for k in a[c][1]] == [len(k) for k in b[c][1]], c
json.dump({'keys': keys, 'thin': a, 'heavy': b}, open(os.path.join(here, 'data.json'), 'w'), separators=(',', ':'))
print(len(keys), 'keys', len(chars), 'letter shapes')
