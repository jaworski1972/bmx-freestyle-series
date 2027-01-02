(function(){
'use strict'
var T={
en:{hintFamily:'1,000 or more',eFamily:'Family starts at 1,000 followers. You can still compete through regular registration.',size:'Merch size',sizePick:'Choose your size',sizeKids:'Kids (height in cm)',sizeAdults:'Adults',title:'Join the EFS Family · European Freestyle Series 2027',eyebrow:'Riders 2027',lead:'Ride the 2027 tour and show it to your followers. Five posts before the contest and you ride for free.',tabs:'Choose your level',minFamily:'1,000+ followers',minFlow:'5,000+ or 10k-view reels',
pitchFamily:'You come, you ride and you show people you’re there. One stop is enough.',pitchFlow:'You make content people watch. We help it travel further. At least two stops.',
getFamily:'You get',getFlow:'You get everything in Family, plus',doHead:'You do',
gFamily:['Your profile on this site, after your first post','EFS merch pack, after your third post','Free entry, after your fifth post','Photos of your runs','Your best content on our channels'],
gFlow:['Free entry already after your second post','A clip of your runs from our crew at every stop','Paid promotion of your best reels, from day one','A welcome post on our channels','A riders’ area pass for one companion','Your own visitor link, with a prize for bringing the most people'],
oFamily:['5 posts before your stop, at least a week apart','3 stories from the venue'],oFlow:['3 posts before your first stop','2 collab reels a month from the day you join','3 stories from the venue','1 collab reel within 48 hours after','Up to 30 minutes with the crowd or media'],
headFamily:'Join the Family',headFlow:'Apply for Flow',sendFamily:'Join the EFS Family',sendFlow:'Apply for EFS Flow',sending:'Sending…',
name:'Full name',email:'Email',country:'Country',discipline:'Discipline',scooter:'Scooter',profile:'Your name on Instagram or TikTok',noface:'We can’t read this account. Check the name and type your followers below. This works for Instagram creator and business accounts.',profileHint:'yourname',followers:'Followers',views:'Views on a typical reel',stats:'Screenshot of your last 30 days',hintFlow:'5,000 or more',hintViews:'10,000 or more',
stopsFamily:'Your stops',stopsFlow:'Your stops (at least 2)',warsaw:'Warsaw',bremen:'Bremen',bern:'Bern',d1:'21–23 May',d2:'9–11 Jul',d3:'23–25 Jul',d4:'13–15 Aug',poznanNote:'Scooter in Poznań is still being confirmed.',
idea:'What do you want to show your followers?',ideaHint:'One sentence is enough',age:'Your age',adult:'18 or over',minor:'Under 18',parent:'Parent’s or guardian’s email',parentNote:'We ask them for consent before you join.',
consent:'I agree that Urban Sports Foundation processes my data to run the programme.',privacyHead:'How we use your data',privacy:'Your data is controlled by Urban Sports Foundation (Fundacja Sportów Miejskich), Aleja Wojska Polskiego 9, 01-524 Warsaw, Poland. We use it only to run the programme and contact you about it. If you give us an Instagram creator or business account, we check its public follower count and recent posts through Instagram’s official service. We save these numbers during the season. Sponsors and host cities only get combined totals, without names. We delete it by 31 December 2027, or sooner if you ask. If you join, we show your first name, profile link, discipline and stops on this site. You can see, correct or delete your data, withdraw your consent or complain to your data protection authority. Write to kontakt@fsm.org.pl.',
doneHead:'Check your inbox.',doneText:'Open the message we’ve just sent you and confirm your email. Then we check your profile and email you our decision. The link works for 7 days. Nothing there? Check your spam folder.',again:'Use a different email',
stop:'Pause the animation',play:'Play the animation',firstHead:'How it works',s1:'Sign up and confirm your email. It’s free.',s2:'Post that you’re in. You get your profile on this site.',s3:'Show your training, your tricks and your setup. The third post unlocks the merch pack.',s4:'Invite people to your stop. The fifth post unlocks free entry.',s5:'Ride and post 3 stories. You stay in for the next stop.',after:'You follow your progress in your own panel. Posts need to be at least a week apart, and the fifth one has to be in a week before your stop. Join by 16 April to ride Warsaw for free and pick up your merch pack there. Your free entry stays valid for every stop you ride in 2027. We check every application and reply by email. EFS Ambassadors are invited by the series.',panel:'Already in? Open your panel',ridersHead:'The Family',home:'Home',
eFill:'Please fill in the marked fields.',eEmail:'Check the email address.',eProfile:'Check your account name. It can have letters, numbers, dots and underscores.',eFlow:'Flow starts at 5,000 followers or 10,000 views on a typical reel. Try Family instead.',eStops:'Choose at least one stop.',eStops2:'Flow means at least two stops.',eStats:'Add a screenshot of your stats.',eImage:'We can’t read that image. Try a JPG or PNG screenshot.',eConsent:'We need your consent to handle the application.',eParent:'Add a parent’s or guardian’s email, different from yours.',eNet:'That didn’t go through. Please try again in a moment.',eMany:'Too many attempts. Please try again in a minute.'},
pl:{hintFamily:'1000 lub więcej',eFamily:'Family zaczyna się od 1000 obserwujących. Nadal możesz wystartować przez zwykłą rejestrację.',size:'Rozmiar merchu',sizePick:'Wybierz rozmiar',sizeKids:'Dziecięce (wzrost w cm)',sizeAdults:'Dorosłe',title:'Dołącz do EFS Family · European Freestyle Series 2027',eyebrow:'Riderzy 2027',lead:'Jedź z nami sezon 2027 i pokaż go swoim widzom. Pięć publikacji przed zawodami i startujesz za darmo.',tabs:'Wybierz poziom',minFamily:'od 1000 obserwujących',minFlow:'od 5000 lub rolki od 10 tys.',
pitchFamily:'Przyjeżdżasz, startujesz i pokazujesz, że tam jesteś. Wystarczy jeden przystanek.',pitchFlow:'Tworzysz content, który ludzie oglądają. Pomagamy mu dotrzeć dalej. Co najmniej dwa przystanki.',
getFamily:'Dostajesz',getFlow:'Dostajesz wszystko z Family, a do tego',doHead:'Robisz',
gFamily:['Swój profil na tej stronie, po pierwszej publikacji','Pakiet merchu EFS, po trzeciej publikacji','Darmowy start, po piątej publikacji','Zdjęcia ze swoich przejazdów','Twoje najlepsze materiały na naszych kanałach'],
gFlow:['Darmowy start już po drugiej publikacji','Klip z Twoich przejazdów od naszej ekipy na każdym przystanku','Płatną promocję najlepszych rolek, od pierwszego dnia','Post powitalny na naszych kanałach','Wejściówkę do strefy riderów dla osoby towarzyszącej','Własny link dla widzów i nagrodę dla osoby, która zaprosi ich najwięcej'],
oFamily:['5 publikacji przed swoim przystankiem, co najmniej tydzień od siebie','3 relacje z miejsca'],oFlow:['3 publikacje przed pierwszym przystankiem','2 rolki (collab) w miesiącu od dnia przyjęcia','3 relacje z miejsca','1 rolkę (collab) do 48 godzin po','Do 30 minut dla publiczności lub mediów'],
headFamily:'Dołącz do Family',headFlow:'Zgłoś się do Flow',sendFamily:'Dołącz do EFS Family',sendFlow:'Zgłoś się do EFS Flow',sending:'Wysyłamy…',
name:'Imię i nazwisko',email:'E-mail',country:'Kraj',discipline:'Dyscyplina',scooter:'Hulajnoga',profile:'Twoja nazwa na Instagramie lub TikToku',noface:'Nie możemy odczytać tego konta. Sprawdź nazwę i wpisz liczbę obserwujących poniżej. Automatycznie działa to z kontem twórcy lub firmowym na Instagramie.',profileHint:'twojanazwa',followers:'Liczba obserwujących',views:'Wyświetlenia typowej rolki',stats:'Zrzut statystyk z 30 dni',hintFlow:'5000 lub więcej',hintViews:'10 000 lub więcej',
stopsFamily:'Twoje przystanki',stopsFlow:'Twoje przystanki (co najmniej 2)',warsaw:'Warszawa',bremen:'Brema',bern:'Berno',d1:'21–23 maja',d2:'9–11 lipca',d3:'23–25 lipca',d4:'13–15 sierpnia',poznanNote:'Hulajnoga w Poznaniu nie jest jeszcze potwierdzona.',
idea:'Co chcesz pokazać swoim widzom?',ideaHint:'Wystarczy jedno zdanie',age:'Twój wiek',adult:'18 lat lub więcej',minor:'Poniżej 18 lat',parent:'E-mail rodzica lub opiekuna',parentNote:'Zanim dołączysz, poprosimy go o zgodę.',
consent:'Zgadzam się, aby Fundacja Sportów Miejskich przetwarzała moje dane w celu prowadzenia programu.',privacyHead:'Jak używamy Twoich danych',privacy:'Administratorem danych jest Fundacja Sportów Miejskich (Urban Sports Foundation), Aleja Wojska Polskiego 9, 01-524 Warszawa. Używamy ich tylko do prowadzenia programu i kontaktu w tej sprawie. Jeśli podasz na Instagramie konto twórcy lub firmowe, sprawdzamy przez oficjalną usługę Instagrama jego publiczną liczbę obserwujących i ostatnie publikacje. Zapisujemy te liczby w trakcie sezonu. Sponsorzy i miasta dostają tylko łączne sumy, bez nazwisk. Usuwamy je do 31 grudnia 2027 albo wcześniej, jeśli o to poprosisz. Jeśli dołączysz, pokazujemy na tej stronie Twoje imię, link do profilu, dyscyplinę i przystanki. Możesz uzyskać dostęp do danych, poprawić je lub usunąć, wycofać zgodę oraz złożyć skargę do Prezesa UODO. Napisz na kontakt@fsm.org.pl.',
doneHead:'Sprawdź skrzynkę.',doneText:'Otwórz wiadomość, którą właśnie wysłaliśmy, i potwierdź swój e-mail. Potem sprawdzimy Twój profil i odpiszemy mailem z decyzją. Link działa przez 7 dni. Nic nie przyszło? Zajrzyj do spamu.',again:'Podaj inny e-mail',
stop:'Zatrzymaj animację',play:'Włącz animację',firstHead:'Jak to działa',s1:'Zgłoś się i potwierdź e-mail. To nic nie kosztuje.',s2:'Ogłoś, że jesteś z nami. Dostajesz profil na tej stronie.',s3:'Pokaż trening, triki i swój sprzęt. Trzecia publikacja odblokowuje pakiet merchu.',s4:'Zaproś ludzi na swój przystanek. Piąta publikacja odblokowuje darmowy start.',s5:'Wystartuj i opublikuj 3 relacje. Zostajesz na kolejny przystanek.',after:'Swoje postępy śledzisz we własnym panelu. Między publikacjami musi minąć co najmniej tydzień, a piątą dodaj najpóźniej tydzień przed swoim przystankiem. Dołącz do 16 kwietnia, żeby wystartować za darmo w Warszawie i odebrać tam pakiet merchu. Darmowy start obowiązuje na każdym przystanku, na którym startujesz w 2027. Każde zgłoszenie sprawdzamy i odpisujemy mailem. EFS Ambassador jest tylko na zaproszenie.',panel:'Jesteś już z nami? Otwórz panel',ridersHead:'The Family',home:'Strona główna',
eFill:'Uzupełnij zaznaczone pola.',eEmail:'Sprawdź adres e-mail.',eProfile:'Sprawdź nazwę konta. Może mieć litery, cyfry, kropki i podkreślenia.',eFlow:'Flow zaczyna się od 5000 obserwujących albo 10 000 wyświetleń typowej rolki. Spróbuj Family.',eStops:'Wybierz co najmniej jeden przystanek.',eStops2:'Flow to co najmniej dwa przystanki.',eStats:'Dodaj zrzut ekranu ze statystykami.',eImage:'Nie możemy odczytać tego obrazu. Spróbuj zrzutu w JPG lub PNG.',eConsent:'Potrzebujemy Twojej zgody, żeby zająć się zgłoszeniem.',eParent:'Podaj e-mail rodzica lub opiekuna, inny niż Twój.',eNet:'Nie udało się wysłać. Spróbuj ponownie za chwilę.',eMany:'Za dużo prób. Spróbuj ponownie za minutę.'},
de:{hintFamily:'1.000 oder mehr',eFamily:'Family beginnt bei 1.000 Followern. Du kannst trotzdem über die normale Anmeldung starten.',size:'Merch-Größe',sizePick:'Größe auswählen',sizeKids:'Kinder (Körpergröße in cm)',sizeAdults:'Erwachsene',title:'Werde Teil der EFS Family · European Freestyle Series 2027',eyebrow:'Rider 2027',lead:'Fahr 2027 bei der Tour mit und zeig sie deinen Followern. Fünf Posts vor dem Contest und du startest kostenlos.',tabs:'Wähle dein Level',minFamily:'ab 1.000 Followern',minFlow:'ab 5.000 oder Reels ab 10.000',
pitchFamily:'Du kommst, du fährst und du zeigst, dass du dabei bist. Ein Stopp reicht.',pitchFlow:'Du machst Content, den Leute sehen wollen. Wir bringen ihn weiter. Mindestens zwei Stopps.',
getFamily:'Du bekommst',getFlow:'Du bekommst alles aus Family und dazu',doHead:'Du machst',
gFamily:['Dein Profil auf dieser Seite, nach deinem ersten Post','EFS-Merch-Paket, nach deinem dritten Post','Freier Start, nach deinem fünften Post','Fotos von deinen Runs','Deine besten Inhalte auf unseren Kanälen'],
gFlow:['Freier Start schon nach deinem zweiten Post','Einen Clip deiner Runs von unserer Crew bei jedem Stopp','Bezahlte Werbung für deine besten Reels, vom ersten Tag an','Einen Willkommenspost auf unseren Kanälen','Einen Pass für den Riderbereich für eine Begleitperson','Deinen eigenen Besucherlink, mit einem Preis für die meisten Besucher'],
oFamily:['5 Posts vor deinem Stopp, mit mindestens einer Woche Abstand','3 Storys vom Event'],oFlow:['3 Posts vor deinem ersten Stopp','2 Collab-Reels im Monat ab dem Tag, an dem du dabei bist','3 Storys vom Event','1 Collab-Reel innerhalb von 48 Stunden danach','Bis zu 30 Minuten für Publikum oder Medien'],
headFamily:'Komm in die Family',headFlow:'Für Flow bewerben',sendFamily:'Zur EFS Family',sendFlow:'Für EFS Flow bewerben',sending:'Wird gesendet…',
name:'Vor- und Nachname',email:'E-Mail',country:'Land',discipline:'Disziplin',scooter:'Scooter',profile:'Dein Name auf Instagram oder TikTok',noface:'Wir können dieses Konto nicht lesen. Prüf den Namen und gib deine Follower unten ein. Automatisch klappt es mit Creator- und Business-Konten auf Instagram.',profileHint:'deinname',followers:'Follower',views:'Aufrufe eines typischen Reels',stats:'Screenshot der letzten 30 Tage',hintFlow:'5.000 oder mehr',hintViews:'10.000 oder mehr',
stopsFamily:'Deine Stopps',stopsFlow:'Deine Stopps (mindestens 2)',warsaw:'Warschau',bremen:'Bremen',bern:'Bern',d1:'21.–23. Mai',d2:'9.–11. Juli',d3:'23.–25. Juli',d4:'13.–15. Aug.',poznanNote:'Scooter in Poznań ist noch nicht bestätigt.',
idea:'Was willst du deinen Followern zeigen?',ideaHint:'Ein Satz reicht',age:'Dein Alter',adult:'18 oder älter',minor:'Unter 18',parent:'E-Mail eines Elternteils oder Vormunds',parentNote:'Wir bitten dort um Zustimmung, bevor du dabei bist.',
consent:'Ich bin einverstanden, dass die Urban Sports Foundation meine Daten zur Durchführung des Programms verarbeitet.',privacyHead:'So nutzen wir deine Daten',privacy:'Verantwortlich ist die Urban Sports Foundation (Fundacja Sportów Miejskich), Aleja Wojska Polskiego 9, 01-524 Warschau, Polen. Wir nutzen deine Daten nur, um das Programm durchzuführen und dich dazu zu kontaktieren. Wenn du ein Creator- oder Business-Konto auf Instagram angibst, prüfen wir über den offiziellen Dienst von Instagram die öffentliche Followerzahl und die letzten Beiträge. Wir speichern diese Zahlen während der Saison. Sponsoren und Gastgeberstädte bekommen nur Gesamtzahlen ohne Namen. Wir löschen sie bis zum 31. Dezember 2027 oder früher, wenn du es möchtest. Wenn du dabei bist, zeigen wir auf dieser Seite deinen Vornamen, deinen Profillink, deine Disziplin und deine Stopps. Du kannst deine Daten einsehen, berichtigen oder löschen lassen, deine Einwilligung widerrufen und dich bei deiner Datenschutzbehörde beschweren. Schreib an kontakt@fsm.org.pl.',
doneHead:'Schau in dein Postfach.',doneText:'Öffne die Nachricht, die wir dir gerade geschickt haben, und bestätige deine E-Mail-Adresse. Danach prüfen wir dein Profil und schreiben dir, wie wir entschieden haben. Der Link gilt 7 Tage. Nichts da? Schau im Spam-Ordner nach.',again:'Andere E-Mail-Adresse verwenden',
stop:'Animation anhalten',play:'Animation abspielen',firstHead:'So läuft es',s1:'Melde dich an und bestätige deine E-Mail. Das ist kostenlos.',s2:'Poste, dass du dabei bist. Du bekommst dein Profil auf dieser Seite.',s3:'Zeig dein Training, deine Tricks und dein Setup. Der dritte Post schaltet das Merch-Paket frei.',s4:'Lade Leute zu deinem Stopp ein. Der fünfte Post schaltet den freien Start frei.',s5:'Starte und poste 3 Storys. Du bleibst für den nächsten Stopp dabei.',after:'Deinen Fortschritt siehst du in deinem eigenen Panel. Zwischen zwei Posts muss mindestens eine Woche liegen, und der fünfte muss eine Woche vor deinem Stopp da sein. Melde dich bis zum 16. April an, um in Warschau kostenlos zu starten und dort dein Merch-Paket abzuholen. Dein freier Start gilt für jeden Stopp, bei dem du 2027 fährst. Wir prüfen jede Bewerbung und antworten per E-Mail. EFS Ambassadors werden von der Serie eingeladen.',panel:'Schon dabei? Öffne dein Panel',ridersHead:'The Family',home:'Startseite',
eFill:'Bitte fülle die markierten Felder aus.',eEmail:'Prüfe die E-Mail-Adresse.',eProfile:'Prüf deinen Kontonamen. Erlaubt sind Buchstaben, Zahlen, Punkte und Unterstriche.',eFlow:'Flow beginnt bei 5.000 Followern oder 10.000 Aufrufen pro Reel. Versuch es mit Family.',eStops:'Wähle mindestens einen Stopp.',eStops2:'Flow heißt mindestens zwei Stopps.',eStats:'Füge einen Screenshot deiner Statistik hinzu.',eImage:'Wir können das Bild nicht lesen. Versuch einen Screenshot als JPG oder PNG.',eConsent:'Wir brauchen deine Einwilligung, um die Bewerbung zu bearbeiten.',eParent:'Gib die E-Mail eines Elternteils oder Vormunds an, nicht deine eigene.',eNet:'Das hat nicht geklappt. Bitte versuch es gleich noch einmal.',eMany:'Zu viele Versuche. Bitte versuch es in einer Minute noch einmal.'}}
var $=function(id){return document.getElementById(id)},form=$('form'),q=new URLSearchParams(location.search)
var lang=q.get('lang')||(navigator.language||'en').slice(0,2);if(!T[lang])lang='en'
var level=q.get('level')==='flow'||location.hash==='#flow'?'flow':'family',busy=false
function fill(el,items){el.replaceChildren.apply(el,items.map(function(x){var li=document.createElement('li');li.textContent=x;return li}))}
function problem(key,el){var p=$('problem');p.hidden=!key;p.textContent=key?T[lang][key]:'';p.dataset.key=key||'';if(el){var box=el.closest('.f,.agree');if(box)box.classList.add('bad');el.focus()}}
function clear(){form.querySelectorAll('.bad').forEach(function(e){e.classList.remove('bad')});problem('')}
function paint(){
  $('motion').textContent=T[lang][moving?'stop':'play']
  var t=T[lang],L=level==='flow'?'Flow':'Family',flow=level==='flow'
  document.documentElement.lang=lang;document.title=t.title;$('langcode').textContent=lang.toUpperCase();$('lang').value=lang
  document.querySelectorAll('[data-t]').forEach(function(e){e.textContent=t[e.dataset.t]})
  document.querySelectorAll('[data-p]').forEach(function(e){e.placeholder=t[e.dataset.p]})
  document.querySelectorAll('[data-g]').forEach(function(e){e.label=t[e.dataset.g]})
  document.querySelector('.tabs').setAttribute('aria-label',t.tabs)
  ;['family','flow'].forEach(function(k){var b=$('tab-'+k),on=k===level;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1})
  $('panel').setAttribute('aria-labelledby','tab-'+level)
  $('pitch').textContent=t['pitch'+L];$('getHead').textContent=t['get'+L];fill($('getList'),t['g'+L]);fill($('doList'),t['o'+L])
  $('applyhead').textContent=t['head'+L];$('stopsLabel').textContent=t['stops'+L];$('send').textContent=busy?t.sending:t['send'+L]
  form.followers.placeholder=t['hint'+L];form.views.placeholder=t.hintViews
  form.querySelectorAll('.flowonly').forEach(function(e){e.hidden=!flow})
  form.followers.parentNode.style.gridColumn=flow?'':'1/-1';face()
  $('parent').hidden=form.age.value!=='minor'
  $('poznan').hidden=!(form.discipline.value==='scooter'&&form.querySelector('[value=poznan]').checked)
  if($('problem').dataset.key)$('problem').textContent=t[$('problem').dataset.key]
}
function setLevel(k,focus){if(busy)return;level=k;clear();$('done').hidden=true;form.hidden=false;paint();if(focus)$('tab-'+k).focus()}
;['family','flow'].forEach(function(k){$('tab-'+k).onclick=function(){setLevel(k)};$('tab-'+k).onkeydown=function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();setLevel(level==='flow'?'family':'flow',true)}}})
$('lang').onchange=function(){lang=this.value;var u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u);paint()}
form.addEventListener('change',paint)
form.addEventListener('input',function(e){var b=e.target.closest('.bad');if(b)b.classList.remove('bad')})
$('again').onclick=function(){$('done').hidden=true;form.hidden=false;paint();form.elements.email.focus();form.elements.email.select()}
function num(v){v=v.trim().toLowerCase();var m=v.match(/^(\d+(?:[.,]\d+)?)\s*(k|tys\.?|tsd\.?|m)$/);if(m)return Math.round(parseFloat(m[1].replace(',','.'))*(m[2]==='m'?1e6:1e3));v=v.replace(/[\s.,\u00a0']/g,'');return /^\d+$/.test(v)?+v:NaN}
function mail(v){return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)}
// Riders type just their name; a pasted link works too and sets the right app. -> {app,name} or null
function account(v,app){
  v=v.trim();var n=v
  if(/\/|^(www\.)?(instagram|tiktok)\.com/i.test(v)){
    try{var u=new URL(/^https?:\/\//i.test(v)?v:'https://'+v),m=/^(?:www\.|m\.)?(instagram|tiktok)\.com$/i.exec(u.hostname);if(!m)return null;app=m[1].toLowerCase();n=u.pathname.split('/')[1]||''
      if(app==='tiktok'?n[0]!=='@':/^(p|reel|reels|stories|explore|tv|share)$/i.test(n))return null}catch(e){return null}
  }
  n=n.replace(/^@+/,'').trim();return /^[\w.]{2,30}$/.test(n)?{app:app,name:n}:null
}
function profile(v,app){var a=account(v,app);return a?a.app==='tiktok'?'https://www.tiktok.com/@'+a.name:'https://www.instagram.com/'+a.name+'/':''}
// The address in front of the field is fixed; a pasted link is cut down to the name.
function seen(tidy){
  var f=form.elements,a=account(f.profile.value,f.platform.value)
  if(a&&(tidy||/[\/]/.test(f.profile.value))){f.platform.value=a.app;f.profile.value=a.name}
  $('site').textContent=f.platform.value==='tiktok'?'tiktok.com/@':'instagram.com/'
}
// Asks Instagram for the picture and follower count; then the rider doesn't type the number.
var found=null,asked='',asking=null,wait=0
function face(){
  var t=T[lang],b=$('face');b.hidden=!found;form.elements.followers.parentNode.hidden=!!found;if(!found)return
  var i=b.querySelector('img');i.hidden=!found.picture;if(found.picture)i.src='data:image/jpeg;base64,'+found.picture
  b.querySelector('b').textContent='@'+found.name;b.querySelector('small').textContent=t.followers+': '+found.followers.toLocaleString(lang==='en'?'en-GB':lang)
}
function forget(){if(found)form.elements.followers.value='';found=null;$('noface').hidden=true;face()}
function lookup(now){
  var f=form.elements,link=profile(f.profile.value,f.platform.value),ask=/instagram/.test(link)?link:'';clearTimeout(wait)
  if(ask===asked)return;forget();asked='';asking=null;if(!ask)return
  var run=function(){asked=ask;var me=asking=fetch('/api/panel',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'profile',profile:ask})}).then(function(r){return r.ok?r.json():{}},function(){return {}}).then(function(d){
    if(asking!==me)return;asking=null;if(d.state==='ok'&&d.followers!=null){found=d;f.followers.value=String(d.followers);f.followers.closest('.f').classList.remove('bad')}else $('noface').hidden=d.state!=='none';face()})}
  if(now)run();else wait=setTimeout(run,900)
}
form.elements.profile.addEventListener('input',function(e){seen(e.inputType==='insertFromPaste');lookup(e.inputType==='insertFromPaste')});form.elements.profile.addEventListener('blur',function(){seen(true);lookup(true)});form.querySelectorAll('[name=platform]').forEach(function(e){e.addEventListener('change',function(){seen();lookup(true)})})
function shrink(file){return new Promise(function(ok,no){var url=URL.createObjectURL(file),img=new Image();img.onload=function(){var s=Math.min(1,1600/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*s));c.height=Math.max(1,Math.round(img.height*s));var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);var d=c.toDataURL('image/jpeg',.8);if(d.length>9e5)d=c.toDataURL('image/jpeg',.5);d.length>9e5?no():ok(d.split(',')[1])};img.onerror=function(){URL.revokeObjectURL(url);no()};img.src=url})}
form.onsubmit=async function(e){
  e.preventDefault();if(busy)return;clear();lookup(true);if(asking){busy=true;paint();await asking;busy=false;paint()}
  var f=form.elements,flow=level==='flow',v=function(n){return f[n].value.trim()},empty=null
  ;['name','email','country'].forEach(function(n){if(!v(n)){f[n].closest('.f').classList.add('bad');empty=empty||f[n]}})
  if(!f.discipline.value){var d=form.querySelector('[name=discipline]');d.closest('.f').classList.add('bad');empty=empty||d}
  ;['profile','size','followers'].concat(flow?['views','idea']:[]).forEach(function(n){if(!v(n)){f[n].closest('.f').classList.add('bad');empty=empty||f[n]}})
  if(!f.age.value){var a=form.querySelector('[name=age]');a.closest('.f').classList.add('bad');empty=empty||a}
  if(empty)return problem('eFill',empty)
  if(!mail(v('email')))return problem('eEmail',f.email)
  var link=profile(v('profile'),f.platform.value);if(!link)return problem('eProfile',f.profile)
  var followers=num(v('followers')),views=flow?num(v('views')):null
  if(isNaN(followers))return problem('eFill',f.followers)
  if(flow&&isNaN(views))return problem('eFill',f.views)
  var count=found?f.profile:f.followers
  if(!flow&&followers<1000)return problem('eFamily',count)
  if(flow&&followers<5000&&views<10000)return problem('eFlow',found?f.profile:f.followers)
  if(flow&&!f.stats.files[0])return problem('eStats',f.stats)
  var stops=[].map.call(form.querySelectorAll('[name=stops]:checked'),function(x){return x.value}),first=form.querySelector('[name=stops]')
  if(!stops.length)return problem('eStops',first)
  if(flow&&stops.length<2)return problem('eStops2',first)
  var minor=f.age.value==='minor'
  if(minor&&(!mail(v('parent'))||v('parent').toLowerCase()===v('email').toLowerCase()))return problem('eParent',f.parent)
  if(!f.consent.checked)return problem('eConsent',f.consent)
  busy=true;$('send').disabled=true;paint()
  try{
    var shot=null
    if(flow){try{shot=await shrink(f.stats.files[0])}catch(x){return problem('eImage',f.stats)}}
    var r=await fetch('/api/family',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({level:level,language:lang,name:v('name'),email:v('email'),country:v('country'),discipline:f.discipline.value,size:f.size.value,profile:link,followers:followers,views:views,stops:stops,idea:flow?v('idea'):null,minor:minor,parent:minor?v('parent'):null,consent:true,stats:shot,website:f.website.value})})
    if(r.status===429)return problem('eMany');if(r.status===422){var no=await r.json().catch(function(){return {}});if(no.followers!=null&&(flow?no.followers<5000:no.followers<1000)){f.followers.value=String(no.followers);return problem(flow?'eFlow':'eFamily',count)}}if(!r.ok)return problem('eNet')
    form.hidden=true;$('done').hidden=false;$('done').focus()
  }catch(x){problem('eNet')}finally{busy=false;$('send').disabled=false;paint()}
}
// The same waving flag as on the home page. The still picture stays for people who don't want motion or save data.
var flag=$('flag'),moving=!matchMedia('(prefers-reduced-motion:reduce)').matches&&!(navigator.connection&&navigator.connection.saveData)
function wave(){if(moving){if(!flag.src)flag.src=matchMedia('(max-width:760px)').matches?'/series-mobile.mp4':'/series.mp4';var p=flag.play();if(p)p.catch(function(){})}else flag.pause()}
flag.onplaying=function(){flag.classList.add('on')}
$('motion').hidden=false;$('motion').onclick=function(){moving=!moving;wave();paint()}
wave()
paint()
fetch('/api/panel').then(function(r){return r.ok?r.json():[]}).then(function(list){if(!Array.isArray(list)||!list.length)return
  var ul=$('riders');list.forEach(function(x){if(!/^https:\/\/([a-z0-9-]+\.)*(instagram|tiktok)\.com\//.test(x.profile))return;var li=document.createElement('li'),a=document.createElement('a'),s=document.createElement('span');a.href=x.profile;a.target='_blank';a.rel='noopener noreferrer';a.textContent=x.name;s.textContent=x.discipline==='bmx'?'BMX':'Scooter';li.append(a,s);ul.append(li)});$('ridersBox').hidden=false}).catch(function(){})
})()
