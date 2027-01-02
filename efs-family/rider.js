// The rider's panel: one screen, one job. Photo -> graphic -> publish -> link.
// Photos never leave the device; only the link to the post is sent.
window.EFSRider=(function(){
'use strict'
var T={
en:{post:'Post {n} of {m}',t:['I’m in','Road to {e}','Trick time','My setup','See you in {e}','Live from {e}'],why:['Show that you’re riding {c}.','Show your training before the contest.','Show a trick you’re working on or one you’ve just landed.','Show what you ride.','Invite people to {c}.','Post 3 stories from the contest.'],until:'Add it by {d}.',pick:'Choose a photo',bad:'We can’t read that photo. Try a JPG or PNG.',
wait:'You can add your next post from {d}. Prepare the graphic now if you like.',chk:'Checking',chkT:'We’re looking at your post “{t}”. You’ll get an email when it counts.',next:'You can add the next one from {d}.',change:'Change the link',fix:'Please change this:',again:'Add the link again',prof:'We’re checking your profile. Get your first post ready; rewards unlock once you’re accepted.',
code:'Your free entry code',copy:'Copy',copied:'Copied',month:'This month: {m} of 2 reels',more:'Add a reel',
other:'Another photo',feed:'Post',story:'Story',save:'Save',tabs:['Style','Headline','Stickers','Name'],acc:'My account',make:'Make your graphic',credit:'Photo: Arthur L.',makeT:'Pick a photo, choose a style, add stickers. Your photo stays on your phone.',haveReel:'I have a reel',now:'Now',addLink:'Add the link',out:'Log out',langs:'Language',alert:'Needs your attention',photo:'Photo',done:'Done',hint:'Drag with one finger, resize and turn with two.',remove:'Remove',full:'Six is the limit. Remove one first.',color:'Colour',nick:'Name',line:'Number or team',show:'Show',canvas:'Your graphic. Arrow keys move the selected element, plus and minus resize it, R turns it.',style:'Style {n}',head:'Headline',
pub:'Now publish it',reelH:'Post a reel',vid:'Save the graphic for your video',cap:'Caption',tips:['Invite <b>@freestyleseriescom</b> as a collaborator','Turn on the paid partnership label'],stips:['Tag <b>@freestyleseriescom</b> in every story','Copy the link to one of them'],link:'Link to your post',linkS:'Link to one of your stories',paste:'Paste',add:'Add my post',ig5:'Post to IG',go5:'Post to Instagram',goT:'Pick Instagram in the list that opens. The caption is already copied, just paste it. Can’t see Instagram? Tap “More”.',only5:'Save the photo only',load5:'Download the graphic',loadT:'Posting straight to Instagram works on your phone. On a computer you download the file. The caption is copied too.',sent5:'Finish posting on Instagram, then come back to step 2. The caption is copied.',re5:'Open Instagram again',blk5:'Your phone blocked it. Tap “Post to Instagram” once more.',old5:'This browser can’t pass a picture to Instagram. Open freestyleseries.com in Safari or Chrome. You can also save the graphic here and add it in Instagram yourself.',town:'City',capH:'The caption for your post',capT:'We’ll copy it for you. On Instagram, press and hold the caption field and choose “Paste”.',capGo:'Copy and choose Instagram',capPc:'Copy and download the graphic',close5:'Close',step1:'1. Post it on your profile',step2:'2. Then come back and add it here',mine5T:'Tap your post. These are the latest ones from @{a}.',try5:'Test version: type your account to see your own posts.',show5:'Show',no5:'We can’t read @{a}. This works for creator and business accounts. Below are examples.',how5:'In Instagram open your post, tap Share and then Copy link.',find5:'Looking for your latest posts…',tip5:'Want to skip the link? Switch Instagram to a creator account and you’ll pick your post from a list here.',orLink:'My post isn’t here',reelW:'Reel',postW:'Post',later:'You can add the link from {d}.',back:'Back',
num:'Your numbers',nl:['Followers','Likes','Comments','Video views'],since:'{n} since {d}',numT:'Posts that count, updated every night.',rew:'Your rewards',r:['Profile on the series website','Merch pack','Free entry','Your place at the next stop'],on:'Unlocked',off:'After post {n}',at:['You’re on freestyleseries.com/family','Pick it up at the riders’ desk. Size: {z}','Your code: {k}'],hist:'Your posts',none:'Nothing here yet.',st:{counts:'Counts',checking:'Checking',fix:'Needs a change'},extra:'Extra reel',end:'You’re all set',endT:'There’s nothing to post right now. We’ll email you when that changes.',
in:{warsaw:'Warsaw',bremen:'Bremen',poznan:'Poznań',bern:'Bern'},caps:['I’m in! Riding the European Freestyle Series in {i}, {w}.','Road to {i}. Getting ready for the European Freestyle Series, {w}.','Trick time. Working on this one for the European Freestyle Series in {i}.','My setup for the European Freestyle Series in {i}, {w}.','See you in {i}, {w}! Everything about the contest: freestyleseries.com']},
pl:{post:'Publikacja {n} z {m}',t:['I’m in','Road to {e}','Trick time','My setup','See you in {e}','Live from {e}'],why:['Pokaż, że startujesz. Twój przystanek: {c}.','Pokaż, jak trenujesz przed zawodami.','Pokaż trik, nad którym pracujesz albo który właśnie Ci wyszedł.','Pokaż, na czym jeździsz.','Zaproś ludzi na zawody. Twój przystanek: {c}.','Wrzuć 3 relacje z zawodów.'],until:'Dodaj najpóźniej {d}.',pick:'Wybierz zdjęcie',bad:'Nie możemy odczytać tego zdjęcia. Spróbuj JPG lub PNG.',
wait:'Następną publikację dodasz od {d}. Grafikę możesz przygotować już teraz.',chk:'Sprawdzamy',chkT:'Patrzymy na Twoją publikację „{t}”. Dostaniesz maila, gdy ją zaliczymy.',next:'Następną dodasz od {d}.',change:'Zmień link',fix:'Popraw to:',again:'Dodaj link ponownie',prof:'Sprawdzamy Twój profil. Pierwszą publikację możesz przygotować już teraz, a nagrody odblokujesz po przyjęciu.',
code:'Twój kod na darmowy start',copy:'Kopiuj',copied:'Skopiowane',month:'W tym miesiącu: {m} z 2 rolek',more:'Dodaj rolkę',
other:'Inne zdjęcie',feed:'Post',story:'Relacja',save:'Zapisz',tabs:['Styl','Hasło','Naklejki','Ksywka'],acc:'Moje konto',make:'Zrób swoją grafikę',credit:'Fot. Arthur L.',makeT:'Wybierz zdjęcie, styl i naklejki. Zdjęcie zostaje w Twoim telefonie.',haveReel:'Mam rolkę',now:'Teraz',addLink:'Dodaj link',out:'Wyloguj',langs:'Język',alert:'Coś czeka na Ciebie',photo:'Zdjęcie',done:'Gotowe',hint:'Przesuwaj jednym palcem, powiększaj i obracaj dwoma.',remove:'Usuń',full:'Limit to sześć. Najpierw usuń jedną.',color:'Kolor',nick:'Ksywka',line:'Numer lub team',show:'Pokaż',canvas:'Twoja grafika. Strzałki przesuwają wybrany element, plus i minus zmieniają wielkość, R obraca.',style:'Styl {n}',head:'Hasło',
pub:'Teraz opublikuj',reelH:'Wrzuć rolkę',vid:'Zapisz grafikę do wideo',cap:'Gotowy opis',tips:['Zaproś <b>@freestyleseriescom</b> jako współautora','Włącz etykietę płatnej współpracy'],stips:['Oznacz <b>@freestyleseriescom</b> w każdej relacji','Skopiuj link do jednej z nich'],link:'Link do publikacji',linkS:'Link do jednej z relacji',paste:'Wklej',add:'Dodaj publikację',ig5:'Wrzuć na IG',go5:'Wrzuć na Instagram',goT:'Wybierz Instagram z listy, która się otworzy. Opis jest już skopiowany, wystarczy go wkleić. Nie widzisz Instagrama? Kliknij „Więcej”.',only5:'Tylko zapisz zdjęcie',load5:'Pobierz grafikę',loadT:'Prosto na Instagram wrzucisz z telefonu. Na komputerze pobierasz plik. Opis też się skopiuje.',sent5:'Dokończ publikację w Instagramie, a potem wróć do punktu 2. Opis masz skopiowany.',re5:'Otwórz Instagram jeszcze raz',blk5:'Telefon zablokował to otwarcie. Kliknij „Wrzuć na Instagram” jeszcze raz.',old5:'Ta przeglądarka nie potrafi przekazać zdjęcia do Instagrama. Otwórz freestyleseries.com w Safari albo Chrome. Możesz też zapisać tu grafikę i dodać ją w Instagramie samodzielnie.',town:'Miasto',capH:'Opis do Twojego posta',capT:'Skopiujemy go za Ciebie. Na Instagramie przytrzymaj pole opisu i wybierz „Wklej”.',capGo:'Skopiuj i wybierz Instagram',capPc:'Skopiuj i pobierz grafikę',close5:'Zamknij',step1:'1. Wrzuć na swój profil',step2:'2. Potem wróć i dodaj tu publikację',mine5T:'Dotknij swojej publikacji. To ostatnie z konta @{a}.',try5:'Wersja testowa: wpisz swoje konto i zobacz własne publikacje.',show5:'Pokaż',no5:'Nie możemy odczytać konta @{a}. Działa to z kontem twórcy lub firmowym. Poniżej są przykłady.',how5:'W Instagramie otwórz swój post, kliknij Udostępnij, a potem Kopiuj link.',find5:'Szukamy Twoich ostatnich publikacji…',tip5:'Nie chcesz wklejać linku? Przełącz Instagram na konto twórcy, a wybierzesz tu post z listy.',orLink:'Nie ma tu mojej publikacji',reelW:'Rolka',postW:'Post',later:'Link dodasz od {d}.',back:'Wróć',
num:'Twoje liczby',nl:['Obserwujący','Polubienia','Komentarze','Wyświetlenia wideo'],since:'{n} od {d}',numT:'Z zaliczonych publikacji, aktualizacja co noc.',rew:'Twoje nagrody',r:['Twój profil na stronie serii','Pakiet merchu','Darmowy start','Miejsce na kolejnym przystanku'],on:'Odblokowane',off:'Po publikacji {n}',at:['Jesteś na freestyleseries.com/family','Do odbioru w biurze zawodów. Rozmiar: {z}','Twój kod: {k}'],hist:'Twoje publikacje',none:'Jeszcze nic tu nie ma.',st:{counts:'Zaliczona',checking:'Sprawdzamy',fix:'Do poprawy'},extra:'Dodatkowa rolka',end:'Wszystko gotowe',endT:'Teraz nie musisz nic publikować. Napiszemy, gdy to się zmieni.',
in:{warsaw:'Warszawie',bremen:'Bremie',poznan:'Poznaniu',bern:'Bernie'},caps:['I’m in! Startuję w European Freestyle Series. Widzimy się w {i}, {w}.','Road to {e}. Przygotowania do European Freestyle Series, {w}.','Trick time. Ten szykuję na European Freestyle Series w {i}.','My setup na European Freestyle Series w {i}, {w}.','Widzimy się w {i}, {w}! Wszystko o zawodach: freestyleseries.com']},
de:{post:'Post {n} von {m}',t:['I’m in','Road to {e}','Trick time','My setup','See you in {e}','Live from {e}'],why:['Zeig, dass du in {c} fährst.','Zeig, wie du vor dem Contest trainierst.','Zeig einen Trick, an dem du arbeitest oder der gerade geklappt hat.','Zeig, was du fährst.','Lade Leute nach {c} ein.','Poste 3 Storys vom Contest.'],until:'Füge ihn bis {d} hinzu.',pick:'Foto auswählen',bad:'Wir können das Foto nicht lesen. Versuch es mit JPG oder PNG.',
wait:'Den nächsten Post kannst du ab {d} hinzufügen. Die Grafik kannst du schon jetzt machen.',chk:'Wir prüfen',chkT:'Wir schauen uns deinen Post „{t}“ an. Du bekommst eine E-Mail, sobald er zählt.',next:'Den nächsten kannst du ab {d} hinzufügen.',change:'Link ändern',fix:'Bitte ändere das:',again:'Link noch einmal hinzufügen',prof:'Wir prüfen dein Profil. Deinen ersten Post kannst du schon vorbereiten, Belohnungen gibt es nach der Zusage.',
code:'Dein Code für den freien Start',copy:'Kopieren',copied:'Kopiert',month:'Diesen Monat: {m} von 2 Reels',more:'Reel hinzufügen',
other:'Anderes Foto',feed:'Post',story:'Story',save:'Speichern',tabs:['Stil','Spruch','Sticker','Name'],acc:'Mein Konto',make:'Mach deine Grafik',credit:'Foto: Arthur L.',makeT:'Wähl ein Foto, einen Stil und Sticker. Dein Foto bleibt auf deinem Handy.',haveReel:'Ich habe ein Reel',now:'Jetzt',addLink:'Link hinzufügen',out:'Abmelden',langs:'Sprache',alert:'Hier wartet etwas auf dich',photo:'Foto',done:'Fertig',hint:'Mit einem Finger verschieben, mit zwei vergrößern und drehen.',remove:'Entfernen',full:'Maximal sechs. Entferne zuerst einen.',color:'Farbe',nick:'Name',line:'Nummer oder Team',show:'Zeigen',canvas:'Deine Grafik. Die Pfeiltasten verschieben das ausgewählte Element, Plus und Minus ändern die Größe, R dreht.',style:'Stil {n}',head:'Spruch',
pub:'Jetzt posten',reelH:'Reel posten',vid:'Grafik für dein Video speichern',cap:'Fertiger Text',tips:['Lade <b>@freestyleseriescom</b> als Collab-Partner ein','Schalte das Label für bezahlte Partnerschaft ein'],stips:['Markiere <b>@freestyleseriescom</b> in jeder Story','Kopiere den Link zu einer davon'],link:'Link zu deinem Post',linkS:'Link zu einer deiner Storys',paste:'Einfügen',add:'Post hinzufügen',ig5:'Auf IG posten',go5:'Auf Instagram posten',goT:'Wähle Instagram in der Liste, die sich öffnet. Der Text ist schon kopiert, du musst ihn nur einfügen. Kein Instagram zu sehen? Tippe auf „Mehr“.',only5:'Nur das Foto speichern',load5:'Grafik herunterladen',loadT:'Direkt auf Instagram posten klappt auf dem Handy. Am Computer lädst du die Datei herunter. Der Text wird mitkopiert.',sent5:'Schließ den Post auf Instagram ab und komm dann zu Schritt 2 zurück. Der Text ist kopiert.',re5:'Instagram noch einmal öffnen',blk5:'Dein Handy hat das blockiert. Tippe noch einmal auf „Auf Instagram posten“.',old5:'Dieser Browser kann kein Bild an Instagram übergeben. Öffne freestyleseries.com in Safari oder Chrome. Du kannst die Grafik auch hier speichern und selbst in Instagram hinzufügen.',town:'Stadt',capH:'Der Text für deinen Post',capT:'Wir kopieren ihn für dich. Halte auf Instagram das Textfeld gedrückt und wähle „Einfügen“.',capGo:'Kopieren und Instagram wählen',capPc:'Kopieren und Grafik laden',close5:'Schließen',step1:'1. Poste es auf deinem Profil',step2:'2. Komm zurück und füge den Post hier hinzu',mine5T:'Tippe auf deinen Post. Das sind die letzten von @{a}.',try5:'Testversion: Gib dein Konto ein und sieh deine eigenen Posts.',show5:'Zeigen',no5:'Wir können @{a} nicht lesen. Das klappt mit Creator- und Business-Konten. Unten siehst du Beispiele.',how5:'Öffne deinen Post in Instagram, tippe auf Teilen und dann auf Link kopieren.',find5:'Wir suchen deine letzten Posts…',tip5:'Kein Link gewünscht? Stell Instagram auf ein Creator-Konto um, dann wählst du deinen Post hier aus einer Liste.',orLink:'Mein Post ist nicht dabei',reelW:'Reel',postW:'Post',later:'Den Link kannst du ab {d} hinzufügen.',back:'Zurück',
num:'Deine Zahlen',nl:['Follower','Likes','Kommentare','Videoaufrufe'],since:'{n} seit {d}',numT:'Aus Posts, die zählen. Jede Nacht aktualisiert.',rew:'Deine Belohnungen',r:['Dein Profil auf der Website','Merch-Paket','Freier Start','Dein Platz beim nächsten Stopp'],on:'Freigeschaltet',off:'Nach Post {n}',at:['Du bist auf freestyleseries.com/family','Abholung am Rider-Desk. Größe: {z}','Dein Code: {k}'],hist:'Deine Posts',none:'Noch nichts da.',st:{counts:'Zählt',checking:'In Prüfung',fix:'Bitte ändern'},extra:'Extra-Reel',end:'Alles bereit',endT:'Gerade gibt es nichts zu posten. Wir schreiben dir, wenn sich das ändert.',
in:{warsaw:'Warschau',bremen:'Bremen',poznan:'Poznań',bern:'Bern'},caps:['I’m in! Ich fahre bei der European Freestyle Series in {i}, {w}.','Road to {i}. Vorbereitung auf die European Freestyle Series, {w}.','Trick time. Den übe ich für die European Freestyle Series in {i}.','My setup für die European Freestyle Series in {i}, {w}.','Wir sehen uns in {i}, {w}! Alles zum Contest: freestyleseries.com']}}
var city={warsaw:{en:'Warsaw',pl:'Warszawa',de:'Warschau'},bremen:{en:'Bremen',pl:'Brema',de:'Bremen'},poznan:{en:'Poznań',pl:'Poznań',de:'Poznań'},bern:{en:'Bern',pl:'Berno',de:'Bern'}}
var starts={warsaw:'2027-05-21',bremen:'2027-07-09',poznan:'2027-07-23',bern:'2027-08-13'},ends={warsaw:'2027-05-23',bremen:'2027-07-11',poznan:'2027-07-25',bern:'2027-08-15'},INK='#05070c',W=1080,MAX=6
var images={},kitp=null,photo=null,S=null,view='home',extra=false,reel=false,tab=0,note='',busy=false,o=null,root=null,mine={}
try{mine=JSON.parse(localStorage.getItem('efs-look'))||{}}catch(e){}
function keep(){try{localStorage.setItem('efs-look',JSON.stringify(mine))}catch(e){}}
function h(tag,attrs){var e=document.createElement(tag);attrs=attrs||{};Object.keys(attrs).forEach(function(k){var v=attrs[k];if(v===false||v==null)return;if(k.slice(0,2)==='on')e[k]=v;else if(k==='html')e.innerHTML=v;else if(k==='style')e.style.cssText=v;else e.setAttribute(k,v===true?'':v)});for(var i=2;i<arguments.length;i++)[].concat(arguments[i]).forEach(function(c){if(c!=null&&c!==false&&c!=='')e.append(c)});return e}
function f(s,x){return s.replace(/\{(\w)\}/g,function(_,k){return x[k]})}
function clamp(v,a,b){return Math.min(b,Math.max(a,v))}
function loc(){return o.lang==='en'?'en-GB':o.lang}
function day(d){return new Intl.DateTimeFormat(loc(),{day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(d.slice(0,10)+'T12:00:00Z'))}
function span(stop){var a=new Date(starts[stop]+'T12:00:00Z');return a.getUTCDate()+'–'+day(ends[stop])}
function plus(d,n){var x=new Date(d.slice(0,10)+'T12:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString()}
function img(src){return images[src]=images[src]||new Promise(function(ok,no){var i=new Image();i.onload=function(){ok(i)};i.onerror=function(){delete images[src];no()};i.src=src})}
function kit(){return kitp=kitp||fetch('/overlays/kit.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(K){return Promise.all(K.stickers.map(function(s){return img('/overlays/'+s.src).then(function(i){s.im=i},function(){})})).then(function(){K.stickers=K.stickers.filter(function(s){return s.im});return document.fonts.load('400 90px Anton','AŃ')}).then(function(){return K})}).catch(function(e){kitp=null;throw e})}
// Phone photos are huge. A smaller copy keeps dragging smooth.
async function read(file){var u=URL.createObjectURL(file);try{var i=await new Promise(function(ok,no){var x=new Image();x.onload=function(){ok(x)};x.onerror=no;x.src=u}),k=Math.min(1,2600/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c}finally{URL.revokeObjectURL(u)}}

/* ---------- the graphic ---------- */
function file(stop){return ['im-in','road-to-'+stop,'trick-time','my-setup','see-you-in-'+stop,'live-from-'+stop][S.head-1]}
function src(style){return '/overlays/'+style+'/'+file(S.stop)+'-'+S.shape+'.webp'}
function H(){return S.shape==='feed'?1350:1920}
function fresh(K,step,stop){S={step:step,head:step,stop:stop,home:stop,shape:step===6?'story':'feed',style:K.styles.some(function(s){return s.id===mine.style})?mine.style:K.styles[0].id,z:1,x:.5,y:.5,spot:K.styles.reduce(function(a,s){a[s.id]=s.nick;return a},{}),items:[],nick:{t:'nick',k:1,r:0,c:mine.color||K.colors[1]},sel:null}}
var meter=document.createElement('canvas').getContext('2d')
function tw(font,s){meter.font=font;return meter.measureText(s).width}
function info(){var n=(o.data.country||'').trim();return (o.data.discipline==='scooter'?'SCOOTER':'BMX')+(n&&n.length<=20?' · '+n.toUpperCase():'')}
function nickOn(){return !!mine.show&&!!(mine.name||'').trim()}
function bars(){return [info()].concat((mine.line||'').trim()?[mine.line.trim().toUpperCase()]:[])}
function art(s,color){s.made=s.made||{};var k=s.tint?color:'-';if(s.made[k])return s.made[k];var i=s.im,w=i.naturalWidth||400,q=i.naturalHeight||400,m=900/Math.max(w,q),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*m));c.height=Math.max(1,Math.round(q*m));var g=c.getContext('2d');g.drawImage(i,0,0,c.width,c.height);if(s.tint){g.globalCompositeOperation='source-in';g.fillStyle=color;g.fillRect(0,0,c.width,c.height)}return s.made[k]=c}
function size(i){if(i.t==='nick')return [Math.max(tw('400 104px Anton',mine.name.trim().toUpperCase())+24,Math.max.apply(null,bars().map(function(b){return tw('700 32px Inter',b)+44}))),112+bars().length*54];var c=art(i.s,i.c),m=300/Math.max(c.width,c.height);return [c.width*m,c.height*m]}
function place(){var i=S.nick;if(!nickOn())return;if(!i.moved){var z=size(i);var a=S.spot[S.style]||['right',340];i.x=a[0]==='left'?60+z[0]*i.k/2:W-60-z[0]*i.k/2;i.y=H()-a[1]-z[1]*i.k/2}}
function all(){return S.items.concat(nickOn()?[S.nick]:[])}
function drawItem(g,i){
  var z=size(i);g.save();g.translate(i.x,i.y);g.rotate(i.r);g.scale(i.k,i.k)
  if(i.t==='nick'){g.translate(-z[0]/2,-z[1]/2);g.save();g.transform(1,0,-.12,1,0,100);g.font='400 104px Anton';g.lineJoin='round';g.lineWidth=18;g.strokeStyle=i.c===INK?'#fff':INK;var n=mine.name.trim().toUpperCase();g.strokeText(n,10,0);g.fillStyle=i.c;g.fillText(n,10,0);g.restore()
    bars().forEach(function(b,k){var w=tw('700 32px Inter',b)+40,y=112+k*54;g.fillStyle=INK;g.beginPath();g.moveTo(12,y);g.lineTo(w+12,y);g.lineTo(w,y+50);g.lineTo(0,y+50);g.fill();g.font='700 32px Inter';g.fillStyle='#fff';g.fillText(b,24,y+37)})}
  else g.drawImage(art(i.s,i.c),-z[0]/2,-z[1]/2,z[0],z[1])
  g.restore()}
function base(g,w,q){if(!photo){g.fillStyle='#232a3a';g.fillRect(0,0,w,q);return}var s=Math.max(w/photo.width,q/photo.height)*S.z;g.drawImage(photo,(w-photo.width*s)*S.x,(q-photo.height*s)*S.y,photo.width*s,photo.height*s)}
// Stickers sit under the ready-made graphic, so the logo and headline always stay visible.
async function paint(g,withPhoto){var over=await img(src(S.style));place();if(withPhoto)base(g,W,H());all().forEach(function(i){drawItem(g,i)});g.drawImage(over,0,0,W,H())}
async function blob(withPhoto){var c=document.createElement('canvas');c.width=W;c.height=H();await paint(c.getContext('2d'),withPhoto);return new Promise(function(ok){c.toBlob(ok,withPhoto?'image/jpeg':'image/png',.93)})}
// Phones get the share sheet (save to Photos, straight to Instagram), computers a download. False when the rider closed the sheet.
function sheet(fl){return matchMedia('(pointer:coarse)').matches&&!!navigator.canShare&&navigator.canShare({files:[fl]})}
var HAND=matchMedia('(pointer:coarse)').matches,IOS=/iphone|ipad|ipod|macintosh/i.test(navigator.userAgent)
// Copies without the clipboard API: on iPhones that one uses up the tap, and the share sheet then refuses to open.
function copyNow(text){var a=h('textarea',{readonly:true,style:'position:fixed;top:0;left:0;opacity:0;font-size:16px'});a.value=text;document.body.append(a);a.select();a.setSelectionRange(0,text.length);try{document.execCommand('copy')}catch(e){}a.remove()}
// Must run right inside the tap. -> 'ok' | 'closed' | 'blocked' | 'none'
function toApp(fl,text){
  if(!sheet(fl))return Promise.resolve('none')
  if(text)copyNow(text)
  try{return navigator.share({files:[fl]}).then(function(){return 'ok'},function(e){console.warn('share',e&&e.name);return e&&e.name==='AbortError'?'closed':'blocked'})}catch(e){return Promise.resolve('blocked')}
}
async function give(b,name,plain){var fl=new File([b],name,{type:b.type});if(!plain&&sheet(fl)){try{await navigator.share({files:[fl]});return true}catch(e){if(e&&e.name==='AbortError')return false}}var a=h('a',{href:URL.createObjectURL(b),download:name});document.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},5000);return true}
function stage(changed){
  var t=T[o.lang],can=h('canvas',{role:'img',tabindex:'0','aria-label':t.canvas,class:'stage'}),x=can.getContext('2d'),over=null,key='',queued=false,touch=new Map(),act=null
  function unit(){return W/(can.clientWidth||340)}
  function corner(i){var z=size(i),a=z[0]*i.k/2+10,b=z[1]*i.k/2+10;return [i.x+a*Math.cos(i.r)-b*Math.sin(i.r),i.y+a*Math.sin(i.r)+b*Math.cos(i.r)]}
  function frame(){
    queued=false;var k=src(S.style);if(k!==key){key=k;img(k).then(function(i){if(k===key){over=i;later()}},function(){})}
    if(can.height!==H()||can.width!==W){can.width=W;can.height=H()}
    place();base(x,W,H());all().forEach(function(i){drawItem(x,i)});if(over)x.drawImage(over,0,0,W,H())
    var i=S.sel;if(!i||all().indexOf(i)<0)return
    var z=size(i),u=unit(),c=corner(i);x.save();x.translate(i.x,i.y);x.rotate(i.r);x.strokeStyle='#53e2f5';x.lineWidth=2*u;x.setLineDash([7*u,5*u]);x.strokeRect(-z[0]*i.k/2-10,-z[1]*i.k/2-10,z[0]*i.k+20,z[1]*i.k+20);x.restore();x.beginPath();x.arc(c[0],c[1],11*u,0,7);x.fillStyle='#53e2f5';x.fill();x.lineWidth=2*u;x.strokeStyle=INK;x.stroke()}
  function later(){if(!queued){queued=true;requestAnimationFrame(frame)}}
  function at(e){var b=can.getBoundingClientRect();return [(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H()/b.height]}
  function hit(p){var pad=12*unit();return all().reverse().find(function(i){var z=size(i),dx=p[0]-i.x,dy=p[1]-i.y,a=dx*Math.cos(i.r)+dy*Math.sin(i.r),b=-dx*Math.sin(i.r)+dy*Math.cos(i.r);return Math.abs(a)<=z[0]*i.k/2+pad&&Math.abs(b)<=z[1]*i.k/2+pad})||null}
  function resize(i,k){i.k=i.t==='nick'?clamp(k,.5,2):clamp(k,.25,3.6)}
  function snap(i){i.r=Math.atan2(Math.sin(i.r),Math.cos(i.r));if(Math.abs(i.r)<.05)i.r=0}
  function move(i,dx,dy){i.x=clamp(i.x+dx,0,W);i.y=clamp(i.y+dy,0,H());i.moved=true}
  function pan(dx,dy){if(!photo)return;var s=Math.max(W/photo.width,H()/photo.height)*S.z,a=W-photo.width*s,b=H()-photo.height*s;if(a<-1)S.x=clamp(S.x+dx/a,0,1);if(b<-1)S.y=clamp(S.y+dy/b,0,1)}
  function pair(){var a=Array.from(touch.values());return {d:Math.hypot(a[1][0]-a[0][0],a[1][1]-a[0][1])||1,r:Math.atan2(a[1][1]-a[0][1],a[1][0]-a[0][0]),x:(a[0][0]+a[1][0])/2,y:(a[0][1]+a[1][1])/2}}
  can.onpointerdown=function(e){if(touch.size>1)return;if(document.activeElement&&document.activeElement.tagName==='INPUT'){document.activeElement.blur();scrollTo(0,0)}var p=at(e);touch.set(e.pointerId,p);can.setPointerCapture(e.pointerId);if(touch.size===2){act={two:pair()};return}
    var i=S.sel,c=i&&all().indexOf(i)>=0&&corner(i);if(c&&Math.hypot(p[0]-c[0],p[1]-c[1])<24*unit()){act={turn:i,d:Math.hypot(p[0]-i.x,p[1]-i.y)||1,a:Math.atan2(p[1]-i.y,p[0]-i.x),k:i.k,r:i.r};return}
    act={move:hit(p)};if(act.move!==S.sel){S.sel=act.move;changed(true)}later()}
  can.onpointermove=function(e){if(!touch.has(e.pointerId)||!act)return;var p=at(e),q=touch.get(e.pointerId),i;touch.set(e.pointerId,p)
    if(act.two){if(touch.size<2)return;var n=pair(),b=act.two;i=S.sel;if(i){resize(i,i.k*n.d/b.d);i.r+=n.r-b.r;move(i,n.x-b.x,n.y-b.y)}else{S.z=clamp(S.z*n.d/b.d,1,4);pan(n.x-b.x,n.y-b.y)}act.two=n}
    else if(act.turn){i=act.turn;resize(i,act.k*Math.hypot(p[0]-i.x,p[1]-i.y)/act.d);i.r=act.r+Math.atan2(p[1]-i.y,p[0]-i.x)-act.a;snap(i);i.moved=true}
    else if(act.move)move(act.move,p[0]-q[0],p[1]-q[1])
    else pan(p[0]-q[0],p[1]-q[1])
    later()}
  can.onpointerup=can.onpointercancel=function(e){touch.delete(e.pointerId);if(act&&act.two&&S.sel)snap(S.sel);var had=act;act=null;later();if(had&&!S.sel)changed(false)}
  can.onwheel=function(e){if(!photo)return;e.preventDefault();if(S.sel)resize(S.sel,S.sel.k*(e.deltaY<0?1.06:.94));else S.z=clamp(S.z*(e.deltaY<0?1.06:.94),1,4);later()}
  can.onkeydown=function(e){var i=S.sel,d={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key];if(!i)return;if(d)move(i,d[0],d[1]);else if(e.key==='+'||e.key==='=')resize(i,i.k*1.08);else if(e.key==='-')resize(i,i.k*.92);else if(e.key==='r'||e.key==='R')i.r+=(e.shiftKey?-1:1)*Math.PI/24;else return;e.preventDefault();later()}
  can.redraw=later;frame();requestAnimationFrame(later);return can
}
// Small pictures of the rider's own photo in every style. Each one loads its graphic when it scrolls into view.
function thumbs(K,can){
  var t=T[o.lang],box=h('div',{class:'thumbs',role:'group','aria-label':t.tabs[0]}),eye=null
  function mark(){box.querySelectorAll('[data-style]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.style===S.style))})}
  function load(c){var g=c.getContext('2d');img(src(c.parentNode.dataset.style)).then(function(i){g.drawImage(i,0,0,c.width,c.height)},function(){})}
  box.refresh=function(){
    if(eye)eye.disconnect();var left=box.scrollLeft,q=H()/6,small=document.createElement('canvas');small.width=180;small.height=q;base(small.getContext('2d'),180,q)
    eye=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){eye.unobserve(e.target);load(e.target)}})},{root:box,rootMargin:'0px 120px'})
    box.replaceChildren.apply(box,K.styles.map(function(s){
      var c=h('canvas',{width:'180',height:String(q)});c.getContext('2d').drawImage(small,0,0);eye.observe(c)
      return h('button',{type:'button','data-style':s.id,'aria-label':f(t.style,{n:s.name[o.lang]||s.name.en}),onclick:function(){S.style=mine.style=s.id;keep();mark();can.redraw()}},c)}))
    mark();box.scrollLeft=left}
  function show(){var b=box.querySelector('[aria-pressed=true]');if(b)box.scrollTo({left:b.offsetLeft-box.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})}
  box.refresh();requestAnimationFrame(show);return box
}
// The emptiest of six spots, so a new sticker doesn't land on another one.
function room(){return [[.22,.32],[.78,.32],[.22,.54],[.78,.54],[.5,.43],[.5,.62]].map(function(p){return [p[0]*W,p[1]*H()]}).map(function(p){return [p,Math.min.apply(null,all().map(function(i){return Math.hypot(i.x-p[0],i.y-p[1])}).concat(9999))]}).sort(function(a,b){return b[1]-a[1]})[0][0]}
/* ---------- screens ---------- */
function go(v,swap){view=v;note=trouble='';history[swap?'replaceState':'pushState']({efs:v},'');draw();scrollTo(0,0)}
addEventListener('popstate',function(e){if(!o)return;var v=e.state&&e.state.efs||'home';if(v==='edit'&&!photo)v='home';view=v;note='';draw();scrollTo(0,0)})
function back(){history.back()}
// Only the stops this rider signed up for, without those already over. The current one always stays.
function towns(){var now=new Date().toISOString().slice(0,10),k=o.data.track.stop;return Object.keys(city).filter(function(c){return c===k||(o.data.stops||[]).indexOf(c)>=0&&ends[c]>=now})}
function names(stop){return {c:city[stop][o.lang],e:city[stop].en,i:T[o.lang].in[stop],w:span(stop)}}
function ctx(){var k=o.data.track,n=k.step||k.plan[k.plan.length-1];return {k:k,c:names(k.stop),posts:k.plan.filter(function(p){return p<6}),n:n}}
function top(left,mid,right){return h('div',{class:'rtop'},left||h('span'),mid||h('span'),right||h('span'))}
function btn(label,run,cls){return h('button',{type:'button',class:cls||'big',onclick:run},label)}
function warn(){return note?h('p',{class:'problem',role:'alert'},note):null}
function picker(label,cls){
  var inp=h('input',{type:'file',accept:'image/*',hidden:true,onchange:async function(){var fl=inp.files[0];if(!fl)return;inp.value='';try{var p=await read(fl),K=await kit(),k=ctx();photo=p;tab=0;if(!S||S.step!==k.n||S.home!==k.k.stop)fresh(K,k.n,k.k.stop);S.z=1;S.x=S.y=.5;reel=extra=false;if(view==='edit')draw();else go('edit')}catch(e){note=T[o.lang].bad;draw()}}})
  return [btn(label,function(){inp.click()},cls),inp]}
function copy(text,el){var t=T[o.lang],ok=function(){el.textContent=t.copied;setTimeout(function(){el.textContent=t.copy},1800)};if(navigator.clipboard)navigator.clipboard.writeText(text).then(ok,function(){});}
function copier(text){var b=btn(T[o.lang].copy,function(){copy(text,b)},'lnk');return b}
// Opens straight into making a graphic. Progress, dates and rewards live in the account.
function home(){
  var t=T[o.lang],k=o.data.track
  return h('div',{class:'rider start'},h('div',{class:'rtop'},h('a',{href:'/',class:'rbrand'},h('img',{src:'/brand.png',width:'800',height:'275',alt:'European Freestyle Series'})),h('button',{type:'button',class:'accbtn',onclick:function(){go('account')}},t.acc,k.fix?h('i',{role:'img','aria-label':t.alert}):null)),
    h('h1',{},t.make),h('div',{class:'show'},h('img',{src:'/overlays/start.webp?3',alt:'',width:'1120',height:'822'})),h('small',{class:'credit'},t.credit),h('p',{class:'rsub'},t.makeT),picker(t.pick,'big'),warn(),k.step===6?null:btn(t.haveReel,function(){reel=true;extra=false;go('publish')},'lnk mid'))
}
function account(){
  var t=T[o.lang],d=o.data,x=ctx(),k=x.k,end=k.state==='finished',check=k.state==='checking',title=f(t.t[x.n-1],x.c),flow=d.level==='flow',out=h('div',{class:'rider'}),link=function(){reel=extra=false;go('publish')}
  var on=[d.posts.some(function(p){return p.step===1&&p.status==='counts'}),k.merch,!!k.entry],at=flow?[1,3,2]:[1,3,5],order=[0,1,2].sort(function(a,b){return at[a]-at[b]})
  out.append(top(btn(t.back,back,'lnk')),h('h1',{},d.name.split(' ')[0]),h('div',{class:'rhead'},h('p',{},'EFS '+(flow?'Flow':'Family')+' · '+x.c.c+(typeof d.insta==='string'?' · @'+d.insta:'')),h('div',{class:'dots5',role:'img','aria-label':f(t.post,{n:Math.min(x.posts.length,k.count+(end||x.n===6?0:1)),m:x.posts.length})},x.posts.map(function(p,i){return h('i',{class:k.done[i]?'ok':p===k.step?'now':''})}))))
  if(!d.approved)out.append(h('p',{class:'info',role:'status'},t.prof))
  var box=h('div',{class:'capt nowbox'});out.append(box)
  if(end)box.append(h('strong',{},t.end),h('p',{},t.endT))
  else if(check){
    var last=x.posts.indexOf(x.n)===x.posts.length-1||x.n===6,sent=d.posts.filter(function(p){return p.step===x.n}).map(function(p){return p.added}).sort().pop()
    box.append(h('strong',{},t.chk),h('p',{},f(t.chkT,{t:title})+(!last&&sent?' '+f(t.next,{d:day(plus(sent,7))}):'')),btn(t.change,link,'lnk'))
  }else{
    box.append(h('small',{},x.n===6?t.now:f(t.post,{n:x.posts.indexOf(x.n)+1,m:x.posts.length})),h('strong',{},title))
    if(k.fix)box.append(h('div',{class:'info warn'},h('strong',{},t.fix),h('span',{},k.note)))
    else box.append(h('p',{},k.state==='wait'?f(t.wait,{d:day(k.from)}):f(t.why[x.n-1],x.c)+' '+f(t.until,{d:day(k.until)})))
    if(k.state!=='wait')box.append(btn(k.fix?t.again:t.addLink,link,'big line'))
  }
  if(k.entry)out.append(h('div',{class:'coder'},h('div',{},h('strong',{},t.code),h('span',{class:'code'},k.entry)),copier(k.entry)))
  if(flow&&k.done[0])out.append(h('div',{class:'coder'},h('strong',{},f(t.month,{m:k.month})),btn(t.more,function(){extra=reel=true;go('publish')},'lnk')))
  if(o.mine){var sum=h('div',{class:'mynum'}),N=EFSStats.num(o.lang);sum.hidden=true;out.append(sum);o.mine().then(function(r){if(!r||!r.measured||!sum.isConnected)return;var up=r.followers-r.start
    sum.append(h('h2',{class:'rh2'},t.num),h('dl',{},[r.followers,r.likes,r.comments,r.views].map(function(v,i){return h('div',{},h('dt',{},t.nl[i]),h('dd',{},N(v),!i&&up>0?h('small',{},f(t.since,{n:'+'+N(up),d:day(r.since)})):null))})),h('p',{class:'rsub'},t.numT));sum.hidden=false})}
  out.append(h('h2',{class:'rh2'},t.rew),h('ul',{class:'rows'},order.map(function(i){return h('li',{class:on[i]?'on':''},h('div',{},h('strong',{},t.r[i]),on[i]?h('small',{},f(t.at[i],{z:d.size||'–',k:k.entry})):null),h('em',{},on[i]?t.on:f(t.off,{n:x.posts.indexOf(at[i])+1})))})),
    h('h2',{class:'rh2'},t.hist),d.posts.length?h('ul',{class:'rows'},d.posts.slice().reverse().map(function(p){return h('li',{class:p.status==='counts'?'on':''},h('div',{},h('strong',{},p.step?f(t.t[p.step-1],{e:city[p.stop||k.stop].en}):t.extra),h('small',{},day(p.added))),h('em',{},t.st[p.status]))})):h('p',{class:'rsub'},t.none))
  var sel=h('select',{'aria-label':t.langs,onchange:function(){o.setLang(sel.value)}},[['en','English'],['pl','Polski'],['de','Deutsch']].map(function(v){return h('option',{value:v[0],selected:v[0]===o.lang},v[1])}))
  out.append(h('div',{class:'rend'},sel,o.leave?btn(t.out,o.leave,'lnk'):null));return out
}
// The editor fills the screen and never scrolls: the picture stays in sight, tools change on one shelf below it.
function edit(K){
  var t=T[o.lang],out=h('div',{class:'rider editor'}),shelf=h('div',{class:'shelf',role:'tabpanel'}),tabs=h('div',{class:'tabs4',role:'tablist'}),can,seg,strip=null,was='feed'
  function shape(v){if(S.shape===v)return;var q=H();S.shape=v;S.items.forEach(function(i){i.y*=H()/q});if(S.nick.moved)S.nick.y*=H()/q}
  function marks(){seg.style.visibility=S.head===6?'hidden':'';seg.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.v===S.shape))});can.redraw();if(strip)strip.refresh()}
  function colors(now,set){return h('div',{class:'dots',role:'group','aria-label':t.color},K.colors.map(function(c,n){return h('button',{type:'button','aria-label':t.color+' '+(n+1),'aria-pressed':String(now===c),style:'--c:'+c,onclick:function(){set(c);can.redraw();side()}})}))}
  function side(){
    var old=shelf.querySelector('.tray5'),left=old?old.scrollLeft:0;strip=null
    tabs.replaceChildren.apply(tabs,t.tabs.map(function(n,i){return h('button',{type:'button',role:'tab','aria-selected':String(i===tab),onclick:function(){tab=i;note='';shelf.classList.remove('writing');if(i!==2&&S.sel&&S.sel.t!=='nick')S.sel=null;side();can.redraw()}},n)}))
    if(tab===0){strip=thumbs(K,can);return shelf.replaceChildren(strip)}
    if(tab===1)return shelf.replaceChildren(towns().length<2?'':h('div',{class:'towns',role:'group','aria-label':t.town},towns().map(function(k){return h('button',{type:'button','aria-pressed':String(S.stop===k),onclick:function(){S.stop=k;marks();side()}},city[k][o.lang])})),h('div',{class:'heads',role:'group','aria-label':t.head},t.t.map(function(n,i){return h('button',{type:'button','aria-pressed':String(S.head===i+1),onclick:function(){if(i===5&&S.head!==6){was=S.shape;shape('story')}else if(i<5&&S.head===6)shape(was);S.head=i+1;marks();side()}},f(n.replace(' {e}','…'),{}))})))
    if(tab===3){
      if(mine.name==null)mine.name=o.data.name.split(' ')[0].slice(0,16)
      var name=h('input',{type:'text',maxlength:'16',autocomplete:'off',enterkeyhint:'done',oninput:function(){mine.name=name.value;typed()}}),line=h('input',{type:'text',maxlength:'22',autocomplete:'off',enterkeyhint:'done',oninput:function(){mine.line=line.value;typed()}}),show=h('input',{type:'checkbox',onchange:function(){mine.show=show.checked;keep();can.redraw()}})
      var typed=function(){if(mine.name.trim())mine.show=show.checked=true;keep();can.redraw()}
      // Confirming closes the keyboard and frames the name on the picture, ready to be moved.
      var finish=function(){typed();if(nickOn())S.sel=S.nick;document.activeElement.blur();shelf.classList.remove('writing');scrollTo(0,0);can.redraw()},hold=null
      var ok=btn(t.done,finish,'big done');ok.onmousedown=function(e){e.preventDefault()}
      ;[name,line].forEach(function(e){e.onfocus=function(){clearTimeout(hold);shelf.classList.add('writing')};e.onblur=function(){hold=setTimeout(function(){shelf.classList.remove('writing')},250)};e.onkeydown=function(k){if(k.key==='Enter'){k.preventDefault();finish()}}})
      name.value=mine.name;line.value=mine.line||'';show.checked=!!mine.show
      return shelf.replaceChildren(h('div',{class:'pair'},h('label',{class:'f'},t.nick,name),h('label',{class:'f'},t.line,line)),h('div',{class:'tune'},h('label',{class:'tick'},show,h('span',{},t.show)),colors(S.nick.c,function(c){S.nick.c=mine.color=c;keep()})),ok)
    }
    var i=S.sel&&S.sel.t!=='nick'?S.sel:null,tray=h('div',{class:'tray5',role:'group','aria-label':t.tabs[2]},K.stickers.map(function(s){var c=h('canvas',{width:'112',height:'112'}),a=art(s,'#ffffff'),m=100/Math.max(a.width,a.height);c.getContext('2d').drawImage(a,56-a.width*m/2,56-a.height*m/2,a.width*m,a.height*m)
      return h('button',{type:'button','aria-label':s.name[o.lang]||s.name.en,onclick:function(){if(S.items.length>=MAX){note=t.full;return side()}note='';var q=S.items.length,e={t:'img',s:s,k:1,r:0,c:K.colors[q%4],x:0,y:0},at=room();e.x=at[0];e.y=at[1];S.items.push(e);S.sel=e;side();can.redraw()}},c)}))
    shelf.replaceChildren(tray,h('div',{class:'tune'},note?h('p',{class:'problem',role:'alert'},note):i&&i.s.tint?colors(i.c,function(c){i.c=c}):h('p',{},t.hint),i?btn(t.remove,function(){S.items.splice(S.items.indexOf(i),1);S.sel=null;note='';side();can.redraw()},'lnk'):null));tray.scrollLeft=left
  }
  can=stage(function(picked){note='';if(picked){if(S.sel)tab=S.sel.t==='nick'?3:2;if(tab>1)side()}else if(strip)strip.refresh()})
  seg=h('div',{class:'seg2',role:'group'},[['feed',t.feed],['story',t.story]].map(function(v){return h('button',{type:'button','data-v':v[0],onclick:function(){shape(v[0]);marks()}},v[1])}))
  // The finished file is kept ready while the rider works, so a tap can open the share sheet at once.
  var ready=null,readyKey='',lastKey='',making=false
  function fname(){return 'efs-'+file(S.stop)+'-'+S.shape+'.jpg'}
  function keyNow(){var z=S.nick;return JSON.stringify([S.stop,S.style,S.head,S.shape,S.z,S.x,S.y,S.items.map(function(i){return [K.stickers.indexOf(i.s),i.x,i.y,i.k,i.r,i.c]}),z.x,z.y,z.k,z.r,z.c,z.moved,mine.show,mine.name,mine.line])}
  async function prepare(k){making=true;try{var b=await blob(true);ready=new File([b],fname(),{type:b.type});readyKey=k}catch(e){}finally{making=false}}
  var beat=setInterval(function(){if(out.dataset.seen&&!out.isConnected){clearInterval(beat);return}if(!out.isConnected)return;out.dataset.seen='1';var k=keyNow();if(k===lastKey&&k!==readyKey&&!making)prepare(k);lastKey=k},250)
  async function out5(ig){
    if(busy)return;busy=true
    try{
      if(!ig){if(await give(await blob(true),fname(),!IOS)){S.sel=null;go('publish')}return}
      if(!HAND){if(S.shape==='feed')copyNow(caption());await give(await blob(true),fname(),true);S.sel=null;return go('publish')}
      if(keyNow()!==readyKey)await prepare(keyNow())
      var how=await toApp(ready,S.shape==='feed'?caption():'')
      if(how==='closed')return
      S.sel=null;go('publish');trouble=how==='ok'?'sent':how;draw()
    }finally{busy=false}
  }
  // "Save" puts the picture on the device, the other one opens the phone's share sheet with Instagram in it.
  var bar=h('div',{class:'outbar'},h('div',{},btn(t.save,function(){out5(false)},'big line'),btn(t.ig5,function(){if(busy)return;S.shape==='story'?out5(true):ask()},'big')))
  // The caption slides up at the moment it's needed: read it, one tap copies it and moves on. Stories have no caption.
  function ask(){
    if(!HTMLDialogElement.prototype.showModal)return out5(true)
    var text=caption().split('\n\n'),box=h('dialog',{class:'fam cap5','aria-label':t.capH,onclick:function(e){if(e.target===box)box.close()},onclose:function(){box.remove()}},h('div',{},h('div',{class:'top5'},h('strong',{},t.capH),h('button',{type:'button',class:'x5','aria-label':t.close5,onclick:function(){box.close()}},'×')),h('p',{class:'text5'},text[0],h('span',{},text[1])),h('p',{class:'how5'},t.capT),btn(HAND?t.capGo:t.capPc,function(){box.close();out5(true)},'big')))
    document.querySelector('.pan').append(box);box.showModal();box.querySelector('.big').focus()
  }
  // A mouse wheel moves the strip sideways.
  shelf.addEventListener('wheel',function(e){var r=e.target.closest('.thumbs,.tray5');if(!r||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;e.preventDefault();r.scrollLeft+=e.deltaY},{passive:false})
  var p=picker(t.photo,'lnk');p[0].setAttribute('aria-label',t.other);marks();side()
  out.append(h('div',{class:'rtop'},h('span',{},p),seg,h('span')),h('div',{class:'view'},can),tabs,shelf,bar)
  // With the keyboard open the editor shrinks to what is left, so the picture stays visible while typing.
  var vv=window.visualViewport,fit=function(){if(!out.isConnected&&out.dataset.on){vv.removeEventListener('resize',fit);vv.removeEventListener('scroll',fit);return}out.style.height=vv.height+'px';out.style.top=vv.offsetTop+'px';out.classList.toggle('typing',vv.height<430);if(out.isConnected)out.dataset.on='1'}
  if(vv){vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);fit()}
  return out
}
function caption(){var x=ctx(),stop=S?S.stop:x.k.stop;return f(T[o.lang].caps[clamp(S?S.head:x.n,1,5)-1],names(stop))+' @freestyleseriescom\n\n'+tags(stop)}
// Five is plenty: more looks like spam.
function tags(stop){return '#EuropeanFreestyleSeries #EFS2027 #RoadTo'+{warsaw:'Warsaw',bremen:'Bremen',poznan:'Poznan',bern:'Bern'}[stop]+(o.data.discipline==='scooter'?' #ScooterFreestyle #Scooter':' #BMXFreestyle #BMX')}
function publish(K){
  var t=T[o.lang],x=ctx(),k=x.k,stories=x.n===6&&!extra,out=h('div',{class:'rider'}),text=caption(),wait=k.state==='wait'&&!extra
  out.append(top(btn(t.back,back,'lnk')),h('h1',{},reel?t.reelH:t.pub))
  if(reel&&!extra)out.append(btn(t.vid,async function(){if(busy)return;busy=true;try{if(!S||S.step!==x.n||S.home!==k.stop)fresh(K,x.n,k.stop);var was=S.shape;S.shape='story';var b=await blob(false);S.shape=was;await give(b,'efs-'+file(S.stop)+'-video.png')}finally{busy=false}},'big line'))
  out.append(h('h2',{class:'rh2'},t.step1))
  // The graphic is drawn in advance: phones open the share sheet only right after a tap.
  if(photo&&S&&!reel&&!extra){
    var made=null,name='efs-'+file(S.stop)+'-'+S.shape+'.jpg',pic=h('img',{alt:t.canvas.split('.')[0],class:'ready '+S.shape}),how=h('p',{class:'how5'},t.goT),bad=h('p',{class:'problem',role:'alert'}),say=function(v){if(v==='sent'||v==='ok'){trouble='sent';bad.hidden=true;how.textContent=t.sent5;post.textContent=t.re5;post.className='big line';return}trouble=v==='blocked'||v==='none'?v:'';bad.textContent=trouble==='blocked'?t.blk5:trouble?t.old5:'';bad.hidden=!trouble}
    var post=btn(t.go5,async function(){if(!made||busy)return;busy=true;try{if(HAND&&sheet(made))say(await toApp(made,stories?'':text));else{if(!stories)copyNow(text);await give(made,name,true)}}finally{busy=false}},'big'),box=h('div',{class:'goer'},pic,h('div',{},post,bad,how));post.disabled=true;say(trouble)
    out.append(box);S.sel=null
    blob(true).then(function(b){made=new File([b],name,{type:b.type});pic.src=URL.createObjectURL(b);pic.onload=function(){URL.revokeObjectURL(pic.src)};post.disabled=false
      // iPhones have "Save Image" in the sheet itself; a plain download there would land in Files.
      if(HAND&&sheet(made)){if(!IOS)how.after(btn(t.only5,function(){give(made,name,true)},'lnk'))}else{post.textContent=t.load5;how.textContent=HAND?'':t.loadT;if(HAND)say('none')}},function(){box.remove()})
  }
  if(!stories&&!extra)out.append(h('div',{class:'capt'},h('div',{},h('strong',{},t.cap),copier(text)),h('p',{},text)))
  out.append(h('div',{class:'ticks'},(stories?t.stips:t.tips).map(function(s){return h('label',{class:'tick'},h('input',{type:'checkbox'}),h('span',{html:s}))})))
  if(wait){out.append(h('p',{class:'info'},f(t.later,{d:day(k.from)})));return out}
  var inp=h('input',{type:'text',inputmode:'url',autocapitalize:'none',spellcheck:'false',autocomplete:'off',maxlength:'400',placeholder:'instagram.com/…',required:true}),send=h('button',{class:'big',type:'submit'},t.add),list=h('div')
  async function add(url){if(busy)return;busy=true;send.disabled=true;var r=await o.save(url,extra);busy=false;send.disabled=false;if(!o)return;if(r.data){o.data=r.data;extra=reel=false;S=null;photo=null;history.replaceState({efs:'home'},'');go('account')}else{note=r.error;draw();var n=root.querySelector('.linkf input');n.value=url;n.focus()}}
  var form=h('form',{class:'linkf',onsubmit:function(e){e.preventDefault();add(inp.value)}},h('label',{class:'f'},stories?t.linkS:t.link,h('div',{class:'pastebox'},inp,navigator.clipboard&&navigator.clipboard.readText?h('button',{type:'button',onclick:function(){navigator.clipboard.readText().then(function(v){inp.value=v.trim()},function(){inp.focus()})}},t.paste):null)),stories?null:h('small',{class:'how5'},t.how5),warn(),send)
  out.append(h('h2',{class:'rh2'},t.step2),list,form)
  // Tapping a post is the normal way. The link stays for accounts Instagram doesn't let us read. Stories never show up in the list.
  if(o.recent&&!stories){
    var typed=!!note;form.hidden=!typed;list.append(h('p',{class:'how5',role:'status'},t.find5))
    o.recent().then(function(d){return d},function(){return {}}).then(function(d){
      if(!o||!out.isConnected)return
      var p=d.posts||[];if(!p.length){form.hidden=false;return list.replaceChildren(d.state==='none'?h('p',{class:'info'},t.tip5):'')}
      // Testers have no account on file, so they can type one here.
      var who=o.look?h('input',{type:'text',value:o.look.name,autocapitalize:'none',autocorrect:'off',autocomplete:'off',spellcheck:'false',maxlength:'60','aria-label':t.try5}):null,ask=who&&h('form',{class:'try5',onsubmit:function(e){e.preventDefault();o.look.set(who.value);draw()}},h('small',{},t.try5),h('div',{class:'pastebox'},h('span',{},'instagram.com/'),who,h('button',{type:'submit'},t.show5)),d.miss?h('p',{class:'problem',role:'alert'},f(t.no5,{a:d.miss})):null)
      var other=btn(t.orLink,function(){form.hidden=false;other.remove();inp.focus()},'lnk')
      list.replaceChildren(ask||'',h('div',{class:'mine5'},h('small',{},f(t.mine5T,{a:d.name||(typeof o.data.insta==='string'?o.data.insta:'')}).replace(/@(?=\.)/,'')),p.map(function(v){return h('button',{type:'button',onclick:function(){add(v.url)}},h('span',{},v.caption||'…'),h('small',{},(v.reel?t.reelW:t.postW)+' · '+day(v.at)))})));if(!typed)list.append(other)
    })
  }
  return out
}
var turn=0,trouble=''
function draw(){
  var me=++turn;if(view==='edit'&&(!photo||!S))view='home'
  document.querySelector('.pan').classList.add('focus');document.querySelector('.pan').classList.toggle('inacc',view==='account');document.documentElement.classList.toggle('editing',view==='edit')
  if(view==='home'||view==='account')return root.replaceChildren(view==='home'?home():account())
  kit().then(function(K){if(me!==turn)return;root.replaceChildren(view==='edit'?edit(K):publish(K))},function(){view='home';if(me===turn)draw()})
}
return {
  // opts: data, lang, save(url,extra) -> {data}|{error}
  mount:function(el,opts){var first=!o||o.data!==opts.data;root=el;o=opts;if(first||!history.state||!history.state.efs){if(opts.reset){view='home';S=null;photo=null}history.replaceState({efs:view},'')}draw();kit().catch(function(){})},
  leave:function(){o=null;turn++;view='home';S=null;photo=null;extra=reel=false;document.querySelector('.pan').classList.remove('focus','inacc');document.documentElement.classList.remove('editing')}
}
})()
