# Finds the green screen in a picture, straightens it and compares it with the card's own picture.  python check.py <picture>
import sys, os, numpy as np
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__)); a = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(int); g = (a[..., 1] > 200) & (a[..., 0] < 110) & (a[..., 2] < 120); ys, xs = np.nonzero(g); med = np.median(a[g], axis=0)
ref = np.asarray(Image.open(os.path.join(here, '../../site/assets/work/laptop-screen.webp')).convert('RGB')).astype(int); rg = (ref[..., 1] > 200) & (ref[..., 0] < 110); rmed = np.median(ref[rg], axis=0)
top = lambda x: ys[xs == x].min(); bot = lambda x: ys[xs == x].max(); x0, x1 = xs.min(), xs.max(); n = 200; u = (np.arange(n) + .5) / n; m = int((x1 - x0) * .08); A, B = x0 + m, x1 - m; ta, tb, ba, bb = top(A), top(B), bot(A), bot(B)
row = lambda x: ((ta + (tb - ta) * (x - A) / (B - A)), (ba + (bb - ba) * (x - A) / (B - A))); black = []
for q in u:
    x = x0 + q * (x1 - x0); t, b = row(x)
    for v in u: p = a[int(t + v * (b - t)), int(x)]; black.append(p.max() < 60)
black = np.array(black).reshape(n, n).T; cy, cx = [k.mean() / n for k in np.nonzero(black[8:-8, 8:-8])]; rb = ref.max(2) < 60; ry, rx = [k.mean() / s for k, s in zip(np.nonzero(rb), rb.shape)]
off = np.abs(med - rmed).max(); print('green', med, 'card', rmed, '| mark share %.3f, card %.3f' % (black.mean(), rb.mean()), '| mark centre %.2f %.2f, card %.2f %.2f' % (cx, cy, rx, ry)); ok = off <= 3 and abs(black.mean() - rb.mean()) < .03 and abs(cx - rx) < .05 and abs(cy - ry) < .05; print('screen passed' if ok else 'screen FAILED'); sys.exit(not ok)
