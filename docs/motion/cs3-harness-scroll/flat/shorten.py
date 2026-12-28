"""python3 shorten.py BUILD_DIR   gives the built files short names, so the list to send stays small."""
import os, re, sys
d = sys.argv[1]; A = os.path.join(d, 'assets'); names = sorted(f for f in os.listdir(A) if os.path.isfile(os.path.join(A, f))); new = {n: f'{i}{os.path.splitext(n)[1]}' for i, n in enumerate(names)}
pat = re.compile('|'.join(re.escape(n) for n in sorted(names, key=len, reverse=True)))
for r, _, fs in os.walk(d):
    for f in fs:
        if not f.endswith(('.js', '.css', '.html', '.webmanifest')): continue
        p = os.path.join(r, f); t = open(p, encoding='utf-8').read(); u = pat.sub(lambda m: new[m.group()], t)
        if u != t: open(p, 'w', encoding='utf-8').write(u)
for n, s in new.items(): os.rename(os.path.join(A, n), os.path.join(A, 'tmp-' + s))
for s in new.values(): os.rename(os.path.join(A, 'tmp-' + s), os.path.join(A, s))
print(len(new), 'renamed')
