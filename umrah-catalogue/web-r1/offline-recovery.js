/* Public catalogue only: optional recovery worker, not an application cache. */
(()=>{'use strict';
 const ROOT='/umrah-catalogue/web-r1/',SCRIPT=ROOT+'offline-recovery-sw.js?site=release237';
 if(!window.isSecureContext||!('serviceWorker'in navigator)||/(?:SafirLiveApp\/|(?:^|[;\s(])wv(?:[;\s)]|$))/i.test(navigator.userAgent||'')||window.top!==window.self||![ROOT,ROOT+'index.html'].includes(location.pathname))return;
 async function start(){
  try{
   // Only this recovery worker may migrate, at our exact canonical scope.
   // Never unregister workers, clear storage, or override another script.
   const scope=new URL(ROOT,location.origin).href,target=new URL(SCRIPT,location.origin).href;
   const regs=await navigator.serviceWorker.getRegistrations();
   const ownership=w=>{try{const u=new URL(w.scriptURL);return u.origin===location.origin&&u.pathname===ROOT+'offline-recovery-sw.js'&&/^\?site=release\d+$/.test(u.search)&&!u.hash}catch(_){return false}};
   const exact=regs.find(r=>r.scope===scope);
   if(exact){
    const workers=[exact.installing,exact.waiting,exact.active].filter(Boolean);
    if(!workers.length||!workers.every(ownership))return;
    if(workers.every(w=>w.scriptURL===target)){await exact.update();return;}
    // register with the new script URL updates only the existing registration at this scope.
    await navigator.serviceWorker.register(SCRIPT,{scope:ROOT,updateViaCache:'none'});return;
   }
   if(regs.some(r=>location.href.startsWith(r.scope)))return;
   await navigator.serviceWorker.register(SCRIPT,{scope:ROOT,updateViaCache:'none'});
  }catch(_){/* Unsupported browsers and install failures leave online browsing unchanged. */}
 }
 function schedule(){if('requestIdleCallback'in window)requestIdleCallback(start,{timeout:1500});else setTimeout(start,0)}
 if(document.readyState==='complete')schedule();else window.addEventListener('load',schedule,{once:true});
})();
