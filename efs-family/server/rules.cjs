'use strict'
// Rules of the EFS Family programme.
const stops={warsaw:{name:{en:'Warsaw',pl:'Warszawa',de:'Warschau'},start:'2027-05-21',end:'2027-05-23'},bremen:{name:{en:'Bremen',pl:'Brema',de:'Bremen'},start:'2027-07-09',end:'2027-07-11'},poznan:{name:{en:'Poznań',pl:'Poznań',de:'Poznań'},start:'2027-07-23',end:'2027-07-25'},bern:{name:{en:'Bern',pl:'Berno',de:'Bern'},start:'2027-08-13',end:'2027-08-15'}}
const plus=(day,n)=>{const d=new Date(day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)}
const dayOf=v=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Warsaw'}).format(new Date(v))
// Posts count once a season. Stories (6) belong to a stop.
const plans={family:[1,2,3,4,5,6],flow:[1,2,3,6]},entryStep={family:5,flow:2},merchStep=3,gap=7
function track(member,posts,now=new Date()){
  const today=dayOf(now),level=member.level==='flow'?'flow':'family',plan=plans[level],before=plan.filter(n=>n<6)
  const order=Object.keys(stops).filter(s=>member.stops.includes(s))
  const find=(step,stop)=>posts.find(p=>p.step===step&&(step<6||p.stop===stop))
  const counts=(step,stop)=>find(step,stop)?.status==='counts'
  const left=before.filter(n=>!counts(n)),current0=left.length?find(left[0]):null
  const last=posts.filter(p=>before.includes(p.step)&&p!==current0).map(p=>dayOf(p.added_at)).sort().pop()
  const soonest=last&&plus(last,gap)>today?plus(last,gap):today,next=current0?dayOf(current0.added_at):soonest
  const fits=s=>{
    const c=stops[s]
    if(!left.length)return !counts(6,s)&&today<=plus(c.end,10)
    return today<=c.start&&plus(next,gap*(left.length-1))<=plus(c.start,-7)
  }
  // Too late for every chosen stop: aim at the next one on the tour.
  const ahead=order.find(fits)||(left.length?Object.keys(stops).find(s=>fits(s)&&!(s==='poznan'&&member.discipline==='scooter')):undefined)
  const stop=ahead||[...order].reverse().find(s=>counts(6,s))||order[order.length-1],c=stops[stop]
  const done=plan.map(n=>counts(n,stop)),step=ahead?(left[0]||6):null,current=step?find(step,stop):null
  let from=null,until=null
  if(step===6){from=c.start;until=plus(c.end,10)}
  else if(step){until=plus(c.start,-7-gap*(left.length-1));if(last&&!current)from=plus(last,gap)}
  const month=today.slice(0,7)
  return {today,stop,start:c.start,end:c.end,plan,finished:!ahead,done,count:done.filter(Boolean).length,step,
    toEntry:before.filter(n=>n<=entryStep[level]&&!counts(n)).length,
    state:!step?'finished':current?.status==='checking'?'checking':from&&from>today?'wait':'open',
    note:current?.status==='fix'?current.note||'':null,fix:current?.status==='fix',url:current?.url||'',from,until,
    entry:member.entry_code||null,merch:counts(merchStep),
    month:posts.filter(p=>dayOf(p.added_at).startsWith(month)&&p.status!=='fix').length}
}
function link(v){
  if(typeof v!=='string'||v.length>400)return ''
  v=v.trim();if(!/^https?:\/\//i.test(v))v='https://'+v
  try{const u=new URL(v);const ok=/(^|\.)instagram\.com$/i.test(u.hostname)?/^\/([\w.]+\/)?(p|reel|reels|tv|share|stories|s)\/.{3,}/i.test(u.pathname):/^v[mt]\.tiktok\.com$/i.test(u.hostname)?/^\/.{3,}/.test(u.pathname):/(^|\.)tiktok\.com$/i.test(u.hostname)&&/^\/(@[\w.]+\/(video|photo)\/\d+|t\/.{3,})/i.test(u.pathname)
    return ok?('https://'+u.hostname+u.pathname).slice(0,300):''}catch{return ''}
}
module.exports={stops,track,link,plus,entryStep,merchStep}
