'use strict'
// Rules of the EFS Family programme. Posts 1 and 2 count once; 3 and 4 belong to a stop.
const stops={warsaw:{name:{en:'Warsaw',pl:'Warszawa',de:'Warschau'},start:'2027-05-21',end:'2027-05-23'},bremen:{name:{en:'Bremen',pl:'Brema',de:'Bremen'},start:'2027-07-09',end:'2027-07-11'},poznan:{name:{en:'Poznań',pl:'Poznań',de:'Poznań'},start:'2027-07-23',end:'2027-07-25'},bern:{name:{en:'Bern',pl:'Berno',de:'Bern'},start:'2027-08-13',end:'2027-08-15'}}
const plus=(day,n)=>{const d=new Date(day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)}
const dayOf=v=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Warsaw'}).format(new Date(v))
function track(member,posts,now=new Date()){
  const today=dayOf(now),order=Object.keys(stops).filter(s=>member.stops.includes(s))
  const find=(step,stop)=>posts.find(p=>p.step===step&&(step<3||p.stop===stop))
  const counts=(step,stop)=>find(step,stop)?.status==='counts'
  const ahead=order.find(s=>{
    const c=stops[s]
    if(counts(4,s))return false
    if(counts(3,s))return today<=plus(c.end,10)
    if(find(3,s)?.status==='checking'||find(3,s)?.status==='fix')return today<=c.start
    return today<=plus(c.start,-7)
  })
  const stop=ahead||[...order].reverse().find(s=>counts(3,s))||order[order.length-1],c=stops[stop]
  const done=[1,2,3,4].map(n=>counts(n,stop)),count=done.filter(Boolean).length
  const step=ahead?[1,2,3,4].find(n=>!done[n-1])||null:null
  const current=step?find(step,stop):null
  const earlier=posts.filter(p=>p.step>0&&p.step<4&&p!==current).map(p=>dayOf(p.added_at)).sort().pop()
  const gap=member.level==='flow'?7:14
  let from=null,until=null
  if(step===4){from=c.start;until=plus(c.end,10)}
  else if(step){until=plus(c.start,-7);if(earlier&&!current)from=plus(earlier,gap)}
  const month=today.slice(0,7)
  return {today,stop,start:c.start,end:c.end,finished:!ahead,done,count,step,
    state:!step?'finished':current?.status==='checking'?'checking':from&&from>today?'wait':'open',
    note:current?.status==='fix'?current.note||'':null,fix:current?.status==='fix',url:current?.url||'',from,until,
    entry:posts.some(p=>p.step===2&&p.status==='counts')?member.entry_code:null,
    merch:posts.some(p=>p.step===3&&p.status==='counts'),
    month:posts.filter(p=>dayOf(p.added_at).startsWith(month)&&p.status!=='fix').length}
}
function link(v){
  if(typeof v!=='string'||v.length>400)return ''
  v=v.trim();if(!/^https?:\/\//i.test(v))v='https://'+v
  try{const u=new URL(v);return /(^|\.)(instagram|tiktok)\.com$/i.test(u.hostname)&&/^\/.{3,}/.test(u.pathname)?('https://'+u.hostname+u.pathname).slice(0,300):''}catch{return ''}
}
module.exports={stops,track,link,plus}
