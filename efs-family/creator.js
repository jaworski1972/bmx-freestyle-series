// EFS overlay creator. Everything happens on the rider's device; the photo is never uploaded.
// Graphics come from /overlays/kit.json. While "live" is false only the admin sees the tool.
window.EFSCreator=(function(){
'use strict'
var T={
en:{hint:'Tap an element to change it. Drag with one finger, pinch with two to resize and turn.',photo:'Photo zoom',size:'Size',turn:'Rotation',color:'Colour',remove:'Remove',name:'Your name or nickname',add:'Add graphics',frame:'Frame',none:'None',full:'That’s the limit. Remove one to add another.',reset:'Start over',head:'Headline',sel:{head:'Headline',name:'Your name',img:'Graphic'},canvas:'Your overlay. Arrow keys move the selected element.'},
pl:{hint:'Dotknij elementu, żeby go zmienić. Przesuwaj jednym palcem, a dwoma powiększaj i obracaj.',photo:'Powiększenie zdjęcia',size:'Wielkość',turn:'Obrót',color:'Kolor',remove:'Usuń',name:'Imię lub ksywka',add:'Dodaj grafikę',frame:'Ramka',none:'Bez ramki',full:'Więcej się nie zmieści. Usuń coś, żeby dodać nowy element.',reset:'Zacznij od nowa',head:'Hasło',sel:{head:'Hasło',name:'Twoje imię',img:'Grafika'},canvas:'Twoja nakładka. Strzałki na klawiaturze przesuwają wybrany element.'},
de:{hint:'Tippe ein Element an, um es zu ändern. Mit einem Finger verschieben, mit zwei vergrößern und drehen.',photo:'Foto-Zoom',size:'Größe',turn:'Drehung',color:'Farbe',remove:'Entfernen',name:'Dein Name oder Spitzname',add:'Grafik hinzufügen',frame:'Rahmen',none:'Ohne Rahmen',full:'Mehr passt nicht. Entferne etwas, um ein neues Element hinzuzufügen.',reset:'Neu anfangen',head:'Headline',sel:{head:'Headline',name:'Dein Name',img:'Grafik'},canvas:'Dein Overlay. Die Pfeiltasten verschieben das ausgewählte Element.'}}
var W=1080,MAX=6,kitp=null,images={},state=null,logo=null
var dates={warsaw:['WARSAW','21–23 MAY 2027'],bremen:['BREMEN','9–11 JULY 2027'],poznan:['POZNAŃ','23–25 JULY 2027'],bern:['BERN','13–15 AUGUST 2027']}
function lines(n,stop){var c=dates[stop];return [[['I’M IN'],c[0]+' · '+c[1]],[['ROAD TO',c[0]],c[1]],[['TRICK TIME'],c[0]+' · '+c[1]],[['MY SETUP'],c[0]+' · '+c[1]],[['SEE YOU IN',c[0]],c[1]],[['LIVE FROM',c[0]],c[1]]][n]}
function kit(){return kitp=kitp||fetch('/overlays/kit.json').then(function(r){if(!r.ok)throw 0;return r.json()})}
function img(src){return images[src]=images[src]||new Promise(function(ok,no){var i=new Image();i.onload=function(){ok(i)};i.onerror=function(){delete images[src];no()};i.src=src})}
function clamp(v,a,b){return Math.min(b,Math.max(a,v))}
var meter=document.createElement('canvas').getContext('2d')
function width(font,s){meter.font=font;return meter.measureText(s).width}
// One image, recoloured when the kit allows it. Kept large enough to stay sharp when scaled up.
function art(s,im,color){
  s.made=s.made||{};var k=s.tint?color:'-';if(s.made[k])return s.made[k]
  var w=im.naturalWidth||400,h=im.naturalHeight||400,f=900/Math.max(w,h),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*f));c.height=Math.max(1,Math.round(h*f))
  var g=c.getContext('2d');g.drawImage(im,0,0,c.width,c.height);if(s.tint){g.globalCompositeOperation='source-in';g.fillStyle=color;g.fillRect(0,0,c.width,c.height)}
  return s.made[k]=c
}
function mount(o){
  var h=o.h,t=T[o.lang]||T.en,box=h('div',{class:'maker'})
  Promise.all([kit(),img('/brand.png'),document.fonts.load('400 100px Anton','ROAD Ń'),document.fonts.load('700 40px Inter','MAY')]).then(function(r){
    if(!r[0].live&&!o.admin)return o.ready(false)
    logo=r[1]
    var frames=r[0].frames||[],used=[].concat.apply([],frames.map(function(f){return [f.feed,f.story]}))
    return Promise.all(used.concat(r[0].stickers.map(function(s){return s.src})).map(function(src){return img('/overlays/'+src).catch(function(){return null})})).then(function(){return Promise.all(r[0].stickers.map(function(s){return img('/overlays/'+s.src).then(function(i){s.im=i},function(){})}).concat(frames.map(function(f){return Promise.all([img('/overlays/'+f.feed),img('/overlays/'+f.story)]).then(function(a){f.im={feed:a[0],story:a[1]}},function(){})})))}).then(function(){build(r[0]);o.ready(true)})
  }).catch(function(){o.ready(false)})
  function build(K){
    var colors=K.colors,stickers=K.stickers.filter(function(s){return s.im}),frames=(K.frames||[]).filter(function(f){return f.im})
    if(!state||state.key!==o.key)fresh()
    var S=state,can=h('canvas',{role:'img',tabindex:'0','aria-label':t.canvas}),x=can.getContext('2d'),queued=false
    function height(){return S.shape==='feed'?1350:1920}
    function fresh(){var old=state;state={key:o.key,n:o.n,shape:o.story?'story':old?old.shape:'feed',name:old?old.name:o.name,frame:null,sel:null,pos:{z:1,x:.5,y:.5},items:[{t:'head',k:1,r:0,c:colors[0]},{t:'name',k:1,r:0,c:colors[1]||colors[0]}]}}
    // Natural size of an element before scaling.
    function size(i){
      if(i.t==='head'){var l=lines(S.n,o.stop),w=Math.max.apply(null,l[0].map(function(s){return width('400 168px Anton',s)}));return [Math.max(w+24,width('700 42px Inter',l[1])),l[0].length*182+64]}
      if(i.t==='name')return [Math.max(width('400 76px Anton',S.name.toUpperCase())+12,width('700 34px Inter',o.info)),134]
      var c=art(i.s,i.s.im,i.c),f=300/Math.max(c.width,c.height);return [c.width*f,c.height*f]
    }
    // Untouched text sits bottom left. In stories it keeps clear of Instagram's buttons.
    function place(){
      var H=height(),story=S.shape==='story',bottom=story?H-360:H-72,head=S.items[0],a=size(head)
      if(!head.moved){head.x=64+a[0]*head.k/2;head.y=bottom-a[1]*head.k/2}
      S.items.forEach(function(i){if(i.t==='name'&&!i.moved){var b=size(i);i.x=story?64+b[0]*i.k/2:W-64-b[0]*i.k/2;i.y=story?400:72+b[1]*i.k/2;if(story)i.y=270+logoH()+40+b[1]*i.k/2}i.x=clamp(i.x,0,W);i.y=clamp(i.y,0,H)})
    }
    function logoH(){return 330*logo.height/logo.width}
    function skewed(g,s,y,font,color){g.save();g.transform(1,0,-.12,1,0,y);g.font=font;g.fillStyle=color;g.fillText(s,0,0);g.restore()}
    function item(g,i){
      var z=size(i);g.save();g.translate(i.x,i.y);g.rotate(i.r);g.scale(i.k,i.k)
      if(i.t==='img')g.drawImage(art(i.s,i.s.im,i.c),-z[0]/2,-z[1]/2,z[0],z[1])
      else{if(i.c!=='#05070c'){g.shadowColor='rgba(5,7,12,.55)';g.shadowBlur=22}g.textAlign='left';g.textBaseline='alphabetic';g.translate(-z[0]/2,-z[1]/2)
        if(i.t==='head'){var l=lines(S.n,o.stop);l[0].forEach(function(s,n){skewed(g,s,160+n*182,'400 168px Anton',i.c)});g.font='700 42px Inter';g.fillStyle='#fff';g.fillText(l[1],4,z[1]-14)}
        else{skewed(g,S.name.toUpperCase(),76,'400 76px Anton',i.c);g.font='700 34px Inter';g.fillStyle='#fff';g.fillText(o.info,2,z[1]-8)}}
      g.restore()
    }
    function shown(i){return i.t!=='name'||S.name.trim()}
    function paint(g,H,withPhoto){
      var p=o.photo()
      if(withPhoto){if(p){var s=Math.max(W/p.width,H/p.height)*S.pos.z;g.drawImage(p,(W-p.width*s)*S.pos.x,(H-p.height*s)*S.pos.y,p.width*s,p.height*s)}else{g.fillStyle='#232a3a';g.fillRect(0,0,W,H)}}
      // Keeps the logo and the headline readable on bright photos.
      var a=g.createLinearGradient(0,0,0,H*.34);a.addColorStop(0,'rgba(5,7,12,.62)');if(S.shape==='story')a.addColorStop(.75,'rgba(5,7,12,.55)');a.addColorStop(1,'rgba(5,7,12,0)');g.fillStyle=a;g.fillRect(0,0,W,H*.34)
      a=g.createLinearGradient(0,H*.5,0,H);a.addColorStop(0,'rgba(5,7,12,0)');if(S.shape==='story')a.addColorStop(.4,'rgba(5,7,12,.62)');a.addColorStop(1,'rgba(5,7,12,.8)');g.fillStyle=a;g.fillRect(0,H*.5,W,H*.5)
      if(S.frame)g.drawImage(S.frame.im[S.shape],0,0,W,H)
      S.items.filter(function(i){return i.t==='img'}).concat(S.items.filter(function(i){return i.t!=='img'&&shown(i)})).forEach(function(i){item(g,i)})
      g.drawImage(logo,64,S.shape==='story'?270:64,330,logoH())
    }
    function unit(){return W/(can.clientWidth||360)}
    function corner(i){var z=size(i),a=z[0]*i.k/2+8,b=z[1]*i.k/2+8;return [i.x+a*Math.cos(i.r)-b*Math.sin(i.r),i.y+a*Math.sin(i.r)+b*Math.cos(i.r)]}
    function draw(){
      queued=false;place();var H=height();if(can.height!==H||can.width!==W){can.width=W;can.height=H}
      paint(x,H,true);var i=S.sel;if(!i)return
      var z=size(i),u=unit(),c=corner(i);x.save();x.translate(i.x,i.y);x.rotate(i.r);x.strokeStyle='#53e2f5';x.lineWidth=2*u;x.setLineDash([7*u,5*u]);x.strokeRect(-z[0]*i.k/2-8,-z[1]*i.k/2-8,z[0]*i.k+16,z[1]*i.k+16);x.restore()
      x.beginPath();x.arc(c[0],c[1],11*u,0,7);x.fillStyle='#53e2f5';x.fill();x.lineWidth=2*u;x.strokeStyle='#05121a';x.stroke()
    }
    function later(){if(!queued){queued=true;requestAnimationFrame(draw)}}
    function hit(p){
      var order=S.items.filter(function(i){return i.t==='img'}).concat(S.items.filter(function(i){return i.t!=='img'&&shown(i)})).reverse(),pad=10*unit()
      return order.find(function(i){var z=size(i),dx=p[0]-i.x,dy=p[1]-i.y,a=dx*Math.cos(i.r)+dy*Math.sin(i.r),b=-dx*Math.sin(i.r)+dy*Math.cos(i.r);return Math.abs(a)<=z[0]*i.k/2+pad&&Math.abs(b)<=z[1]*i.k/2+pad})||null
    }
    function limits(i){return i.t==='img'?[.25,3.4]:i.t==='head'?[.6,1.5]:[.6,2]}
    function resize(i,k){var l=limits(i);i.k=clamp(k,l[0],l[1])}
    function pan(dx,dy){var p=o.photo();if(!p)return;var H=height(),s=Math.max(W/p.width,H/p.height)*S.pos.z,a=W-p.width*s,b=H-p.height*s;if(a<-1)S.pos.x=clamp(S.pos.x+dx/a,0,1);if(b<-1)S.pos.y=clamp(S.pos.y+dy/b,0,1)}
    var touch=new Map(),act=null
    function at(e){var b=can.getBoundingClientRect();return [(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*height()/b.height]}
    function pair(){var a=Array.from(touch.values());return {d:Math.hypot(a[1][0]-a[0][0],a[1][1]-a[0][1])||1,r:Math.atan2(a[1][1]-a[0][1],a[1][0]-a[0][0]),x:(a[0][0]+a[1][0])/2,y:(a[0][1]+a[1][1])/2}}
    can.onpointerdown=function(e){
      if(touch.size>1)return;var p=at(e);touch.set(e.pointerId,p);can.setPointerCapture(e.pointerId)
      if(touch.size===2){act={two:pair()};return}
      var i=S.sel,c=i&&corner(i)
      if(c&&Math.hypot(p[0]-c[0],p[1]-c[1])<24*unit()){act={turn:i,d:Math.hypot(p[0]-i.x,p[1]-i.y)||1,a:Math.atan2(p[1]-i.y,p[0]-i.x),k:i.k,r:i.r};return}
      act={move:hit(p)};if(act.move!==S.sel){S.sel=act.move;side()}later()
    }
    can.onpointermove=function(e){
      if(!touch.has(e.pointerId)||!act)return;var p=at(e),q=touch.get(e.pointerId);touch.set(e.pointerId,p);var i
      if(act.two){if(touch.size<2)return;var n=pair(),b=act.two;i=S.sel;if(i){resize(i,i.k*n.d/b.d);i.r+=n.r-b.r;i.x+=n.x-b.x;i.y+=n.y-b.y;i.moved=true}else{S.pos.z=clamp(S.pos.z*n.d/b.d,1,3);pan(n.x-b.x,n.y-b.y)}act.two=n}
      else if(act.turn){i=act.turn;resize(i,act.k*Math.hypot(p[0]-i.x,p[1]-i.y)/act.d);i.r=act.r+Math.atan2(p[1]-i.y,p[0]-i.x)-act.a;snap(i);i.moved=true}
      else if(act.move){i=act.move;i.x+=p[0]-q[0];i.y+=p[1]-q[1];i.moved=true}
      else pan(p[0]-q[0],p[1]-q[1])
      values();later()
    }
    can.onpointerup=can.onpointercancel=function(e){touch.delete(e.pointerId);if(act&&act.two&&S.sel)snap(S.sel);act=null;values();later()}
    function snap(i){i.r=Math.atan2(Math.sin(i.r),Math.cos(i.r));if(Math.abs(i.r)<.05)i.r=0}
    can.onkeydown=function(e){var d={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key],i=S.sel;if(!i)return;if(d){i.x+=d[0];i.y+=d[1];i.moved=true}else if((e.key==='Delete'||e.key==='Backspace')&&i.t!=='head')return drop(i);else return;e.preventDefault();later()}
    function drop(i){if(i.t==='name'){S.name='';nick.value=''}else S.items.splice(S.items.indexOf(i),1);S.sel=null;note.hidden=true;side();later()}
    function seg(name,list,now,set){return h('div',{class:'seg',role:'group','aria-label':name},list.map(function(v){return h('button',{type:'button','aria-pressed':String(v[0]===now),onclick:function(e){e.currentTarget.parentNode.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',String(b===e.currentTarget))});set(v[0]);later()}},v[1])}))}
    function range(label,min,max,step,get,set){var r=h('input',{type:'range',min:String(min),max:String(max),step:String(step),oninput:function(){set(+r.value);later()}});r.value=get();r.sync=function(){r.value=get()};return [h('label',{class:'f zoom'},label,r),r]}
    // Controls for whatever is selected: an element, or the photo.
    var tools=h('div',{class:'mtools'}),live=[]
    function values(){live.forEach(function(r){r.sync()})}
    function side(){
      var i=S.sel,a;live=[]
      if(!i){if(!o.photo())return tools.replaceChildren(h('p',{},t.hint));a=range(t.photo,1,3,.01,function(){return S.pos.z},function(v){S.pos.z=v});live=[a[1]];return tools.replaceChildren(h('p',{},t.hint),a[0])}
      var l=limits(i),b=range(t.turn,-180,180,1,function(){return Math.round(i.r*180/Math.PI)},function(v){i.r=v*Math.PI/180;i.moved=true});a=range(t.size,l[0],l[1],.01,function(){return i.k},function(v){i.k=v});live=[a[1],b[1]]
      tools.replaceChildren(h('h3',{},i.t==='img'?i.s.name&&(i.s.name[o.lang]||i.s.name.en)||t.sel.img:t.sel[i.t]),a[0],b[0],i.t!=='img'||i.s.tint?h('div',{class:'dots',role:'group','aria-label':t.color},colors.map(function(c,n){return h('button',{type:'button','aria-label':t.color+' '+(n+1),'aria-pressed':String(i.c===c),style:'--c:'+c,onclick:function(){i.c=c;side();later()}})})):'',i.t==='head'?'':h('button',{type:'button',class:'ghost',onclick:function(){drop(i)}},t.remove))
    }
    var note=h('p',{class:'problem',role:'status',hidden:true},t.full)
    var tray=h('div',{class:'tray',role:'group','aria-label':t.add},stickers.map(function(s,n){
      var c=document.createElement('canvas'),label=s.name&&(s.name[o.lang]||s.name.en)||s.id;c.width=c.height=112;var a=art(s,s.im,'#ffffff'),f=96/Math.max(a.width,a.height);c.getContext('2d').drawImage(a,56-a.width*f/2,56-a.height*f/2,a.width*f,a.height*f)
      return h('button',{type:'button','aria-label':label,title:label,onclick:function(){var many=S.items.filter(function(i){return i.t==='img'}).length;note.hidden=many<MAX;if(many>=MAX)return;var i={t:'img',s:s,x:W/2+(many%3-1)*120,y:height()*.45+(many%2)*90,k:1,r:0,c:colors[(n+1)%colors.length],moved:true};S.items.push(i);S.sel=i;side();later()}},c)
    }))
    var nick=h('input',{type:'text',maxlength:'20',autocomplete:'off',oninput:function(){S.name=nick.value;later()}});nick.value=S.name
    function change(){box.replaceChildren();build(K)}
    box.append(seg(t.head,o.heads,S.n,function(n){S.n=n}),o.story?'':seg(t.frame,[['feed',o.feedLabel],['story',o.storyLabel]],S.shape,function(v){S.items.forEach(function(i){i.y*=(v==='feed'?1350:1920)/height()});S.shape=v}),can,tools,
      h('h3',{},t.add),tray,note,frames.length?h('h3',{},t.frame):'',frames.length?seg(t.frame,[[null,t.none]].concat(frames.map(function(f,n){return [f,f.name&&(f.name[o.lang]||f.name.en)||String(n+1)]})),S.frame,function(f){S.frame=f}):'',
      h('label',{class:'f'},t.name,nick),h('button',{type:'button',class:'textbtn',onclick:function(){var s=S.shape;state=null;fresh();state.shape=s;change()}},t.reset))
    box.photo=function(){S.pos={z:1,x:.5,y:.5};side();later()}
    box.blob=function(withPhoto){place();var c=document.createElement('canvas');c.width=W;c.height=height();paint(c.getContext('2d'),c.height,withPhoto);return new Promise(function(ok){c.toBlob(ok,withPhoto?'image/jpeg':'image/png',.93)})}
    box.file=function(){return 'efs-'+['im-in','road-to-'+o.stop,'trick-time','my-setup','see-you-in-'+o.stop,'live-from-'+o.stop][S.n]+'-'+S.shape}
    side();draw();new ResizeObserver(later).observe(can)
  }
  return box
}
return {mount:mount,kit:kit}
})()
