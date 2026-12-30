# Takes the painted notch out of the Haven screen picture. Reads the site's own picture and writes a new one beside this file.
# Usage: python3 look/make-screen.py      Needs Pillow and numpy.
import os
import numpy as np
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
a = np.asarray(Image.open(os.path.join(here, '../../../site/assets/work/phone-screen.webp')).convert('RGB')).astype(float)
L, R, B = 262, 682, 74  # the notch with its flared corners and soft edge, in pixels
left, right = a[:B, L - 10:L].mean(1), a[:B, R:R + 10].mean(1)  # the purple on either side, row by row
base = a[B:B + 8, L:R].mean(0)  # and under it, column by column
k = np.ones(31) / 31
base = np.stack([np.convolve(np.pad(base[:, c], 15, 'edge'), k, 'valid') for c in range(3)], 1)
t = np.linspace(0, 1, R - L)[None, :, None]
across = left[:, None] * (1 - t) + right[:, None] * t
over = base - (left[-1] * (1 - t[0]) + right[-1] * t[0])  # what the middle has over the sides, just under the notch
y = (np.arange(B) / (B - 1))[:, None, None]
ease = .55 + .45 * y * y * (3 - 2 * y)  # the glow gets a little weaker towards the top, as it does in the rest of the picture
new = across + over[None] * ease
seam = np.minimum(1, np.minimum(np.arange(R - L), np.arange(R - L)[::-1]) / 14)[None, :, None]
out = a.copy()
out[:B, L:R] = a[:B, L:R] * (1 - seam) + new * seam + np.random.default_rng(4).normal(0, .6, (B, R - L, 3))  # the noise hides banding
Image.fromarray(np.clip(out, 0, 255).round().astype('uint8')).save(os.path.join(here, 'phone-screen.webp'), quality=94, method=6)
print('phone-screen.webp written')
