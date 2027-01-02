'use strict'
const crypto=require('node:crypto')
const {waitUntil}=require('@vercel/functions')
const {track,link,stops}=require('./rules.cjs')
const {send:mail,write,won}=require('./mail.cjs')
const ig=require('./instagram.cjs')
const stats=require('./stats.cjs')
const sha=v=>crypto.createHash('sha256').update(v).digest('hex')
const key=()=>crypto.randomBytes(32).toString('base64url')
const mailOk=v=>typeof v==='string'&&v.length<=254&&/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)
const id=v=>typeof v==='string'&&/^[0-9a-f-]{36}$/.test(v)
const hits=new Map()
function tooMany(req,max){
  const k=String(req.headers['x-vercel-forwarded-for']||req.headers['x-real-ip']||'').split(',')[0].trim(),now=Date.now()
  if(!k)return false
  if(hits.size>3000)hits.clear()
  let e=hits.get(k);if(!e||e.end<=now){e={end:now+60000,n:0};hits.set(k,e)}
  return ++e.n>max
}
async function rpc(p,name='efs_family_panel_2027'){
  const {EFS_ALERTS_URL:url,EFS_ALERTS_KEY:k,EFS_ALERTS_WRITE:proof}=process.env
  if(!url||!k||!proof||new URL(url).origin!=='https://htlkxbkxfjxxoyeymzte.supabase.co')throw Error('configuration')
  const r=await fetch(new URL(url).origin+'/rest/v1/rpc/'+name,{method:'POST',redirect:'error',signal:AbortSignal.timeout(10000),headers:{'Content-Type':'application/json',apikey:k,'x-efs-enroll':proof},body:JSON.stringify({p:{...p,environment:process.env.VERCEL_ENV==='production'?'production':'preview'}})})
  if(!r.ok)throw Error('database '+r.status)
  return r.json()
}
const numbers=p=>rpc(p,'efs_family_stats_2027')
const view=d=>({role:'rider',name:d.member.name,level:d.member.level,approved:d.member.approved===true,size:d.member.size||null,discipline:d.member.discipline,country:d.member.country,language:d.member.language,insta:ig.on()&&ig.user(d.member.profile)||false,stops:d.member.stops,track:track(d.member,d.posts),posts:d.posts.map(p=>({step:p.step,stop:p.stop,url:p.url,status:p.status,added:p.added_at}))})
const latest=(posts,used=new Set())=>posts.filter(p=>!used.has(ig.code(p.url))&&Date.now()-Date.parse(p.at)<30*864e5).slice(0,5).map(p=>({url:p.url,caption:p.caption.slice(0,90),at:p.at,reel:p.reel}))
const origin='https://freestyleseries.com'
const later=p=>waitUntil(Promise.resolve(p).catch(e=>console.error('EFS panel mail',e.message)))
const panel=async function panel(req,res){
  const send=(s,body)=>{res.setHeader('Cache-Control','private, no-store');res.setHeader('Content-Type','application/json; charset=utf-8');res.statusCode=s;res.end(JSON.stringify(body||{ok:s===200}))}
  const cookie=(v,age)=>res.setHeader('Set-Cookie',`__Host-efs=${v}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${age}`)
  try{
    if(req.method==='GET'){
      const list=await rpc({action:'riders'})
      res.setHeader('Cache-Control','public, s-maxage=300');res.setHeader('Content-Type','application/json; charset=utf-8');res.statusCode=200
      return res.end(JSON.stringify(list))
    }
    if(req.method!=='POST'){res.setHeader('Allow','GET, POST');return send(405)}
    if(req.headers['sec-fetch-site']==='cross-site')return send(403)
    if(req.headers.origin&&req.headers.origin!=='https://'+req.headers.host)return send(403)
    if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return send(415)
    if(Number(req.headers['content-length']||0)>8192)return send(413)
    let d;try{d=req.body;if(Buffer.isBuffer(d))d=d.toString('utf8');if(typeof d==='string')d=JSON.parse(d)}catch{return send(400)}
    if(!d||typeof d!=='object')return send(400)
    if(tooMany(req,['login','enter','peek','confirm','parent'].includes(d.action)?10:d.action==='profile'?20:60))return send(429)
    // The sign-up form checks the account name before anyone is logged in: public data only, nothing is stored.
    if(d.action==='profile'){
      const name=ig.on()&&typeof d.profile==='string'&&d.profile.length<=300&&ig.user(d.profile);if(!name)return send(200,{state:'off'})
      const a=await ig.look(name);if(a.state!=='ok')return send(200,{state:a.state})
      if(d.posts===true)return send(200,{state:'ok',name:a.user,posts:latest(a.posts)})
      return send(200,{state:'ok',name:a.user,followers:a.followers,picture:await ig.face(a.picture)})
    }
    // A sponsor or a host city opens a private link. They get totals only.
    if(d.action==='report'){
      if(typeof d.token!=='string'||!/^[\w-]{43}$/.test(d.token))return send(422)
      const r=await numbers({action:'shared',hash:sha(d.token)});return r.ok?send(200,stats.sum(r,r.scope)):send(410)
    }
    if(d.action==='login'){
      if(!mailOk(d.email))return send(422)
      const t=key(),to=d.email.trim().toLowerCase()
      const r=await rpc({action:'login',email:to,hash:sha(t)})
      if(r.send)later(mail({to:[to],reply_to:'kontakt@fsm.org.pl',...write('login',r.language,r.name,origin+'/panel#t='+t)}))
      return send(200)
    }
    if(d.action==='enter'){
      if(typeof d.token!=='string'||!/^[\w-]{43}$/.test(d.token))return send(422)
      const s=key(),r=await rpc({action:'enter',hash:sha(d.token),session:sha(s)})
      if(!r.ok)return send(410)
      cookie(s,60*86400);return send(200)
    }
    if(['peek','confirm','parent'].includes(d.action)){
      if(typeof d.token!=='string'||!/^[\w-]{43}$/.test(d.token))return send(422)
      const t=key(),r=await rpc({action:d.action,hash:sha(d.token),...(d.action==='peek'?{}:{next:sha(t)})},'efs_family_confirm_2027')
      if(!r.ok)return send(410)
      if(d.action==='peek')return send(200,{name:r.name})
      const a=r.application,flow=a.level==='flow'
      if(r.state==='parent'){
        if(!await mail({to:[a.parent_email],reply_to:'kontakt@fsm.org.pl',...write('parent',a.language,'',origin+'/panel?lang='+a.language+'#g='+t,a.name)}))console.error('EFS panel: parent mail failed')
        return send(200,{state:'parent'})
      }
      if(r.state!=='review'){
        if(d.action==='confirm')cookie(t,60*86400)
        else later(mail({to:[a.email],reply_to:'kontakt@fsm.org.pl',...write('welcome',a.language,a.name,origin+'/panel?lang='+a.language+'#t='+t)}))
      }
      const lines=['Imię i nazwisko: '+a.name,'E-mail: '+a.email,'Kraj: '+a.country,'Dyscyplina: '+(a.discipline==='bmx'?'BMX':'hulajnoga'),'Profil: '+a.profile,'Rozmiar: '+(a.size||'brak'),'Przystanki: '+a.stops.map(s=>stops[s].name.pl).join(', '),'Wiek: '+(a.minor?'poniżej 18 lat'+(r.state==='review'?'':', zgoda opiekuna potwierdzona: '+a.parent_email):'18+')]
      lines.push('Obserwujący: '+a.followers)
      if(flow)lines.push('Typowa rolka: '+a.views+' wyświetleń','Pomysł: '+a.idea)
      lines.push('',(r.state==='review'?'Ta osoba była wcześniej usunięta z programu. Zdecyduj w panelu: ':'Sprawdź profil i zdecyduj w panelu: ')+origin+'/panel')
      later(mail({to:['pjaworski@urbansports.foundation'],reply_to:a.email,subject:(r.state==='review'?'EFS, prośba o powrót: ':flow?'Zgłoszenie do EFS Flow: ':r.state==='updated'?'EFS Family, zmiana danych: ':'Zgłoszenie do EFS Family: ')+a.name,text:lines.join('\n')}))
      return send(200,{state:r.state})
    }
    const raw=/(?:^|;\s*)__Host-efs=([\w-]{43})(?:;|$)/.exec(req.headers.cookie||'')?.[1]
    if(!raw)return send(401)
    const session=sha(raw)
    if(d.action==='leave'){await rpc({action:'leave',session});cookie('',0);return send(200)}
    const me=await rpc({action:'me',session})
    if(!me.role){cookie('',0);return send(401)}
    if(d.action==='me')return send(200,me.role==='admin'?{...me,insta:ig.on()}:view(me))
    if(me.role==='rider'){
      // The rider's latest posts, so they can tap one instead of copying its link.
      if(d.action==='recent'){
        const name=ig.on()&&ig.user(me.member.profile);if(!name)return send(200,{state:'none'})
        const a=await ig.look(name);if(a.state!=='ok')return send(200,{state:a.state})
        const used=new Set(me.posts.map(p=>ig.code(p.url)))
        return send(200,{state:'ok',posts:latest(a.posts,used)})
      }
      if(d.action==='mine'){const r=await numbers({action:'mine',session});return r.ok&&r.members.length?send(200,stats.mine(r)):send(200,{})}
      if(d.action!=='save')return send(400)
      const url=link(d.url),t=track(me.member,me.posts)
      if(!url)return send(422,{error:'link'})
      if(me.posts.some(p=>p.url===url))return send(409,{error:'same'})
      let step=t.step,stop=null
      if(d.extra===true){if(me.member.level!=='flow'||me.posts.length>60)return send(409,{error:'closed'});step=0}
      else if(!step||(t.state!=='open'&&t.state!=='checking'))return send(409,{error:'closed'})
      if(step===6)stop=t.stop
      const r=await rpc({action:'save',session,step,stop,url})
      later(mail({to:['pjaworski@urbansports.foundation'],subject:'EFS: publikacja do sprawdzenia, '+me.member.name,text:`${me.member.name} (EFS ${me.member.level==='flow'?'Flow':'Family'})\n${url}\n\nSprawdź: ${origin}/panel`}))
      return send(200,view(r))
    }
    if(d.action==='numbers'||d.action==='measure'){
      if(d.action==='measure'&&!(await stats.collect(numbers)).ok)return send(409)
      const r=await numbers({action:'report',session});return r.ok?send(200,stats.full(r)):send(409)
    }
    if(d.action==='share'){
      if(!stats.scopes.includes(d.scope))return send(422)
      const t=key(),r=await numbers({action:'share',session,scope:d.scope,hash:sha(t)});return r.ok?send(200,{url:'https://'+(process.env.VERCEL_ENV==='production'?'freestyleseries.com':req.headers.host)+'/report#'+t}):send(409)
    }
    if(!id(d.id))return send(422)
    if(d.action==='close'){const r=await numbers({action:'close',session,id:d.id});return send(r.ok?200:409)}
    if(d.action==='insta'){
      const p=me.posts.find(x=>x.id===d.id),who=p?me.members.find(x=>x.id===p.member_id):me.applications.find(x=>x.id===d.id)||me.members.find(x=>x.id===d.id),name=ig.on()&&who&&ig.user(who.profile)
      if(!name)return send(200,{state:'off'})
      const a=await ig.look(name);if(a.state!=='ok')return send(200,{state:a.state})
      // Instagram drops the @ from other accounts' captions, so only the name is checked.
      const m=p&&ig.code(p.url)?a.posts.find(x=>ig.code(x.url)===ig.code(p.url)):null
      return send(200,{state:'ok',followers:a.followers,post:m?{at:m.at,likes:m.likes,comments:m.comments,views:m.views,tagged:/\bfreestyleseriescom\b/i.test(m.caption)}:null})
    }
    if(d.action==='stats'){const r=await rpc({action:'stats',session,id:d.id});return send(200,{image:String(r.image||'').replace(/\s/g,'')})}
    if(d.action==='application'&&['accept','family','reject'].includes(d.decision)){
      const t=key(),r=await rpc({action:'application',session,id:d.id,decision:d.decision,...(d.decision!=='reject'?{hash:sha(t)}:{})})
      if(!r.ok)return send(409)
      const a=r.application,n=a.level==='flow'?'Flow':'Family'
      later(mail({to:[a.email],reply_to:'kontakt@fsm.org.pl',...(a.status==='accepted'?write('accept',a.language,a.name,origin+'/panel?lang='+a.language+'#t='+t,n):write(r.stays?'onlyFamily':'reject',a.language,a.name))}))
      return send(200)
    }
    if(d.action==='post'&&['counts','fix'].includes(d.decision)){
      const note=typeof d.note==='string'?d.note.trim().slice(0,400):''
      if(d.decision==='fix'&&note.length<3)return send(422)
      const r=await rpc({action:'post',session,id:d.id,decision:d.decision,note:d.decision==='fix'?note:null})
      if(!r.ok)return send(409)
      const m=r.member
      later(mail({to:[m.email],reply_to:'kontakt@fsm.org.pl',...(r.post.status==='counts'?write('counts',m.language,m.name,won(m.language,m.level,r.post.step,m.entry_code)):write('fix',m.language,m.name,note))}))
      return send(200)
    }
    if(d.action==='remove'){const r=await rpc({action:'remove',session,id:d.id});return send(r.ok?200:409)}
    return send(400)
  }catch(e){console.error('EFS panel',e.message);return send(503)}
}
module.exports=panel
// Called every hour by api/efs-stats.js; measures once a day, later calls only fill in for a failed one.
module.exports.nightly=()=>stats.collect(numbers,true)
