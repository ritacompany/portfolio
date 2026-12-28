# The screen in a render against the card's own picture: finds the green area's corners, reads the picture back and compares. Usage: python check.py <picture...>
import sys, os, numpy as np; from PIL import Image
site = np.array(Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../site/assets/work/laptop-screen.webp')).convert('RGB'), int); H, W = site.shape[:2]; ok = True
mark = site[..., 1] < 125; ys, xs = np.nonzero(mark); want = dict(left=xs.min() / W, right=xs.max() / W, share=mark.mean())
for f in sys.argv[1:]:
    a = np.array(Image.open(f).convert('RGBA'), int); h, w = a.shape[:2]; g = (a[..., 1] > 226) & (a[..., 0] < 85) & (a[..., 2] < 95) & (a[..., 3] > 250); yy, xx = np.nonzero(g); c = [np.argmin(v) for v in (xx + yy, -xx + yy, -xx - yy, xx - yy)]; P = np.array([(xx[i], yy[i]) for i in c], float)
    A = []; [A.extend([[u, v, 1, 0, 0, 0, -u * x, -v * x, x], [0, 0, 0, u, v, 1, -u * y, -v * y, y]]) for (u, v), (x, y) in zip([(0, 0), (1, 0), (1, 1), (0, 1)], P)]; A = np.array(A); k = np.append(np.linalg.solve(A[:, :8], A[:, 8]), 1).reshape(3, 3)
    u, v = np.meshgrid(np.linspace(.03, .97, 400), np.linspace(.07, .97, 260)); q = k @ np.array([u.ravel(), v.ravel(), np.ones(u.size)]); x, y = np.rint(q[:2] / q[2]).astype(int); px = a[y, x, :3]; dark = px[:, 1] < 125; col = px[~dark]; off = np.abs(np.median(col, 0) - site[5, 5]).max(); odd = np.mean((np.abs(px - site[5, 5]).max(1) > 40) & (px.max(1) > 60))
    m = dark.reshape(u.shape); cols = np.nonzero(m.sum(0) > 2)[0]; l, r = u[0, cols[0]], u[0, cols[-1]]; good = off < 6 and odd < .02 and abs(l - want['left']) < .025 and abs(r - want['right']) < .025; ok &= good
    print(os.path.basename(f), 'mark from %.3f to %.3f, the card has %.3f to %.3f; green off by %d of 255; stray pixels %.1f%%' % (l, r, want['left'], want['right'], off, odd * 100), 'good' if good else 'BAD')
print('screen passed' if ok else 'screen FAILED'); sys.exit(not ok)
