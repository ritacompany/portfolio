# Second step for two styles: C's shading becomes dots, F becomes a small picture with outlines. The rest pass through.
# Usage: python finish.py <render folder> <out folder>
import sys, glob, os; import numpy as np; from PIL import Image
src, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True)
b = np.array([[0]]); 
for _ in range(2): b = np.block([[4 * b, 4 * b + 2], [4 * b + 3, 4 * b + 1]])
B = (b + .5) / 16 - .5
def palette(rgb, n): q = Image.fromarray(rgb.reshape(-1, 1, 3).astype('uint8')).quantize(n, method=Image.Quantize.MEDIANCUT, kmeans=3); return np.array(q.getpalette()[:n * 3], float).reshape(-1, 3)
def nearest(a, P): return P[((a[..., None, :] - P) ** 2 * np.array([.3, .59, .11])).sum(-1).argmin(-1)]
for f in sorted(glob.glob(src + '/*-picture.png') + glob.glob(src + '/*-green.png')):
    n = os.path.basename(f)[:-4]; im = Image.open(f).convert('RGBA'); W = im.width
    if n.startswith('dithered'): # smooth outline kept, only the shading turns into dots
        k = 3; w = W // k; a = np.array(im.resize((w, w), Image.BOX), float); c, al = a[..., :3], a[..., 3]; P = np.array([[8, 8, 12], [70, 40, 30], [190, 60, 40], [255, 90, 70], [255, 140, 60], [255, 214, 60], [255, 246, 170], [40, 120, 70], [60, 220, 90], [170, 255, 110], [40, 50, 140], [60, 100, 255], [130, 170, 255], [150, 90, 220], [240, 130, 210]], float)
        t = np.tile(B, (w // 4 + 1, w // 4 + 1))[:w, :w, None]; q = nearest(np.clip(c + t * 58, 0, 255), P); big = np.array(Image.fromarray(q.astype('uint8')).resize((w * k, w * k), Image.NEAREST)); o = np.zeros((W, W, 4), 'uint8'); o[:w * k, :w * k, :3] = big; o[..., 3] = np.array(im)[..., 3]; im = Image.fromarray(o)
    if n.startswith('clay'): # film like grain, the first word in this style's name
        a = np.array(im, float); g = np.random.default_rng(5).normal(0, 1, (W, W)); a[..., :3] += (g * 10 * (a[..., 3] > 250))[..., None]; im = Image.fromarray(np.clip(a, 0, 255).astype('uint8'))
    if n.startswith('hybrid'):
        a = np.array(im, float); c, al = a[..., :3], a[..., 3] > 127; ids = np.array(Image.open(f[:-4] + '-id.png').convert('RGB'), int); P = palette(c[al], 30); q = nearest(c, P)
        sh = lambda x, dy, dx: np.roll(np.roll(x, dy, 0), dx, 1); diff = lambda dy, dx: (np.abs(ids - sh(ids, dy, dx)).sum(-1) > 12) & al & sh(al, dy, dx)
        dark = diff(1, 0) | diff(0, 1); lite = (diff(-1, 0) | diff(0, -1)) & ~dark; lum = c.mean(-1); glow = (c.max(-1) > 150) & (lum < 999); q[dark & (lum < 235)] *= .34; q[lite] = np.clip(q[lite] * 1.28 + 14, 0, 255)
        ring = ~al & (sh(al, 1, 0) | sh(al, -1, 0) | sh(al, 0, 1) | sh(al, 0, -1)); q[ring] = [10, 14, 40]; rim = al & (~sh(al, 1, 0) | ~sh(al, 0, 1)); q[rim] = np.clip(c[rim] * 1.35 + 30, 0, 255); q = nearest(q, np.vstack([P, palette(q[al], 24), [[10, 14, 40]]]))
        o = np.dstack([q, (al | ring) * 255]).astype('uint8'); im = Image.fromarray(o).resize((W * 4, W * 4), Image.NEAREST)
    if n.split('-')[0] in ('low', 'soft', 'retro', 'clay'): # the shadow fades out before the picture's edge
        q = np.array(im, float); y, x = np.mgrid[0:W, 0:W] / (W - 1); e = np.clip(np.minimum.reduce([x, 1 - x, y, 1 - y]) / .16, 0, 1); e = e * e * (3 - 2 * e); s = q[..., 3] < 250; q[..., 3] = np.where(s, q[..., 3] * e, q[..., 3]); im = Image.fromarray(q.astype('uint8'))
    im.save(f'{out}/{n}.webp', quality=92, lossless=n.startswith('hybrid'), method=5)
print(len(glob.glob(out + '/*.webp')), 'pictures')
