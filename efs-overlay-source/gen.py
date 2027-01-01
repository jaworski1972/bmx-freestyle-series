import http.server,threading,functools,os,sys
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
s=http.server.ThreadingHTTPServer(("127.0.0.1",8126),functools.partial(H,directory="/home/claude/fs/gen"));threading.Thread(target=s.serve_forever,daemon=True).start()
c=['warsaw','bremen','poznan','bern'];N=['im-in']+['road-to-'+x for x in c]+['trick-time','my-setup']+['see-you-in-'+x for x in c]
import sys
STY=sys.argv[1].split(',') if len(sys.argv)>1 else ['wlepka','tusz','echo','flaga','neon','tasma','kamera','plakat','okladka','polaroid','ramka','tablica','pieczec','punkty','kontur','myshot']
jobs=[(st,n,f) for st in STY for n in N+['live-from-'+x for x in c] for f in (['story'] if n.startswith('live') else ['feed','story'])]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1080,'height':1920});e=[];g.on('pageerror',lambda x:e.append(str(x)));g.goto('http://127.0.0.1:8126/gen.html')
    for st,n,f in jobs:
        g.evaluate('a=>draw(...a)',[st,n,f]);os.makedirs(f'/home/claude/fs/gen/out/{st}',exist_ok=True)
        g.locator('svg').screenshot(path=f'/home/claude/fs/gen/out/{st}/{n}-{f}.png',omit_background=True)
    print(len(jobs),e)
