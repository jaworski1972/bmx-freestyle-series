'use strict'
const {waitUntil}=require('@vercel/functions')
const hits=new Map()
const mailOk=v=>typeof v==='string'&&v.length<=254&&/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)
const text=(v,min,max)=>typeof v==='string'&&v.trim().length>=min&&v.trim().length<=max
const whole=v=>Number.isInteger(v)&&v>=0&&v<=1e9
const cities={warsaw:'Warsaw',bremen:'Bremen',poznan:'Poznań',bern:'Bern'}
function tooMany(req){
  const key=String(req.headers['x-vercel-forwarded-for']||req.headers['x-real-ip']||'').split(',')[0].trim(),now=Date.now()
  if(!key)return false
  if(hits.size>3000)hits.clear()
  let e=hits.get(key);if(!e||e.end<=now){e={end:now+60000,n:0};hits.set(key,e)}
  return ++e.n>8
}
function clean(d){
  if(!d||typeof d!=='object')return null
  const flow=d.level==='flow'
  if(!flow&&d.level!=='family')return null
  if(!['en','pl','de'].includes(d.language)||!['bmx','scooter'].includes(d.discipline)||d.consent!==true||typeof d.minor!=='boolean')return null
  if(!text(d.name,2,120)||!text(d.country,2,80)||!text(d.idea,1,600)||!mailOk(d.email)||!whole(d.followers))return null
  if(!text(d.profile,12,300)||!/^https:\/\/([a-z0-9-]+\.)*(instagram|tiktok)\.com\/.+/.test(d.profile)||/[\s<>"]/.test(d.profile))return null
  const stops=Array.isArray(d.stops)?[...new Set(d.stops)]:[]
  if(!stops.length||stops.some(s=>!Object.hasOwn(cities,s)))return null
  if(d.minor&&(!mailOk(d.parent)||d.parent.trim().toLowerCase()===d.email.trim().toLowerCase()))return null
  let stats=null
  if(flow){
    if(stops.length<2||!whole(d.views)||(d.followers<5000&&d.views<10000))return null
    if(typeof d.stats!=='string'||d.stats.length>930000||!/^\/9j\/[A-Za-z0-9+/]+=*$/.test(d.stats))return null
    stats=d.stats
  }else if(d.followers<1000)return null
  return {level:d.level,language:d.language,name:d.name.trim().replace(/\s+/g,' '),email:d.email.trim().toLowerCase(),country:d.country.trim(),discipline:d.discipline,profile:d.profile,followers:d.followers,views:flow?d.views:null,stops,idea:d.idea.trim(),minor:d.minor,parent:d.minor?d.parent.trim().toLowerCase():null,stats}
}
async function save(a){
  const {EFS_ALERTS_URL:url,EFS_ALERTS_KEY:key,EFS_ALERTS_WRITE:proof}=process.env
  if(!url||!key||!proof||new URL(url).origin!=='https://htlkxbkxfjxxoyeymzte.supabase.co')throw Error('configuration')
  const r=await fetch(new URL(url).origin+'/rest/v1/rpc/efs_family_apply_2027',{method:'POST',redirect:'error',signal:AbortSignal.timeout(12000),headers:{'Content-Type':'application/json',apikey:key,'x-efs-enroll':proof},body:JSON.stringify({p:{...a,environment:process.env.VERCEL_ENV==='production'?'production':'preview'}})})
  if(!r.ok)throw Error('database '+r.status)
  return r.json()
}
const letters={
en:n=>['We’ve got your EFS application',`Hi,\n\nThanks for applying for EFS ${n}. We read every application and we’ll write back to you by email.\n\nIf you didn’t send this application, just reply to this message and we’ll delete it.\n\nEuropean Freestyle Series\nhttps://freestyleseries.com`],
pl:n=>['Mamy Twoje zgłoszenie do EFS',`Cześć,\n\ndzięki za zgłoszenie do EFS ${n}. Czytamy każde i odpiszemy Ci mailem.\n\nJeśli to nie Ty wysłałeś lub wysłałaś to zgłoszenie, odpisz na tę wiadomość, a je usuniemy.\n\nEuropean Freestyle Series\nhttps://freestyleseries.com`],
de:n=>['Deine EFS-Bewerbung ist da',`Hi,\n\ndanke für deine Bewerbung für EFS ${n}. Wir lesen jede und antworten dir per E-Mail.\n\nWenn du diese Bewerbung nicht geschickt hast, antworte einfach auf diese Nachricht und wir löschen sie.\n\nEuropean Freestyle Series\nhttps://freestyleseries.com`]}
async function mail(body){
  const r=await fetch('https://api.resend.com/emails',{method:'POST',redirect:'error',signal:AbortSignal.timeout(10000),headers:{'Content-Type':'application/json',Authorization:'Bearer '+process.env.EFS_RESEND_API_KEY},body:JSON.stringify({from:'European Freestyle Series <efs@urbansportsfoundation.org>',...body})})
  if(!r.ok)console.error('EFS family mail',r.status)
}
function tell(a,first){
  const level=a.level==='flow'?'Flow':'Family',jobs=[]
  const lines=['Poziom: EFS '+level,'Imię i nazwisko: '+a.name,'E-mail: '+a.email,'Kraj: '+a.country,'Dyscyplina: '+(a.discipline==='bmx'?'BMX':'hulajnoga'),'Profil: '+a.profile,'Obserwujący: '+a.followers]
  if(a.views!==null)lines.push('Typowa rolka: '+a.views+' wyświetleń')
  lines.push('Przystanki: '+a.stops.map(s=>cities[s]).join(', '),'Pomysł: '+a.idea,'Wiek: '+(a.minor?'poniżej 18 lat, rodzic: '+a.parent:'18+'))
  if(!first)lines.push('Uwaga: z tego adresu było już wcześniejsze zgłoszenie.')
  lines.push('','Przyjmij lub odrzuć: https://freestyleseries.com/panel')
  jobs.push(mail({to:['pjaworski@urbansports.foundation'],reply_to:a.email,subject:'Nowe zgłoszenie EFS '+level+': '+a.name,text:lines.join('\n'),...(a.stats?{attachments:[{filename:'statystyki.jpg',content:a.stats}]}:{})}))
  if(first){const [subject,body]=letters[a.language](level);jobs.push(mail({to:[a.email],reply_to:'kontakt@fsm.org.pl',subject,text:body}))}
  return Promise.allSettled(jobs)
}
module.exports=async function family(req,res){
  const send=s=>{res.setHeader('Cache-Control','private, no-store');res.setHeader('Content-Type','application/json; charset=utf-8');res.statusCode=s;res.end(JSON.stringify({accepted:s===200}))}
  if(req.method!=='POST'){res.setHeader('Allow','POST');return send(405)}
  if(req.headers['sec-fetch-site']==='cross-site')return send(403)
  if(req.headers.origin&&req.headers.origin!=='https://'+req.headers.host)return send(403)
  if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return send(415)
  if(Number(req.headers['content-length']||0)>1000000)return send(413)
  if(tooMany(req)){res.setHeader('Retry-After','60');return send(429)}
  let d
  try{d=req.body;if(Buffer.isBuffer(d))d=d.toString('utf8');if(typeof d==='string')d=JSON.parse(d)}catch{return send(400)}
  if(d&&d.website)return send(200)
  const a=clean(d)
  if(!a)return send(422)
  try{
    const result=await save(a)
    if(result==='limit')return send(429)
    if(process.env.VERCEL_ENV==='production'&&process.env.EFS_RESEND_API_KEY)waitUntil(tell(a,result==='first'))
    return send(200)
  }catch(e){console.error('EFS family',e.message);return send(503)}
}
module.exports.clean=clean
