'use strict';
(()=>{const fixed={programs:()=>goProgramsWebR2(),companies:()=>go('national46'),compare:()=>go('compare'),favorites:()=>go('fav'),tools:()=>openPortal47()};
 const mark=()=>{if(typeof active==='undefined')return; const selected=['companies','firm','national46','nationalCompany46'].includes(active)?'companies':active==='home'?'home':'';document.querySelectorAll('[data-section37]').forEach(e=>{const yes=e.dataset.section37===selected;if(yes)e.setAttribute('aria-current','page');else e.removeAttribute('aria-current')})};
 const tripId=()=>new URLSearchParams(location.search).get('trip');
 function canonicalRoute49(){
  try{const u=new URL(location.href),o=active==='details'?activeBooking112(detail):null;
   if(active==='details'&&!o)return; // retain the missing-trip URL, not a different trip
   if(o){u.searchParams.set('trip',o.id);u.searchParams.delete('section')}
   else if(u.searchParams.has('trip'))u.searchParams.delete('trip');else return;
   if(u.href!==location.href)history.replaceState(history.state,'',u.href);
  }catch(_){}
 }
 let once=false;function start(){if(document.documentElement.hasAttribute('data-start29')||document.getElementById('portalBootR27')||typeof go!=='function'){return false}if(!once){once=true;const p=new URLSearchParams(location.search),section=p.get('section');if(p.has('trip')){const id=tripId();if(p.getAll('trip').length===1&&/^[A-Za-z0-9_-]{1,120}$/.test(id||'')&&activeBooking112(id))go('details',id);else go('details','')}else if(Object.prototype.hasOwnProperty.call(fixed,section))fixed[section]();mark();canonicalRoute49();new MutationObserver(()=>{mark();canonicalRoute49()}).observe(document.body,{attributes:true,attributeFilter:['data-view']})}return true}
 let count=0;function retry(){if(start()||++count>=80)return;setTimeout(retry,100)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',retry,{once:true});else retry();
})();
