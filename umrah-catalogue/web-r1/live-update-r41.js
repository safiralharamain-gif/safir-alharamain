/* Public website revision watcher. Same origin only, no customer data or privileged bridge. */
'use strict';
(()=>{
 const ROOT='/umrah-catalogue/web-r1/',KEY='safir-public-reload-r41',PERIOD=30000,SERVICE_RECHECK=120000;
 if(location.pathname.indexOf(ROOT)!==0||window.safirRevisionWatch50)return;window.safirRevisionWatch50=true;
 let probeController=null;let current='',pending='',pendingBuild=0,running=false,changing=false,preparing=false,lastAttempt=0,lastInteraction=Date.now(),formDirty=false;const dirtyNodes=new Set();const build=Number(document.querySelector('meta[name=safir-site-build]')?.content||0);
 const isDocument=location.pathname.startsWith(ROOT+'services/')||location.pathname.startsWith(ROOT+'hotels/');let serviceProbeAt=0,serviceProbeRevision='';
 const isMain=()=>typeof active==='string'&&typeof go==='function'&&typeof data==='function';
 const routes=new Set(['home','companies','fav','compare','details','firm','national46','nationalCompany46','sharedCatalog79','liveResults82']);
 const bounded=(s,n=120)=>typeof s==='string'?s.slice(0,n):'';
 const number=(x,a,b)=>Number.isFinite(x)?Math.max(a,Math.min(b,Math.round(x))):a;
 const edit=()=>!!document.activeElement?.matches('input,textarea,select,[contenteditable=true]');
 const modal=()=>[...document.querySelectorAll('[aria-modal=true],dialog[open]')].some(e=>!e.hidden&&e.getClientRects().length);
 const interact=()=>{lastInteraction=Date.now()};
 for(const event of ['pointerdown','keydown','touchstart','wheel'])document.addEventListener(event,interact,{capture:true,passive:true});
 // Do not replace a pressed control before its click/keyboard activation is delivered.
 // Data and revision checks continue running; only DOM replacement waits for the gesture.
 const heldPointers=new Set();let activateUntil=0;
 const guardActivation=()=>{activateUntil=Date.now()+300};
 const beginActivation=e=>{heldPointers.add(e.pointerId);guardActivation()};
 const endActivation=e=>{heldPointers.delete(e.pointerId);guardActivation()};
 const resetActivation=()=>{heldPointers.clear();guardActivation()};
 document.addEventListener('pointerdown',beginActivation,{capture:true,passive:true});
 window.addEventListener('pointerup',endActivation,{capture:true,passive:true});
 window.addEventListener('pointercancel',endActivation,{capture:true,passive:true});
 window.addEventListener('blur',resetActivation,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)resetActivation()});
 for(const event of ['keydown','keyup','click'])document.addEventListener(event,guardActivation,{capture:true,passive:true});
 const activating=()=>heldPointers.size>0||Date.now()<activateUntil;
 function recordInput(e){const t=e.target;if(t.closest('form[data-service]')||(isDocument&&t.closest('main form')))formDirty=true;else if((t.closest('#page')||(isDocument&&t.closest('main')))&&t.matches('input,textarea,select,[contenteditable=true]'))dirtyNodes.add(t)}
 document.addEventListener('input',recordInput,true);document.addEventListener('change',recordInput,true);
 document.addEventListener('reset',e=>{if(e.target.matches('form[data-service]')||(isDocument&&e.target.matches('main form')))formDirty=false;for(const t of dirtyNodes)if(e.target.contains(t))dirtyNodes.delete(t)},true);
 function preserved(t){if(!isMain())return !!(isDocument&&(t.id==='archive-search'||(t.matches('input:not([type=checkbox]):not([type=radio]),textarea')&&t.value==='')));if(t.matches('.shopSearch110 input')&&typeof q==='string')return t.value===q;
  if(typeof trip72States!=='undefined'&&active==='details'){const s=trip72States.get(detail);if(s){if(t.id==='trip72Room')return Number(t.value)===s.r;if(t.id==='trip72Adults')return Number(t.value)===s.a;if(t.id==='trip72Pay')return t.value===s.pay;const k=t.dataset.family81;if(k){if(t.getAttribute('aria-invalid')==='true')return false;if(k==='fifth')return t.checked===!!s.fifth;if(k==='c'||k==='i')return Number(t.value)===s[k];const j=Number(t.dataset.index81);return k==='cb'?t.value===s.cb?.[j]:((t.value===''?null:Number(t.value))===s[k]?.[j])}}}
  return false
 }
 function dirty(){for(const t of dirtyNodes)if(!t.isConnected||preserved(t))dirtyNodes.delete(t);return dirtyNodes.size>0}
 function editBusy(){return edit()||modal()||formDirty||dirty()||!!(typeof booking112!=='undefined'&&booking112)||!!document.querySelector('#v48Screen iframe,.anjumTourFrame166')||[...document.querySelectorAll('video,audio')].some(x=>!x.paused&&!x.ended)}
 window.safirEditBusy50=()=>activating()||editBusy();window.safirRevisionPending50=()=>!!pending&&pending!==current||!!window.SafirControl81&&!window.SafirControl81.fresh();
 function safe(manual=false){return !document.hidden&&!editBusy()&&(manual||!activating()&&Date.now()-lastInteraction>=2500)&&(!isMain()||routes.has(active))}
 function banner(){let b=document.getElementById('safirUpdatePending50');if(!pending||pending===current){b?.remove();return}
  if(!b){b=document.createElement('aside');b.id='safirUpdatePending50';b.className='notice';b.setAttribute('role','status');b.setAttribute('aria-live','polite');const msg=document.createElement('span'),btn=document.createElement('button');btn.type='button';btn.textContent='عرض التحديث الآن';btn.onclick=()=>apply(true);b.append(msg,btn);const target=document.getElementById('viewport')||document.querySelector('main')||document.body.firstElementChild;target?.before(b)}
  const ok=safe(true),txt=ok?'فيه تحديث جديد للبرامج. هنحدّث الصفحة ونحافظ على اختياراتك.':'فيه تحديث جديد. هنستنى لما تخلص الكتابة أو تقفل النافذة علشان ما نضيعش بياناتك. راجع السعر الحالي قبل المتابعة.';
  if(b.firstChild.textContent!==txt)b.firstChild.textContent=txt;b.lastChild.disabled=!ok
 }
 function checkpoint(v){
   const s={v,path:location.pathname,y:number(scrollY,0,1000000),z:number(document.getElementById('viewport')?.scrollTop||0,0,1000000),at:Date.now()};
   if(isMain()){
    const nav=window.safirCaptureReload121?.();if(nav)s.nav121=nav;
    Object.assign(s,{route:active,id:bounded(detail,128),firm:typeof chosenFirm==='string'?bounded(chosenFirm,160):'',q:bounded(q),chip:bounded(chip,40),payment154,room:number(room,0,2),limit:bounded(String(limit||''),12),area:bounded(area),airport:bounded(airport),region:bounded(region),sortMode:typeof sortMode==='string'?bounded(sortMode,40):'',shopPage:typeof shopPage110==='number'?number(shopPage110,1,20):1});
    if(typeof resultCostFilter82==='string')s.resultCost=resultCostFilter82;if(typeof priceDuration119==='number')s.priceDays=priceDuration119;if(active==='sharedCatalog79'&&typeof sharedCatalogSnapshot79==='function')s.shared=sharedCatalogSnapshot79();if(active==='liveResults82'&&typeof liveFilterSnapshot82==='function')s.live=liveFilterSnapshot82();if(typeof dateFrom==='string')s.dateFrom=bounded(dateFrom,20);if(typeof dateTo==='string')s.dateTo=bounded(dateTo,20);
    if(typeof durationMin!=='undefined')s.durationMin=bounded(String(durationMin||''),5);if(typeof durationMax!=='undefined')s.durationMax=bounded(String(durationMax||''),5);
    if(typeof searchCompany==='string')s.searchCompany=bounded(searchCompany,160);if(typeof national46Snapshot==='function')s.national46=national46Snapshot();
    if(typeof persons==='number')s.adults=number(persons,1,100);if(active==='details'&&typeof trip72States!=='undefined'&&trip72States.has(detail)){const x=trip72States.get(detail);s.trip72={r:x.r,a:x.a,pay:x.pay,quote:x.quote,fromLink:x.fromLink,c:x.c,i:x.i,ca:x.ca,cb:x.cb,ia:x.ia,fifth:x.fifth===true}}
   }else{const f=document.getElementById('archive-search');if(f)s.archive=bounded(f.value)}
   return s;
 }
 function restore(){
   let s;try{const raw=sessionStorage.getItem(KEY);if(!raw)return;sessionStorage.removeItem(KEY);s=JSON.parse(raw)}catch(_){return}
   if(!s||s.path!==location.pathname||Date.now()-s.at>120000||s.v!==new URL(location.href).searchParams.get('live'))return;
   if(isMain()&&routes.has(s.route)){
     window.safirPrepareReload121?.(s.nav121);
     q=bounded(s.q);setSeasonPayment154(bounded(s.chip,40)||'الكل',s.payment154);room=number(s.room,0,2);limit=bounded(s.limit,12);area=bounded(s.area);airport=bounded(s.airport);region=bounded(s.region);
     if(typeof sortMode==='string')sortMode=['default','price','date','duration','dayPrice','days','latest60'].includes(s.sortMode)?s.sortMode:'default';
     if(typeof resultCostFilter82==='string'&&resultCostKeys82.includes(s.resultCost))resultCostFilter82=s.resultCost;if(typeof priceDuration119==='number')priceDuration119=number(s.priceDays,0,365);if(typeof dateFrom==='string')dateFrom=bounded(s.dateFrom,20);if(typeof dateTo==='string')dateTo=bounded(s.dateTo,20);
     if(typeof durationMin!=='undefined')durationMin=bounded(s.durationMin,5);if(typeof durationMax!=='undefined')durationMax=bounded(s.durationMax,5);
     if(typeof searchCompany==='string')searchCompany=bounded(s.searchCompany,160);
     if(typeof shopPage110==='number')shopPage110=number(s.shopPage,1,20);
     if(s.route==='sharedCatalog79'){restoreSharedCatalog79(s.shared);go(s.route)}else if(s.route==='liveResults82'){restoreLiveFilter82(s.live);go(s.route)}else if(['national46','nationalCompany46'].includes(s.route)){national46Restore(s.national46);national46State.restoreY=s.y;go(s.route)}else if(s.route==='details'){
      if(typeof s.id==='string'&&/^[A-Za-z0-9_-]{1,120}$/.test(s.id)){if(s.trip72&&typeof trip72States!=='undefined'){const r=trip72Int(s.trip72.r,0,2),a=trip72Int(s.trip72.a,1,100);if(r!==null&&a!==null){const x=trip81Norm({r,a,pay:Object.hasOwn(trip72Pays,s.trip72.pay)?s.trip72.pay:'ask',quote:trip72Quote(s.trip72.quote),fromLink:true,c:s.trip72.c,i:s.trip72.i,ca:s.trip72.ca,cb:s.trip72.cb,ia:s.trip72.ia,fifth:s.trip72.fifth===true});if(a+x.c+x.i<=100){room=r;persons=a;kids=x.c;babies=x.i;trip72States.set(s.id,x)}}}else if(typeof persons==='number'&&Number.isInteger(s.adults))persons=number(s.adults,1,100);go('details',s.id)}
      else go('details','');
     }else if(s.route==='firm'){
      if(typeof chosenFirm==='string'&&(publicFirms105().some(o=>o.key===s.firm)||window.SafirCompanyPage200?.byKey(s.firm))){chosenFirm=s.firm;go('firm')}else go('companies')
     }else go(s.route);
     if(s.nav121&&typeof s.nav121.prev==='string'&&PUBLIC_ROUTES.has(s.nav121.prev)){prev=s.nav121.prev;drawTabs() }
   }else if(s.archive){const input=document.getElementById('archive-search');if(input){input.value=bounded(s.archive);input.dispatchEvent(new Event('input',{bubbles:true}))}}
   requestAnimationFrame(()=>requestAnimationFrame(()=>{const v=document.getElementById('viewport');if(v)v.scrollTop=number(s.z,0,1000000);scrollTo(0,number(s.y,0,1000000))}));
 }
 async function apply(manual=false){
   banner();
   if(changing||preparing||!pending||pending===current||!safe(manual)||navigator.onLine===false||Date.now()-lastAttempt<12000)return;
   preparing=true;lastAttempt=Date.now();const target=pending,targetBuild=pendingBuild;
   const u=new URL(location.href);u.searchParams.set('live',target);u.searchParams.set('fresh',String(Date.now()));
   const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),10000);
   try{
    // A published marker alone is insufficient: the HTML itself must be reachable.
    // Refreshing this exact URL also warms the HTTP cache before navigation.
    const request=new URL(u);request.hash=''; // fragments never form part of a fetch response URL; keep them for navigation only.
    const response=await fetch(request,{cache:'reload',credentials:'same-origin',redirect:'error',signal:ctrl.signal});
    if(!response.ok||response.url!==request.href||!String(response.headers.get('content-type')||'').includes('text/html'))return;
    const html=await response.text();
    if(html.length>1800000)return;
    const m=html.slice(0,8192).match(/<meta\s+name=["']safir-site-build["']\s+content=["'](\d+)["']/i);
    if(!m||!Number.isSafeInteger(Number(m[1]))||Number(m[1])<build)return;
    if(isMain()&&Number(m[1])<targetBuild)return; // CDN still serving the old shell; wait, never navigate to stale HTML.
    if(isDocument&&(Number(m[1])<=build||Number(m[1])<targetBuild))return; // same service document, or incomplete CDN propagation
    if(changing||pending!==target||!safe(manual)||navigator.onLine===false)return;
    try{sessionStorage.setItem(KEY,JSON.stringify(checkpoint(target)))}catch(_){return}
    changing=true;location.replace(u.href);
   }catch(_){}finally{clearTimeout(timeout);preparing=false}
 }
 async function probeServiceRevision111(data,ctrl){
   // Global catalogue releases are not per-service versions. Revalidate this exact
   // document only on a new global marker or once every two minutes (conditional HTTP cache).
   const now=Date.now();if(serviceProbeRevision===data.revision&&now-serviceProbeAt<SERVICE_RECHECK)return;
   serviceProbeRevision=data.revision;serviceProbeAt=now;
   const u=new URL(location.href);u.hash='';u.searchParams.delete('fresh');u.searchParams.set('live',data.revision);
   const r=await fetch(u,{cache:'no-cache',credentials:'same-origin',redirect:'error',signal:ctrl.signal});
   if(!r.ok||r.url!==u.href||!String(r.headers.get('content-type')||'').includes('text/html')||Number(r.headers.get('content-length')||0)>1800000)return;
   const html=await r.text();if(html.length>1800000)return;
   const match=html.slice(0,8192).match(/<meta\s+name=["']safir-site-build["']\s+content=["'](\d+)["']/i),remote=match?Number(match[1]):0;
   if(!Number.isSafeInteger(remote)||remote<0)return;
   if(remote<=build){
     // Unrelated release, unversioned document, or CDN has not caught up.
     // Never clear a newer update already proved by an earlier response.
     if(!pending){current=data.revision;banner()}return;
   }
   if(!Number.isSafeInteger(data.build)||remote>data.build)return;
   // A service update is proven by its own newer HTML, not the global release.
   if(pending!==data.revision||pendingBuild!==remote)lastAttempt=0;
   if(current===data.revision)current=''; // this marker was seen before the newer service HTML propagated
   pending=data.revision;pendingBuild=remote;apply();
 }
 async function probe(){
   if(running||changing||document.hidden||navigator.onLine===false)return;
   running=true;const ctrl=new AbortController();probeController=ctrl;const timeout=setTimeout(()=>ctrl.abort(),10000);
   try{
    const u=new URL(ROOT+'site-live.json',location.origin);u.searchParams.set('check',String(Date.now()));
    const response=await fetch(u,{cache:'no-store',credentials:'omit',redirect:'error',signal:ctrl.signal});
    if(!response.ok||response.url!==u.href)return;
    const text=await response.text();if(text.length>1024)return;
    const data=JSON.parse(text);if(data.schema!==1||!Number.isSafeInteger(data.build)||data.build<1||typeof data.revision!=='string'||!/^[a-f0-9]{64}$/.test(data.revision))return;
    if(isDocument){await probeServiceRevision111(data,ctrl);return}
    // Initial visit does not interrupt; subsequent published revision activates safely.
    // A reload target is only a checkpoint; never trust a query as an executable URL.
    if(!current){
     const newer=Number.isSafeInteger(data.build)&&data.build>build&&build>0;
     const mainNeedsRefresh=isMain()&&newer;
     const serviceNeedsRefresh=!isMain()&&newer&&new URL(location.href).searchParams.get('live')!==data.revision;
     if(mainNeedsRefresh||serviceNeedsRefresh){if(pending!==data.revision)lastAttempt=0;pending=data.revision;pendingBuild=data.build;apply();return}
     current=data.revision;pending='';return
    }
    if(data.revision!==current){if(pending!==data.revision)lastAttempt=0;pending=data.revision;pendingBuild=Number.isSafeInteger(data.build)?data.build:0;apply()}
   }catch(_){}finally{clearTimeout(timeout);if(probeController===ctrl)probeController=null;running=false}
 }
 function showBuild169(){
   if(!Number.isSafeInteger(build)||build<1||document.getElementById('safirVisibleBuild169'))return;
   const label=document.createElement('small');label.id='safirVisibleBuild169';label.setAttribute('aria-label','إصدار الصفحة R'+build);label.textContent='إصدار الصفحة R'+build;label.style.cssText='display:block;text-align:center;padding:5px;font-size:.75rem;opacity:.8';
   (document.querySelector('footer')||document.body)?.append(label)
 }
 if(isDocument){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',restore,{once:true});else restore()}else window.safirRestoreReload121=restore;
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',showBuild169,{once:true});else showBuild169();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){probe();apply()}});
 window.addEventListener('focus',()=>{probe();apply()});window.addEventListener('pageshow',()=>{probe();apply()});window.addEventListener('offline',()=>probeController?.abort());window.addEventListener('online',()=>{setTimeout(probe,0);apply()});
 probe();setInterval(probe,PERIOD);setInterval(apply,2000);
})();
