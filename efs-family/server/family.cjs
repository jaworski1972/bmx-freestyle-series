'use strict'
const crypto=require('node:crypto')
const {send:post,write}=require('./mail.cjs')
const ig=require('./instagram.cjs')
const hits=new Map()
const mailOk=v=>typeof v==='string'&&v.length<=254&&/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)
const text=(v,min,max)=>typeof v==='string'&&v.trim().length>=min&&v.trim().length<=max
const whole=v=>Number.isInteger(v)&&v>=0&&v<=1e9
const sizes=['128','140','152','164','XS','S','M','L','XL','XXL']
const cities=['warsaw','bremen','poznan','bern']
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
  if(!['en','pl','de'].includes(d.language)||!['bmx','scooter'].includes(d.discipline)||d.consent!==true||!sizes.includes(d.size)||typeof d.minor!=='boolean')return null
  if(!text(d.name,2,120)||/[\/@:<>\d]|www\.|\.(com|net|org|pl|de|io|co|xyz|ru|info)\b/i.test(d.name)||!text(d.country,2,80)||!mailOk(d.email)||!whole(d.followers))return null
  if(!text(d.profile,12,300)||!/^https:\/\/([a-z0-9-]+\.)*(instagram|tiktok)\.com\/.+/.test(d.profile)||/[\s<>"]/.test(d.profile))return null
  const stops=Array.isArray(d.stops)?[...new Set(d.stops)]:[]
  if(!stops.length||stops.some(s=>!cities.includes(s)))return null
  if(d.minor&&(!mailOk(d.parent)||d.parent.trim().toLowerCase()===d.email.trim().toLowerCase()))return null
  let stats=null
  if(flow){
    if(stops.length<2||!text(d.idea,1,600)||!whole(d.views)||(d.followers<5000&&d.views<10000))return null
    if(typeof d.stats!=='string'||d.stats.length>930000||!/^\/9j\/[A-Za-z0-9+/]+=*$/.test(d.stats))return null
    stats=d.stats
  }else if(d.followers<1000)return null
  return {level:d.level,language:d.language,name:d.name.trim().replace(/\s+/g,' '),email:d.email.trim().toLowerCase(),country:d.country.trim(),discipline:d.discipline,size:d.size,profile:d.profile,followers:d.followers,views:flow?d.views:null,stops,idea:flow?d.idea.trim():null,minor:d.minor,parent:d.minor?d.parent.trim().toLowerCase():null,stats}
}
async function save(a,hash){
  const {EFS_ALERTS_URL:url,EFS_ALERTS_KEY:key,EFS_ALERTS_WRITE:proof}=process.env
  if(!url||!key||!proof||new URL(url).origin!=='https://htlkxbkxfjxxoyeymzte.supabase.co')throw Error('configuration')
  const r=await fetch(new URL(url).origin+'/rest/v1/rpc/efs_family_apply_2027',{method:'POST',redirect:'error',signal:AbortSignal.timeout(12000),headers:{'Content-Type':'application/json',apikey:key,'x-efs-enroll':proof},body:JSON.stringify({p:{...a,hash,environment:process.env.VERCEL_ENV==='production'?'production':'preview'}})})
  if(!r.ok)throw Error('database '+r.status)
  return r.json()
}
module.exports=async function family(req,res){
  const send=(s,more)=>{res.setHeader('Cache-Control','private, no-store');res.setHeader('Content-Type','application/json; charset=utf-8');res.statusCode=s;res.end(JSON.stringify({accepted:s===200,...more}))}
  if(req.method!=='POST'){res.setHeader('Allow','POST');return send(405)}
  if(req.headers['sec-fetch-site']==='cross-site')return send(403)
  if(req.headers.origin&&req.headers.origin!=='https://'+req.headers.host)return send(403)
  if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return send(415)
  if(Number(req.headers['content-length']||0)>1000000)return send(413)
  if(tooMany(req)){res.setHeader('Retry-After','60');return send(429)}
  let d
  try{d=req.body;if(Buffer.isBuffer(d))d=d.toString('utf8');if(typeof d==='string')d=JSON.parse(d)}catch{return send(400)}
  if(d&&d.website)return send(200)
  // For Instagram creator and business accounts the real follower count replaces the typed one.
  const name=ig.on()&&d&&typeof d.profile==='string'&&d.profile.length<=300&&ig.user(d.profile);let real=null
  if(name){const p=await ig.look(name);if(p.state==='ok'&&Number.isInteger(p.followers))d.followers=real=p.followers}
  const a=clean(d)
  if(!a)return send(422,real===null?{}:{followers:real})
  try{
    const t=crypto.randomBytes(32).toString('base64url')
    if(await save(a,crypto.createHash('sha256').update(t).digest('hex'))==='limit')return send(429)
    // Nobody is in until they confirm, so a failed email must show up in the form.
    if(!await post({to:[a.email],reply_to:'kontakt@fsm.org.pl',...write('confirm',a.language,a.name,'https://freestyleseries.com/panel?lang='+a.language+'#c='+t,a.level==='flow'?'Flow':'Family')}))return send(503)
    return send(200)
  }catch(e){console.error('EFS family',e.message);return send(503)}
}
module.exports.clean=clean
