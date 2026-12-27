'use strict';
(()=>{const fixed={programs:()=>goProgramsWebR2(),companies:()=>go('national46'),compare:()=>go('compare'),favorites:()=>go('fav'),tools:()=>openPortal47()};
 const mark=()=>{if(typeof active==='undefined')return; const selected=['companies','firm','national46','nationalCompany46'].includes(active)?'companies':active==='home'?'home':'';document.querySelectorAll('[data-section37]').forEach(e=>{const yes=e.dataset.section37===selected;if(yes)e.setAttribute('aria-current','page');else e.removeAttribute('aria-current')})};
 let once=false;function start(){if(document.documentElement.hasAttribute('data-start29')||document.getElementById('portalBootR27')||typeof go!=='function'){return false}if(!once){once=true;const section=new URLSearchParams(location.search).get('section');if(Object.prototype.hasOwnProperty.call(fixed,section))fixed[section]();mark();new MutationObserver(mark).observe(document.body,{attributes:true,attributeFilter:['data-view']})}return true}
 let count=0;function retry(){if(start()||++count>=80)return;setTimeout(retry,100)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',retry,{once:true});else retry();
})();
