from PIL import Image,ImageDraw,ImageFilter,ImageOps
import sys
U='/mnt/user-data/uploads/';S=2
P={'whip':(U+'3a4c30a5-image.jpg',(0,70,1365,1776)),'flat':(U+'998f9ae3-image.jpg',(570,30,1370,1030)),'back':(U+'995d6698-image.jpg',(130,170,1010,1270)),'sky':(U+'a7320866-image.jpg',(878,190,1638,1140))}
can=Image.new('RGBA',(960*S,820*S),(0,0,0,0))
def card(photo,style,name,w,cx,cy,rot,ready=None):
    f,b=P[photo];W=w*S;H=round(W*1.25)
    i=ImageOps.exif_transpose(Image.open(f)).convert('RGBA').crop(b).resize((W,H),Image.LANCZOS)
    if ready:i=Image.open(ready).convert('RGBA').resize((W,H),Image.LANCZOS)
    o=Image.open(f'gen/out/{style}/{name}-feed.png').convert('RGBA').resize((W,H),Image.LANCZOS)
    if not ready:i.alpha_composite(o)
    m=Image.new('L',(W,H),0);ImageDraw.Draw(m).rounded_rectangle((0,0,W-1,H-1),16*S,fill=255);i.putalpha(m)
    p=60*S;big=Image.new('RGBA',(W+2*p,H+2*p),(0,0,0,0));sh=Image.new('RGBA',big.size,(0,0,0,0));sh.paste((0,0,0,170),(p,p+10*S),m);big=sh.filter(ImageFilter.GaussianBlur(18*S));big.alpha_composite(i,(p,p))
    r=big.rotate(rot,Image.BICUBIC,expand=True);can.alpha_composite(r,(max(0,cx*S-r.width//2),max(0,cy*S-r.height//2)))
card('sky','polaroid','my-setup' if 0 else 'im-in',390,232,420,9);card('back','neon','trick-time',390,728,420,-9);card('whip','wlepka','im-in' if 0 else 'road-to-warsaw',470,480,400,-1,'r/olek-out.jpg')
can=can.crop(can.getbbox());k=1120/can.width;out=can.resize((1120,round(can.height*k)),Image.LANCZOS);out.save('r/start.webp',quality=84,method=6);print(out.size)
bg=Image.new('RGBA',out.size,'#05070c');bg.alpha_composite(out);bg.convert('RGB').resize((out.width//2,out.height//2)).save('r/start.jpg',quality=92)
