# Story bases: header near the top edge, the lower part identical to the feed post (moved down 570 px).
from PIL import Image
import numpy as np
D='/home/claude/fs/gen/base/';UP=95
L=lambda n:np.asarray(Image.open(D+n+'.png').convert('RGBA')).astype(float)
def over(t,b):
    ta,ba=t[...,3:]/255,b[...,3:]/255;a=ta+ba*(1-ta);return np.concatenate([(t[...,:3]*ta+b[...,:3]*ba*(1-ta))/np.maximum(a,1e-6),a*255],2)
def shade(h,top):
    g=np.zeros((1920,1080,4));g[...,:3]=(9,10,16);y=np.clip(np.arange(1920)/h,0,1);k=1-y*y*(3-2*y);g[...,3]=(k*top*255)[:,None];return g
import sys
R='/home/claude/fs/codex/z/Story-1080x1920/IM-IN/EFS-'
for n,f in (('wlepka','03-Wlepka'),('tusz','05-Tusz'),('echo','08-Echo')):
    s=np.asarray(Image.open(f'{R}{f}-Story-IM-IN.png').convert('RGBA')).astype(float);o=np.zeros_like(s);o[:700-UP]=s[UP:700]
    Image.fromarray(over(o,shade(430,.78)).round().astype(np.uint8)).save(D+n+'-story.png')
F=L('flaga-feed');S=shade(430,.97);S[1070:]=np.where(np.arange(1920)[1070:,None,None]>0,F[500:],0)
top=F[:200];c=top[...,:3]-np.array((9,10,16));m=np.clip(c.max(2)/235,0,1);col=np.clip(c/np.maximum(m,1e-3)[...,None],0,255);logo=np.zeros((1920,1080,4));m[m<.06]=0
logo[120:320,:,:3]=col;logo[120:320,:,3]=m*255
Image.fromarray(over(logo,S).round().astype(np.uint8)).save(D+'flaga-story.png')
