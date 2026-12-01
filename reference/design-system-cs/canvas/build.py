# Builds the CS3 canvas (WORKING_LOOP, How a round is shown to him: the canvas) from rows.json.
# The case study runs down the canvas one row per section; beside each row is what we are working on.
# Marks and picks save to the page db, collection marks: {item, mark, choice, other, note, at}.
# Run: python3 -I build.py   Writes cs3-canvas.html beside this file.
import html, json, os
E = html.escape
HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, 'rows.json')))
ROW_H, GAP = 560, 80

def side(r):
    marks = ''.join(f'<button type="button" data-v="{v}">{l}</button>' for v, l in [('yes', 'Yes'), ('change', 'Change'), ('cut', 'Cut')])
    out = f'<p class="lbl">Working on</p>'
    if r.get('pick'):
        p = D['picks'][r['pick']]
        out += f'<p class="q">{E(p["q"])}</p><p class="why">{E(p["why"])}</p><div class="opts">'
        for o in p['options']:
            out += (f'<div class="opt" data-v="{o["v"]}"><div class="oh"><b>{o["v"].upper()}. {E(o["label"])}</b>'
                    f'{"<span class=rec>My pick</span>" if o.get("rec") else ""}</div><p>{E(o["what"])}</p><p class="why">{E(o["reason"])}</p>'
                    f'<button type="button" class="choose" data-v="{o["v"]}">Choose {o["v"].upper()}</button></div>')
        out += (f'<div class="opt" data-v="other"><div class="oh"><b>Other</b></div>'
                f'<textarea class="other" id="o-{r["pick"]}" rows="2" aria-label="Your own answer"></textarea>'
                f'<button type="button" class="choose" data-v="other">Choose other</button></div></div>')
    else:
        out += f'<p class="why">{E(r["open"])}</p>'
    out += (f'<p class="lbl">Your mark on this section</p><div class="tog">{marks}</div>'
            f'<textarea class="note" id="n-{r["id"]}" rows="2" placeholder="Anything to change? Say it here or in chat." aria-label="Note on section {r["n"]}"></textarea>'
            f'<span class="saved" aria-live="polite"></span>')
    return out

rows = ''
for i, r in enumerate(D['rows']):
    rows += (f'<section class="row" id="{r["id"]}" data-pick="{r.get("pick", "")}">'
             f'<div class="page"><p class="eb">Section {r["n"]}{" · " + E(r["when"]) if r["when"] else ""}</p>'
             f'<h2>{E(r["name"])}</h2><p class="job">{E(r["job"])}</p></div>'
             f'<aside class="work">{side(r)}</aside></section>')
ids = [r['id'] for r in D['rows']]
picks = [r['id'] for r in D['rows'] if r.get('pick')]
CSS = open(os.path.join(HERE, 'canvas.css')).read()
JS = open(os.path.join(HERE, 'canvas.js')).read().replace('__IDS__', json.dumps(ids)).replace('__PICKS__', json.dumps(picks))
page = f'''<title>CS3 canvas</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap">
<style>{CSS}</style>
<header class="top"><div class="tt"><h1>CS3 canvas</h1><p class="sub">Step 1, the skeleton. The case study runs down the left; what we are working on sits beside each section.</p></div>
<div class="tools"><span id="count" class="mono"></span><span id="saveState" class="mono">Connecting</span>
<button type="button" id="zout" aria-label="Zoom out">&minus;</button><span id="zl" class="mono">100%</span><button type="button" id="zin" aria-label="Zoom in">+</button><button type="button" id="fit">Fit</button>
<button type="button" id="finish">Send to Claude</button></div></header>
<div class="vp" id="vp"><div class="board" id="board">{rows}</div></div>
<script>{JS}</script>'''
open(os.path.join(HERE, 'cs3-canvas.html'), 'w').write(page)
print(len(ids), 'rows', len(picks), 'picks')
