from PIL import Image
import numpy as np
def gaussian_filter1d(a, s, axis=0):
    r = int(3*s); k = np.exp(-0.5*(np.arange(-r, r+1)/s)**2); k /= k.sum()
    a = np.moveaxis(a, axis, 0)
    pad = np.pad(a, [(r, r)] + [(0, 0)]*(a.ndim-1), mode='edge')
    out = np.zeros_like(a)
    for i, kv in enumerate(k): out += kv * pad[i:i+a.shape[0]]
    return np.moveaxis(out, 0, axis)

def robust(inner, outer):
    # tone offset along an edge, ignoring cable or phone pixels (bright on either side), filled across gaps
    d = inner - outer
    bright = (inner.max(1) > 70) | (outer.max(1) > 70)
    idx = np.arange(len(d))
    ok = ~bright
    if ok.sum() < 2: return np.zeros_like(d)
    for c in range(3): d[:, c] = np.interp(idx, idx[ok], d[ok, c])
    return gaussian_filter1d(d, 20)
src = np.asarray(Image.open('/home/user/portfolio/site/assets/home-b/haven-card.webp').convert('RGB')).astype(float)
W,H,ox,oy = 982,1219,78,97
ga = np.asarray(Image.open('gen/a.png').convert('RGB').resize((W,H), Image.LANCZOS)).astype(float)
ga = np.roll(ga, -1, axis=1)
h,w = src.shape[:2]
ys, xs = np.mgrid[0:H, 0:W]
inrow = (ys >= oy) & (ys < oy+h); incol = (xs >= ox) & (xs < ox+w)
fade = lambda d: np.clip(d/16.0, 0, 1)
corr = np.zeros((H,W,3)); wsum = np.zeros((H,W,1))
def side(D, dist, sel):
    global corr, wsum
    wt = (np.exp(-dist/400.0) * sel)[...,None]
    corr += D*wt; wsum += wt
def rowvec(d):
    d = np.clip(d, -10, 10)
    D = np.zeros((H,W,3)); D[:, ox:ox+w] = d[None]; D[:, :ox] = d[0]; D[:, ox+w:] = d[-1]; return D
def colvec(d):
    d = np.clip(d, -10, 10)
    D = np.zeros((H,W,3)); D[oy:oy+h] = d[:,None]; D[:oy] = d[0]; D[oy+h:] = d[-1]; return D
side(rowvec(robust(src[:3].mean(0), ga[oy-3:oy, ox:ox+w].mean(0))), (oy-ys).clip(0), (ys < oy) * np.where(incol, 1, fade(oy-ys)))
side(rowvec(robust(src[-3:].mean(0), ga[oy+h:oy+h+3, ox:ox+w].mean(0))), (ys-(oy+h-1)).clip(0), (ys >= oy+h) * np.where(incol, 1, fade(ys-(oy+h-1))))
side(colvec(robust(src[:, :3].mean(1), ga[oy:oy+h, ox-3:ox].mean(1))), (ox-xs).clip(0), (xs < ox) * np.where(inrow, 1, fade(ox-xs)))
side(colvec(robust(src[:, -3:].mean(1), ga[oy:oy+h, ox+w:ox+w+3].mean(1))), (xs-(ox+w-1)).clip(0), (xs >= ox+w) * np.where(inrow, 1, fade(xs-(ox+w-1))))
out = ga + (corr/np.maximum(wsum,1e-6)) * np.clip(wsum,0,1)
# The original goes back in, with its outer 12 px blended toward the AI margin on a cosine ramp, so a cable that
# lands a pixel or two off at the join bends smoothly instead of stepping. Everything inside that band is his pixels.
B = 12
yy, xx = np.mgrid[0:h, 0:w]
edge = np.minimum.reduce([yy, xx, h - 1 - yy, w - 1 - xx]).astype(float)
a = np.clip(edge / B, 0, 1); a = (0.5 - 0.5*np.cos(np.pi*a))[..., None]
out[oy:oy+h, ox:ox+w] = src * a + out[oy:oy+h, ox:ox+w] * (1 - a)
out = out.clip(0,255).astype(np.uint8)
img = Image.fromarray(out)
img.save('haven-card-expanded.png')
img.save('haven-card-expanded.webp', quality=92, method=6)
chk = np.asarray(Image.open('haven-card-expanded.png').convert('RGB')).astype(int)[oy+B:oy+h-B, ox+B:ox+w-B]
print('centre inside the 12 px band identical:', bool((chk == src.astype(int)[B:h-B, B:w-B]).all()))
o = out.astype(float)
inner = np.concatenate([src[:3].reshape(-1,3), src[-3:].reshape(-1,3), src[:, :3].reshape(-1,3), src[:, -3:].reshape(-1,3)])
outer = np.concatenate([o[oy-3:oy, ox:ox+w].reshape(-1,3), o[oy+h:oy+h+3, ox:ox+w].reshape(-1,3), o[oy:oy+h, ox-3:ox].reshape(-1,3), o[oy:oy+h, ox+w:ox+w+3].reshape(-1,3)])
print('seam ring diff after:', round(np.abs(inner-outer).mean(),2))
crops = [img.crop((ox-60, oy-60, ox+240, oy+140)), img.crop((ox+w-240, oy+h-140, ox+w+60, oy+h+60)), img.crop((ox-60, oy+300, ox+240, oy+500)), img.crop((ox+w-240, oy+60, ox+w+60, oy+260))]
c = Image.new('RGB', (1210, 810), (50,50,50))
for i,cr in enumerate(crops):
    c.paste(cr.resize((cr.width*2, cr.height*2), Image.NEAREST), ((i%2)*610, (i//2)*410))
c.save('seams.png')
full = Image.new('RGB', (982*2+20, 1219), (50,50,50)); full.paste(Image.open('haven-padded.png'), (0,0)); full.paste(img, (1002,0)); full.resize((full.width//2, full.height//2)).save('full.png')

img.crop((0,0,982,260)).resize((1964,520), Image.LANCZOS).save('top2x.png')
img.crop((0,960,982,1219)).resize((1964,518), Image.LANCZOS).save('bottom2x.png')

img.crop((300, 40, 420, 160)).resize((480, 480), Image.LANCZOS).save('notch.png')
img.crop((ox+w-120, oy+h-200, ox+w+60, oy+h-20)).resize((540, 540), Image.LANCZOS).save('rightseam.png')
