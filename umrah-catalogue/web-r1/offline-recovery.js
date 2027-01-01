/* Public catalogue only: optional recovery worker, not an application cache. */
(()=>{'use strict';
 const ROOT='/umrah-catalogue/web-r1/',SCRIPT=ROOT+'offline-recovery-sw.js?site=release235';
 if(!window.isSecureContext||!('serviceWorker'in navigator)||/(?:SafirLiveApp\/|(?:^|[;\s(])wv(?:[;\s)]|$))/i.test(navigator.userAgent||'')||window.top!==window.self||![ROOT,ROOT+'index.html'].includes(location.pathname))return;
 async function start(){
  try{
   // Do not replace or configure an existing broader/different worker.
   const existing=(await navigator.serviceWorker.getRegistrations()).find(r=>location.href.startsWith(r.scope));
   if(existing&&!([existing.installing,existing.waiting,existing.active].filter(Boolean).every(w=>w.scriptURL===new URL(SCRIPT,location.origin).href)))return;
   if(existing){await existing.update();return;}
   await navigator.serviceWorker.register(SCRIPT,{scope:ROOT,updateViaCache:'none'});
  }catch(_){/* Unsupported browsers and install failures leave online browsing unchanged. */}
 }
 function schedule(){if('requestIdleCallback'in window)requestIdleCallback(start,{timeout:1500});else setTimeout(start,0)}
 if(document.readyState==='complete')schedule();else window.addEventListener('load',schedule,{once:true});
})();
