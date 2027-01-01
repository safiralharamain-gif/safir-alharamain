/* R83 rebase; deliberately disabled until separate approved backend rollout and QA. */
(function(g){'use strict';
const ENABLED=true;
if(!ENABLED||!g.SafirControlCore81)return;
const D=document;let reader=null,bootDone=false,bootWaiters=[],renderPending=false,queued=false,lastState=null;
const PERIOD=300000,MAX_WAIT=2400;
let ready=false,timeout=setTimeout(release,MAX_WAIT),lastRetry258=0;
function release(){if(ready)return;ready=true;clearTimeout(timeout);const waiters=bootWaiters;bootWaiters=[];for(const fn of waiters)try{fn()}catch(_){}}
function status(){
 const el=D.getElementById('control81-status');if(!el)return;
 const s=reader?.state(),fresh=!!s?.fresh&&!renderPending;
 const text=renderPending&&s?.fresh?'تم تحديث بيانات الرحلة. راجع السعر الحالي قبل المتابعة؛ هنستنى لما تخلص الكتابة أو تقفل النافذة.':'دي آخر أسعار محفوظة، لسه محتاجين نأكد السعر والتوافر مع الشركة قبل الحجز.';
 el.hidden=!bootDone||fresh;
 let line=el.querySelector('[data-control-text258]'),retry=el.querySelector('[data-control-retry258]');
 if(!line){line=D.createElement('span');line.dataset.controlText258='1';el.replaceChildren(line)}
 if(line.textContent!==text)line.textContent=text;
 if(!retry){retry=D.createElement('button');retry.type='button';retry.dataset.controlRetry258='1';retry.className='minor';retry.textContent='حاول تاني';retry.addEventListener('click',()=>{if(!reader||reader.state().fresh||reader.state().busy||D.hidden||navigator.onLine===false||Date.now()-lastRetry258<5000)return;lastRetry258=Date.now();reader.disconnect();reader.connect();status()});el.append(retry)}
 const canRetry=bootDone&&!!reader&&!s?.fresh;retry.hidden=!canRetry;
 const disabled=!!s?.busy||navigator.onLine===false||Date.now()-lastRetry258<5000;
 if(retry.disabled!==disabled)retry.disabled=disabled;
 const label=s?.busy?'بنراجع السعر…':navigator.onLine===false?'النت فاصل حاليًا':'حاول تاني';if(retry.textContent!==label)retry.textContent=label;
}
function canRender(){return bootDone&&!D.hidden&&!g.safirEditBusy50?.()&&!(typeof booking112!=='undefined'&&booking112)}
function observeFresh(){if(!reader?.state().fresh)return;try{if(typeof recordPriceSnapshots==='function')recordPriceSnapshots();if(typeof marketScanned117==='boolean'){marketScanned117=false;marketAlert117=0}}catch(_){}}
function flush(){if(!renderPending||!canRender()){status();return}renderPending=false;observeFresh();if(typeof g.render==='function'&&D.getElementById('page'))g.render();status()}
function schedule(){if(queued)return;queued=true;queueMicrotask(()=>{queued=false;flush()})}
function refresh(s){
 const prev=lastState;lastState=s;
 if(prev?.revision!==s.revision||prev?.fresh!==s.fresh||prev?.changed!==s.changed){
  if(bootDone&&(!s.fresh||prev?.revision!==s.revision)){D.querySelectorAll('textarea[data-share-copy77]').forEach(t=>t.remove())} // generated caption only, not user input
  renderPending=true;if(bootDone)schedule()
 }
 if(s.fresh)release();status();
}
function restTransport(){
 const native=g.SafirControlCore81?.nativeTransport?.();if(native)return native;
 const BASE='https://firestore.googleapis.com/v1/projects/safir-accounts/databases/(default)/documents';
 async function get(url,body){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),10000);
  try{const r=await fetch(url,{method:body?'POST':'GET',headers:body?{'content-type':'application/json'}:{},body:body?JSON.stringify(body):undefined,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:c.signal});if(!r.ok)throw Error('read');const text=await r.text();if(text.length>524288)throw Error('size');return JSON.parse(text)}finally{clearTimeout(t)}
 }
 function decode(o){if(!o||typeof o.fields!=='object')return null;const result={};for(const [k,v] of Object.entries(o.fields)){
  if(!v||Object.keys(v).length!==1||['__proto__','constructor','prototype'].includes(k))throw Error('field');
  if(Object.hasOwn(v,'integerValue')&&typeof v.integerValue==='string'&&/^-?\d+$/.test(v.integerValue))result[k]=Number(v.integerValue);
  else if(Object.hasOwn(v,'stringValue')&&typeof v.stringValue==='string')result[k]=v.stringValue;
  else if(Object.hasOwn(v,'nullValue')&&(v.nullValue===null||v.nullValue==='NULL_VALUE'))result[k]=null;
  else if(Object.hasOwn(v,'timestampValue'))result[k]=new Date(v.timestampValue).toISOString();else throw Error('type')
 }return result}
 const manifest=async()=>decode(await get(BASE+'/controlManifest/current'));
 const filter=(op,value)=>({fieldFilter:{field:{fieldPath:'revision'},op,value:{integerValue:String(value)}}});
 return {
  manifest,
  listen(ok,err){
   let closed=false,running=false,timer=null,backoff=PERIOD;
   const poll=async()=>{if(closed||running||D.hidden)return;running=true;
    try{const m=await manifest();if(closed)return;ok(m);backoff=PERIOD}catch(e){if(!closed)err(e);backoff=Math.min(3600000,backoff*2)}
    finally{running=false;if(!closed)timer=setTimeout(poll,backoff+Math.round(Math.random()*15000))}
   };void poll();return ()=>{closed=true;clearTimeout(timer)};
  },
  list:async(r,c,n,since=null)=>{
   const upper=filter('LESS_THAN_OR_EQUAL',r),q={from:[{collectionId:'controlOverrides'}],where:since===null?upper:{compositeFilter:{op:'AND',filters:[filter('GREATER_THAN',since),upper]}},orderBy:[{field:{fieldPath:'revision'},direction:'ASCENDING'},{field:{fieldPath:'__name__'},direction:'ASCENDING'}],limit:n};
   if(c)q.startAt={values:[{integerValue:String(c.revision)},{referenceValue:c.name}],before:false};
   const response=await get(BASE+':runQuery',{structuredQuery:q});if(!Array.isArray(response))throw Error('response');const records=response.filter(x=>x.document).map(x=>x.document);
   const docs=records.map(x=>({id:x.name.split('/').at(-1),data:decode(x)})),last=records.at(-1);
   return {docs,next:docs.length===n?{name:last.name,revision:docs.at(-1).data.revision}:null}
  }
 };
}
const transportReady=Promise.resolve(restTransport());const transport={listen(ok,err){let closed=false,stop=null;transportReady.then(t=>{if(!closed)stop=t.listen(ok,err)}).catch(err);return()=>{closed=true;stop?.()}},manifest:async()=> (await transportReady).manifest(),list:async(...args)=>(await transportReady).list(...args)};
g.SafirControl81=Object.freeze({
 getFeed:()=>reader?.getFeed()||bundledFeed,isPublishedRow:(o,b)=>!!reader?.isPublishedRow(o,b),hasChanged:o=>!!reader?.hasChanged(o),
 fresh:()=>!!reader?.state().fresh&&!renderPending,waiting:()=>!ready,renderPending:()=>renderPending,
 allowImage:o=>!!reader?.state().fresh&&!renderPending&&!reader?.hasChanged(o),
 staleNote:()=>renderPending&&reader?.state().fresh?'تم تحديث بيانات الرحلة، راجع السعر الحالي قبل المتابعة.':reader?.staleNote()||'الأسعار من آخر بيانات محفوظة؛ راجع السعر والتوفر مع الشركة قبل الحجز.',
 whenReady:fn=>{if(ready)fn();else bootWaiters.push(fn)},consumeBoot:()=>{bootDone=true;renderPending=false;observeFresh();status()}
});
setInterval(flush,1000);D.addEventListener('focusout',()=>setTimeout(flush,0),true);
// Preserved read-only previews can be manually copied with keyboard/context menu.
// Block only generated stale preview content, never ordinary user-editable draft fields.
for(const event of ['copy','cut'])D.addEventListener(event,e=>{
 const c=g.SafirControl81;if(!c||c.fresh())return;
 const selector='textarea[data-share-copy77],.bookingReview66 textarea[readonly],.r27Share pre,.compare71Dialog textarea[readonly]';
 const selection=g.getSelection?.(),node=selection?.anchorNode,selected=node?.nodeType===1?node:node?.parentElement;
 if(e.target?.closest?.(selector)||selected?.closest?.(selector)){e.preventDefault();e.stopImmediatePropagation();if(typeof notice==='function')notice(c.staleNote())}
},true);
async function start(){try{reader=g.SafirControlCore81.create(bundledFeed,{transport,storage:localStorage,onChange:refresh});await reader.restore();if(!D.hidden)reader.connect()}catch(_){release()}}
D.addEventListener('visibilitychange',()=>{if(D.hidden)reader?.disconnect();else{reader?.connect();flush()}status()});
g.addEventListener('pagehide',()=>reader?.disconnect());g.addEventListener('pageshow',()=>{if(!D.hidden)reader?.connect()});g.addEventListener('offline',()=>reader?.disconnect());g.addEventListener('online',()=>{if(!D.hidden)reader?.connect()});
void start();
})(window);
