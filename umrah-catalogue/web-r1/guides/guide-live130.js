/* Category reader: existing Control core and exact hotel standalone public REST transport. No writes, analytics, auth or local storage. */
(()=>{'use strict';const D=document,g=window,$=id=>D.getElementById(id),ROOT=new URL('../',D.currentScript.src),ID=/^[A-Za-z0-9_-]{1,120}$/,POLL=300000,PERIOD=POLL;
const digits=s=>String(s??'').replace(/[٠-٩۰-۹]/g,d=>String(d.charCodeAt(0)&15)).replace(/[\u200e\u200f\u061c]/g,'');
const firmKey=s=>digits(s).normalize('NFKC').toLowerCase().replace(/[\u0640\u064b-\u065f\u0670]/g,'').replace(/[آأإٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}]+/gu,' ').trim();

const safe=s=>digits(String(s||'')).replace(/(?:https?:\/\/|www\.)\S+/gi,'').replace(/\b[\w.+-]+@[\w.-]+\.\w+\b/g,'').replace(/(?:\+?20[\s-]*)?0?1[0125](?:[\s().-]*\d){8}(?!\d)/g,'').replace(/\b0?3(?:[\s().-]*\d){7}(?!\d)/g,'').replace(/\s+/g,' ').trim().slice(0,180);
const iso=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
const cairo=()=>{const a=new Intl.DateTimeFormat('en-US',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'Africa/Cairo'}).formatToParts(new Date());return ['year','month','day'].map(k=>a.find(s=>s.type===k).value).join('-')};
const dateLabel=s=>iso(s)?new Intl.DateTimeFormat('ar-EG',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(s+'T00:00:00Z')):'';
const money=n=>Number(n).toLocaleString('ar-EG',{maximumFractionDigits:2})+' ج.م';
const positive=n=>typeof n==='number'&&Number.isFinite(n)&&n>0;

function indices(profiles){const names=new Map(),licenses=new Map();for(const p of profiles){if(!p||typeof p.name!=='string'||typeof p.license!=='string')continue;const k=firmKey(p.name);if(k)names.set(k,names.has(k)?null:p);licenses.set(p.license,p)}return{names,licenses}}
function identity(o,idx){const name=firmKey(o.company),official=idx.names.get(name)||null,lic=digits(o.license??'').trim(),by=idx.licenses.get(lic);if(lic&&((official&&official.license!==lic)||(by&&(!official||official.license!==by.license))))return null;if(official)return {key:official.license,label:safe(official.name)};if(name===firmKey('أصل المقام – سفير الحرمين')&&!lic)return {key:'safir',label:'أصل المقام – سفير الحرمين'};return null}

function parseData(t){if(typeof t!=='string'||t.length>16000000)throw Error('feed size');const first=t.replace(/^\uFEFF/,'').split(/\r?\n/,1)[0],prefix='const bundledFeed=';if(!first.startsWith(prefix)||!first.endsWith(';'))throw Error('format');const f=JSON.parse(first.slice(prefix.length,-1));if(!f||f.schema!==1||f.preview!==false||!Array.isArray(f.offers)||!Array.isArray(f.profiles)||f.offers.length>12000||f.profiles.length>10000)throw Error('feed schema');return f}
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


function validateManifest(m){if(!m||m.schema!==1||!Number.isInteger(m.build)||m.build<95||!/^[a-f0-9]{64}$/.test(m.revision||'')||Object.keys(m).some(k=>!['schema','revision','build','catalogMode'].includes(k))||m.catalogMode!==undefined&&!['control','bundled'].includes(m.catalogMode))throw Error('release schema');return m}
function sameRelease(a,b){return a.revision===b.revision&&a.build===b.build&&a.catalogMode===b.catalogMode}
async function get(path,signal,json=false){const u=new URL(path,ROOT);if(u.origin!==location.origin)throw Error('origin');const r=await fetch(u,{cache:'no-store',credentials:'same-origin',redirect:'error',signal});if(!r.ok)throw Error('http');const t=await r.text();if(t.length>16000000)throw Error('size');return json?JSON.parse(t):t}

const CATEGORY=String(D.body.dataset.guide||''),PILOT='hamsa2244_116_0',allowed=new Set(['borg','cairo','fifteen','ramadan','shaaban','installment','pilot']);if(!allowed.has(CATEGORY)||!$('current-list'))return;
const safeFields=o=>({id:o.id,title:safe(o.title),start:iso(o.start)?o.start:'',period:safe(o.period),days:g.DurationPrice119.duration(o),airport:g.UmrahMarket117.airportOf(o.airport)||'',hotel:safe(o.hotel),madina:safe(o.madina),source:safe(o.sourceLabel),verified:iso(o.verified)?o.verified:'',installments:o.installments===true});
function inSeason(o,set){const f=g.UmrahMarket117,e=[f.seasonOf({title:o.title}),f.seasonOf({period:o.period}),f.seasonOf({season:o.season})];return !!(e[0]||e[1])&&e.filter(Boolean).every(v=>set.includes(v))}
function matches(o){switch(CATEGORY){case'borg':return g.UmrahMarket117.airportOf(o.airport)==='برج العرب';case'cairo':return g.UmrahMarket117.airportOf(o.airport)==='القاهرة';case'fifteen':return g.DurationPrice119.duration(o)===15;case'ramadan':return inSeason(o,['رمضان','رمضان كامل','أول رمضان','وسط رمضان','أواخر رمضان','العشر الأواخر','شعبان واستقبال رمضان']);case'shaaban':return inSeason(o,['شعبان','شعبان واستقبال رمضان']);case'installment':return o.installments===true;case'pilot':return o.id===PILOT;default:return false}}
let currentRevision311="",reader=null,baseFeed=null,rows=[],serial=0,controller=null,busy=false,ready=false,lastRead=0,timer=null,pollDelay=POLL,highWater=0,limit=12;const state=$('current-state'),list=$('current-list'),more=$('current-more'),borgButton=CATEGORY==='installment'?$('guide-borg-installment'):null,borgSummary=$('guide-borg-summary');let borgOnly=!!borgButton&&location.hash==='#borg-installment';
function updateBorgButton(){if(borgButton){borgButton.hidden=false;borgButton.setAttribute('aria-pressed',String(borgOnly));borgButton.textContent=borgOnly?'عرض كل برامج التقسيط':'برج العرب فقط'}}
const node=(tag,text,cls)=>{const x=D.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x};
function validNow(o){const day=cairo(),utc=new Date().toISOString().slice(0,10);return !!(o&&ID.test(o.id||'')&&!o.paused&&!o.demo&&Number.isFinite(Date.parse(o.until))&&Date.parse(o.until)>Date.now()&&String(o.period||'').trim()&&Array.isArray(o.prices)&&o.prices.some(positive)&&(!o.start||iso(o.start)&&o.start>=utc&&o.start>day)&&(!iso(o.returnDate||o.end)||(o.returnDate||o.end)>=day))}
function activeRows(feed){const idx=indices(feed.profiles),counts=new Map,originals=new Map(baseFeed.offers.map(o=>[o.id,o]));for(const o of feed.offers)if(o&&typeof o.id==='string')counts.set(o.id,(counts.get(o.id)||0)+1);return feed.offers.flatMap(o=>{if(!validNow(o)||counts.get(o.id)!==1||!matches(o))return [];const prior=originals.get(o.id),firm=identity(o,idx);if(!prior||o!==prior&&!reader.isPublishedRow(o,prior)||!firm)return [];return [{o,firm}]}).sort((a,b)=>String(a.o.start||'9999').localeCompare(String(b.o.start||'9999'))||a.firm.label.localeCompare(b.firm.label,'ar')||a.o.id.localeCompare(b.o.id));}
const fresh=()=>ready&&reader?.state().fresh&&Date.now()-lastRead<=POLL+30000&&navigator.onLine&&!D.hidden;
// The public preview helper may use only the same fresh guide row and never an overridden offer.
const allowImage311=o=>!!(fresh()&&validNow(o)&&rows.some(x=>x.o===o)&&!reader.hasChanged(o));
if(!g.SafirControl81)g.SafirControl81=Object.freeze({fresh,allowImage:allowImage311});
function clear(text){ready=false;rows=[];list.replaceChildren();more.hidden=true;more.style.display='none';state.textContent=text;if(borgSummary)borgSummary.textContent='';}
function render(){if(!fresh())return clear('تعذر التحقق من البرامج الحالية؛ التفاصيل التاريخية أعلاه للمراجعة فقط. افتح الكتالوج عند الاتصال.');rows=rows.filter(x=>validNow(x.o));const shown=borgOnly?rows.filter(x=>g.UmrahMarket117.airportOf(x.o.airport)==='برج العرب'):rows;if(borgSummary){const unknown=rows.filter(x=>!g.UmrahMarket117.airportOf(x.o.airport)).length;borgSummary.textContent=borgOnly&&unknown?'فيه '+unknown.toLocaleString('ar-EG')+' برنامج تقسيط المطار مش محدد فيه، مش ضمن النتائج المطابقة.':''}list.replaceChildren();const cards=D.createDocumentFragment();for(const {o,firm} of shown.slice(0,limit)){const v=safeFields(o);if(!g.SafirGuideCards247?.render)return clear('تعذر تحميل كروت الرحلات؛ افتح الكتالوج.');const a=g.SafirGuideCards247.render({o,v,firm,root:ROOT,date:v.start?dateLabel(v.start):'',fresh,valid:validNow,stale:()=>clear('العرض يحتاج إعادة تحقق؛ لم نعرض تفاصيل قديمة.'),changed:reader.hasChanged(o),allowImage:allowImage311,revision:currentRevision311});cards.append(a)}list.append(cards);
 if(!shown.length){state.textContent=borgOnly?'مفيش حاليًا برنامج تقسيط مطابق بمطار برج العرب المعلن. تقدر تعرض كل برامج التقسيط أو تسأل فريق سفير عن المطار.':CATEGORY==='pilot'?'هذا البرنامج لم يعد ضمن البرامج الحالية المطابقة أو انتهت صلاحيته. البيانات أعلاه مرجع تاريخي، وليست عرضًا متاحًا للحجز.':'لا توجد برامج حالية مطابقة للشروط المحددة هنا. راجع الكتالوج العام أو أعد التحقق لاحقًا.';more.hidden=true;more.style.display='none';return}
 state.textContent=CATEGORY==='pilot'?'ظهر البرنامج في الكتالوج الحالي بعد التحقق. السعر والتوفر ليسا مؤكدين حتى مراجعة الشركة.':'وجدنا '+shown.length.toLocaleString('ar-EG')+' برنامجًا معلنًا مطابقًا للشروط في الكتالوج الحالي؛ الأسعار المعروضة من الكتالوج، والسعر والتوافر محتاجين تأكيد الشركة.';more.hidden=shown.length<=limit;more.style.display=more.hidden?'none':'';}
function schedule(){clearTimeout(timer);if(!D.hidden&&navigator.onLine)timer=setTimeout(load,pollDelay+Math.round(Math.random()*15000))}
async function load(){if(busy)return;if(D.hidden||!navigator.onLine){clear('عند العودة للصفحة أو الاتصال، سنعيد التحقق من البرامج الحالية.');return}busy=true;const n=++serial;controller?.abort();controller=new AbortController();const local=controller,signal=local.signal;clear('بنراجع البيانات الحالية من كتالوج سفير…');$('current-refresh').disabled=true;const timeout=setTimeout(()=>local.abort(),18000);
 try{if(!g.SafirControlCore81||!g.UmrahMarket117?.seasonOf||!g.DurationPrice119)throw Error('reader');const a=validateManifest(await get('site-live.json',signal,true)),feed=parseData(await get('data.js',signal)),b=validateManifest(await get('site-live.json',signal,true));if(!sameRelease(a,b))throw Error('release changed');const transport=restTransport(),next=g.SafirControlCore81.create(feed,{transport,maxRows:1000});const m=await transport.manifest();if(!g.SafirControlCore81.manifest(m)||m.revision<highWater)throw Error('manifest');highWater=Math.max(highWater,m.revision);if(!await next.pull(m)||!next.state().fresh)throw Error('stale');const c=validateManifest(await get('site-live.json',signal,true));if(!sameRelease(b,c)||n!==serial||signal.aborted||D.hidden||!navigator.onLine)throw Error('release');reader=next;baseFeed=feed;currentRevision311=c.revision;rows=activeRows(next.getFeed());lastRead=Date.now();ready=true;pollDelay=POLL;render();}catch(_){if(n===serial){clear('تعذر التحقق من الكتالوج الحالي. لن نعرض عروضًا قديمة على أنها متاحة.');pollDelay=Math.min(3600000,pollDelay*2)}}finally{clearTimeout(timeout);if(n===serial){busy=false;$('current-refresh').disabled=false;schedule()}}}
function suspend(){serial++;controller?.abort();reader?.disconnect();busy=false;clearTimeout(timer);clear('سيتم التحقق من البرامج عند العودة للصفحة أو الاتصال.');$('current-refresh').disabled=false}
updateBorgButton();if(borgButton)borgButton.addEventListener('click',()=>{borgOnly=!borgOnly;limit=12;updateBorgButton();if(fresh())render();else if(!busy)load()});
$('current-refresh').addEventListener('click',()=>{limit=12;load()});more.addEventListener('click',()=>{if(!fresh())return clear('أعد التحقق من البرامج الحالية أولًا.');limit+=12;render()});window.addEventListener('pagehide',suspend);window.addEventListener('pageshow',e=>{if(e.persisted)load()});window.addEventListener('offline',suspend);window.addEventListener('online',load);D.addEventListener('visibilitychange',()=>D.hidden?suspend():load());setInterval(()=>{if(ready&&!fresh())clear('تعذر التحقق من الكتالوج الحالي. لن نعرض عروضًا قديمة على أنها متاحة.');else if(ready&&rows.some(x=>!validNow(x.o)))render()},10000);load();
})();
