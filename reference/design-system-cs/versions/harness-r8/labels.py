# Puts the picture label style on the label box itself, so the size shown when a label is selected on the canvas is the size it has.
# Usage: python3 labels.py harness-a.dc.html
import re, sys
f = sys.argv[1]; t = open(f).read(); n = 0
WANT = [('font-size', '14px'), ('line-height', '20px'), ('font-weight', '400'), ('letter-spacing', '1px')]
def fix(m):
    global n
    cls, style, cls2, text = m.group(1), m.group(2).rstrip('; '), m.group(3), m.group(4)
    dark = text in ('The harness', 'A matter of taste')
    for k, v in WANT + [('color', '#080908' if dark else '#f2f1f8')]:
        style = re.sub(r'(^|;)\s*' + k + r':[^;]*', r'\1', style)
        style = style.strip('; ') + f'; {k}: {v}'
    n += 1
    return f'<div class="{cls}" style="{re.sub(r";(\s*;)+", ";", style)}"><span class="{cls2}" style="font-size: inherit; line-height: inherit; font-weight: inherit; letter-spacing: inherit">{text}</span></div>'
t = re.sub(r'<div class="(ca__label[^"]*)" style="([^"]*)">\s*<span(?: style="[^"]*")? class="(ca__t[^"]*)"(?: style="[^"]*")?>([^<]*)</span>\s*</div>', fix, t)
assert n == t.count('class="ca__t'), (n, t.count('class="ca__t'))
open(f, 'w').write(t); print('labels', n)
