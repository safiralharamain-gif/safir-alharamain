'use strict';
/* Resolve the initial URL before wrapping go(): direct links replace their first history record, never push a phantom home route. */
let initialRoute37Ready=false;
(()=>{const fixed={programs:()=>{if(active!=='home')go('home');window.safirSectionMark218?.('programs');const n=performance.getEntriesByType('navigation')[0]?.type||'navigate';if(n==='navigate'){window.scrollTo(0,0);document.getElementById('viewport').scrollTop=0}},companies:()=>{if(active!=='national46')go('national46')},compare:()=>{if(active!=='compare')go('compare')},favorites:()=>{if(active!=='fav')go('fav')},tools:()=>openPortal47()};
 const firstSection173=Object.freeze({companies:'national46',compare:'compare',favorites:'fav'});
 // Resolve these direct section links before the first real render; the history IIFE is still untouched.
 window.safirPrepareDirectSection173=()=>{if(typeof active!=='string'||active!=='home'||!document.getElementById('portalBootR27'))return false;const q=new URLSearchParams(location.search),section=q.get('section');const firm=window.SafirCompanyPage200?.read(q);if(firm){chosenFirm=firm.g?.key||'';lastFirmTab='companies';room=firm.r;active='firm';return true}if(q.getAll('section').length!==1||['trip','catalog','results','compare'].some(k=>q.has(k))||!Object.prototype.hasOwnProperty.call(firstSection173,section))return false;const dest=firstSection173[section];if(!PUBLIC_ROUTES.has(dest))return false;active=dest;return true};
 const mark=()=>{if(typeof active==='undefined')return; const selected=['companies','firm','national46','nationalCompany46'].includes(active)?'companies':active==='home'?'home':'';document.querySelectorAll('[data-section37]').forEach(e=>{const yes=e.dataset.section37===selected;if(yes)e.setAttribute('aria-current','page');else e.removeAttribute('aria-current')})};
 const tripId=()=>new URLSearchParams(location.search).get('trip');
 function canonicalRoute49(){
  try{let u=new URL(location.href);const o=active==='details'?activeBooking112(detail):null;
   if(active==='details'&&!o)return; // retain the missing-trip URL, not a different trip
   if(active==='firm'){const g=window.SafirCompanyPage200?.byKey(chosenFirm);if(!g)return;for(const k of ['section','trip','compare','diff','results','catalog',...liveFilterKeys82,...trip72Keys])u.searchParams.delete(k);u.searchParams.set('firm',window.SafirCompanyPage200.token(g));if([1,2].includes(room))u.searchParams.set('room',String(room));else u.searchParams.delete('room')}
   else if(active==='liveResults82'){const link=filterURL82(liveFilterSnapshot82());if(link)u=new URL(link);else return}
   else if(active==='sharedCatalog79'){u.searchParams.set('catalog',sharedCatalogSnapshot79().ids.join(','));for(const k of ['section','trip','compare','diff','results','firm',...liveFilterKeys82,...trip72Keys])u.searchParams.delete(k);u.searchParams.set('room',String(sharedCatalogSnapshot79().r??0))}
   else if(o){if(u.searchParams.has('results'))for(const k of ['results',...liveFilterKeys82])u.searchParams.delete(k);u.searchParams.delete('catalog');u.searchParams.delete('firm');u.searchParams.set('trip',o.id);u.searchParams.delete('section');trip72Canonical(u,o)}
   else if(u.searchParams.has('trip')||u.searchParams.has('catalog')||u.searchParams.has('results')||u.searchParams.has('firm')){if(u.searchParams.has('results'))for(const k of ['results',...liveFilterKeys82])u.searchParams.delete(k);u.searchParams.delete('trip');u.searchParams.delete('catalog');u.searchParams.delete('firm');for(const k of trip72Keys)u.searchParams.delete(k)}else return;
   if(u.href!==location.href)history.replaceState(history.state,'',u.href);
  }catch(_){}
 }
 let once=false;function start(){if(document.documentElement.hasAttribute('data-start29')||document.getElementById('portalBootR27')||typeof go!=='function'){return false}if(!once){once=true;const p=new URLSearchParams(location.search),section=p.get('section');if(p.has('trip')){const id=tripId();const target=p.getAll('trip').length===1&&/^[A-Za-z0-9_-]{1,120}$/.test(id||'')?id:'';if(active!=='details'||detail!==target)go('details',target)}else if(p.has('catalog')&&!p.has('compare')){if(active!=='sharedCatalog79'){readCatalog79(p);go('sharedCatalog79')}}else if(p.has('results')&&!p.has('compare')){readLiveFilter82(p);if(active!=='liveResults82')go('liveResults82');else render()}else if(window.SafirCompanyPage200?.read(p)){const f=window.SafirCompanyPage200.read(p),key=f.g?.key||'';if(active!=='firm'||chosenFirm!==key){chosenFirm=key;lastFirmTab='companies';room=f.r;go('firm')}}else if(Object.prototype.hasOwnProperty.call(fixed,section))fixed[section]();mark();canonicalRoute49();new MutationObserver(()=>{mark();canonicalRoute49()}).observe(document.body,{attributes:true,attributeFilter:['data-view']});initialRoute37Ready=true;window.dispatchEvent(new Event('safirInitialRoute37Ready'))}return true}
 let count=0;function retry(){if(start()||++count>=80)return;setTimeout(retry,100)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',retry,{once:true});else retry();
})();

;
/* R65 same-document public navigation history. Android LivePublicView already invokes goBack().
   History state stays on the current origin/tab; no network, bridge, credentials, or private forms. */
(()=>{'use strict';if(window.safirBack65Installed)return;window.safirBack65Installed=true;
const KEY='safirBack65',ROOT='/umrah-catalogue/web-r1/',validRoot=()=>location.pathname===ROOT||location.pathname===ROOT+'index.html';
if(!validRoot())return;
const str=(v,n=160)=>typeof v==='string'?v.slice(0,n):'',number=(v,min,max)=>Number.isFinite(Number(v))?Math.min(max,Math.max(min,Math.round(Number(v)))):min;
const one=(v,choices,fallback)=>choices.includes(v)?v:fallback,hasRoute=r=>typeof PUBLIC_ROUTES!=='undefined'&&PUBLIC_ROUTES.has(r),route=r=>hasRoute(r)?r:'home';
let bootRestored235=false,installed=false,restoring=false,pending=false,index=0,serial=0,scrollTimer=0,restoreTimer=0,baseGo=null,baseBack=null,activeRecord=null,trail=new Map(),searchOrigin=null,reloadRecord=null,reloadedSearch122=false;
const validId121=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,120}$/.test(v);
// Use the exact card the traveller opened, not its old absolute scroll position. Store only public offer IDs and layout offsets in existing tab history.
const anchorCards172='.shopTrip110,[data-r25-trip-id],[data-match-id],.liveResultCard82,.sharedCatalogCard79';
let clickedAnchor172=null,anchorTimers172=[],anchorObserver172=null;
function anchorKind172(e){return e.hasAttribute('data-r25-trip-id')?'hotel':e.hasAttribute('data-match-id')?'matcher':e.classList.contains('liveResultCard82')?'live':e.classList.contains('sharedCatalogCard79')?'catalog':'trip'}
function anchorID172(e){if(!e)return '';const id=e.dataset.r25TripId||e.dataset.matchId;if(validId121(id))return id;for(const action of e.querySelectorAll('[onclick]')){const m=String(action.getAttribute('onclick')||'').match(/(?:\bgo\(\s*['"]details['"]\s*,\s*|\b(?:filteredOffer82|selectedOffer128|SafirCardOpen235)\(\s*)['"]([A-Za-z0-9_-]{1,120})['"]/);if(m)return m[1]}return ''}
function anchorScope172(e){const shelf=e.closest('.home134-rail,#discoverRail101,.r27recent,.r27similar');const section=shelf?.id||shelf?.classList.contains('r27recent')&&'r27recent'||shelf?.classList.contains('r27similar')&&'r27similar'||'';return str(e.closest('[data-hotel-id]')?.dataset.hotelId||e.dataset.matchKind||section&&'section:'+section||e.closest('#results')&&'section:results'||'',160)}
function cleanAnchor172(x){return x&&validId121(x.id)&&['hotel','matcher','live','catalog','trip'].includes(x.kind)&&typeof x.scope==='string'&&x.scope.length<=160&&Number.isFinite(x.top)&&Math.abs(x.top)<=100000?{id:x.id,kind:x.kind,scope:x.scope,top:Math.round(x.top)}:null}
function anchorNodes172(id){return [...document.querySelectorAll('#page '+anchorCards172.split(',').join(',#page '))].filter(e=>anchorID172(e)===id&&e.getClientRects().length>0)}
function anchorFromNode172(e){const id=anchorID172(e);return validId121(id)?cleanAnchor172({id,kind:anchorKind172(e),scope:anchorScope172(e),top:e.getBoundingClientRect().top}):null}
function anchorBefore172(id){if(!validId121(id))return null;const click=clickedAnchor172;clickedAnchor172=null;if(click&&performance.now()-click.at<1200&&click.node.isConnected&&anchorID172(click.node)===id){const a=anchorFromNode172(click.node);if(a)return a}const focus=document.activeElement?.closest?.(anchorCards172);if(focus&&anchorID172(focus)===id){const a=anchorFromNode172(focus);if(a)return a}const e=anchorNodes172(id).filter(x=>{const r=x.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}).sort((a,b)=>Math.abs(a.getBoundingClientRect().top)-Math.abs(b.getBoundingClientRect().top))[0];return e?anchorFromNode172(e):null}
function anchorFind172(a){const rows=anchorNodes172(a.id).filter(e=>!e.closest('[aria-hidden="true"]'));const exact=rows.find(e=>anchorKind172(e)===a.kind&&anchorScope172(e)===a.scope);if(exact)return exact;if(a.scope.startsWith('section:')&&a.scope!=='section:results')return null;return rows.find(e=>anchorKind172(e)===a.kind)||rows[0]||null}
document.addEventListener('click',e=>{const node=e.target?.closest?.(anchorCards172);clickedAnchor172=node&&document.getElementById('page')?.contains(node)?{node,at:performance.now()}:null},true);

const isSearch121=s=>valid(s)&&(s.r==='liveResults82'||s.r==='matcher'&&s.matchSubmitted===true||s.r==='home'&&!!(s.month234||s.hotel234||s.madina234||s.room!==0||s.q||s.chip&&s.chip!=='الكل'||paymentValue154(s.payment154)!=='all'||s.limit||s.area||s.airport||s.region||s.sort&&s.sort!=='default'||s.dateFrom||s.dateTo||s.durationMin||s.durationMax||s.searchCompany||s.cost82&&s.cost82!=='all'));
const cleanOrigin121=s=>isSearch121(s)?{...s,searchOrigin:undefined}:null;
const origin118=s=>valid(s)&&s.r==='details'&&isSearch121(s.searchOrigin)&&s.searchOrigin.i===s.i-1?cleanOrigin121(s.searchOrigin):null;
window.safirHasSearchOrigin121=()=>active==='details'&&!!searchOrigin;
window.safirReturnSearch121=()=>{if(active!=='details'||!searchOrigin)return false;if(reloadedSearch122){const target={...searchOrigin,i:index};reloadedSearch122=false;return restore(target)}return window.goBack()};
window.safirCaptureReload121=()=>installed?capture(index):readState();
function restoreCompareHistory122(s){if(!['compare','summary'].includes(s.r)||typeof compareCount==='undefined'||!Number.isInteger(s.compareCount122)||s.compareCount122<1||s.compareCount122>50)return;compareCount=s.compareCount122;const cg=s.compareGroup295;group180=cg&&Number.isInteger(cg.room)&&cg.room>=0&&cg.room<=2?cleanGroup218(cg,cg.room,str(s.limit,12)):null;const x=s.compareOrigin122;compareOrigin122=x&&typeof x.id==='string'&&/^[A-Za-z0-9_-]{1,120}$/.test(x.id)&&Number.isInteger(x.count)&&x.count>=1&&x.count<=100&&Number.isInteger(x.r)&&x.r>=0&&x.r<=2?{id:x.id,count:x.count,r:x.r,previous:Number.isInteger(x.previous)&&x.previous>=1&&x.previous<=50?x.previous:null,exceeds:x.exceeds===true}:null}
window.safirPrepareReload121=s=>{if(valid(s)){reloadRecord=s;searchOrigin=origin118(s);reloadedSearch122=!!searchOrigin;restoreCompareHistory122(s);if(s.r==='home'){const r=number(s.room,0,2),l=str(s.limit,12);group180=cleanGroup218(s.group218,r,l);month234=str(s.month234,2);hotel234=str(s.hotel234,160);madina234=str(s.madina234,160);window.safirSectionMark218?.(s.homeMark218==='programs'?'programs':'home')}return true}return false};
const stamp=()=>{const v=document.getElementById('viewport');return {y:number(window.scrollY,0,10000000),z:number(v?.scrollTop,0,10000000)}};
function capture(i=index){const s={v:1,i:number(i,0,10000),r:route(active),at:Date.now(),...stamp(),detail:typeof detail==='string'?str(detail,128):'',prev:typeof prev==='string'?route(prev):'home',firm:typeof chosenFirm==='string'?str(chosenFirm,160):'',lastFirm:typeof lastFirmTab==='string'?route(lastFirmTab):'companies',hub:typeof hubReturn110==='string'?str(hubReturn110,80):'',catalog:typeof catalogReturn100==='string'?route(catalogReturn100):'home'};
Object.assign(s,{month234,hotel234,madina234,q:typeof q==='string'?str(q,120):'',chip:typeof chip==='string'?str(chip,40):'الكل',payment154,room:typeof room==='number'?number(room,0,2):0,limit:typeof limit==='undefined'?'':str(String(limit||''),12),area:typeof area==='string'?str(area,80):'',airport:typeof airport==='string'?str(airport,100):'',region:typeof region==='string'?str(region,80):'',sort:typeof sortMode==='string'?str(sortMode,24):'default',dateFrom:typeof dateFrom==='string'?str(dateFrom,20):'',dateTo:typeof dateTo==='string'?str(dateTo,20):'',durationMin:typeof durationMin==='undefined'?'':str(String(durationMin||''),5),durationMax:typeof durationMax==='undefined'?'':str(String(durationMax||''),5),searchCompany:typeof searchCompany==='string'?str(searchCompany,160):'',shop:typeof shopPage110==='number'?number(shopPage110,1,100):1});
if(s.r==='sharedCatalog79')s.catalog79=sharedCatalogSnapshot79();if(s.r==='liveResults82')s.liveResults82=liveFilterSnapshot82();s.cost82=resultCostFilter82;s.priceDays95=priceDuration119;
if(typeof national46Snapshot==='function'&&['national46','nationalCompany46'].includes(s.r)){try{s.national=national46Snapshot()}catch(_){}}
if(['compare','summary'].includes(s.r)&&typeof compareCount!=='undefined'){s.compareCount122=number(compareCount,1,50);if(typeof group180!=='undefined'&&group180&&cleanGroup218(group180,group180.room,s.limit))s.compareGroup295={...group180};if(typeof compareOrigin122!=='undefined'&&compareOrigin122)s.compareOrigin122={...compareOrigin122}}if(s.r==='matcher'&&typeof matchPrefs!=='undefined'){const x=matchPrefs;s.match121={count:number(x.count,1,50),budget:str(String(x.budget||''),12),room:number(x.room,0,2),season:str(x.season,40),payment:paymentValue154(x.payment),gov:str(x.gov,80),airport:str(x.airport,100),basis:x.basis==='person'?'person':'total'};s.matchSubmitted=matchSubmitted===true}if(typeof persons==='number')s.adults=number(persons,1,100);if(s.r==='details'&&searchOrigin)s.searchOrigin=cleanOrigin121(searchOrigin);if(s.r==='details'&&trip72States.has(s.detail)){const x=trip72States.get(s.detail);s.trip72=trip81Norm(x)}if(s.r==='home'){if(typeof currentGroup180==='function'&&currentGroup180())s.group218={...currentGroup180()};s.homeMark218=window.safirCurrentSection218?.()==='programs'?'programs':'home'}
return s}
function valid(s){return !!s&&s.v===1&&Number.isInteger(s.i)&&s.i>=0&&s.i<=10000&&hasRoute(s.r)&&Number.isFinite(s.y)&&Number.isFinite(s.z)}
function readState(st=history.state){return valid(st?.[KEY])?st[KEY]:null}
function write(s,push=false){try{history[push?'pushState':'replaceState']({...((history.state&&typeof history.state==='object')?history.state:{}),[KEY]:s},'',location.href);activeRecord=s;trail.set(s.i,s);for(const n of trail.keys())if(n<s.i-100||n>s.i+100)trail.delete(n);return true}catch(_){return false}}
const k=s=>s?.r+'|'+(s?.r==='details'?s?.detail:s?.r==='firm'?s?.firm:s?.r==='nationalCompany46'?s?.national?.selected||'':'');
/* Section visits use only in-memory snapshots from the existing history capture.
 * Direct section clicks resume; search submission, booking, detail links and program jumps keep their original behaviour. */
const sectionRoutes218=new Set(['home','national46','companies','fav','compare','more','advisor117Page','matcher','market117Page','explorer118Page','guides','travel103']);
const sectionMemo218=new Map();let sectionIntent218=null;
window.safirSectionResume218=(dest,mode='restore')=>{if(!sectionRoutes218.has(dest))return false;sectionIntent218={dest,mode,at:performance.now()};return sectionMemo218.has(dest)};
function cleanGroup218(g,r,l){if(!g||!Number.isInteger(g.count)||g.count<1||g.count>100||g.room!==r||!validRoom139(r,g.count)||!/^\d+$/.test(String(g.total))||+g.total<1||+g.total>50000000)return null;const expected=String(Math.floor(+g.total*100/g.count)/100);return g.limit===expected&&l===expected?{count:g.count,room:r,total:String(g.total),limit:expected}:null}
function rememberSection218(s){if(!sectionRoutes218.has(s.r))return;sectionMemo218.set(s.r,{...s,group218:s.r==='home'&&typeof currentGroup180==='function'&&currentGroup180()?{...currentGroup180()}:null,homeMark218:s.r==='home'?window.safirCurrentSection218?.():null})}
function sectionIntentFor218(t){const x=sectionIntent218;sectionIntent218=null;return x&&x.dest===t&&performance.now()-x.at<2000?x:null}
function restoreSectionChoices218(s){
 if(s.r==='home'){
  month234=str(s.month234,2);hotel234=str(s.hotel234,160);madina234=str(s.madina234,160);q=str(s.q,120);setSeasonPayment154(str(s.chip,40)||'الكل',s.payment154);room=number(s.room,0,2);limit=str(s.limit,12);area=str(s.area,80);airport=str(s.airport,100);region=str(s.region,80);sortMode=one(s.sort,['default','price','date','duration','days','dayPrice','latest60'],'default');dateFrom=str(s.dateFrom,20);dateTo=str(s.dateTo,20);durationMin=str(s.durationMin,5);durationMax=str(s.durationMax,5);searchCompany=str(s.searchCompany,160);shopPage110=number(s.shop,1,100);resultCostFilter82=resultCostKeys82.includes(s.cost82)?s.cost82:'all';priceDuration119=Number.isInteger(s.priceDays95)&&s.priceDays95>0&&s.priceDays95<100?s.priceDays95:15;
  group180=cleanGroup218(s.group218,room,limit);
  if(typeof persons!=='undefined'&&Number.isInteger(s.adults))persons=number(s.adults,1,100)
 }else if(['national46','companies'].includes(s.r)&&s.national&&typeof national46Restore==='function'){try{national46Restore(s.national);if(typeof national46State!=='undefined')national46State.restoreY=number(s.y,0,10000000)}catch(_){}}
 else if(s.r==='matcher'&&s.match121&&typeof matchPrefs!=='undefined'){const x=s.match121;matchPrefs={count:number(x.count,1,50),budget:str(x.budget,12),room:number(x.room,0,2),season:str(x.season,40),payment:paymentValue154(x.payment),gov:str(x.gov,80),airport:str(x.airport,100),basis:x.basis==='person'?'person':'total'};matchSubmitted=s.matchSubmitted===true}
}
document.addEventListener('click',e=>{const n=e.target?.closest?.('#nav button,.webPrimary37 button,.webPrimary37 a');if(!n)return;const on=String(n.getAttribute('onclick')||'');if(/goProgramsWebR2/.test(on))return;const m=on.match(/^go\(['"]([A-Za-z0-9]+)['"]\)$/);if(m&&sectionRoutes218.has(m[1]))window.safirSectionResume218(m[1]);},true);

function invalidateRestore(){serial++;clearTimeout(restoreTimer);for(const timer of anchorTimers172)clearTimeout(timer);anchorTimers172=[];anchorObserver172?.disconnect();anchorObserver172=null}
function applyScroll(s){const ticket=++serial,target=k(s),a=cleanAnchor172(s.anchor172);let rawDone=false;
 function set(forceRaw=false){if(ticket!==serial||k(capture())!==target)return;const v=document.getElementById('viewport'),el=document.documentElement,prior=el.style.getPropertyValue('scroll-behavior'),priorPriority=el.style.getPropertyPriority('scroll-behavior'),vPrior=v?.style.getPropertyValue('scroll-behavior'),vPriority=v?.style.getPropertyPriority('scroll-behavior');el.style.setProperty('scroll-behavior','auto','important');if(v)v.style.setProperty('scroll-behavior','auto','important');
  try{const node=a&&anchorFind172(a);
  if(node){if(!rawDone){if(v)v.scrollTop=number(s.z,0,10000000);window.scrollTo({top:number(s.y,0,10000000),left:0,behavior:'instant'});rawDone=true}const delta=node.getBoundingClientRect().top-a.top;if(Math.abs(delta)>1){const nested=v&&v.scrollHeight>v.clientHeight+2&&/^(auto|scroll|overlay)$/.test(getComputedStyle(v).overflowY)&&(s.z>0||window.scrollY===0);if(nested)v.scrollTop+=delta;else window.scrollBy({top:delta,left:0,behavior:'instant'})}}
  else if(!rawDone||forceRaw){if(v)v.scrollTop=number(s.z,0,10000000);window.scrollTo({top:number(s.y,0,10000000),left:0,behavior:'instant'});rawDone=true}
  }finally{if(prior)el.style.setProperty('scroll-behavior',prior,priorPriority);else el.style.removeProperty('scroll-behavior');if(v){if(vPrior)v.style.setProperty('scroll-behavior',vPrior,vPriority);else v.style.removeProperty('scroll-behavior')}}
 }
 requestAnimationFrame(()=>requestAnimationFrame(()=>set(true)));restoreTimer=setTimeout(()=>set(true),180);
 if(a){for(const ms of [350,700,1200,1900,3000,4500])anchorTimers172.push(setTimeout(()=>set(),ms));if(typeof ResizeObserver==='function'){const page=document.getElementById('page');if(page){let queued=false;anchorObserver172=new ResizeObserver(()=>{if(queued||ticket!==serial)return;queued=true;requestAnimationFrame(()=>{queued=false;set()})});anchorObserver172.observe(page)}}anchorTimers172.push(setTimeout(()=>{anchorObserver172?.disconnect();anchorObserver172=null},5000))}
}
function restore(s){if(!valid(s)||!baseGo)return false;const from=active;rememberSection218(capture(index));invalidateRestore();restoring=true;pending=false;index=s.i;searchOrigin=origin118(s);restoreCompareHistory122(s);if(searchOrigin)trail.set(searchOrigin.i,searchOrigin);try{
month234=str(s.month234,2);hotel234=str(s.hotel234,160);madina234=str(s.madina234,160);if(typeof q!=='undefined')q=str(s.q,120);if(typeof chip!=='undefined')setSeasonPayment154(str(s.chip,40)||'الكل',s.payment154);if(typeof room!=='undefined')room=number(s.room,0,2);if(typeof persons!=='undefined'&&Number.isInteger(s.adults))persons=number(s.adults,1,100);if(typeof limit!=='undefined')limit=str(s.limit,12);if(typeof area!=='undefined')area=str(s.area,80);if(typeof airport!=='undefined')airport=str(s.airport,100);if(typeof region!=='undefined')region=str(s.region,80);if(typeof sortMode!=='undefined')sortMode=one(s.sort,['default','price','date','duration','days','dayPrice','latest60'],'default');if(typeof dateFrom!=='undefined')dateFrom=str(s.dateFrom,20);if(typeof dateTo!=='undefined')dateTo=str(s.dateTo,20);if(typeof durationMin!=='undefined')durationMin=str(s.durationMin,5);if(typeof durationMax!=='undefined')durationMax=str(s.durationMax,5);if(typeof searchCompany!=='undefined')searchCompany=str(s.searchCompany,160);if(typeof shopPage110!=='undefined')shopPage110=number(s.shop,1,100);if(s.r==='home'){group180=cleanGroup218(s.group218,room,limit);window.safirSectionMark218?.(s.homeMark218==='programs'?'programs':'home')}
let dest=route(s.r),id='';if(dest==='details'){id=str(s.detail,128);if(!validId121(id))id=''}if(dest==='firm'){if(typeof chosenFirm==='undefined'||typeof publicFirms105!=='function'||!publicFirms105().some(f=>f.key===s.firm)&&!window.SafirCompanyPage200?.byKey(s.firm))dest='national46';else chosenFirm=str(s.firm,160)}
if(dest==='sharedCatalog79')restoreSharedCatalog79(s.catalog79);if(dest==='liveResults82')restoreLiveFilter82(s.liveResults82);resultCostFilter82=resultCostKeys82.includes(s.cost82)?s.cost82:'all';priceDuration119=Number.isInteger(s.priceDays95)&&s.priceDays95>0&&s.priceDays95<100?s.priceDays95:15;
if(['national46','nationalCompany46'].includes(dest)&&typeof national46Restore==='function'){try{national46Restore(s.national);if(typeof national46State!=='undefined')national46State.restoreY=number(s.y,0,10000000)}catch(_){}}
if(dest==='details'&&id&&s.trip72){const x=s.trip72;const r=trip72Int(x.r,0,2),a=trip72Int(x.a,1,100);if(r!==null&&a!==null){trip72States.set(id,trip81Norm({...x,r,a,pay:Object.hasOwn(trip72Pays,x.pay)?x.pay:'ask',quote:trip72Quote(x.quote),fromLink:x.fromLink===true}));room=r;persons=a}}if(dest==='matcher'&&s.match121&&typeof matchPrefs!=='undefined'){const x=s.match121;matchPrefs={count:number(x.count,1,50),budget:str(x.budget,12),room:number(x.room,0,2),season:str(x.season,40),payment:paymentValue154(x.payment),gov:str(x.gov,80),airport:str(x.airport,100),basis:x.basis==='person'?'person':'total'};matchSubmitted=s.matchSubmitted===true}baseGo.call(window,dest,dest==='matcher'?'resume121':id||undefined);if(typeof prev!=='undefined')prev=route(s.prev);if(typeof lastFirmTab!=='undefined')lastFirmTab=route(s.lastFirm);if(typeof hubReturn110!=='undefined')hubReturn110=hasRoute(s.hub)?s.hub:'';if(typeof catalogReturn100!=='undefined')catalogReturn100=route(s.catalog);if(typeof drawTabs==='function')drawTabs();
const actual={...capture(index),y:s.y,z:s.z};const a=cleanAnchor172(s.anchor172);if(a)actual.anchor172=a;write(actual);applyScroll(actual);window.safirSectionTransition218?.(from,actual.r);return true;
}catch(_){return false}finally{restoring=false}}
// Restore the existing validated per-tab navigation state before the first data render.
window.safirRestoreHistoryAtBoot235=()=>{
 if(installed||!validRoot()||!document.getElementById('portalBootR27'))return false;
 if(!['reload','back_forward'].includes(performance.getEntriesByType('navigation')[0]?.type))return false;
 const s=readState(),p=new URLSearchParams(location.search);if(!s||typeof window.go!=='function'||typeof window.goBack!=='function')return false;
 if(p.has('trip')&&(s.r!=='details'||s.detail!==p.get('trip')))return false;
 if(p.has('compare')&&!['summary','compare'].includes(s.r)||p.has('results')&&s.r!=='liveResults82'||p.has('catalog')&&s.r!=='sharedCatalog79')return false;
 baseGo=window.go;baseBack=window.goBack;bootRestored235=restore(s);return bootRestored235;
};
function modalOpen(){return !!document.querySelector('#portal47[open],.filterSheet121[open],#bookingOverlay112,#stories121Overlay,#artworkOverlay119,#flyerOverlayR23,[aria-modal="true"]:not([hidden])')}
window.safirCommitHistory122=()=>saveCurrent();
function saveCurrent(){if(!installed||restoring||pending||!validRoot())return;write(capture(index))}
function init(){if(installed)return true;if(!initialRoute37Ready||!validRoot()||typeof window.go!=='function'||typeof window.goBack!=='function'||typeof active==='undefined'||!document.getElementById('page')?.childElementCount||document.getElementById('portalBootR27')||document.documentElement.hasAttribute('data-start29'))return false;
installed=true;baseGo=window.go;baseBack=window.goBack;const prior=reloadRecord||readState(),nav=performance.getEntriesByType('navigation')[0]?.type;try{history.scrollRestoration='manual'}catch(_){}
if(prior){index=prior.i;trail.set(index,prior);searchOrigin=origin118(prior);if(searchOrigin)trail.set(searchOrigin.i,searchOrigin);if(reloadRecord){write(capture(index));reloadRecord=null}else if(bootRestored235){bootRestored235=false;applyScroll(prior)}else if(nav==='back_forward'||nav==='reload')restore(prior);else write(capture(index))}else{index=0;write(capture(index))}
window.go=function(t,id){if(restoring||!installed)return baseGo.apply(this,arguments);if(!hasRoute(t))return baseGo.apply(this,arguments);invalidateRestore();const before=capture(index);if(t==='details'&&before.r!=='details'){const a=anchorBefore172(id);if(a)before.anchor172=a}write(before);if(t==='details'&&id!==before.detail||t==='details'&&before.r!=='details')searchOrigin=cleanOrigin121(before);else if(t!=='details'){searchOrigin=null;reloadedSearch122=false}const intent=sectionIntentFor218(t),saved=intent&&before.r!==t?sectionMemo218.get(t):null;if(before.r!==t)rememberSection218(before);if(saved)restoreSectionChoices218(saved);
const result=saved&&t==='matcher'?baseGo.call(this,t,'resume121'):baseGo.apply(this,arguments),after=capture(index);if(k(before)!==k(after)){const next={...after,i:index+1};if(saved&&intent.mode!=='jump'){next.y=saved.y;next.z=saved.z}if(write(next,true)){index=next.i}else write(after);if(saved&&intent.mode!=='jump')applyScroll(next);window.safirSectionTransition218?.(before.r,after.r)}else write(after);return result};
window.goBack=function(){if(!installed||restoring||!validRoot())return baseBack.apply(this,arguments);if(modalOpen())return baseBack.apply(this,arguments);if(pending)return true;if(active==='details'&&reloadedSearch122&&searchOrigin)return window.safirReturnSearch121();invalidateRestore();if(index>0&&readState()?.i===index){saveCurrent();pending=true;try{history.back()}catch(_){pending=false;const prev=trail.get(index-1);if(prev&&restore(prev))return true;return baseBack.apply(this,arguments)}setTimeout(()=>{if(!pending)return;pending=false;const prev=trail.get(index-1);if(prev)restore(prev)},1100);return true}restoring=true;let r;try{r=baseBack.apply(this,arguments)}finally{restoring=false;saveCurrent()}return r};
window.addEventListener('popstate',e=>{const s=readState(e.state);pending=false;if(s)restore(s)});
window.addEventListener('pagehide',saveCurrent);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveCurrent()});window.addEventListener('pageshow',e=>{if(e.persisted){const s=readState();if(s)restore(s)}});
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a){try{const u=new URL(a.href,location.href);if(u.origin===location.origin&&u.pathname!==location.pathname)saveCurrent()}catch(_){}}},true);
for(const event of ['pointerdown','touchstart','wheel','keydown'])document.addEventListener(event,()=>{if(!restoring)invalidateRestore()},{passive:true,capture:true});
document.addEventListener('scroll',()=>{if(restoring||pending)return;clearTimeout(scrollTimer);scrollTimer=setTimeout(saveCurrent,500)},{capture:true,passive:true});return true}
function launch(){let attempt=0;function later(){if(!init()&&++attempt<100)setTimeout(later,60)}setTimeout(later,0)}window.addEventListener('safirInitialRoute37Ready',()=>{if(!installed)init()},{once:true});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',launch,{once:true});else launch();
})();


/* R77: titles follow the current public view; do not touch URL or OG metadata. */
(()=>{'use strict';
 const HOME='سفير | برامج العمرة والخدمات السياحية',BRAND=' | سفير الحرمين',ROOT='https://safiralharamain.com/umrah-catalogue/web-r1/';
 const headKeys=['og:title','og:description','og:url','og:image','og:image:type','og:image:width','og:image:height','og:image:alt','twitter:title','twitter:description','twitter:image'];
 const attr=k=>k.startsWith('og:')?'property':'name',find=k=>document.querySelector('meta['+attr(k)+'="'+k+'"]'),orig=Object.fromEntries(headKeys.map(k=>[k,find(k)?.content??null]));
 const canon=document.querySelector('link[rel="canonical"]'),homeCanonical=canon?.href||ROOT;
 function set(k,v){let el=find(k);if(v==null){el?.remove();return}if(!el){el=document.createElement('meta');el.setAttribute(attr(k),k);document.head.append(el)}if(el.content!==v)el.content=v}
 function restoreMeta(){if(canon&&canon.href!==homeCanonical)canon.href=homeCanonical;for(const k of headKeys)set(k,orig[k])}
 function programMeta(o,t){
  if(!o||!/^[A-Za-z0-9_-]{1,120}$/.test(o.id||'')){restoreMeta();return}
  const clean=x=>String(typeof safePublicText100==='function'?safePublicText100(x):x??'').trim().slice(0,120);
  const url=ROOT+'?trip='+encodeURIComponent(o.id);if(canon&&canon.href!==url)canon.href=url;
  const desc=[window.SafirProgramReference173?.number?.(o)?'رقم البرنامج: '+window.SafirProgramReference173.number(o):'',clean(companyName(o)),clean(o.period||o.start),clean(o.hotel)?'مكة: '+clean(o.hotel):'',clean(o.madina)?'المدينة: '+clean(o.madina):'','شوف باقي التفاصيل على سفير.'].filter(Boolean).join(' | ').slice(0,280);
  const pinned=window.SafirTripPreview204?.image?.(o),photo=window.SafirStableTripPhoto235?.(o),valid=typeof photo==='string'&&/^card-photos234\/\d{3}\.webp$/.test(photo);
  const hd=valid&&window.SafirCardPhotoHD253?.[photo],candidate=typeof hd==='string'&&/^card-photos253-hd\/\d{3}\.webp$/.test(hd)?hd:photo;
  const image=pinned||(valid?ROOT+candidate:orig['og:image']),type=pinned||!valid?'image/jpeg':'image/webp';
  const values={'og:title':t,'og:description':desc,'og:url':window.SafirTripPreview204?.url?.(o)||url,'og:image':image,'og:image:type':type,'og:image:width':type==='image/jpeg'?'1200':null,'og:image:height':type==='image/jpeg'?'630':null,'og:image:alt':'عمرة مع سفير الحرمين','twitter:title':t,'twitter:description':desc,'twitter:image':image};
  for(const k of headKeys)set(k,values[k]??null)
 }
 function title(){if(typeof active==='undefined')return;let t=HOME;
  if(active==='details'){const o=typeof activeBooking112==='function'&&activeBooking112(detail);t=o?String(window.SafirMarketingName338?.label(o)||o.title||'تفاصيل رحلة العمرة').trim().slice(0,160)+BRAND:(window.SafirControl81&&!window.SafirControl81.fresh()?'جاري التحقق من البرنامج':'برنامج غير متاح')+BRAND}
  else if(active==='firm')t=(window.SafirCompanyPage200?.byKey(chosenFirm)?.name||'الشركة غير متاحة')+BRAND;
  else if(active==='summary')t='مقارنة برامج العمرة'+BRAND;
  else if(active==='compare')t='سلة المقارنة'+BRAND;
  else if(active==='home'&&typeof airport==='string'&&airport.trim())t='برامج العمرة من '+airport.trim().slice(0,70)+BRAND;
  else if(active==='fav')t='الرحلات المفضلة'+BRAND;
  if(document.title!==t)document.title=t;
  if(active==='details')programMeta(typeof activeBooking112==='function'&&activeBooking112(detail),t);else restoreMeta();
 }
 let pending=false;function schedule(){if(pending)return;pending=true;queueMicrotask(()=>{pending=false;title()})}
 function start(){const p=document.getElementById('page');if(!p)return;const obs=new MutationObserver(schedule);obs.observe(p,{childList:true,subtree:true});obs.observe(document.body,{attributes:true,attributeFilter:['data-view']});window.addEventListener('popstate',schedule);window.addEventListener('pageshow',schedule);schedule()}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start()
})();


/* V1 section polish. Indicator overlays no control, route transition leaves content visible at all times. */
(()=>{'use strict';
const D=document,mq=typeof webMotionQuery108==='function'?webMotionQuery108():matchMedia('(prefers-reduced-motion: reduce)');
let homeTab='home',paintPending=false,routeMotion=null;
const moving=()=>!D.hidden&&!mq.matches&&!(typeof webMotionReduced32==='function'&&webMotionReduced32());
window.safirCurrentSection218=()=>homeTab;
window.safirSectionMark218=name=>{if(name==='home'||name==='programs')homeTab=name;window.SafirBrand234Route?.(name);schedule()};
window.safirSectionTransition218=(from,to)=>{if(from===to)return;try{routeMotion?.cancel()}catch(_){}schedule();const page=D.getElementById('page');if(!page||!moving()||!page.animate)return;try{routeMotion=page.animate([{opacity:.92},{opacity:1}],{duration:180,easing:'ease-out'})}catch(_){}};
function positionMark(host,target,side){
 if(!host)return;if(!target){host.classList.remove('sectionMarkHost218');return}
 const hb=host.getBoundingClientRect(),r=target.getBoundingClientRect();if(!r.width||!r.height){host.classList.remove('sectionMarkHost218');return}
 const coords={x:Math.max(0,r.left-hb.left+Math.min(8,r.width/6)),y:Math.max(0,r.bottom-hb.top-4),w:Math.max(12,r.width-Math.min(16,r.width/3))};
 host.style.setProperty('--section-mark-x218',coords.x+'px');host.style.setProperty('--section-mark-y218',coords.y+'px');host.style.setProperty('--section-mark-w218',coords.w+'px');host.style.setProperty('--section-mark-motion218',moving()?'220ms':'0ms');host.classList.add('sectionMarkHost218')
}
function paint(){paintPending=false;if(typeof active==='undefined')return;const nav=D.getElementById('nav'),head=D.querySelector('.webHeaderInnerR2'),desktop=matchMedia('(min-width:1100px)').matches;
 if(active==='home'){D.querySelectorAll('.webPrimary37 [data-section37]').forEach(n=>{const yes=n.dataset.section37===homeTab;if(yes){if(n.getAttribute('aria-current')!=='page')n.setAttribute('aria-current','page')}else if(n.hasAttribute('aria-current'))n.removeAttribute('aria-current')})}
 const visible=n=>!!n&&n.getClientRects().length>0;
 const program=nav?.querySelector('button[onclick="goProgramsWebR2()"]'),home=nav?.querySelector('button[onclick="goHomeWebR2()"]');
 if(active==='home'&&program&&home){const yes=homeTab==='programs';if(program.classList.contains('sel')!==yes)program.classList.toggle('sel',yes);if(home.classList.contains('sel')===yes)home.classList.toggle('sel',!yes)}
 const activeNav=[...(nav?.querySelectorAll('button.sel')||[])].find(visible),headActive=[...(head?.querySelectorAll('.webPrimary37 [aria-current="page"]')||[])].find(visible);
 nav?.querySelectorAll('button').forEach(n=>{if(n===activeNav){if(n.getAttribute('aria-current')!=='page')n.setAttribute('aria-current','page')}else if(n.hasAttribute('aria-current'))n.removeAttribute('aria-current')});
 if(desktop){positionMark(nav,null,'');positionMark(head,activeNav||headActive,'sectionMarkerHeader218')}else{positionMark(head,null,'');positionMark(nav,activeNav,'sectionMarkerBottom218')}
 if(typeof syncActiveFacets218==='function')syncActiveFacets218();
}
function schedule(){if(!paintPending){paintPending=true;requestAnimationFrame(paint)}}
function install(){new MutationObserver(schedule).observe(D.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-view']});addEventListener('resize',schedule,{passive:true});mq.addEventListener?.('change',()=>{if(!moving())try{routeMotion?.cancel()}catch(_){}schedule()});D.addEventListener('visibilitychange',()=>{if(D.hidden)try{routeMotion?.cancel()}catch(_){}else schedule()});schedule()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',install,{once:true});else install()
})();