'use strict'
// Public data of riders' professional Instagram accounts, read with the series' own account (Business Discovery).
// Riders don't log in to anything. Without EFS_IG_TOKEN and EFS_IG_USER everything here stays off.
const on=()=>!!process.env.EFS_IG_TOKEN&&/^\d{5,25}$/.test(process.env.EFS_IG_USER||'')
function user(profile){
  try{const u=new URL(/^https?:\/\//i.test(profile)?profile:'https://'+profile);if(!/(^|\.)instagram\.com$/i.test(u.hostname))return ''
    const n=u.pathname.split('/')[1]||'';return /^[\w.]{1,30}$/.test(n)&&!/^(p|reel|reels|stories|explore|tv)$/i.test(n)?n.toLowerCase():''}catch{return ''}
}
// The part of a link that names one post, the same for /p/, /reel/ and /name/p/ links.
const code=v=>/\/(?:p|reel|reels|tv)\/([\w-]{5,})/.exec(String(v||''))?.[1]||''
const kept=new Map()
// -> {state:'ok',user,followers,posts} | {state:'none'} (private, personal or wrong name) | {state:'error'}
async function look(name){
  const old=kept.get(name);if(old&&old.end>Date.now())return old.data
  const url=new URL('https://graph.facebook.com/v26.0/'+process.env.EFS_IG_USER)
  url.searchParams.set('fields',`business_discovery.username(${name}){username,followers_count,media.limit(30){permalink,caption,timestamp,media_product_type,like_count,comments_count,view_count}}`)
  let data
  try{
    const r=await fetch(url,{headers:{Authorization:'Bearer '+process.env.EFS_IG_TOKEN},redirect:'error',signal:AbortSignal.timeout(8000)}),j=await r.json(),b=j.business_discovery
    if(b)data={state:'ok',user:b.username,followers:b.followers_count??null,posts:(b.media?.data||[]).filter(m=>code(m.permalink)).map(m=>({url:m.permalink,caption:String(m.caption||''),at:m.timestamp,reel:m.media_product_type==='REELS',likes:m.like_count??null,comments:m.comments_count??null,views:m.view_count??null}))}
    else{const e=j.error||{};data={state:e.error_subcode===2207013||e.code===110?'none':'error'};if(data.state==='error')console.error('EFS Instagram',r.status,e.code,e.error_subcode)}
  }catch(e){console.error('EFS Instagram',e.name);data={state:'error'}}
  if(data.state!=='error'){if(kept.size>500)kept.clear();kept.set(name,{data,end:Date.now()+180000})}
  return data
}
module.exports={on,user,code,look}
