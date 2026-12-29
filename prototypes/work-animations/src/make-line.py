# Reads the middle line of the squiggle in his picture (site/assets/work/laptop-screen.webp) and writes src/line.json.
# The line is only used to uncover and cover his own picture, so nothing in it is ever drawn again. Needs scipy and scikit-image.
import json, os
import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt, gaussian_filter1d
from skimage.graph import route_through_array
here = os.path.dirname(os.path.abspath(__file__))
im = np.asarray(Image.open(os.path.join(here, '../../../site/assets/work/laptop-screen.webp')).convert('RGB')).astype(float)
mark = im[:, :, 1] < 120
dist = distance_transform_edt(mark)
ys, xs = np.nonzero(mark)
# the two ends: the middle of the cut at the far left and the far right
def end(side):
    a = (xs.min(), ys[xs == xs.min()].mean()) if side < 0 else (xs.max(), ys[xs == xs.max()].mean())
    near = [(x, y) for x, y in zip(xs, ys) if (x < 1024) == (side < 0)]
    low = max(near, key=lambda p: p[1]); return ((a[0] + low[0]) / 2, (a[1] + low[1]) / 2)
A, B = end(-1), end(1)
inside = lambda p, q: (int(round(p[1] - 3)), int(round(p[0] + q)))
cost = np.where(mark, 1 / (dist + 1) ** 3, 1e6)
path, _ = route_through_array(cost, inside(A, 4), inside(B, -4), fully_connected=True, geometric=True)
p = np.array(path, float)[:, ::-1]
p = np.vstack([A, p[60:-60], B])
seg = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]
even = np.linspace(0, seg[-1], 400)
q = np.c_[np.interp(even, seg, p[:, 0]), np.interp(even, seg, p[:, 1])]
s = np.c_[gaussian_filter1d(q[:, 0], 5, mode='nearest'), gaussian_filter1d(q[:, 1], 5, mode='nearest')]
s[0], s[-1] = A, B
s = s[::4].tolist() + [list(B)]
json.dump({'w': 2048, 'h': 1330, 'thick': round(float(dist.max() * 2), 1), 'points': [[round(x, 1), round(y, 1)] for x, y in s]}, open(os.path.join(here, 'line.json'), 'w'))
print('ends', A, B, 'thick', dist.max() * 2, len(s))
