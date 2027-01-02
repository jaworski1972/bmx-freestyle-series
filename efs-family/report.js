// The report behind a private link. The key stays after the # so it never reaches server logs.
(function(){
'use strict'
var T={en:{all:'The whole series',as:'Numbers as of {d}. Updated every night.',gone:'This report is no longer available. Ask the organiser for a new link.',net:'The report didn’t load. Please try again in a moment.',print:'Print or save as PDF',load:'Loading the report…'},
pl:{all:'Cała seria',as:'Stan na {d}. Aktualizacja co noc.',gone:'Ten raport nie jest już dostępny. Poproś organizatora o nowy link.',net:'Nie udało się wczytać raportu. Spróbuj ponownie za chwilę.',print:'Drukuj lub zapisz jako PDF',load:'Wczytujemy raport…'},
de:{all:'Die ganze Serie',as:'Stand: {d}. Jede Nacht aktualisiert.',gone:'Dieser Bericht ist nicht mehr verfügbar. Bitte den Veranstalter um einen neuen Link.',net:'Der Bericht konnte nicht geladen werden. Bitte versuch es gleich noch einmal.',print:'Drucken oder als PDF speichern',load:'Bericht wird geladen…'}}
var city={warsaw:{en:'Warsaw',pl:'Warszawa',de:'Warschau',a:'2027-05-21',b:'2027-05-23'},bremen:{en:'Bremen',pl:'Brema',de:'Bremen',a:'2027-07-09',b:'2027-07-11'},poznan:{en:'Poznań',pl:'Poznań',de:'Poznań',a:'2027-07-23',b:'2027-07-25'},bern:{en:'Bern',pl:'Berno',de:'Bern',a:'2027-08-13',b:'2027-08-15'}}
var app=document.getElementById('app'),q=new URLSearchParams(location.search).get('lang'),lang=q||(navigator.language||'en').slice(0,2),data=null,state='load',key=(/^#([\w-]{43})$/.exec(location.hash)||[])[1];if(!T[lang])lang='en'
function el(tag,text,cls){var e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
function date(d,year){return new Intl.DateTimeFormat(lang==='en'?'en-GB':lang,{day:'numeric',month:'long',year:year?'numeric':undefined,timeZone:'UTC'}).format(new Date(d+'T12:00:00Z'))}
function draw(){
  var t=T[lang],box=el('section','','wide top');document.documentElement.lang=lang;document.getElementById('langcode').textContent=lang.toUpperCase();document.getElementById('lang').value=lang
  if(state!=='ok'){box.append(el('p',t[state],'sub'));return app.replaceChildren(box)}
  var c=city[data.scope],title=c?c[lang]:t.all
  box.append(el('h1',title),el('p','European Freestyle Series 2027'+(c?', '+(+c.a.slice(8))+'–'+date(c.b):''),'sub'));if(data.asOf)box.append(el('p',t.as.replace('{d}',date(data.asOf,true)),'meta'))
  box.append(EFSStats.render(data,lang));var b=el('button',t.print,'ghost print');b.type='button';b.onclick=function(){print()};box.append(b);app.replaceChildren(box);document.title='EFS 2027: '+title
}
document.getElementById('lang').onchange=function(){lang=this.value;draw()}
draw()
if(!key){state='gone';draw()}else fetch('/api/panel',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'report',token:key})}).then(async function(r){if(r.status===200){data=await r.json();state='ok'}else state=r.status===410||r.status===422?'gone':'net';draw()}).catch(function(){state='net';draw()})
})()
