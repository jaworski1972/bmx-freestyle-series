'use strict'
// Season statistics: a nightly run stores public numbers from Instagram, everything shown is added up from those rows.
const ig=require('./instagram.cjs')
const {stops}=require('./rules.cjs')
const scopes=['all',...Object.keys(stops)]
const day=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10)
async function graph(path,params){
  const u=new URL('https://graph.facebook.com/v26.0/'+process.env.EFS_IG_USER+path);for(const k in params)u.searchParams.set(k,params[k])
  const r=await fetch(u,{headers:{Authorization:'Bearer '+process.env.EFS_IG_TOKEN},redirect:'error',signal:AbortSignal.timeout(8000)}),j=await r.json()
  if(!r.ok||j.error){console.error('EFS statistics',path||'/',params.metric||'',r.status,j.error?.code,j.error?.error_subcode,String(j.error?.message||'').slice(0,160));return null}
  return j
}
const total=async(metric,since,until)=>{const j=await graph('/insights',{metric,period:'day',metric_type:'total_value',since,until}),v=j?.data?.[0]?.total_value?.value;return Number.isInteger(v)?v:null}
async function pool(list,n,run){const q=[...list];await Promise.all(Array.from({length:n},async()=>{while(q.length)await run(q.shift())}))}
// The series' own account: followers now, views day by day, and accounts reached since the start of the month.
async function own(known){
  const out=[],have=new Set(known),me=await graph('',{fields:'followers_count'}).catch(()=>null)
  if(Number.isInteger(me?.followers_count))out.push({followers:me.followers_count})
  const at=d=>Date.parse(d+'T00:00:00Z')/1000
  // Instagram can be up to 48 hours late, so the last three days are always asked for again.
  const days=Array.from({length:28},(_,i)=>day(-1-i)).filter((d,i)=>d>='2027-01-01'&&(i<3||!have.has(d)))
  await pool(days,4,async d=>{const views=await total('views',at(d),at(d)+86400).catch(()=>null);if(views!==null)out.push({day:d,views})})
  const last=day(-1),first=last.slice(0,8)+'01',reach=await total('reach',Math.max(at(first),at(last)-29*86400),at(last)+86400).catch(()=>null)
  if(reach!==null)out.push({day:last,reach})
  // One row per day, or the database would meet the same day twice.
  const rows={};out.forEach(r=>{const k=r.day||'';rows[k]={...rows[k],...r}});return Object.values(rows)
}
async function collect(rpc,due){
  if(!ig.on())return {ok:false}
  const t=await rpc({action:'targets'}),members=[],posts=[];if(due&&t.done)return {ok:true,done:true}
  await pool(t.members.filter(m=>ig.user(m.profile)),4,async m=>{
    const account=ig.user(m.profile),a=await ig.look(account);if(a.state!=='ok')return
    if(Number.isInteger(a.followers))members.push({id:m.id,account,followers:a.followers})
    for(const p of m.posts){const c=ig.code(p.url),x=c&&a.posts.find(y=>ig.code(y.url)===c);if(x)posts.push({id:p.id,likes:x.likes,comments:x.comments,views:x.views})}
  })
  const series=await own(t.days)
  await rpc({action:'store',members,posts,series})
  return {ok:true,members:members.length,posts:posts.length,series:series.length}
}
const add=(list,k)=>list.reduce((n,p)=>n+(p[k]||0),0)
function rider(m,scope='all'){
  const account=ig.user(m.profile),days=m.days.filter(d=>account&&d[2]===account),first=days[0],last=days[days.length-1]
  const posts=m.posts.filter(p=>p.step!==6||scope==='all'||p.stop===scope)
  return {measured:!!last,followers:last?last[1]:m.typed??null,start:first?first[1]:null,since:first?first[0]:null,days,posts,likes:add(posts,'likes'),comments:add(posts,'comments'),views:add(posts,'views')}
}
// Totals only. This is all that a shared report ever receives: no names, no accounts, no links.
function sum(data,scope){
  const people=data.members.filter(m=>scope==='all'||m.stops.includes(scope)),all=people.map(m=>rider(m,scope)),posts=all.flatMap(r=>r.posts),months={}
  const month=k=>months[k]=months[k]||{month:k,posts:0,likes:0,comments:0,views:0}
  posts.forEach(p=>{const m=month(p.added_at.slice(0,7));m.posts++;m.likes+=p.likes||0;m.comments+=p.comments||0;m.views+=p.views||0})
  const series={};data.series.forEach(([d,followers,views,reach])=>{const k=d.slice(0,7),s=series[k]=series[k]||{month:k,followers:null,views:null,reach:null};if(followers!==null)s.followers=followers;if(views!==null)s.views=(s.views||0)+views;if(reach!==null)s.reach=reach})
  const grown=all.filter(r=>r.measured)
  return {scope,asOf:[...data.series.filter(s=>s[1]!==null).map(s=>s[0]),...all.flatMap(r=>r.days.map(d=>d[0]))].sort().pop()||null,
    riders:people.length,
    followers:add(all,'followers'),measured:grown.length,growth:grown.reduce((n,r)=>n+r.followers-r.start,0),
    posts:posts.length,likes:add(posts,'likes'),comments:add(posts,'comments'),views:add(posts,'views'),
    months:Object.values(months).sort((a,b)=>a.month<b.month?-1:1),series:Object.values(series).sort((a,b)=>a.month<b.month?-1:1)}
}
const full=data=>({sums:Object.fromEntries(scopes.map(s=>[s,sum(data,s)])),reports:data.reports||[],riders:data.members.map(m=>{const r=rider(m);return {name:m.name,level:m.level,profile:m.profile,stops:m.stops,measured:r.measured,followers:r.followers,start:r.start,since:r.since,posts:r.posts.length,likes:r.likes,comments:r.comments,views:r.views}})})
const mine=data=>{const r=rider(data.members[0]);return {measured:r.measured,followers:r.followers,start:r.start,since:r.since,posts:r.posts.length,likes:r.likes,comments:r.comments,views:r.views}}
module.exports={collect,sum,full,mine,scopes}
