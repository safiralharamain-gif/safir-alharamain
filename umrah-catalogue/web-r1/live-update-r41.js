/* Public website revision watcher. Same origin only, no customer data or privileged bridge. */
'use strict';
(()=>{
 const ROOT='/umrah-catalogue/web-r1/',KEY='safir-public-reload-r41',PERIOD=30000;
 if(location.pathname.indexOf(ROOT)!==0||window.safirRevisionWatch50)return;window.safirRevisionWatch50=true;
 let current='',pending='',pendingBuild=0,running=false,changing=false,preparing=false,lastAttempt=0,lastInteraction=Date.now(),formDirty=false;const build=Number(document.querySelector('meta[name=safir-site-build]')?.content||0);
 const isMain=()=>typeof active==='string'&&typeof go==='function'&&typeof data==='function';
 const routes=new Set(['home','companies','fav','compare','details','firm','national46','nationalCompany46']);
 const bounded=(s,n=120)=>typeof s==='string'?s.slice(0,n):'';
 const number=(x,a,b)=>Number.isFinite(x)?Math.max(a,Math.min(b,Math.round(x))):a;
 const edit=()=>!!document.activeElement?.matches('input,textarea,select,[contenteditable=true]');
 const modal=()=>[...document.querySelectorAll('[aria-modal=true],dialog[open]')].some(e=>!e.hidden&&e.getClientRects().length);
 const interact=()=>{lastInteraction=Date.now()};
 for(const event of ['pointerdown','keydown','touchstart','wheel'])document.addEventListener(event,interact,{capture:true,passive:true});
 document.addEventListener('input',e=>{if(e.target.closest('form[data-service]'))formDirty=true},true);
 document.addEventListener('change',e=>{if(e.target.closest('form[data-service]'))formDirty=true},true);
 document.addEventListener('reset',e=>{if(e.target.matches('form[data-service]'))formDirty=false},true);
 function safe(){return !document.hidden&&!edit()&&!modal()&&!formDirty&&!document.querySelector('#v48Screen iframe')&&![...document.querySelectorAll('video,audio')].some(x=>!x.paused&&!x.ended)&&Date.now()-lastInteraction>=2500&&(!isMain()||(routes.has(active)&&!(typeof booking112!=='undefined'&&booking112)))}
 function checkpoint(v){
   const s={v,path:location.pathname,y:number(scrollY,0,1000000),z:number(document.getElementById('viewport')?.scrollTop||0,0,1000000),at:Date.now()};
   if(isMain()){
    Object.assign(s,{route:active,id:bounded(detail,128),firm:typeof chosenFirm==='string'?bounded(chosenFirm,160):'',q:bounded(q),chip:bounded(chip,40),room:number(room,0,2),limit:bounded(String(limit||''),12),area:bounded(area),airport:bounded(airport),region:bounded(region),sortMode:typeof sortMode==='string'?bounded(sortMode,40):'',shopPage:typeof shopPage110==='number'?number(shopPage110,1,20):1});
    if(typeof dateFrom==='string')s.dateFrom=bounded(dateFrom,20);if(typeof dateTo==='string')s.dateTo=bounded(dateTo,20);
    if(typeof durationMin!=='undefined')s.durationMin=bounded(String(durationMin||''),5);if(typeof durationMax!=='undefined')s.durationMax=bounded(String(durationMax||''),5);
    if(typeof searchCompany==='string')s.searchCompany=bounded(searchCompany,160);if(typeof national46Snapshot==='function')s.national46=national46Snapshot();
   }else{const f=document.getElementById('archive-search');if(f)s.archive=bounded(f.value)}
   return s;
 }
 function restore(){
   let s;try{const raw=sessionStorage.getItem(KEY);if(!raw)return;sessionStorage.removeItem(KEY);s=JSON.parse(raw)}catch(_){return}
   if(!s||s.path!==location.pathname||Date.now()-s.at>120000||s.v!==new URL(location.href).searchParams.get('live'))return;
   if(isMain()&&routes.has(s.route)){
     q=bounded(s.q);chip=bounded(s.chip,40)||'الكل';room=number(s.room,0,2);limit=bounded(s.limit,12);area=bounded(s.area);airport=bounded(s.airport);region=bounded(s.region);
     if(typeof sortMode==='string')sortMode=['default','price','date','duration','dayPrice','days','latest60'].includes(s.sortMode)?s.sortMode:'default';
     if(typeof dateFrom==='string')dateFrom=bounded(s.dateFrom,20);if(typeof dateTo==='string')dateTo=bounded(s.dateTo,20);
     if(typeof durationMin!=='undefined')durationMin=bounded(s.durationMin,5);if(typeof durationMax!=='undefined')durationMax=bounded(s.durationMax,5);
     if(typeof searchCompany==='string')searchCompany=bounded(s.searchCompany,160);
     if(typeof shopPage110==='number')shopPage110=number(s.shopPage,1,20);
     if(['national46','nationalCompany46'].includes(s.route)){national46Restore(s.national46);national46State.restoreY=s.y;go(s.route)}else if(s.route==='details'){
      if(data().some(o=>o.id===s.id))go('details',s.id);
      else {go('details','');notice('البرنامج اللي كنت بتشاهده لم يعد متاحًا. اختر من البرامج الحالية.')}
     }else if(s.route==='firm'){
      if(typeof chosenFirm==='string'&&publicFirms105().some(o=>o.key===s.firm)){chosenFirm=s.firm;go('firm')}else go('companies')
     }else go(s.route);
   }else if(s.archive){const input=document.getElementById('archive-search');if(input){input.value=bounded(s.archive);input.dispatchEvent(new Event('input',{bubbles:true}))}}
   requestAnimationFrame(()=>requestAnimationFrame(()=>{const v=document.getElementById('viewport');if(v)v.scrollTop=number(s.z,0,1000000);scrollTo(0,number(s.y,0,1000000))}));
 }
 async function apply(){
   if(changing||preparing||!pending||pending===current||!safe()||navigator.onLine===false||Date.now()-lastAttempt<12000)return;
   preparing=true;lastAttempt=Date.now();const target=pending,targetBuild=pendingBuild;
   const u=new URL(location.href);u.searchParams.set('live',target);u.searchParams.set('fresh',String(Date.now()));
   const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),10000);
   try{
    // A published marker alone is insufficient: the HTML itself must be reachable.
    // Refreshing this exact URL also warms the HTTP cache before navigation.
    const response=await fetch(u,{cache:'reload',credentials:'same-origin',redirect:'error',signal:ctrl.signal});
    if(!response.ok||response.url!==u.href||!String(response.headers.get('content-type')||'').includes('text/html'))return;
    const html=await response.text();
    if(html.length>1800000)return;
    const m=html.slice(0,8192).match(/<meta\s+name=["']safir-site-build["']\s+content=["'](\d+)["']/i);
    if(!m||!Number.isSafeInteger(Number(m[1]))||Number(m[1])<build)return;
    if(isMain()&&Number(m[1])<targetBuild)return; // CDN still serving the old shell; wait, never navigate to stale HTML.
    if(changing||pending!==target||!safe()||navigator.onLine===false)return;
    try{sessionStorage.setItem(KEY,JSON.stringify(checkpoint(target)))}catch(_){return}
    changing=true;location.replace(u.href);
   }catch(_){}finally{clearTimeout(timeout);preparing=false}
 }
 async function probe(){
   if(running||changing||document.hidden)return;
   running=true;
   try{
    const u=new URL(ROOT+'site-live.json',location.origin);u.searchParams.set('check',String(Date.now()));
    const response=await fetch(u,{cache:'no-store',credentials:'omit',redirect:'error'});
    if(!response.ok||response.url!==u.href)return;
    const text=await response.text();if(text.length>1024)return;
    const data=JSON.parse(text);if(data.schema!==1||typeof data.revision!=='string'||!/^[a-f0-9]{64}$/.test(data.revision))return;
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
   }catch(_){}finally{running=false}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',restore,{once:true});else restore();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){probe();apply()}});
 window.addEventListener('focus',()=>{probe();apply()});window.addEventListener('pageshow',()=>{probe();apply()});window.addEventListener('online',()=>{probe();apply()});
 probe();setInterval(probe,PERIOD);setInterval(apply,2000);
})();
