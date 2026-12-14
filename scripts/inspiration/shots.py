"""Turn the capture's raw PNG screenshots into small WebP files for the library.
Usage: python3 -I shots.py <rawDir> <outDir>"""
import sys, os
from PIL import Image
raw, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
n = 0
for f in sorted(os.listdir(raw)):
    if not f.endswith('.png'): continue
    im = Image.open(os.path.join(raw, f)).convert('RGB')
    name = f[:-4]
    w = 390 if name.endswith('-m') else 900 if '-hov-' in name else 1200
    if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(os.path.join(out, name + '.webp'), 'WEBP', quality=70 if '-hov-' in name else 58, method=6)
    n += 1
print(f'{n} screenshots written')
