import http.server,threading,functools,os,json
from playwright.sync_api import sync_playwright
from PIL import Image
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(("127.0.0.1",8131),functools.partial(H,directory="/home/claude/fs/gen"));threading.Thread(target=s.serve_forever,daemon=True).start()
D='/home/claude/bmx-freestyle-series/efs-family/overlays/stickers/'
W=[('send-it','SEND IT',0),('lets-go','LET’S GO',1),('stoked','STOKED',2),('big-air','BIG|AIR',3),('new-trick','NEW TRICK',0),('first-try','FIRST|TRY',2),('bmx','BMX',1),('scooter','SCOOTER',0)]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1600,'height':1400});g.goto('http://127.0.0.1:8131/st.html')
    for i,w,k in W:
        g.evaluate('a=>draw(...a)',[w,k]);g.screenshot(path='t.png',omit_background=True);im=Image.open('t.png');im=im.crop(im.getbbox());im.thumbnail((900,900),Image.LANCZOS);im.save(D+i+'.webp',quality=90,alpha_quality=100,method=6);print(i,im.size)
S=lambda n,w,h,b:open(D+n+'.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{b}</svg>\n')
import math
S('crown',400,300,'<path d="M20 250 0 70l105 75L200 10l95 135L400 70l-20 180z"/><path d="M24 268h352v32H24z"/>')
S('flame',300,400,'<path d="M160 0c20 80 130 130 130 250 0 90-62 150-140 150S10 340 10 255c0-60 32-96 52-130 8 40 24 58 44 62C96 120 120 50 160 0zm-6 232c-34 42-58 66-58 104 0 32 24 50 54 50s54-20 54-54c0-38-30-58-50-100z" fill-rule="evenodd"/>')
sp=''.join(f'<path d="M200 200L{200+168*math.cos(a):.1f} {200+168*math.sin(a):.1f}"/>' for a in [i*math.pi/9 for i in range(18)])
S('wheel',400,400,f'<g fill="none" stroke="#000"><circle cx="200" cy="200" r="180" stroke-width="36"/><circle cx="200" cy="200" r="150" stroke-width="8"/><g stroke-width="5">{sp}</g></g><circle cx="200" cy="200" r="34"/>')
S('smile',400,400,'<path fill-rule="evenodd" d="M200 0a200 200 0 1 1 0 400 200 200 0 0 1 0-400zm-70 110c-16 0-26 20-26 46s10 46 26 46 26-20 26-46-10-46-26-46zm140 0c-16 0-26 20-26 46s10 46 26 46 26-20 26-46-10-46-26-46zM82 234c14 66 62 104 118 104s104-38 118-104l-34-6c-12 46-44 72-84 72s-72-26-84-72z"/>')
S('splash',400,400,'<path d="M196 60c36-52 60-20 54 22-4 32 20 36 46 12 30-28 58-4 34 30-20 28-6 44 26 42 46-2 52 36 10 48-34 10-30 30 0 46 34 18 16 52-20 42-32-10-46 6-34 38 18 46-24 62-44 22-14-28-32-26-46 2-20 42-60 28-46-18 10-32-6-46-36-32-40 18-60-16-26-42 26-20 22-38-10-46-46-10-40-50 6-48 34 2 42-16 24-42-26-38 8-62 36-32 22 24 36 2 26-44z"/><circle cx="52" cy="60" r="20"/><circle cx="360" cy="350" r="24"/><circle cx="60" cy="356" r="14"/><circle cx="352" cy="44" r="12"/>')
S('scribble',400,90,'<path d="M10 50C80 20 200 8 388 18 250 24 120 40 60 62c100-16 200-22 300-14-90 4-150 12-190 30" fill="none" stroke="#000" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>')
