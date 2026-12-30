/* Optional always-available membership/download invitation; no data collection. */
(()=>{'use strict';
const D=document,ROOT='/umrah-catalogue/web-r1/',PORTAL='https://safir-accounts.web.app/?mode=customer',FOLD='safir-entry206-folded',FLAG='safir-account65-remember';
if(!location.pathname.startsWith(ROOT)||window.SafirEntryRail206)return;window.SafirEntryRail206=true;
const native=/SafirLiveApp\/|; wv\)|\bwv\b/i.test(navigator.userAgent||'');
const get=(k,session=false)=>{try{return (session?sessionStorage:localStorage).getItem(k)}catch(_){return null}};
let folded=get(FOLD)!=='0',rail,google,download,toggle,actions,queued=false;
const node=(t,c,txt)=>{const e=D.createElement(t);if(c)e.className=c;if(txt)e.textContent=txt;return e};
function localAccount(){try{const state=window.SafirEntryState206?.();if(state==='account'||state==='pending')return true;if(state==='guest')return false}catch(_){}return get(FLAG)==='1'||get(FLAG,true)==='1'}
function blocker(){return [...D.querySelectorAll('#location52Consent.loc201Welcome,dialog[open],[aria-modal="true"]:not([hidden]),.services200Dialog[open]')].some(e=>e.getClientRects().length>0)}
function hidden(e,v){if(e.hidden!==v)e.hidden=v}
function render(){
 if(!rail)return;const account=localAccount(),dl=!native&&!location.pathname.endsWith('/services/download.html');
 hidden(google,account);hidden(download,!dl);hidden(rail,!dl&&account);const blocked=blocker()||rail.classList.contains('entry206Editing');rail.classList.toggle('entry206Blocked',blocked);rail.inert=blocked;if(blocked)rail.setAttribute('aria-hidden','true');else rail.removeAttribute('aria-hidden');
 actions.classList.toggle('entry206Folded',folded);
 toggle.setAttribute('aria-expanded',String(!folded));toggle.setAttribute('aria-label',folded?'إظهار خيارات الحساب والتطبيق':'طي خيارات الحساب والتطبيق');const icon=folded?'⌄':'⌃';if(toggle.textContent!==icon)toggle.textContent=icon;
}
function queue(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;render()})}
function mount(){
 if(D.getElementById('safirEntryRail206'))return;
 if(!D.querySelector('link[data-entry206]')){const l=node('link');l.rel='stylesheet';l.href=ROOT+'entry-rail206.css?v=207';l.dataset.entry206='1';D.head.append(l)}
 rail=node('aside','entry206Rail');rail.id='safirEntryRail206';rail.setAttribute('aria-label','انضم لسفير وحمّل التطبيق');
 actions=node('div','entry206Actions');actions.id='safirEntryActions206';
 google=node('a','entry206Link entry206Google');google.href=PORTAL;google.setAttribute('aria-label','سجّل مجانًا بحساب Google');google.append(node('span','entry206Mark','G'),node('span','entry206Text','سجّل بجوجل مجانًا'));
 google.addEventListener('click',e=>{
  // Web catalogue uses the real existing Firebase button; service/guide and
  // native visitors use the already-authorized account portal link.
  const b=D.querySelector('.personal63-top-actions button.account65-login');
  if(b&&!b.disabled&&window.SafirEntryState206?.()==='guest'){e.preventDefault();b.click()}
  else if(b?.disabled)e.preventDefault();
 });
 download=node('a','entry206Link entry206Download');download.href=ROOT+'services/download.html';download.setAttribute('aria-label','حمّل تطبيق سفير');download.append(node('span','entry206Mark','↓'),node('span','entry206Text','حمّل تطبيق سفير'));
 actions.append(google,download);
 toggle=node('button','entry206Toggle','⌄');toggle.type='button';toggle.setAttribute('aria-controls',actions.id);toggle.addEventListener('click',()=>{folded=!folded;try{localStorage.setItem(FOLD,folded?'1':'0')}catch(_){}render()});
 rail.append(toggle,actions);
 // A normal-flow dock reserves its own space. It never floats over buttons, forms,
 // cards, the store cart, or comments, at any viewport, zoom or scroll position.
 const header=D.querySelector('.webHeaderR2,.serviceHeader37,.hotelHeader95,header');
 if(header?.parentElement)header.after(rail);else D.body.prepend(rail);
 render();
 const m=new MutationObserver(queue);m.observe(D.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open','aria-modal','hidden','data-view']});
 addEventListener('storage',queue);addEventListener('pageshow',queue);addEventListener('safir-entry-state206',queue);
 // Avoid a fixed rail covering form input while mobile keyboard is open.
 D.addEventListener('focusin',e=>{if(e.target.matches?.('input:not([type=button]):not([type=checkbox]):not([type=radio]),textarea,select')&&!rail.contains(e.target)){rail.classList.add('entry206Editing');render()}});
 D.addEventListener('focusout',()=>{setTimeout(()=>{if(!D.activeElement?.matches('input,textarea,select')){rail.classList.remove('entry206Editing');render()}},50)});
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
/* R206 independent customer notification header, same-origin static assets. */
;(()=>{const d=document,ROOT='/umrah-catalogue/web-r1/';if(!location.pathname.startsWith(ROOT)||d.querySelector('script[data-safir-bell206]'))return;const s=d.createElement('script');s.src=ROOT+'customer-bell206.js?v=207';s.dataset.safirBell206='1';s.defer=true;d.head.append(s)})();
