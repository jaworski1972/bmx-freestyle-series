from PIL import Image
import numpy as np,sys
sys.path.insert(0,'/home/claude/fs/gen')
R='/home/claude/fs/codex/z/';D='/home/claude/fs/gen/base/'
src=open('/home/claude/fs/gen/base_story.py').read().split('import sys')[0];exec(src)
o=lambda f,s:np.asarray(Image.open(f'{R}{s}/IM-IN/EFS-{f}-IM-IN.png').convert('RGBA')).astype(float).copy()
sv=lambda a,n:Image.fromarray(a.round().clip(0,255).astype(np.uint8)).save(D+n+'.png')
def lift(F,rows,to):  # header artwork off its dark gradient
    t=F[:rows];c=t[...,:3]-np.array((9,10,16));m=np.clip(c.max(2)/235,0,1);col=np.clip(c/np.maximum(m,1e-3)[...,None],0,255);m[m<.06]=0
    L=np.zeros((1920,1080,4));L[to:to+rows,:,:3]=col;L[to:to+rows,:,3]=m*255;return L
K=o('04-Kontur-Feed','Feed-1080x1350');Q=K.copy();K[1060:]=K[1060:,2:3]
c=Q[1060:,800:,:3]-np.array((9,10,16));m=np.clip((c.max(2)-26)/150,0,1);col=np.clip(c/np.maximum(np.clip(c.max(2)/235,0,1),1e-3)[...,None],0,255);A=np.zeros_like(K);A[1060:,800:,:3]=Q[1060:,800:,:3];A[1060:,800:,3]=m*255;A[1060:1100]=0;K=over(A,K);sv(K,'kontur-feed')
P=o('06-Punkty-Feed','Feed-1080x1350');P[1060:]=P[1060:,2:3];sv(P,'punkty-feed')
for n,F in (('kontur',K),('punkty',P)):
    S=shade(430,.97);S[1070:]=F[500:];sv(over(lift(F,200,118),S),n+'-story')
q=o('07-Pieczec-Feed','Feed-1080x1350');q[500:]=0;sv(q,'pieczec-feed')
s=o('07-Pieczec-Story','Story-1080x1920');z=np.zeros_like(s);z[:700-UP]=s[UP:700];sv(over(z,shade(430,.78)),'pieczec-story')
b=np.asarray(Image.open('/home/claude/fs/brand.png').convert('RGBA')).astype(float).copy();b0=b.copy();sv(b0,'brand')
sat=b[...,:3].max(2)-b[...,:3].min(2);b[sat<40,:3]=(9,10,16);sv(b,'brand-ink')
