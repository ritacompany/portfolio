# Hole in the bouquet (8 Dec, his red circle). Measured on the rendered picture, not on head circles:
# flower pixels are anything brighter than the black ground; thin stems are erased (opening, 25 px);
# inside the outline joining the right side flower centers, the largest empty circle must be under the limit.
# Usage: python3 gapcheck.py <v> [limit_px]   prints GAP_OK or BAD
import sys,json
import numpy as np
from PIL import Image
from scipy import ndimage
v=sys.argv[1];lim=float(sys.argv[2]) if len(sys.argv)>2 else 70
im=np.asarray(Image.open(f'{v}.png').convert('L')).astype(float)
mask=im>24
mask=ndimage.binary_opening(mask,structure=np.ones((25,25)))
st=json.load(open(f'stats-{v}.json'))
pts=[(h['sx'],h['sy']) for h in st['heads'] if h.get('side')=='right']
from scipy.spatial import ConvexHull
hull=ConvexHull(pts)
dist=ndimage.distance_transform_edt(~mask)
H,W=mask.shape;yy,xx=np.mgrid[0:H:4,0:W:4]
Q=np.c_[xx.ravel(),yy.ravel()];inside=(Q@hull.equations[:,:2].T+hull.equations[:,2]<=0).all(1).reshape(xx.shape)
d=np.where(inside,dist[::4,::4],0);i=np.unravel_index(d.argmax(),d.shape)
r=d.max();at=(int(xx[i]),int(yy[i]))
print(f'GAP_OK {v} hole {r:.0f} px' if r<lim else f'BAD {v} hole in the bouquet {r:.0f} px at {at[0]},{at[1]}')
sys.exit(0 if r<lim else 1)
