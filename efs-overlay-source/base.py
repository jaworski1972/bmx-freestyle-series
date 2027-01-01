# Cuts reusable parts out of the approved Codex PNGs.
from PIL import Image
import numpy as np
R='/home/claude/fs/codex/z/';D='/home/claude/fs/gen/base/'
def o(s,f,t):
    z='1080x1350' if f=='Feed' else '1080x1920';return np.asarray(Image.open(f'{R}{f}-{z}/{t}/EFS-{s}-{f}-{t}.png').convert('RGBA')).astype(np.uint8).copy()
sv=lambda a,n:Image.fromarray(a.astype(np.uint8)).save(D+n+'.png')
for s,n in (('03-Wlepka','wlepka'),('05-Tusz','tusz'),('08-Echo','echo')):
    for f,cut in (('Feed',500),('Story',800)):
        a=o(s,f,'IM-IN');a[cut:]=0;sv(a,f'{n}-{f.lower()}')
F=o('02-Flaga','Feed','IM-IN').astype(float);F[1080:,:745]=F[1080:,2:3];sv(F,'flaga-feed')
S=o('02-Flaga','Story','IM-IN').astype(float);S[900:]=0
off=232;part=F[940:1350].copy();plain=np.repeat(part[:,2:3],1080,1);k=np.clip((410-np.arange(410)-4)/70,0,1)[:,None,None];k=k*k*(3-2*k)
pa=part[...,3:]/255;qa=plain[...,3:]/255;a=pa*k+qa*(1-k);c=(part[...,:3]*pa*k+plain[...,:3]*qa*(1-k))/np.maximum(a,1e-6);S[940+off:1350+off]=np.concatenate([c,a*255],2)
last=S[1350+off-1,2].copy();y=np.arange(1350+off,1920);g=np.clip((y-(1350+off))/250,0,1);g=1-g*g*(3-2*g);S[1350+off:]=np.concatenate([np.broadcast_to(last[:3],(len(y),1080,3)),np.broadcast_to((last[3]*g)[:,None,None],(len(y),1080,1))],2);sv(S,'flaga-story')
# brushes
b=o('05-Tusz','Feed','TRICK-TIME');b[:900]=0;y,x=np.nonzero(b[...,3]>8);b=b[y.min():y.max()+1,:x.max()+1];b[...,:3]=(9,10,16);print('ink',b.shape);sv(b,'ink')
c=o('05-Tusz','Feed','IM-IN');Y,X=np.mgrid[0:1350,0:1080];c[Y<960+301-.022*X]=0;y,x=np.nonzero(c[...,3]>8);print('tint y0',y.min());c=c[y.min():y.max()+1,:x.max()+1];c[...,:3]=255;print('tint',c.shape);sv(c,'tint')
