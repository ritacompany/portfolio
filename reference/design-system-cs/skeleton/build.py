# Builds the CS3 skeleton page (WORKING_LOOP.md step 1) from sections.json.
# Run: python3 -I build.py   Writes cs3-skeleton.html beside this file.
# Marks save to the page db: collection marks, one doc per item {item, mark, choice, other, note, at},
# plus marks/finished when he presses Send to Claude. Browser storage keeps a copy on the device.
import html, json, os
E = html.escape
HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, 'sections.json')))
MARKS = [('yes', 'Yes'), ('change', 'Change'), ('cut', 'Cut')]

def marks(pick):
    return '<div class="tog" role="group" aria-label="Mark this section">' + ''.join(
        f'<button type="button" data-v="{v}" aria-pressed="false"{" class=mine" if v == pick else ""}>{lab}{"<span class=mp>my pick</span>" if v == pick else ""}</button>'
        for v, lab in MARKS) + '</div>'

def note(i):
    return (f'<label class="lab" for="n-{i}">Your note</label>'
            f'<textarea class="note" id="n-{i}" rows="3" placeholder="Say what to change, or anything else. Saves as you type."></textarea>')

def defects_table(total=True):
    rows = ''.join(f'<tr><td>{E(a)}</td><td>{E(b)}</td><td>{E(c)}</td><td><span class="st {s}">{s}</span></td></tr>' for a, b, c, s in D['defects'])
    if total:
        rows += '<tr class="tot"><td>All mistakes, mean a build</td><td>31</td><td>35, or 31 without two counts the agents did not cause</td><td><span class="st held">held</span></td></tr>'
    return f'<div class="tw"><table><thead><tr><th>Defect from the before run</th><th>Before, 22 Oct</th><th>After, 28 Nov</th><th>Moved</th></tr></thead><tbody>{rows}</tbody></table></div>'

def render(v):
    if v == 'a':
        return defects_table()
    if v == 'b':
        t = ('<div class="tw"><table class="big"><thead><tr><th>Condition</th><th>Runs</th><th>Mistakes a build, mean</th></tr></thead><tbody>'
             '<tr><td>Before the changes, 22 Oct</td><td>24, 30, 40</td><td>31</td></tr>'
             '<tr><td>After the changes, 28 Nov</td><td>36, 32, 38</td><td>35</td></tr>'
             '<tr><td>After, without the moved meta colour and the icon matching artifact</td><td>27, 31, 34</td><td>31</td></tr>'
             '</tbody></table></div><p class="small">Then the same eight defect rows as option A, under it.</p>')
        return t
    return ('<div class="endlist"><p class="mono">Still imperfect, dated 28 Nov</p><ul>'
            '<li>Agents rebuilt the screen after the changes: the total did not drop (35 against 31). Still to prove.</li>'
            '<li>Component wiring: gaps bound 6.7%, paddings 1.9%.</li><li>Grid audit 27 of 33.</li></ul></div>')

items = []  # (id, short label, html)
for s in D['sections']:
    ev = ''.join(f'<tr><th>{E(k)}</th><td>{E(v)}</td></tr>' for k, v in s['evidence'])
    dec = ''.join(f'<li>{E(x)}</li>' for x in s['decisions'])
    nts = ''.join(f'<li>{E(x)}</li>' for x in s['notes'])
    b = s['borrow']
    body = f'''<div class="meta"><span class="mono">Section {s["n"]} of 6</span><span class="mono when">{E(s["when"])}</span></div>
<h2>{E(s["name"])}</h2>
<p class="job">{E(s["job"])}</p>
<div class="grid">
<section class="cell"><h3>Decisions it carries</h3><ul>{dec}</ul></section>
<section class="cell"><h3>Evidence</h3><div class="tw"><table class="ev"><tbody>{ev}</tbody></table></div></section>
<section class="cell"><h3>Visual it needs</h3><p>{E(s["visual"])}</p></section>
<section class="cell"><h3>Move to borrow</h3><p><a href="{E(b[1])}" target="_blank" rel="noopener">{E(b[0])}</a></p><p>{E(b[2])}</p></section>
{f'<section class="cell wide flag"><h3>Corrected or open</h3><ul>{nts}</ul></section>' if nts else ''}
</div>'''
    if s.get('hasPick'):
        body += '<p class="jump">The open pick for this section is next. <button type="button" class="link" data-go="p5">Go to the pick</button></p>'
    body += f'<div class="answer" data-item="{s["id"]}"><h3>Your mark</h3>{marks(s["pick"])}{note(s["id"])}<span class="saved" aria-live="polite"></span></div>'
    items.append((s['id'], f'{s["n"]}. {s["name"].split(":")[0]}', body))

P = D['pick']
opts = ''
for o in P['options']:
    opts += f'''<article class="opt" data-v="{o["v"]}">
<div class="ohead"><span class="mono">Option {o["v"].upper()}</span><h3>{E(o["label"])}</h3>{'<span class="rec">My pick</span>' if o.get("rec") else ''}</div>
<p>{E(o["what"])}</p><div class="render"><p class="mono cap">How it would look</p>{render(o["v"])}</div>
<p><b>Why:</b> {E(o["why"])}</p><p><b>Cost:</b> {E(o["risk"])}</p>
<button type="button" class="choose" data-v="{o["v"]}" aria-pressed="false">Choose {o["v"].upper()}</button></article>'''
opts += '''<article class="opt" data-v="other"><div class="ohead"><span class="mono">Other</span><h3>Something else</h3></div>
<label class="lab" for="other-p5">Say how section 5 should tell it</label><textarea class="other" id="other-p5" rows="2"></textarea>
<button type="button" class="choose" data-v="other" aria-pressed="false">Choose other</button></article>'''
pbody = f'''<div class="meta"><span class="mono">The one pick</span><span class="mono when">Shapes section 5</span></div>
<h2>{E(P["question"])}</h2><p class="job">{E(P["context"])}</p>
<div class="opts">{opts}</div>
<div class="answer" data-item="p5"><label class="lab" for="n-p5">Your note</label><textarea class="note" id="n-p5" rows="3"></textarea><span class="saved" aria-live="polite"></span></div>'''
items.append(('p5', 'The pick: section 5', pbody))

nav = ''.join(f'<li><button type="button" data-go="{i}" id="nav-{i}"><span class="dot"></span><span class="nl">{E(l)}</span></button></li>' for i, l, _ in items)
views = ''.join(f'<article class="view" id="{i}" hidden>{h}</article>' for i, _, h in items)
ids = [i for i, _, _ in items]

CSS = open(os.path.join(HERE, 'page.css')).read()
JS = open(os.path.join(HERE, 'page.js')).read().replace('__IDS__', json.dumps(ids))
page = f'''<title>CS3 skeleton</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap">
<style>{CSS}</style>
<header class="top"><button type="button" id="side" class="iconbtn" aria-expanded="true" aria-controls="nav" title="Hide or show the section list">Sections</button>
<div class="tt"><h1>CS3 skeleton</h1><p class="sub">Design system case study, step 1. Mark every section, then make the one pick.</p></div>
<div class="status"><span id="count" class="mono"></span><span id="saveState" class="mono">Connecting</span><button type="button" id="finish">Send to Claude</button></div></header>
<div class="shell"><nav id="nav" aria-label="Sections"><ul>{nav}</ul><div class="drag" id="drag" title="Drag to resize"></div>
<p class="navnote">Checks run before this page: facts against the Mondai evidence and an independent claim check. What they changed is in each section's corrected box.</p></nav>
<main id="main">{views}<div class="pager"><button type="button" id="prev">Previous</button><span id="pos" class="mono"></span><button type="button" id="next">Next</button></div><p class="keys mono">Arrow keys move between sections</p></main></div>
<script>{JS}</script>'''
out = os.path.join(HERE, 'cs3-skeleton.html'); open(out, 'w').write(page)
body = page.split('<script>')[0]
print(len(ids), 'items', 'dashes:', [c for c in ['—', '–', ' -- '] if c in body])
