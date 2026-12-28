# After the render: the dotted finish turns its shading into fine dots, clay gets film grain and shadows fade before the
# picture's edge. The screen is masked out of every step. Usage: python finish.py <render folder> <out folder>
import glob, os, sys; import numpy as np; from PIL import Image
src, out = sys.argv[1:3]; os.makedirs(out, exist_ok=True); b = np.array([[0]])
for _ in range(3): b = np.block([[4 * b, 4 * b + 2], [4 * b + 3, 4 * b + 1]])
B = (b + .5) / 64 - .5
for f in sorted(g[:-9] + '.png' for g in glob.glob(src + '/*-mask.png')):
    n = os.path.basename(f)[:-4]; im = Image.open(f).convert('RGBA'); W = im.width; a = np.array(im, float); m = np.array(Image.open(f[:-4] + '-mask.png').convert('RGBA'), float); m = (m[..., 0] * m[..., 3] / 65025)[..., None]; c = a[..., :3].copy()
    if n.endswith('black'): c *= .6; im = Image.fromarray(np.dstack([c, a[..., 3]]).astype('uint8'))   # down to the site laptop's own black
    if n.startswith('dotted'):
        k = 2; w = W // k; q = np.array(im.convert('RGB').resize((w, w), Image.BOX), float); st = 255 / (5 if n.endswith('colour') else 12); t = np.tile(B, (w // 8 + 1, w // 8 + 1))[:w, :w, None]
        q = np.clip(np.round(q / st + t) * st, 0, 255); c = np.array(Image.fromarray(q.astype('uint8')).resize((w * k, w * k), Image.NEAREST), float)
    if n.startswith('clay'): c += (np.random.default_rng(5).normal(0, 1, (W, W)) * 7)[..., None]
    a[..., :3] = np.clip(c * (1 - m) + a[..., :3] * m, 0, 255)
    y, x = np.mgrid[0:W, 0:W] / (W - 1); e = np.clip(np.minimum.reduce([x, 1 - x, y, 1 - y]) / .16, 0, 1); e = e * e * (3 - 2 * e); a[..., 3] = np.where(a[..., 3] < 250, a[..., 3] * e, a[..., 3]) if not n.startswith('dotted') else a[..., 3]
    Image.fromarray(a.astype('uint8')).save(f'{out}/{n}.webp', quality=93, method=5)
print(len(glob.glob(out + '/*.webp')), 'pictures')
