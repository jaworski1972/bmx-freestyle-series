(function(){
'use strict'
var label={en:'Join the Family',pl:'Dołącz do Family',de:'Zur Family'}
var css=document.createElement('style')
css.textContent='.join{border:1px solid var(--a);color:var(--a);border-radius:8px;padding:0 16px;letter-spacing:-.02em;white-space:nowrap}@media(hover:hover){.join:hover{background:var(--a);color:#05121a}}@media(max-width:760px){nav:has(.join){gap:10px}.join{padding:0 10px;font-size:.8125rem}nav:has(.join) .social{width:32px}nav:has(.join) .divide{display:none}}'
document.head.appendChild(css)
function put(){
  var nav=document.querySelector('header nav'),social=nav&&nav.querySelector('.social');if(!social)return
  var a=nav.querySelector('.join'),l=label[document.documentElement.lang]?document.documentElement.lang:'en'
  if(!a){a=document.createElement('a');a.className='join';nav.insertBefore(a,social)}
  if(a.textContent!==label[l]){a.textContent=label[l];a.href='/family?lang='+l}
}
function start(){put();new MutationObserver(put).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['lang']})}
if(document.readyState==='complete')setTimeout(start,150);else addEventListener('load',function(){setTimeout(start,150)})
})()
