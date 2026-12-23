# python3 cut.py <folder of transparent pngs> <out folder>
# Turns each cutout into a magazine clipping: a white paper margin trimmed with straight scissor cuts.
import sys,glob,os,cv2,numpy as np
from PIL import Image,ImageFilter
src,out=sys.argv[1:3];H=380
for f in sorted(glob.glob(src+'/*.png')):
    im=Image.open(f).convert('RGBA');a=np.array(im)[...,3];ys,xs=np.where(a>40)
    im=im.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1));w,h=im.size
    # Even out the sizes by area, so a long pair of shades and a tall boot weigh the same.
    k=min(H/h,(H*1.18*H*1.18/(w*h))**.5 if w/h<1.6 else 560/w);im=im.resize((round(w*k),round(h*k)),Image.LANCZOS)
    p=44;c=Image.new('RGBA',(im.width+2*p,im.height+2*p));c.paste(im,(p,p));m=(np.array(c)[...,3]>90).astype(np.uint8)*255
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(41,41)));m=cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(35,35)))
    cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);cs=max(cs,key=cv2.contourArea);poly=cv2.approxPolyDP(cs,5.5,True)
    s=4;mask=np.zeros((c.height*s,c.width*s),np.uint8);cv2.fillPoly(mask,[poly*s],255);mask=Image.fromarray(mask).resize(c.size,Image.LANCZOS)
    rng=np.random.default_rng(len(f));g=rng.normal(0,2.2,(c.height,c.width,1));paper=np.clip(np.array([252,251,247])+g,0,255).astype(np.uint8)
    paper=Image.fromarray(paper).convert('RGBA');paper.putalpha(mask)
    sh=Image.new('RGBA',c.size,(0,0,0,0));sh.paste((0,0,0,105),(3,6),mask);sh=sh.filter(ImageFilter.GaussianBlur(5))
    res=Image.alpha_composite(Image.alpha_composite(sh,paper),c)
    n=os.path.basename(f)[:-4];res.save(f'{out}/{n}.webp',quality=84,method=6);print(n,res.size,os.path.getsize(f'{out}/{n}.webp')//1024,'KB')
