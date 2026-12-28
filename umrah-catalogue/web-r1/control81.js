/* Stage only, public reader. Never trusts restored browser cache as verified server state. */
(function(g){'use strict';
const MF=['revision','programId','auditId','updatedAt'],RF=['revision','quad','triple','double','departureDay','returnDay','status','installment','updatedAt','baseFingerprint'];
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&Object.getPrototypeOf(x)===Object.prototype;
const exact=(x,k)=>obj(x)&&Object.keys(x).length===k.length&&k.every(v=>Object.hasOwn(x,v));
const idOK=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,120}$/.test(x),rev=x=>Number.isSafeInteger(x)&&x>=1&&x<=2147483647;
const timestamp=x=>typeof x==='string'&&/^20\d\d-\d\d-\d\dT\d\d:\d\d:[0-5]\d\.\d{3}Z$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString()===x;
const roomPrice=x=>x===null||Number.isSafeInteger(x)&&x>=1&&x<=100000000;
const canonical=o=>JSON.stringify(['id','license','company','hotel','madina','period','airport','days','start','returnDate'].map(k=>String(o[k]??'').trim()));
async function fingerprint(o){const a=await g.crypto.subtle.digest('SHA-256',new TextEncoder().encode(canonical(o)));return [...new Uint8Array(a)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const genesis=x=>exact(x,MF)&&x.revision===0&&x.programId===''&&x.auditId===''&&(timestamp(x.updatedAt)||x.updatedAt==='1970-01-01T00:00:00.000Z');
function manifest(x){if(genesis(x))return x;if(!exact(x,MF)||!rev(x.revision)||!idOK(x.programId)||typeof x.auditId!=='string'||!/^[a-f0-9]{32}$/.test(x.auditId)||!timestamp(x.updatedAt))return null;return x}
function row(x,m,baseFP){return exact(x,RF)&&rev(x.revision)&&x.revision<=m.revision&&['quad','triple','double'].every(k=>roomPrice(x[k]))&&x.departureDay===null&&x.returnDay===null&&['inherit','closed','archived'].includes(x.status)&&x.installment==='inherit'&&timestamp(x.updatedAt)&&x.updatedAt<=m.updatedAt&&typeof x.baseFingerprint==='string'&&/^[a-f0-9]{64}$/.test(x.baseFingerprint)&&(baseFP===undefined||x.baseFingerprint===baseFP)}
const sameManifest=(a,b)=>!!a&&!!b&&MF.every(k=>a[k]===b[k]);
function create(base,{transport,storage,cacheKey='safir-control83-LKG',onChange=()=>{},maxRows=1000}={}){
 if(!base||!Array.isArray(base.offers)||base.offers.length>maxRows||!g.crypto?.subtle)throw Error('invalid base');
 const baseRows=new Map(base.offers.map(o=>[o.id,o]));if(baseRows.size!==base.offers.length||[...baseRows.keys()].some(x=>!idOK(x)))throw Error('invalid base ids');
 let snap=null,current=base,approved=new Map(),changed=new Set(),ignored=0,fresh=false,serverVerified=false,checkedAt=0,busy=false,sequence=0,highWater=0,unsub=null;const fps=new Map();
 const fp=async id=>{if(!fps.has(id))fps.set(id,fingerprint(baseRows.get(id)));return fps.get(id)};
 async function validate(m,docs){
  m=manifest(m);if(!m||!Array.isArray(docs)||docs.length>maxRows)throw Error('invalid manifest/docs');
  if(genesis(m)){if(docs.length!==0)throw Error('genesis not empty');return {manifest:{...m},docs:[],applicable:[]}}
  const seen=new Set,versions=new Set,clean=[],applicable=[];
  for(const d of docs){
   if(!exact(d,['id','data'])||!idOK(d.id)||seen.has(d.id)||!row(d.data,m)||versions.has(d.data.revision))throw Error('invalid override');
   seen.add(d.id);versions.add(d.data.revision);const rec={id:d.id,data:{...d.data}};clean.push(rec);
   const old=baseRows.get(d.id);
   // A formerly valid identity might have left the static catalogue, or ID reused.
   // Retain schema-validated revision metadata for delta, never apply mismatched identity.
   if(!old||d.data.baseFingerprint!==await fp(d.id))continue;
   if(!old.prices?.some(n=>Number.isFinite(n)&&n>0)&&['quad','triple','double'].some(k=>d.data[k]!==null))continue;
   applicable.push(rec);
  }
  if(!clean.some(d=>d.id===m.programId&&d.data.revision===m.revision))throw Error('incomplete latest revision');
  return {manifest:{...m},docs:clean,applicable};
 }
 function state(){return {enabled:true,fresh,checkedAt,revision:snap?.manifest.revision||0,busy,changed:changed.size,ignored,serverVerified}}
 function notify(){try{onChange(state())}catch(_){}}
 function apply(s){
  const by=new Map(s.applicable.map(d=>[d.id,d.data])),next=new Map,newChanges=new Set();
  const offers=base.offers.map(o=>{const d=by.get(o.id);if(!d)return o;const prices=['quad','triple','double'].map((k,i)=>d[k]===null?o.prices?.[i]??null:d[k]);const paused=!!o.paused||d.status!=='inherit';
   if(paused===!!o.paused&&prices.every((v,i)=>v===(o.prices?.[i]??null)))return o;
   const result=Object.freeze({...o,prices:Object.freeze(prices),paused});next.set(o.id,result);newChanges.add(o.id);return result});
  // Preserve exact base identity when nothing applicable, including fresh revision 0.
  current=newChanges.size?Object.freeze({...base,offers:Object.freeze(offers)}):base;approved=next;changed=newChanges;ignored=s.docs.length-s.applicable.length;snap=s;
 }
 async function restore(){try{const raw=storage?.getItem(cacheKey);if(!raw||raw.length>1048576)return false;const s=JSON.parse(raw);if(!exact(s,['manifest','docs']))return false;const candidate=await validate(s.manifest,s.docs);if(snap&&candidate.manifest.revision<=snap.manifest.revision)return false;apply(candidate);highWater=Math.max(highWater,candidate.manifest.revision);fresh=false;serverVerified=false;notify();return true}catch(_){return false}}
 async function pull(input){
  const m=manifest(input),ticket=++sequence;
  if(!m||m.revision<highWater||snap&&m.revision<snap.manifest.revision){fresh=false;busy=false;notify();return false}
  highWater=Math.max(highWater,m.revision);
  if(snap&&m.revision===snap.manifest.revision&&serverVerified){fresh=sameManifest(m,snap.manifest);busy=false;if(fresh)checkedAt=Date.now();notify();return fresh}
  // Restored cache metadata is not authoritative. Same-revision mismatch forces full server re-read.
  busy=true;fresh=false;notify();
  try{
   const since=serverVerified&&snap?snap.manifest.revision:null;
   const merged=new Map(since!==null?snap.docs.map(d=>[d.id,d]):[]),seen=new Set();let cursor=null;
   for(let pages=0;pages<=Math.ceil(maxRows/100);pages++){
    if(ticket!==sequence)return false;
    const result=await transport.list(m.revision,cursor,100,since);
    if(!result||!Array.isArray(result.docs)||result.docs.length>100)throw Error('invalid page');
    for(const d of result.docs){if(!exact(d,['id','data'])||!idOK(d.id)||seen.has(d.id)||!row(d.data,m)||since!==null&&d.data.revision<=since)throw Error('invalid delta');seen.add(d.id);merged.set(d.id,d);if(merged.size>maxRows)throw Error('too many docs')}
    if(!result.next){cursor=null;break}if(!result.docs.length||cursor===result.next)throw Error('invalid cursor');cursor=result.next;
   }
   if(cursor)throw Error('too many pages');
   const candidate=await validate(m,[...merged.values()]),latest=manifest(await transport.manifest());
   if(ticket!==sequence)return false;if(!sameManifest(m,latest))throw Error('manifest changed during read');
   if(snap&&m.revision<snap.manifest.revision)throw Error('non-monotonic commit');
   apply(candidate);fresh=true;serverVerified=true;checkedAt=Date.now();
   // Persist only schema-validated rows; server must reverify entire snapshot on next startup.
   try{storage?.setItem(cacheKey,JSON.stringify({manifest:candidate.manifest,docs:candidate.docs}))}catch(_){}return true;
  }catch(_){if(ticket===sequence)fresh=false;return false}finally{if(ticket===sequence){busy=false;notify()}}
 }
 function stale(){fresh=false;busy=false;sequence++;notify()}
 function connect(){if(unsub)return;try{unsub=transport.listen(x=>{if(x)void pull(x);else stale()},stale)}catch(_){stale()}}
 function disconnect(){if(unsub){try{unsub()}catch(_){}unsub=null}stale()}
 return Object.freeze({restore,pull,connect,disconnect,state,getFeed:()=>current,isPublishedRow:(o,b)=>baseRows.get(b?.id)===b&&approved.get(o?.id)===o,hasChanged:o=>changed.has(o?.id),staleNote:()=>fresh?'':'الأسعار من آخر بيانات محفوظة؛ راجع السعر والتوفر مع الشركة قبل الحجز.'});
}

function nativeTransport(){
 if(g.location?.origin!=='https://safiralharamain.com'||!String(g.navigator?.userAgent||'').split(/\s+/).includes('SafirControlRead/1'))return null;
 const ROOT='https://safiralharamain.com/umrah-catalogue/web-r1/native-public-control/';let retained=null;
 async function get(name){const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);try{const u=ROOT+name,r=await fetch(u,{method:'GET',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:c.signal});if(!r.ok||r.url!==u||!String(r.headers.get('content-type')).includes('application/json'))throw Error('native public read');const text=await r.text();if(text.length>524288)throw Error('size');return JSON.parse(text)}finally{clearTimeout(t)}}
 async function readManifest(){retained=null;const v=manifest(await get('manifest'));if(!v)throw Error('manifest');return v}
 return {manifest:readManifest,
 listen(ok,err){let closed=false,active=false,timer,delay=300000;const poll=async()=>{if(closed||active||g.document.hidden)return;active=true;try{const m=await readManifest();if(!closed){ok(m);delay=300000}}catch(_){if(!closed)err();delay=Math.min(3600000,delay*2)}finally{active=false;if(!closed)timer=setTimeout(poll,delay+Math.round(Math.random()*15000))}};void poll();return()=>{closed=true;clearTimeout(timer)}},
 async list(r,c,n,since=null){if(n!==100||!Number.isInteger(r)||r<0)throw Error('request');if(!retained){const snap=await get('snapshot');if(!exact(snap,['manifest','docs'])||!manifest(snap.manifest)||snap.manifest.revision!==r||!Array.isArray(snap.docs)||snap.docs.length>1000)throw Error('snapshot');let prior=0;const ids=new Set();for(const doc of snap.docs){if(!exact(doc,['id','data'])||!idOK(doc.id)||ids.has(doc.id)||!row(doc.data,snap.manifest)||doc.data.revision<=prior)throw Error('snapshot row');prior=doc.data.revision;ids.add(doc.id)}retained=snap}
 if(retained.manifest.revision!==r)throw Error('revision');const docs=retained.docs.filter(d=>(since===null||d.data.revision>since)&&(!c||d.data.revision>c.revision)).slice(0,n),last=docs.at(-1);return {docs,next:docs.length===n?{revision:last.data.revision,name:'projects/safir-accounts/databases/(default)/documents/controlOverrides/'+last.id}:null}}
 }
}
g.SafirControlCore81=Object.freeze({canonical,fingerprint,manifest,row,sameManifest,create,nativeTransport});
if(typeof module==='object'&&module.exports)module.exports=g.SafirControlCore81;
})(typeof window==='undefined'?globalThis:window);
