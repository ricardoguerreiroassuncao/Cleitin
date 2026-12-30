# Reprojeta o relevo colorido Natural Earth I (domínio público) para Miller e corta em ladrilhos WebP.
import sys,math,os
from PIL import Image
import numpy as np
Image.MAX_IMAGE_PIXELS=None
src,out=sys.argv[1],sys.argv[2]
im=np.asarray(Image.open(src).convert('RGB'));H0,W0=im.shape[:2]
mil=lambda l:1.25*math.log(math.tan(math.pi/4+.4*math.radians(l)))
YT,YB=mil(79.5),mil(-56.5)
W=8192;R=W/(2*math.pi);H=round((YT-YB)*R)
rows=[]
for j in range(H):
    y=YT-(j+.5)/R; lat=math.degrees((math.atan(math.exp(y/1.25))-math.pi/4)/.4)
    rows.append(min(H0-1,max(0,(90-lat)/180*H0-.5)))
rows=np.array(rows);r0=np.floor(rows).astype(int);f=(rows-r0)[:,None,None];r1=np.minimum(r0+1,H0-1)
a=np.zeros((H,W0,3),np.uint8)
for j in range(0,H,256):
    s=slice(j,j+256);a[s]=(im[r0[s]]*(1-f[s])+im[r1[s]]*f[s]).astype(np.uint8)
a=np.roll(a,-round((180-169)/360*W0),axis=1)
big=Image.fromarray(a).resize((W,H),Image.LANCZOS)
os.makedirs(out,exist_ok=True)
C,L=8,4;th=math.ceil(H/L)
for c in range(C):
    for l in range(L):
        big.crop((c*1024,l*th,(c+1)*1024,min(H,(l+1)*th))).save(f'{out}/r{c}_{l}.webp',quality=58,method=6)
big.resize((2048,round(H/4)),Image.LANCZOS).save(f'{out}/base.webp',quality=62,method=6)
print(W,H,th,sum(os.path.getsize(f'{out}/{x}') for x in os.listdir(out))//1024,'KB')
