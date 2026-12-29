/* R95 hotel preview – official source facts, shared Control core, exact R94 public REST transport, live fail-closed pricing. */
(()=>{'use strict';
const D=document,$=id=>D.getElementById(id),ROOT=new URL('../',D.currentScript.src);
const qp=new URLSearchParams(location.search),dynamicId=qp.getAll('hotel').length===1&&/^(hotel|madina):[\p{L}\p{N} ]{1,160}$/u.test(qp.get('hotel'))?qp.get('hotel'):'',DYNAMIC=!!D.body.dataset.directory&&!!dynamicId;
if(DYNAMIC){delete D.body.dataset.directory;D.body.dataset.identity=dynamicId;D.querySelector('main.wrap').innerHTML='<nav class="crumb"><a href="../">الرئيسية</a> / <a href="./">دليل الفنادق</a></nav><section class="hotel-hero"><div><h1>معلومات الفندق</h1><p id="dynamic-city"></p><p id="dynamic-facts">بنراجع الاسم من كتالوج سفير.</p><a class="gold" href="#programmes">شوف برامج العمرة ↓</a> <button type="button" class="outline" id="share">شارك بطاقة معلومات الفندق</button><p id="share-status" class="status" role="status"></p></div><aside class="official"></aside></section><section class="facts"><h2>معلومات الفندق</h2><p>نعرض فقط البيانات المتحققة، ولا نفترض المسافة أو التصنيف أو نوع الغرف.</p></section><section id="programmes" class="programmes"><div class="section-head"><h2>كل برامج العمرة التي تذكر الفندق</h2><button type="button" class="outline" id="refresh">تحديث البرامج ↻</button></div><p id="state" class="status" role="status"></p><div id="controls" class="controls" hidden><label>التسكين<select id="room"><option value="0">رباعي</option><option value="1">ثلاثي</option><option value="2">ثنائي</option></select></label><label>الشركة<select id="company"><option value="">كل الشركات</option></select></label><label>نوع السعر<select id="cost"><option value="all">جميع الأسعار</option><option value="full">تكلفة قابلة للمقارنة</option><option value="partial">تحتاج مراجعة</option></select></label></div><div id="summary" class="summary"></div><div id="list" class="program-grid"></div><div id="failure" hidden>البيانات الحالية غير متاحة. <a href="../">الكتالوج الرئيسي</a></div></section>';D.title='معلومات الفندق | سفير الحرمين'}
const TARGET=D.body.dataset.identity||'',ROOMS=['رباعي','ثلاثي','ثنائي'],ID=/^[A-Za-z0-9_-]{1,120}$/;
const digits=s=>String(s??'').replace(/[٠-٩۰-۹]/g,d=>String(d.charCodeAt(0)&15)).replace(/[\u200e\u200f\u061c]/g,'');
const firmKey=s=>digits(s).normalize('NFKC').toLowerCase().replace(/[\u0640\u064b-\u065f\u0670]/g,'').replace(/[آأإٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
// Exact normalize/key logic from HotelSearch135 R91, scoped to Madinah and this canonical identity.
const hotelKey=s=>String(s??'').normalize('NFKC').replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[\u0640\u064b-\u065f\u0670]/g,'').replace(/(\p{L})(\d)/gu,'$1 $2').replace(/(\d)(\p{L})/gu,'$1 $2').replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ').toLowerCase().replace(/^(?:فندق|فنادق)\s+/,'');
const normalize=s=>String(s??"").normalize("NFKC").replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[أإآٱ]/g,"ا").replace(/[ى]/g,"ي").replace(/ة/g,"ه").replace(/[\u0640\u064b-\u065f\u0670]/g,"").replace(/(\p{L})(\d)/gu,"$1 $2").replace(/(\d)(\p{L})/gu,"$1 $2").replace(/[^\p{L}\p{N}]+/gu," ").trim().replace(/\s+/g," ").toLowerCase();
const key=s=>normalize(s).replace(/^(?:فندق|فنادق)\s+/,'');
const aliasGroups={hotel:[["أبراج القصواء","أبراج القصوا"],["موفنبيك هاجر مكة","موفنبيك هاجر","موفنبيك برج هاجر مكة","موفنبيك برج هاجر"],["الصفوة رويال أوركيد","الصفوة أوركيد","صفوة أوركيد"],["سجى مكة","سجى مكة (سجى مريديان)","سجى مريديان"],["فوكو إنتركونتننتال","فوكو انتركونتيننتال","فوكو إنتركونتيننتال"],["الماسة جراند","جراند الماسة"],["سدرة العالمي","سدرة العالمي (تارا أجياد سابقًا)","تارا أجياد"]],madina:[["قصر الأنصار جولدن توليب","أنصار جولدن توليب","الأنصار جولدن توليب"],["شذا ريجنسي بلازا المدينة","شذا ريجنسي بلازا"],["جراند بلازا المدينة","جراند بلازا المدينة المنورة"]]};
const aliasMaps={hotel:new Map,madina:new Map};for(const city of Object.keys(aliasGroups))for(const names of aliasGroups[city])for(const name of names)aliasMaps[city].set(key(name),{canonical:key(names[0]),label:names[0],aliases:names});
const generic=new Set('فندق|فنادق|مكة|مكة المكرمة|المدينة|المدينة المنورة|الحرم|شركة|عمرة|رمضان|شعبان|رجب|شوال|برج العرب|القاهرة|الإسكندرية|تقسيط|برج|الكل'.split('|').map(key));
const unknown=/^(?:غير (?:معلن|محدد|معروف)|الفندق لم يعلن|لم يعلن|بدون مبيت|المنطقه المركزيه|المنطقه الغربيه|المنطقه الشماليه|فندق غير محدد)$/u;
function hotelRecords(o){const out=[],seen=new Set;for(const city of["hotel","madina"]){const original=String(o?.[city]??"").trim();if(!original)continue;const flagged=/أو ما يماثله|او ما يماثله|راجع التسكين/u.test(original);const reduced=original.replace(/\(\s*راجع التسكين\s*\)/g,"").replace(/\s+(?:أو|او)\s+ما يماثله\s*$/,"").trim();const bits=reduced.split(/\s*\/\s*|\s+(?:أو|او)\s+/u).map(s=>s.trim()).filter(Boolean);for(const name of bits){const own=key(name);if(!own||unknown.test(own))continue;const alias=aliasMaps[city].get(own),identity=city+":"+(alias?.canonical||own);if(seen.has(identity))continue;seen.add(identity);const group=/^مجموعه\s/u.test(own);out.push({identity,city,label:alias?.label||name.replace(/^(?:فندق|فنادق)\s+/,"").trim(),terms:[own,...(alias?.aliases||[]).map(key)],conditional:flagged||bits.length>1,group,original})}}return out}
const safe=s=>digits(String(s||'')).replace(/(?:https?:\/\/|www\.)\S+/gi,'').replace(/\b[\w.+-]+@[\w.-]+\.\w+\b/g,'').replace(/(?:\+?20[\s-]*)?0?1[0125](?:[\s().-]*\d){8}(?!\d)/g,'').replace(/\b0?3(?:[\s().-]*\d){7}(?!\d)/g,'').replace(/\s+/g,' ').trim().slice(0,180);
const iso=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
const cairo=()=>{const a=new Intl.DateTimeFormat('en-US',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'Africa/Cairo'}).formatToParts(new Date());return ['year','month','day'].map(k=>a.find(s=>s.type===k).value).join('-')};
const dateLabel=s=>iso(s)?new Intl.DateTimeFormat('ar-EG',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(s+'T00:00:00Z')):'';
const money=n=>Number(n).toLocaleString('ar-EG',{maximumFractionDigits:2})+' ج.م';
const positive=n=>typeof n==='number'&&Number.isFinite(n)&&n>0;
const partialFlight=o=>!!(o.flightExcluded105||/تذكرة الطيران غير مشمول|غير شامل[ة]? (?:تذكرة )?الطيران|بدون (?:تذكرة )?طيران/.test(String(o.excluded||'')+' '+String(o.title||'')));
const unclear=o=>!!(o.airfareUnknown108||(/الشركة والمطار غير مذكورين/.test(String(o.flight||''))&&!/تذكرة الطيران|يشمل الطيران|شامل الطيران/.test(String(o.included||''))));
const partial=o=>!g.fixedPublishedFare119(o)||!g.DurationPrice119.duration(o);
function risk(o){return g.UmrahMarket117.fareRisk95(o)}
function note(o){const lines=[];const x=g.priceCaution95(o,{proof:true,hotel:false});if(x)lines.push(x);if(reader?.hasChanged(o))lines.push('سعر محدث من الإدارة؛ أساس التكلفة يحتاج مراجعة قبل المقارنة.');if(!g.DurationPrice119.duration(o))lines.push('مدة البرنامج تحتاج مراجعة قبل مقارنة السعر.');return [...new Set(lines)].join(' ')}
function airport(o){const v=firmKey(o.airport);if(v==='برج العرب'||v==='مطار برج العرب')return 'برج العرب';if(v==='القاهره'||v==='مطار القاهره')return 'القاهرة';if(v==='القاهره او برج العرب'||v==='برج العرب او القاهره')return 'القاهرة أو برج العرب';const others=['سفنكس','الأقصر','أسوان','سوهاج','أسيوط','الغردقة','شرم الشيخ','العلمين','مرسى مطروح','طابا','مرسى علم'].flatMap(n=>[firmKey(n),firmKey('مطار '+n)]);return others.includes(v)?safe(o.airport):'مطار يحتاج تأكيد'}
function indices(profiles){const names=new Map(),licenses=new Map();for(const p of profiles){if(!p||typeof p.name!=='string'||typeof p.license!=='string')continue;const k=firmKey(p.name);if(k)names.set(k,names.has(k)?null:p);licenses.set(p.license,p)}return{names,licenses}}
function identity(o,idx){const name=firmKey(o.company),official=idx.names.get(name)||null,lic=digits(o.license??'').trim(),by=idx.licenses.get(lic);if(lic&&((official&&official.license!==lic)||(by&&(!official||official.license!==by.license))))return null;if(official)return {key:official.license,label:safe(official.name)};if(name===firmKey('أصل المقام – سفير الحرمين')&&!lic)return {key:'safir',label:'أصل المقام – سفير الحرمين'};return null}
// Public eligibility/lifecycle from R91 publicEligibleOffer105 + seasons.js. Data comes only from
// the immutable published bundledFeed JSON object; duplicate IDs fail closed. It is never a local private edit.
function activeRows(feed){const day=cairo(),utc=new Date().toISOString().slice(0,10),now=Date.now(),idx=indices(feed.profiles),counts=new Map;for(const o of feed.offers)if(o&&typeof o.id==='string')counts.set(o.id,(counts.get(o.id)||0)+1);
 return feed.offers.flatMap(o=>{if(!o||!ID.test(o.id||'')||counts.get(o.id)!==1||o.paused||o.demo||!Number.isFinite(Date.parse(o.until))||Date.parse(o.until)<=now||!String(o.period||'').trim()||!Array.isArray(o.prices)||!o.prices.some(positive))return [];
 if(o.start&&(!iso(o.start)||o.start<utc)||iso(o.start)&&o.start<=day||iso(o.returnDate||o.end)&&(o.returnDate||o.end)<day)return [];
 const firm=identity(o,idx),matches=hotelRecords(o);return firm&&matches.length?[{o,firm,matches}]:[]}).sort((a,b)=>String(a.o.start||'9999').localeCompare(String(b.o.start||'9999'))||a.firm.label.localeCompare(b.firm.label,'ar')||a.o.id.localeCompare(b.o.id))}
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

const g=window,POLL=300000;g.fmt=n=>Number(n).toLocaleString('ar-EG',{maximumFractionDigits:2})+' جنيه';g.SafirControl81=Object.freeze({fresh:()=>!!ready&&!!reader?.state().fresh,hasChanged:o=>!!reader?.hasChanged(o)});
function validateManifest(m){if(!m||m.schema!==1||!Number.isInteger(m.build)||m.build<95||!/^[a-f0-9]{64}$/.test(m.revision||'')||Object.keys(m).some(k=>!['schema','revision','build','catalogMode'].includes(k))||m.catalogMode!==undefined&&!['control','bundled'].includes(m.catalogMode))throw Error('release schema');return m}
function sameRelease(a,b){return a.revision===b.revision&&a.build===b.build&&a.catalogMode===b.catalogMode}
async function get(path,signal,json=false){const u=new URL(path,ROOT);if(u.origin!==location.origin)throw Error('origin');const r=await fetch(u,{cache:'no-store',credentials:'same-origin',redirect:'error',signal});if(!r.ok)throw Error('http');const t=await r.text();if(t.length>16000000)throw Error('size');return json?JSON.parse(t):t}
const el=(tag,cls,text)=>{const x=D.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x};
let reader=null,release=null,rows=[],revision='',serial=0,controller=null,ready=false,lastRead=0,highWater=0,busy=false,timer=null,pollDelay=POLL;const comparison=new Set();
const isDirectory=!!D.body.dataset.directory,p=new URLSearchParams(location.search);
$('room').value=/^[012]$/.test(p.get('room')||'')?p.get('room'):'0';
if(!isDirectory)$('cost').value=['all','full','partial'].includes(p.get('cost'))?p.get('cost'):'all';
function syncURL(){const u=new URL(location.href);u.search='';if(DYNAMIC)u.searchParams.set('hotel',TARGET);u.searchParams.set('room',$('room').value);if(!isDirectory){if($('company').value)u.searchParams.set('company',$('company').value);if($('cost').value!=='all')u.searchParams.set('cost',$('cost').value)}else{if($('duration').value)u.searchParams.set('days',$('duration').value);if($('hotel-city').value)u.searchParams.set('city',$('hotel-city').value);if($('hotel-search').value.trim())u.searchParams.set('q',$('hotel-search').value.trim().slice(0,80));}adviserQuery124(u);history.replaceState(isDirectory?{...history.state,hotelSavedOnly128}:null,'',g.SafirAttribution130?.decorate(u.href)||u)}
function live(){return ready&&reader?.state().fresh&&Date.now()-lastRead<=POLL+30000&&navigator.onLine}
function ambiguousHotel(m){return !!m&&(m.group||m.conditional||key(m.original)!==key(m.label))}
function sameDurationPrice(rows,r,days,id){const eligible=rows.filter(x=>!ambiguousHotel(x.matches.find(m=>m.identity===id))&&g.eligiblePrice95(x.o,r)&&g.DurationPrice119.duration(x.o)===days);return eligible.length?money(Math.min(...eligible.map(x=>x.o.prices[r])))+' / للفرد':'لا يوجد سعر موثق بنفس المدة والتسكين'}
function hotelRows(id){return rows.filter(x=>x.matches.some(h=>h.identity===id))}
function compareTable(){
 const cards=[...D.querySelectorAll('.hotel-directory-item')].filter(c=>comparison.has(c.dataset.id));$('compare-area').hidden=cards.length<2;
 if(cards.length<2){$('compare-table').replaceChildren();return}
 const day=Number($('duration').value),r=Number($('room').value),table=el('table','hotel-compare'),head=el('thead'),tr=el('tr');tr.append(el('th','','البيان'));cards.forEach(c=>{const th=el('th','',c.dataset.name);g.SafirHotelPhoto115?.appendMarkup(th,g.SafirHotelPhoto115.profileCoverMarkup(c.dataset.id,r,'compare'));tr.append(th)});head.append(tr);table.append(head);const body=el('tbody');
 const fact=(c,k)=>{try{return JSON.parse(c.dataset.facts)[k]||'لم نتحقق'}catch(_){return 'لم نتحقق'}};
 const rowsToShow=[['المدينة',c=>c.dataset.city],['المنطقة',c=>fact(c,'المنطقة')],['التصنيف الرسمي',c=>fact(c,'التصنيف الرسمي')],['المسافة المعلنة (ليست مسار مشي)',c=>fact(c,'المسافة المعلنة')],['الانتقالات',c=>fact(c,'الانتقالات')],['داخل الفندق',c=>fact(c,'داخل الفندق')],['عدد البرامج المرتبطة',c=>live()?hotelRows(c.dataset.id).length.toLocaleString('ar-EG'):'البيانات غير متاحة'],['أقل سعر رحلة موثق · '+day.toLocaleString('ar-EG')+' يومًا · '+ROOMS[r],c=>live()?sameDurationPrice(hotelRows(c.dataset.id),r,day,c.dataset.id):'البيانات غير متاحة']];
 for(const [label,fn] of rowsToShow){const vals=cards.map(fn);if($('only-diff').checked&&vals.every(v=>v===vals[0]))continue;const tr=el('tr');tr.append(el('th','',label));vals.forEach(v=>tr.append(el('td','',v)));body.append(tr)}
 table.append(body);$('compare-table').replaceChildren(table)
}
// Verified operator facts are exact canonical identities only; generic and alternative names never imply confirmed lodging.
// Internal provenance retained in R117 operator evidence manifest. No distances, classifications, photo rights or supplier links asserted.
const verifiedFacts119=Object.freeze({"hotel:قصر العليان":{"source":"مجموعة فنادق العليان (الصفحة الرسمية للفندق)؛ موضع الخريطة من Google Maps بعد مطابقة اسم الفندق وموقع المجموعة ورقم الفندق المنشور","facts":{"المنطقة":"أجياد – ريع بخش، مكة المكرمة (العنوان المنشور من المشغّل).","المسافة المعلنة":"المشغّل يعلن 1,200 متر من الحرم المكي؛ طريقة القياس غير محددة، وليست مسافة مشي متحققة.","الانتقالات":"يذكر مشغّل الفندق خدمة نقل إلى الحرم ومنه؛ راجع الجدول والتوافر ونقاط الركوب مع برنامج الرحلة.","داخل الفندق":"يذكر المشغّل توفر واي فاي مجاني."},"missing":"أقرب بوابة، مسافة ومدة المشي الفعلية وطبيعة الطريق، مواعيد ومواقف الباص، المصاعد وملاءمة كبار السن، التصنيف الرسمي وصور الغرف لم يتم التحقق منها."},"madina:شذا ريجنسي بلازا المدينه":{"source":"وزارة السياحة السعودية – https://tourism.sa/en/e-services/forms/licensed-activities-inquiry؛ المشغّل ميسان: https://maysangroup.com/hotels/shaza-regency-plaza-almadinah/","facts":{"التصنيف الرسمي":"3 نجوم حسب وزارة السياحة السعودية، مراجعة 29 ديسمبر 2026.","المنطقة":"طريق الملك فيصل، حي بضاعة، المدينة المنورة بحسب ميسان.","المسافة المعلنة":"يذكر المشغّل 3 دقائق مشيًا للمسجد النبوي؛ لم نقس مسار المشي أو المسافة مستقلًا.","داخل الفندق":"واي فاي في الأماكن العامة، غرف مكيفة، تلفاز وميني بار ومطعم بحسب المشغّل.","سهولة الوصول":"مرافق لذوي الاحتياجات الخاصة حسب المشغّل؛ التفاصيل وملاءمة المسافر تحتاج تأكيدًا.","الترخيص الفندقي":"10007217 · ساري حسب السجل عند المراجعة حتى 2029-12-28، وقد تتغير حالة الترخيص لاحقًا."},"missing":"مسافة المشي الفعلية وزمنها وطبيعة الطريق والبوابة الأقرب تحتاج تحققًا. نوع الغرفة والتسكين النهائي حسب تأكيد الشركة. الصور الفعلية غير متاحة بإذن لنا. الاسم المختصر شذا أو شذى ريجنسي لا يُدمج تلقائيًا مع هذا الفندق.","checkedDate":"29 ديسمبر 2026","evidenceLabel":"تصنيف رسمي + بيانات منشورة"},"madina:جراند بلازا المدينه":{"source":"مجموعة ميسان","facts":{"داخل الفندق":"يذكر المشغّل تكييفًا وواي فاي ومقهى وإفطارًا عند الطلب؛ راجع شمول الوجبات ببرنامج الرحلة."}},"madina:نسك المدينه":{"source":"وزارة السياحة السعودية – https://tourism.sa/en/e-services/forms/licensed-activities-inquiry؛ مجموعة فنادق نسك https://www.linkedin.com/company/nuskhotels ؛ العنوان من الموضع المراجع سابقًا","facts":{"التصنيف الرسمي":"نجمة واحدة حسب وزارة السياحة السعودية، مراجعة 29 ديسمبر 2026.","المنطقة":"شارع سعد بن عبادة، حي بني خدرة، المدينة المنورة 42316 حسب الموضع السابق المراجع.","الهوية":"نسك المدينة فندق مستقل عن نسك طيبة ونسك الهجرة، وفق صفحة مجموعة فنادق نسك المنشورة.","الترخيص الفندقي":"10000988 · ساري حسب السجل عند المراجعة حتى 2029-09-26، وقد تتغير الحالة لاحقًا."},"missing":"مسار المشي الفعلي وطبيعة الطريق والمسافة الدقيقة لم نقسها ميدانيًا. نوع الغرفة والتسكين والخدمات المشمولة حسب تأكيد الشركة. صور الغرف والفندق غير متاحة بإذن لنا. الباص والمصاعد وملاءمة كبار السن لم نتأكد منها.","checkedDate":"29 ديسمبر 2026","evidenceLabel":"تصنيف رسمي + بيانات منشورة"},"hotel:انجم مكه":{"source":"وزارة السياحة السعودية – https://tourism.sa/en/e-services/forms/licensed-activities-inquiry؛ موقع الفندق: https://anjumhotels.com/en/ و https://anjumhotels.com/en/rooms-suites/services-amenities/ و https://anjumhotels.com/en/hotel-overview/faq/ و https://anjumhotels.com/en/rooms-suites/deluxe-twin-room-obj-0-15737.html","facts":{"التصنيف الرسمي":"5 نجوم حسب وزارة السياحة السعودية، مراجعة 29 ديسمبر 2026.","المنطقة":"شارع أم القرى بجوار توسعة الملك عبد الله، مكة المكرمة وفق الفندق.","الوصول للحرم":"يذكر الفندق مدخلًا خاصًا للحرم ونحو 50 خطوة إلى بوابة الملك عبد الله الجديدة؛ ليست مسافة مشي قسناها.","داخل الفندق":"26 مصعدًا، مطاعم ومقاه، واي فاي، ثلاجة صغيرة ومتجر صغير بحسب الفندق.","سهولة الوصول":"غرف مجهزة وكراسٍ متحركة وفق الفندق؛ راجع ملاءمة الطريق والخدمات لحالة المسافر.","الغرف":"غرفة Deluxe Twin بسريرين وإمكانية سرير إضافي وفق الفندق؛ الرباعي الفعلي المتعاقد عليه يحتاج تأكيدًا.","الترخيص الفندقي":"10001487 · ساري حسب السجل عند المراجعة حتى 2029-04-04، وقد تتغير حالة الترخيص لاحقًا."},"missing":"مسافة المشي الفعلية وزمنها وطبيعة الطريق والبوابة الأقرب تحتاج تحققًا. نوع الغرفة والتسكين النهائي حسب تأكيد الشركة. صورتان تاريخيتان لواجهة الفندق متاحتان بترخيص منفصل؛ صور الغرف الحالية غير متاحة بإذن لنا.","checkedDate":"29 ديسمبر 2026","evidenceLabel":"تصنيف رسمي + بيانات منشورة"},"hotel:ياقوته الطلائع":{"source":"وزارة السياحة السعودية – https://tourism.sa/en/e-services/forms/licensed-activities-inquiry؛ موقع معالم للسياحة، ترخيص مصري 1072: https://maalemtours.com/hotels/yaqotat-al-talaea/ و https://maalemtours.com/umrah/jan-21-10d-5/ ؛ بيانات المشغّل تقديرية وليست تصنيفًا حكوميًا","facts":{"التصنيف الرسمي":"نجمة واحدة حسب وزارة السياحة السعودية، مراجعة 29 ديسمبر 2026.","المنطقة":"محبس الجن، بجوار العزيزية وخلف الجاد، بحسب معالم للسياحة.","المسافة المعلنة":"المشغّل يذكر 2.2 كم خطًا مستقيمًا ونحو 3 كم مشيًا (40 دقيقة تقديريًا)؛ لم نتحقق مستقلًا من المسار.","الانتقالات":"يذكر المشغّل حافلة الفندق، ونحو 5 دقائق تقديريًا، والمواعيد وزحام المواسم حسب التأكيد.","داخل الفندق":"يذكر المشغّل تكييفًا وحمامًا خاصًا وتلفازًا وواي فاي وركنًا للأطفال.","الغرف":"المشغّل يذكر الغرف الثنائية والرباعية؛ البرنامج يعرض أسعار الثلاثي أيضًا. نوع الغرفة الفعلي حسب التأكيد.","الترخيص الفندقي":"10010129 · ساري حسب السجل عند المراجعة حتى 2028-03-04، وقد تتغير حالة الترخيص لاحقًا."},"missing":"تصنيف المشغّل يختلف عن سجل الوزارة؛ المعروض هنا هو تصنيف الوزارة فقط. مسافة المشي الفعلية وزمنها وطبيعة الطريق والبوابة الأقرب تحتاج تحققًا. نوع الغرفة والتسكين النهائي حسب تأكيد الشركة. الصور الفعلية غير متاحة بإذن لنا. مواعيد ومسار الحافلة وملاءمة كبار السن تحتاج تأكيدًا.","checkedDate":"29 ديسمبر 2026","evidenceLabel":"تصنيف رسمي + بيانات منشورة"},"hotel:دره المنوره":{"source":"وزارة السياحة السعودية – https://tourism.sa/en/e-services/forms/licensed-activities-inquiry؛ شركة معالم للسياحة، البرنامج: https://maalemtours.com/umrah/jan-21-10d-4/","facts":{"التصنيف الرسمي":"نجمة واحدة حسب وزارة السياحة السعودية، مراجعة 29 ديسمبر 2026.","المنطقة":"شارع إبراهيم الخليل بمكة وفق إعلان معالم للسياحة.","الغرف":"البرنامج يعلن أسعارًا للثنائي والثلاثي والرباعي؛ الغرف الفعلية والخدمات تحتاج تأكيدًا.","الترخيص الفندقي":"10035545 · ساري حسب السجل عند المراجعة حتى 2029-11-05، وقد تتغير حالة الترخيص لاحقًا."},"missing":"مسافة المشي الفعلية وزمنها وطبيعة الطريق والبوابة الأقرب تحتاج تحققًا. نوع الغرفة والتسكين النهائي حسب تأكيد الشركة. الصور الفعلية غير متاحة بإذن لنا. الانتقالات والمصاعد والخدمات وإتاحة كبار السن لم نتأكد منها.","checkedDate":"29 ديسمبر 2026","evidenceLabel":"تصنيف رسمي + بيانات منشورة"},"hotel:ابراج نوازي":{"source":"وزارة السياحة السعودية – https://tourism.sa/en/e-services/forms/licensed-activities-inquiry؛ سجل وزارة السياحة السعودية؛ خدمات الفندق غير متحققة من المشغّل","facts":{"التصنيف الرسمي":"3 نجوم حسب وزارة السياحة السعودية، مراجعة 29 ديسمبر 2026.","المنطقة":"مكة المكرمة حسب سجل الترخيص؛ عنوان الفندق وطريق المشي يحتاجان تحققًا.","الترخيص الفندقي":"10006951 · ساري حسب السجل عند المراجعة حتى 2027-12-04، وقد تتغير حالة الترخيص لاحقًا."},"missing":"مسافة المشي الفعلية وزمنها وطبيعة الطريق والبوابة الأقرب تحتاج تحققًا. نوع الغرفة والتسكين النهائي حسب تأكيد الشركة. الصور الفعلية غير متاحة بإذن لنا. الانتقالات والمصاعد والخدمات وإتاحة كبار السن لم نتأكد منها. الاسم البديل «أبراج النوازي» لم ندمجه تلقائيًا.","checkedDate":"29 ديسمبر 2026","evidenceLabel":"تصنيف رسمي + بيانات منشورة"},"hotel:الشهداء":{"source":"وزارة السياحة السعودية – https://tourism.sa/en/e-services/forms/licensed-activities-inquiry؛ المشغّل: https://palmrich.com/about/","facts":{"التصنيف الرسمي":"4 نجوم حسب وزارة السياحة السعودية، مراجعة 29 ديسمبر 2026.","المنطقة":"شارع أجياد بمكة المكرمة.","الإقامة":"يذكر موقع إدارة الفندق 502 غرفة وجناحًا.","الترخيص الفندقي":"10001669 · ساري حسب السجل عند المراجعة حتى 2029-04-12، وقد تتغير حالة الترخيص لاحقًا."},"missing":"مسافة المشي الفعلية وزمنها وطبيعة الطريق والبوابة الأقرب تحتاج تحققًا. نوع الغرفة والتسكين النهائي حسب تأكيد الشركة. الصور الفعلية غير متاحة بإذن لنا.","checkedDate":"29 ديسمبر 2026","evidenceLabel":"تصنيف رسمي + بيانات منشورة"},"hotel:الماسه جراند":{"source":"وزارة السياحة السعودية – https://tourism.sa/en/e-services/forms/licensed-activities-inquiry؛ المشغّل: https://maysangroup.com/hotels/al-massa-grand-hotel/","facts":{"التصنيف الرسمي":"3 نجوم حسب وزارة السياحة السعودية، مراجعة 29 ديسمبر 2026.","المنطقة":"4404 شارع أجياد، الحجلة.","المسافة المعلنة":"يذكر المشغّل 450 مترًا من المسجد الحرام؛ ليست قياسًا موثقًا لمسار المشي.","داخل الفندق":"يذكر ميسان 990 غرفة وثلاثة مطاعم.","الترخيص الفندقي":"10002588 · ساري حسب السجل عند المراجعة حتى 2029-10-12، وقد تتغير حالة الترخيص لاحقًا."},"missing":"مسافة المشي الفعلية وزمنها وطبيعة الطريق والبوابة الأقرب تحتاج تحققًا. نوع الغرفة والتسكين النهائي حسب تأكيد الشركة. الصور الفعلية غير متاحة بإذن لنا.","checkedDate":"29 ديسمبر 2026","evidenceLabel":"تصنيف رسمي + بيانات منشورة"},"madina:وفاده الزهراء":{"source":"وزارة السياحة السعودية – https://tourism.sa/en/e-services/forms/licensed-activities-inquiry؛ المشغّل: https://www.alzuhdigrouphotels.com/ar/hotels/5","facts":{"التصنيف الرسمي":"نجمة واحدة حسب وزارة السياحة السعودية، مراجعة 29 ديسمبر 2026.","المنطقة":"المنطقة الغربية، شارع السلام الرئيسي.","داخل الفندق":"يذكر موقع المجموعة مطعمًا وستة مصاعد.","الغرف":"يعرض المشغّل مخططًا للتسكين؛ نوع الغرفة الفعلي حسب التأكيد.","الترخيص الفندقي":"10007170 · ساري حسب السجل عند المراجعة حتى 2029-12-25، وقد تتغير حالة الترخيص لاحقًا."},"missing":"مسافة المشي الفعلية وزمنها وطبيعة الطريق والبوابة الأقرب تحتاج تحققًا. نوع الغرفة والتسكين النهائي حسب تأكيد الشركة. الصور الفعلية غير متاحة بإذن لنا.","checkedDate":"29 ديسمبر 2026","evidenceLabel":"تصنيف رسمي + بيانات منشورة"},"hotel:سدره الاحسان":{"source":"وزارة السياحة السعودية – https://tourism.sa/en/e-services/forms/licensed-activities-inquiry؛ سجل الترخيص اَلْفُنْدُقِي والموضع المراجع سابقًا؛ لم نجد مصدرًا أوليًا موثوقًا للخدمات","facts":{"التصنيف الرسمي":"نجمتان حسب وزارة السياحة السعودية، مراجعة 29 ديسمبر 2026.","المنطقة":"العزيزية، مكة المكرمة وفق الموضع المراجع سابقًا. العنوان المفصل ومسار المشي يحتاجان تأكيدًا.","الترخيص الفندقي":"10004540 · ساري حسب السجل عند المراجعة حتى 2029-03-26، وقد تتغير الحالة لاحقًا."},"missing":"مسار المشي الفعلي وطبيعة الطريق والمسافة الدقيقة لم نقسها ميدانيًا. نوع الغرفة والتسكين والخدمات المشمولة حسب تأكيد الشركة. صور الغرف والفندق غير متاحة بإذن لنا. الانتقالات والمصاعد والخدمات وملاءمة كبار السن تحتاج تأكيدًا.","checkedDate":"29 ديسمبر 2026","evidenceLabel":"تصنيف رسمي + بيانات منشورة"},"hotel:سنود الريان":{"source":"وزارة السياحة السعودية – https://tourism.sa/en/e-services/forms/licensed-activities-inquiry؛ المشغّل https://www.snoodhotels.sa/ar/hotel/2","facts":{"التصنيف الرسمي":"نجمتان حسب وزارة السياحة السعودية، مراجعة 29 ديسمبر 2026.","المنطقة":"أجياد، ريع بخش، بجوار الأنفاق بحسب الفندق.","المسافة المعلنة":"يذكر الفندق 1.5 كيلومتر من الحرم دون تحديد طريقة القياس؛ لا نعتبرها مسافة مشي.","المواصلات العامة":"يذكر الفندق حافلة مكة رقم 5، موقف 18 على بُعد 50 مترًا؛ الجدول والتوافر وطريق الوصول يحتاجان مراجعة.","داخل الفندق":"تكييف، تلفاز، ثلاجة وغلاية، واي فاي، استقبال 24 ساعة، مقهى ومواقف خاصة حسب الفندق.","سهولة الوصول":"الفندق يذكر غرفًا ملائمة لاحتياجات الحركة والسمع والبصر؛ التوافر والطريق الخارجي يحتاجان تأكيدًا.","ملاحظة":"الموقع الرسمي يذكر أعمال صيانة في بعض الطوابق؛ راجع الحالة والتسكين قبل الحجز.","الترخيص الفندقي":"10001983 · ساري حسب السجل عند المراجعة حتى 2029-03-17، وقد تتغير الحالة لاحقًا."},"missing":"مسار المشي الفعلي وطبيعة الطريق والمسافة الدقيقة لم نقسها ميدانيًا. نوع الغرفة والتسكين والخدمات المشمولة حسب تأكيد الشركة. صور الغرف والفندق غير متاحة بإذن لنا. لا يُضمن موعد الحافلة أو مستوى الطابق أو إتاحة غرفة مهيأة.","checkedDate":"29 ديسمبر 2026","evidenceLabel":"تصنيف رسمي + بيانات منشورة"},"madina:جوهره الرشيد":{"source":"وزارة السياحة السعودية – https://tourism.sa/en/e-services/forms/licensed-activities-inquiry؛ المشغّل https://jawharatalrasheedhotel.com/ ؛ الرقم المعروض رقم سجل الوزارة","facts":{"التصنيف الرسمي":"نجمة واحدة حسب وزارة السياحة السعودية، مراجعة 29 ديسمبر 2026.","المنطقة":"6331 شارع الحسن بن علي، حي النقا، المنطقة المركزية الغربية، حسب موقع الفندق.","المسافة المعلنة":"الفندق يذكر 4 دقائق سيرًا للمسجد النبوي و10 دقائق للروضة وباب الزيارة للنساء؛ ليست قياسًا مستقلًا أو مسارًا مضمونًا.","الغرف":"يذكر الفندق ثنائيًا وثلاثيًا ورباعيًا وغرفًا مهيأة وأجنحة؛ 540 غرفة وجناح حسب الموقع.","داخل الفندق":"مطعم يتسع لـ800 مقعد ومقهى على مدار اليوم، واي فاي وميني بار، إعداد القهوة والشاي. الوجبات حسب برنامج الشركة.","سهولة الوصول":"غرف مهيأة لبعض الاحتياجات؛ راجع توفرها والطريق الخارجي مع الفندق والشركة.","الترخيص الفندقي":"10007642 · ساري حسب السجل عند المراجعة حتى 2030-02-23، وقد تتغير الحالة لاحقًا."},"missing":"مسار المشي الفعلي وطبيعة الطريق والمسافة الدقيقة لم نقسها ميدانيًا. نوع الغرفة والتسكين والخدمات المشمولة حسب تأكيد الشركة. صور الغرف والفندق غير متاحة بإذن لنا. لم نعتمد الإحداثيات السابقة لاختلاف العنوان الحالي المنشور.","checkedDate":"29 ديسمبر 2026","evidenceLabel":"تصنيف رسمي + بيانات منشورة"},"hotel:الماسه دار الفائزين":{"source":"وزارة السياحة السعودية – https://tourism.sa/en/e-services/forms/licensed-activities-inquiry؛ المشغّل https://www.tadawl-aljazera.com/","facts":{"التصنيف الرسمي":"4 نجوم حسب وزارة السياحة السعودية، مراجعة 29 ديسمبر 2026.","المنطقة":"شارع أجياد – السد، الحجلة، مكة، بحسب موقع المجموعة.","داخل الفندق":"يذكر موقع الفندق مصاعد وخدمة غرف. لم يتأكد نوع الغرفة الرباعية وخدمة النقل إلى الحرم تحديدًا.","الترخيص الفندقي":"10002074 · ساري حسب السجل عند المراجعة حتى 2028-03-26، وقد تتغير الحالة لاحقًا."},"missing":"مسار المشي الفعلي وطبيعة الطريق والمسافة الدقيقة لم نقسها ميدانيًا. نوع الغرفة والتسكين والخدمات المشمولة حسب تأكيد الشركة. صور الغرف والفندق غير متاحة بإذن لنا. لا نعرض مسافة مشي غير مقاسة أو مواعيد نقل غير مؤكدة.","checkedDate":"29 ديسمبر 2026","evidenceLabel":"تصنيف رسمي + بيانات منشورة"},"madina:اركان المنار":{"source":"وزارة السياحة السعودية – https://tourism.sa/en/e-services/forms/licensed-activities-inquiry؛ المشغّل https://maysangroup.com/ar/hotels/arkan-al-manar/","facts":{"التصنيف الرسمي":"نجمة واحدة حسب وزارة السياحة السعودية، مراجعة 29 ديسمبر 2026.","المنطقة":"شارع أم سلمة بنت أبي أميمة، المنطقة المركزية وفق ميسان.","المسافة المعلنة":"يذكر المشغّل 3 دقائق سيرًا للمسجد النبوي؛ لم نقس المسار مستقلًا.","داخل الفندق":"مطعم وتكييف وواي فاي وثلاجة صغيرة وحمام خاص وخدمة غرف بحسب ميسان.","سهولة الوصول":"مرافق لذوي الاحتياجات الخاصة وفق المشغّل؛ التوافر والملاءمة تحتاجان تأكيدًا.","الترخيص الفندقي":"10009033 · ساري حسب السجل عند المراجعة حتى 2027-09-09، وقد تتغير الحالة لاحقًا."},"missing":"مسار المشي الفعلي وطبيعة الطريق والمسافة الدقيقة لم نقسها ميدانيًا. نوع الغرفة والتسكين والخدمات المشمولة حسب تأكيد الشركة. صور الغرف والفندق غير متاحة بإذن لنا.","checkedDate":"29 ديسمبر 2026","evidenceLabel":"تصنيف رسمي + بيانات منشورة"},"madina:جوار الاندلس":{"source":"وزارة السياحة السعودية – https://tourism.sa/en/e-services/forms/licensed-activities-inquiry؛ المشغّل https://www.andalusphg.com/hotel/38 ؛ تصنيف المشغّل المعلن يختلف عن سجل الوزارة","facts":{"التصنيف الرسمي":"3 نجوم حسب وزارة السياحة السعودية، مراجعة 29 ديسمبر 2026.","المنطقة":"المنطقة المركزية الجنوبية حسب مشغّل الفندق.","المسافة المعلنة":"يذكر المشغّل 40 مترًا من المسجد النبوي؛ ليست مسافة مشي متحققة.","الغرف":"يذكر المشغّل غرفًا متنوعة؛ نوع الغرفة المتعاقد عليها غير مؤكد.","الترخيص الفندقي":"10013009 · ساري حسب السجل عند المراجعة حتى 2029-02-25، وقد تتغير الحالة لاحقًا."},"missing":"مسار المشي الفعلي وطبيعة الطريق والمسافة الدقيقة لم نقسها ميدانيًا. نوع الغرفة والتسكين والخدمات المشمولة حسب تأكيد الشركة. صور الغرف والفندق غير متاحة بإذن لنا. المعروض هو تصنيف سجل الوزارة، وليس التصنيف التسويقي للمشغّل.","checkedDate":"29 ديسمبر 2026","evidenceLabel":"تصنيف رسمي + بيانات منشورة"}});
function verifiedDynamicFacts119(h,matches){
 const panel=D.querySelector('.facts'),record=h&&verifiedFacts119[TARGET];
 if(!record){if(panel?.dataset.verifiedFacts119){delete panel.dataset.verifiedFacts119;panel.replaceChildren(el('h2','','معلومات الفندق'),el('p','','نعرض فقط البيانات المتحققة، ولا نفترض المسافة أو التصنيف أو نوع الغرف.'))}return}
 $('dynamic-facts').textContent=matches.every(m=>m.conditional)?'اسم الفندق ضمن بدائل الإقامة؛ المعلومات تخص الفندق المذكور فقط، والتسكين النهائي حسب تأكيد الشركة.':(record.evidenceLabel?'الاسم والموقع من مصادر منشورة؛ بعض التفاصيل والصور لسه محتاجة مراجعة.':'معلومات الفندق من المصدر المشغّل؛ بعض التفاصيل والصور لسه محتاجة مراجعة.');
 if(panel.dataset.verifiedFacts119===TARGET)return;
 panel.dataset.verifiedFacts119=TARGET;
 const head=el('div','section-head'),title=el('div');title.append(el('span','eyebrow','معلومات الفندق'),el('h2','','قبل ما تختار رحلتك'));head.append(title,el('span','tag',record.evidenceLabel||'مصدر مشغّل الفندق'));
 const grid=el('div','facts-grid');for(const [label,value] of Object.entries(record.facts)){const item=el('article');item.append(el('h3','',label),el('p','',value));grid.append(item)}
 const notice=el('div','notice');notice.append(el('b','','تفاصيل تحتاج مراجعة'),el('p','',record.missing||'مسار المشي وتصنيف النجوم وصور الغرف لم نتحقق منها. راجع التسكين والخدمات المرتبطة بالرحلة مع الشركة.'));
 panel.replaceChildren(head,grid,notice,el('small','source','المصدر: '+record.source+' · مراجعة '+(record.checkedDate||'28 ديسمبر 2026')+'. ليست مراجعة ميدانية من سفير.'));
}
function dynamicInfo(){if(!DYNAMIC||!live())return;const matches=rows.flatMap(x=>x.matches).filter(h=>h.identity===TARGET),h=matches[0];if(!h){D.querySelector('h1').textContent='الفندق غير موجود في البرامج الحالية';$('dynamic-facts').textContent='لا توجد بيانات مؤكدة لهذا الاسم حاليًا.';verifiedDynamicFacts119(null,[]);return}D.querySelector('h1').textContent=safe(h.label);D.title=safe(h.label)+' | سفير الحرمين';$('dynamic-city').textContent=h.city==='hotel'?'مكة المكرمة':'المدينة المنورة';$('dynamic-facts').textContent=h.group?'مجموعة فنادق كما وردت بالإعلان؛ الفندق النهائي يحتاج تأكيدًا.':matches.every(m=>m.conditional)?'اسم وارد ضمن بدائل الإقامة المعلنة، وليس تأكيدًا نهائيًا للفندق.':'اسم الفندق كما ورد في البرامج الحالية. لم نتحقق بعد من كل التفاصيل والصور.';verifiedDynamicFacts119(h,matches)}
function ensureDirectoryRows(){if(!live())return;const cards=new Map([...D.querySelectorAll('.hotel-directory-item')].map(c=>[c.dataset.id,c])),recs=new Map;for(const row of rows)for(const h of row.matches)if(!recs.has(h.identity))recs.set(h.identity,h);for(const [id,c]of cards)if(c.dataset.dynamic==='1'&&!recs.has(id)){comparison.delete(id);c.remove()}for(const [id,h]of recs){if(cards.has(id)||!/^(hotel|madina):[\p{L}\p{N} ]{1,160}$/u.test(id))continue;const c=el('article','program-card hotel-directory-item');c.dataset.id=id;c.dataset.dynamic='1';const verified=verifiedFacts119[id];c.dataset.facts=JSON.stringify(verified?.facts||{});c.dataset.city=h.city==='hotel'?'مكة المكرمة':'المدينة المنورة';c.dataset.name=safe(h.label);c.append(el('h3','',c.dataset.name),el('p','',c.dataset.city),el('p','',h.group?'مجموعة فنادق؛ الفندق النهائي يحتاج تأكيدًا.':verified?(verified.evidenceLabel?'هوية وموقع من مصادر منشورة؛ بعض التفاصيل تحتاج مراجعة.':'معلومات موثقة من مشغّل الفندق؛ بعض التفاصيل والصور تحتاج مراجعة.'):'اسم معلن؛ بيانات الفندق تحتاج مراجعة.'),el('p','live-hotel-count',''));const a=el('a','trip-link','تفاصيل الفندق والبرامج'),u=new URL('hotels/',ROOT);u.searchParams.set('hotel',id);a.href=g.SafirHotelPhoto115?.hotelUrl(id,0)||u.href;c.append(a);if(!h.group){const l=el('label'),i=el('input','compare-option');i.type='checkbox';i.value=id;l.append(i,D.createTextNode(' أضف للمقارنة'));c.append(l)}$('hotel-list').append(c)}}
// R124: rule-based hotel choice using the same current public reader; no network/model calls.
const adviserChoices124={season:['الكل','رجب','شعبان','رمضان','العشر الأواخر','شوال'],priority:['budget','bus','walk','senior'],airport:['','borg','cairo','other']};
let adviserSubmitted124=false;
function adviserBudget124(){const raw=digits($('ha-budget')?.value||'').trim();if(!raw)return null;if(!/^\d{1,8}$/.test(raw)&&!/^\d{1,3}(?:[,،٬ ]\d{3}){1,2}$/.test(raw))return NaN;const s=raw.replace(/[,،٬ ]/g,'');return +s>0&&+s<=50000000?+s:NaN}
function adviserDays124(n){return n===1?'يوم واحد':n===2?'يومان':Number(n).toLocaleString('ar-EG')+(n>=3&&n<=10?' أيام':' يومًا')}
function adviserTitle124(v){return safe(v).replace(/(?<![0-9٠-٩])([0-9٠-٩]{1,2})\s*(?:أيام|ايام|يومًا|يوما|يوم)(?![\p{L}])/gu,(_,n)=>adviserDays124(Number(digits(n))))}
const adviserRoomLabel124=r=>'سعر الفرد في الغرفة '+(['الرباعية','الثلاثية','الثنائية'][r]||'المختارة');
function adviserState124(){
 return {city:$('hotel-city').value,room:Number($('room').value),days:Number($('duration').value),q:key($('hotel-search').value||''),budget:adviserBudget124(),season:$('ha-season').value,airport:$('ha-airport').value,priority:$('ha-priority').value}
}
function adviserSync124(){
 if(!isDirectory||!$('hotel-adviser124'))return;
 $('ha-city').value=$('hotel-city').value;$('ha-room').value=$('room').value;
 const opts=[...$('duration').options].map(o=>new Option(o.textContent,o.value));
 $('ha-days').replaceChildren(...opts);$('ha-days').value=$('duration').value;
}
function adviserQuery124(u){
 if(!isDirectory||!$('hotel-adviser124'))return;
 const s=adviserState124();if(adviserSubmitted124)u.searchParams.set('ha','1');
 if(s.budget!==null&&Number.isFinite(s.budget))u.searchParams.set('haBudget',String(s.budget));
 if(adviserChoices124.season.includes(s.season)&&s.season!=='الكل')u.searchParams.set('haSeason',s.season);
 if(adviserChoices124.priority.includes(s.priority)&&s.priority!=='budget')u.searchParams.set('haPriority',s.priority);
 if(adviserChoices124.airport.includes(s.airport)&&s.airport)u.searchParams.set('haAirport',s.airport);
}
function adviserInvalidate124(){
 if(!isDirectory||!$('ha-results'))return;
 if(adviserSubmitted124||$('ha-results').childElementCount){adviserSubmitted124=false;$('ha-results').replaceChildren(el('p','status','اختياراتك اتغيرت. اضغط على «رشح لي الفنادق» لتحديث النتيجة.'))}
}
function adviserFacts124(id,card){
 if(verifiedFacts119[id])return verifiedFacts119[id].facts||{};
 try{return JSON.parse(card?.dataset.facts||'{}')}catch(_){return {}}
}
function adviserEvidence124(facts,priority){
 const values=Object.values(facts);
 // Walk/senior claims are never inferred from operator straight-line metres, general access or transfers.
 if(priority==='bus'){
  const t=facts['الانتقالات'];if(typeof t==='string'&&/حافل[ةه]|خدمة نقل إلى الحرم|خدمة نقل للحرم/.test(t))return {exact:true,known:true,text:t};
  return {exact:false,known:false,text:'خدمة النقل للحرم ومواعيدها لم نتحقق منها.'}
 }
 if(priority==='walk'){
  const t=facts['المسافة المعلنة']||facts['الموقع'];
  return {exact:false,known:!!t,text:t?(t+' · لم نتحقق من مسار ومدة المشي الفعلية.'):'لم نتحقق من مسار ومدة المشي الفعلية للحرم.'}
 }
 if(priority==='senior'){
  const t=facts['سهولة الوصول']||facts['الوصول']||values.find(x=>typeof x==='string'&&/ذوي الإعاقة|ذوي الاحتياجات الخاصة|صعوبات الحركة/.test(x));
  return {exact:false,known:!!t,text:t?(t+' · لا يكفي لإثبات ملاءمة الفندق لكبار السن؛ راجع المصاعد والطريق واحتياجك الشخصي.'):'لم نتحقق من المصاعد وطبيعة الطريق أو ملاءمة الفندق لكبار السن.'}
 }
 return {exact:true,known:Object.keys(facts).length>0,text:Object.keys(facts).length?'معلومات منشورة من مشغّل الفندق متاحة في صفحته.':'اسم الفندق في الإعلان؛ تفاصيل الفندق نفسها تحتاج مراجعة.'}
}
function adviserAirport124(o,want){
 const text=airport(o);
 if(!want)return {exact:true,other:false,text};
 if(want==='borg'&&text==='برج العرب'||want==='cairo'&&text==='القاهرة'||want==='other'&&!['برج العرب','القاهرة','القاهرة أو برج العرب','مطار يحتاج تأكيد'].includes(text))return {exact:true,other:false,text};
 const uncertain=text==='مطار يحتاج تأكيد'||text==='القاهرة أو برج العرب'&&['borg','cairo'].includes(want);
 return {exact:false,other:!uncertain,text}
}
function adviserSeason124(o,v){return v==='الكل'||normalize([o.title,o.period,o.season].join(' ')).includes(normalize(v))}
function adviserCard124(x,s,kind){
 const {o,firm,h,price,evidence,port,full,conditional,facts}=x;
 const c=el('article','program-card ha-card124');c.dataset.hotelId=h.identity;c.dataset.tripId=o.id;c.dataset.kind=kind;
 c.append(el('span','company-name',firm.label),el('h3','',safe(h.label)),el('p','',adviserTitle124(o.title)||'برنامج عمرة'));
 const priceText=price===null?'السعر عند الطلب':(risk(o).starting?'يبدأ من ':'')+money(price);
 c.append(el('p','ha-price-label124',adviserRoomLabel124(s.room)),el('p','price',priceText),el('p','',ROOMS[s.room]+' · '+adviserDays124(s.days)+' · '+port.text+(iso(o.start)?' · '+dateLabel(o.start):safe(o.period)?' · '+safe(o.period):'')));
 const why=el('ul','ha-reasons124');
 why.append(el('li','',s.city?'الفندق في '+s.city:'المدينة: '+(h.city==='hotel'?'مكة المكرمة':'المدينة المنورة')));
 if(s.season!=='الكل')why.append(el('li','','الموسم المطلوب وارد في الإعلان: '+s.season));
 if(s.budget!==null&&price!==null)why.append(el('li','',full?'سعر الفرد المنشور ضمن الميزانية المحددة.':'السعر المنشور ضمن الميزانية، لكن التكلفة الكاملة ليست مؤكدة.'));
 if(s.budget!==null&&price===null)why.append(el('li','','لا يمكن التحقق من الميزانية لعدم إعلان سعر التسكين المطلوب.'));
 if(!port.exact)why.append(el('li','caution',port.other?'مطار مختلف عن اختيارك.':'مطار السفر النهائي يحتاج تأكيدًا.'));
 if(conditional)why.append(el('li','caution','الفندق من البدائل أو الأسماء المتقاربة؛ التسكين النهائي يحتاج تأكيدًا.'));
 if(!full)why.append(el('li','caution',note(o)||'أساس تكلفة التسكين المطلوب يحتاج تأكيدًا قبل المقارنة.'));
 why.append(el('li',evidence.exact?'':'caution',evidence.text));
 c.append(why);
 if(s.priority==='bus'&&evidence.exact)c.append(el('p','caution','النقل معلن من مشغّل الفندق، وليس ضمانًا لشمول الانتقالات في الرحلة؛ راجع المواعيد والتوافر.'));
 const a=el('a','trip-link','افتح البرنامج وراجع التفاصيل'),u=new URL(ROOT);u.searchParams.set('trip',o.id);u.searchParams.set('room',String(s.room));a.href=u.href;
 const profile=el('a','outline','معلومات الفندق والبرامج'),v=new URL('hotels/',ROOT);v.searchParams.set('hotel',h.identity);v.searchParams.set('room',String(s.room));profile.href=g.SafirHotelPhoto115?.hotelUrl(h.identity,s.room)||v.href;
 for(const link of [a,profile])link.addEventListener('click',e=>{if(!live()){e.preventDefault();adviserRender124()}});
 c.append(a,profile);return c
}
function adviserRender124(){
 if(!isDirectory||!$('ha-results'))return;
 adviserSync124();if(!adviserSubmitted124)return;
 const out=$('ha-results');out.replaceChildren();
 if(!live()){out.append(el('p','notice','بيانات البرامج الحالية غير متاحة؛ مش هنعرض ترشيحات أو أسعار قديمة.'));return}
 const s=adviserState124();if(Number.isNaN(s.budget)){out.append(el('p','notice','اكتب ميزانية صحيحة للفرد بالجنيه أو سيبها فاضية.'));return}
 const cards=new Map([...D.querySelectorAll('.hotel-directory-item')].map(c=>[c.dataset.id,c]));
 const exact=[],near=[],other=[];
 for(const row of rows){
  const {o,firm,matches}=row;
  if(g.DurationPrice119.duration(o)!==s.days||!adviserSeason124(o,s.season))continue;
  const price=positive(o.prices?.[s.room])&&String(o.currency||'EGP').toUpperCase()==='EGP'?o.prices[s.room]:null;
  if(s.budget!==null&&price!==null&&price>s.budget)continue;
  const full=price!==null&&g.eligiblePrice95(o,s.room);
  const port=adviserAirport124(o,s.airport);
  for(const h of matches){
   if(h.group||s.city&&s.city!==(h.city==='hotel'?'مكة المكرمة':'المدينة المنورة')||s.q&&!key(h.label).includes(s.q))continue;
   const facts=adviserFacts124(h.identity,cards.get(h.identity)),evidence=adviserEvidence124(facts,s.priority),conditional=ambiguousHotel(h);
   const x={o,firm,h,price,evidence,port,full,conditional,facts};
   if(port.other)other.push(x);else if(full&&port.exact&&!conditional&&evidence.exact)exact.push(x);else near.push(x)
  }
 }
 const date=x=>String(x.o.start||'9999');
 const stable=(a,b)=>date(a).localeCompare(date(b))||a.h.label.localeCompare(b.h.label,'ar')||a.o.id.localeCompare(b.o.id);
 const exactSort=(a,b)=>Number(b.evidence.known)-Number(a.evidence.known)||(a.price-b.price)||stable(a,b);
 // Never rank incomplete fares by numeric price, nor treat operator metres as verified walking distance.
 const alternativeSort=(a,b)=>Number(b.evidence.known)-Number(a.evidence.known)||Number(b.full)-Number(a.full)||Number(a.conditional)-Number(b.conditional)||Number(b.port.exact)-Number(a.port.exact)||stable(a,b);
 function choose(items,sort,skip=new Set()){
  const selected=[];for(const x of items.slice().sort(sort)){if(skip.has(x.h.identity))continue;skip.add(x.h.identity);selected.push(x);if(selected.length===3)break}return selected
 }
 const used=new Set(),a=choose(exact,exactSort,used),b=choose(near,alternativeSort,used),c=choose(other,alternativeSort,new Set(used));
 const criteria=[s.city||'مكة والمدينة',ROOMS[s.room],adviserDays124(s.days),s.season,s.budget===null?'أي ميزانية':money(s.budget)+' للفرد',({borg:'برج العرب',cairo:'القاهرة',other:'مطارات أخرى'})[s.airport]||'كل المطارات',({budget:'ميزانية وسعر معلن',bus:'انتقالات معلنة من الفندق',walk:'أفضلية المشي',senior:'كبار السن'})[s.priority]];
 if(s.q)criteria.push('فلتر اسم الفندق الحالي');
 out.append(el('p','status','اختياراتك: '+criteria.join(' · ')));
 const heading=el('h3','','فنادق مرتبطة ببرامج تطابق الشروط المعلنة');out.append(heading);
 if(a.length){out.append(el('p','','الترشيحات مش ضمانًا للحجز أو السعر النهائي. السعر أساس معلن قابل للمقارنة لنفس المدة والتسكين.'));const grid=el('div','program-grid');a.forEach(x=>grid.append(adviserCard124(x,s,'exact')));out.append(grid)}
 else out.append(el('p','notice','ملقيناش فندقًا مرتبطًا ببرنامج يطابق كل الشروط المعلنة والقابلة للتحقق. تقدر تعدّل الاختيارات، أو تراجع البدائل التالية.'));
 if(b.length){out.append(el('h3','','بدائل تحتاج تأكيدًا'));out.append(el('p','','دي مش نتائج مطابقة لكل شروطك. بنوضح السبب، من غير ترتيب حسب أسعار غير مكتملة أو افتراض مسافة مشي أو ملاءمة لكبار السن.'));const grid=el('div','program-grid');b.forEach(x=>grid.append(adviserCard124(x,s,'near')));out.append(grid)}
 if(c.length){const det=el('details','facts');det.append(el('summary','','بدائل اختيارية من مطارات أخرى'));det.append(el('p','','تظهر فقط لو حابب تغيّر مطار السفر. ليست مطابقة للمطار المطلوب.'));const grid=el('div','program-grid');c.forEach(x=>grid.append(adviserCard124(x,s,'other')));det.append(grid);out.append(det)}
 if(!a.length&&!b.length&&!c.length)out.append(el('p','','مفيش بديل حاليًا بنفس المدينة والمدة والموسم وحد الميزانية المعلنة. جرّب تغيير شرط واحد أو راجع كل البرامج.'));
}
function adviserInit124(){
 if(!isDirectory||!$('hotel-adviser124'))return;
 adviserSync124();
 for(const [key,id,allowed] of [['haSeason','ha-season',adviserChoices124.season],['haPriority','ha-priority',adviserChoices124.priority],['haAirport','ha-airport',adviserChoices124.airport]]){const v=p.getAll(key).length===1?p.get(key):null;if(allowed.includes(v))$(id).value=v}
 const raw=p.getAll('haBudget').length===1?p.get('haBudget'):null;if(/^\d{1,8}$/.test(raw||'')&&+raw>0&&+raw<=50000000)$('ha-budget').value=raw;
 adviserSubmitted124=p.getAll('ha').length===1&&p.get('ha')==='1';$('hotel-adviser124').open=adviserSubmitted124;
 for(const [a,d] of [['ha-city','hotel-city'],['ha-room','room'],['ha-days','duration']])$(a).addEventListener('change',()=>{$(d).value=$(a).value;adviserInvalidate124();syncURL();renderDirectory()});
 for(const k of ['ha-budget','ha-season','ha-airport','ha-priority'])$(k).addEventListener(k==='ha-budget'?'input':'change',()=>{adviserInvalidate124();syncURL()});
 $('ha-form').addEventListener('submit',e=>{e.preventDefault();const v=adviserBudget124();if(Number.isNaN(v)){adviserSubmitted124=false;$('ha-results').replaceChildren(el('p','notice','اكتب ميزانية صحيحة للفرد من جنيه إلى 50 مليون أو سيبها فاضية.'));$('ha-budget').focus();return}adviserSubmitted124=true;syncURL();adviserRender124()})
}

// Saved hotels are local-device records, distinct from saved itineraries; never promise alerts.
const HOTEL_SAVE128='safir-hotel-favorites128-v1',hotelId128=id=>typeof id==='string'&&/^(hotel|madina):[\p{L}\p{N} ]{1,160}$/u.test(id)&&!/^[^:]+:مجموعه\s/u.test(id);
let hotelSavedOnly128=history.state?.hotelSavedOnly128===true,hotelSaveStatus128=null,hotelSaveToolbar128=null;
function savedHotels128(){try{const a=JSON.parse(localStorage.getItem(HOTEL_SAVE128)||'[]');return Array.isArray(a)?new Set(a.slice(0,200).filter(hotelId128)):new Set()}catch(_){return null}}
function canSaveHotel128(id,staticKnown=false){if(!hotelId128(id))return false;const hits=rows.flatMap(r=>r.matches).filter(h=>h.identity===id);return hits.length?hits.some(h=>!h.group):staticKnown}
function hotelSavedFeedback128(t){if(hotelSaveStatus128)hotelSaveStatus128.textContent=t}
function toggleHotel128(id,known){
 const saved=savedHotels128();if(!saved){hotelSavedFeedback128('الحفظ غير متاح على الجهاز ده.');return}
 if(saved.has(id))saved.delete(id);else{if(!live()||!canSaveHotel128(id,known)){hotelSavedFeedback128('الاسم يحتاج مراجعة؛ لا يمكن حفظه كفندق محدد.');return}if(saved.size>=200){hotelSavedFeedback128('وصلت إلى حد الفنادق المحفوظة. احذف اسمًا أولًا.');return}saved.add(id)}
 try{localStorage.setItem(HOTEL_SAVE128,JSON.stringify([...saved]))}catch(_){hotelSavedFeedback128('لم يتم الحفظ؛ مساحة أو إعدادات الجهاز لا تسمح.');return}
 hotelSavedFeedback128(saved.has(id)?'تم حفظ الفندق على الجهاز للرجوع إليه. لا توجد إشعارات تلقائية.':'تم إزالة الفندق من المحفوظات.');
 if(isDirectory)renderDirectory();else hotelSaveProfile128()
}
function hotelSaveButton128(id,known=false){const b=el('button','outline hotelSave128');b.type='button';b.dataset.hotelSave=id;b.addEventListener('click',()=>toggleHotel128(id,known));refreshHotelSave128(b,id,known);return b}
function refreshHotelSave128(b,id,known=false){const saved=savedHotels128(),yes=!!saved?.has(id);b.textContent=yes?'♥ محفوظ للمتابعة · إزالة':'♡ احفظ الفندق للمتابعة';b.setAttribute('aria-pressed',String(yes));b.disabled=!saved||(!yes&&(!live()||!canSaveHotel128(id,known)))}
function hotelSaveInit128(){
 if(isDirectory){const nav=$('hotel-list');if(!nav)return;hotelSaveToolbar128=el('section','hotelSaveToolbar128');const toggle=el('button','outline','الفنادق المحفوظة');toggle.type='button';toggle.id='hotelSavedOnly128';toggle.setAttribute('aria-pressed','false');toggle.onclick=()=>{hotelSavedOnly128=!hotelSavedOnly128;history.replaceState({...history.state,hotelSavedOnly128},'',location.href);renderDirectory()};hotelSaveStatus128=el('p','status','الحفظ على جهازك فقط؛ لا توجد إشعارات تلقائية.');hotelSaveStatus128.setAttribute('role','status');const missing=el('div','hotelSavedUnavailable128');missing.id='hotelSavedMissing128';hotelSaveToolbar128.append(toggle,hotelSaveStatus128,missing);nav.before(hotelSaveToolbar128)}
 else {const a=$('share');if(!a||!hotelId128(TARGET))return;hotelSaveToolbar128=el('div','hotelSaveToolbar128');hotelSaveStatus128=el('p','status','الحفظ على جهازك فقط؛ لا توجد إشعارات تلقائية.');hotelSaveStatus128.setAttribute('role','status');hotelSaveToolbar128.append(hotelSaveButton128(TARGET,!DYNAMIC),hotelSaveStatus128);a.after(hotelSaveToolbar128)}
 window.addEventListener('storage',e=>{if(e.key===HOTEL_SAVE128||e.key===null){if(isDirectory)renderDirectory();else hotelSaveProfile128()}})
}
function hotelSaveProfile128(){const b=hotelSaveToolbar128?.querySelector('.hotelSave128');if(b)refreshHotelSave128(b,TARGET,!DYNAMIC)}
function hotelSaveDirectory128(){if(!hotelSaveToolbar128)return;const saved=savedHotels128(),toggle=$('hotelSavedOnly128');toggle.textContent=(hotelSavedOnly128?'عرض كل الفنادق':'الفنادق المحفوظة')+' ('+(saved?.size||0).toLocaleString('ar-EG')+')';toggle.setAttribute('aria-pressed',String(hotelSavedOnly128));toggle.disabled=!saved;const cards=[...D.querySelectorAll('.hotel-directory-item')];for(const c of cards){const id=c.dataset.id,known=c.dataset.dynamic!=='1';if(!hotelId128(id)||(!canSaveHotel128(id,known)&&!saved?.has(id)))continue;let b=c.querySelector('.hotelSave128');if(!b){b=hotelSaveButton128(id,known);c.append(b)}refreshHotelSave128(b,id,known)}
 const missing=$('hotelSavedMissing128');missing.replaceChildren();if(hotelSavedOnly128&&saved){const present=new Set(cards.map(c=>c.dataset.id));for(const id of saved)if(!present.has(id)){const row=el('div','hotelSavedMissingRow128'),a=el('a','outline',id.split(':').slice(1).join(':')+' · لا يوجد برنامج نشط الآن'),u=new URL('hotels/',ROOT);u.searchParams.set('hotel',id);u.searchParams.set('room',$('room').value);a.href=u.href;const b=hotelSaveButton128(id);row.append(a,b);missing.append(row)}}}

function renderDirectory(){
 ensureDirectoryRows();hotelSaveDirectory128();
 const q=key($('hotel-search').value),city=$('hotel-city').value,r=Number($('room').value),days=Number($('duration').value);let shown=0;
 for(const c of D.querySelectorAll('.hotel-directory-item')){c.hidden=!!(city&&c.dataset.city!==city||q&&!key(c.dataset.name).includes(q)||hotelSavedOnly128&&!savedHotels128()?.has(c.dataset.id));if(!c.hidden)shown++;
 const a=c.querySelector('a.trip-link'),u=new URL(a.href);u.searchParams.set('room',String(r));a.href=u.href;
 const api=g.SafirHotelPhoto115;if(api?.hasMedia()){c.querySelector('.hotelPhoto115')?.remove();api.appendMarkup(c,api.profileCoverMarkup(c.dataset.id,r,'directory'),'afterbegin')}const info=c.querySelector('.live-hotel-count');if(!live())info.textContent='برامج الفندق: البيانات الحالية غير متاحة.';
 else {const a=rows.filter(x=>x.matches.some(h=>h.identity===c.dataset.id));const companies=new Set(a.map(x=>x.firm.key));info.textContent=a.length? a.length.toLocaleString('ar-EG')+' برنامج مرتبط • '+companies.size.toLocaleString('ar-EG')+' شركة. '+days.toLocaleString('ar-EG')+' يومًا · '+sameDurationPrice(a,r,days,c.dataset.id):'لا يوجد برنامج مرتبط حاليًا';}
 }
 $('empty').hidden=shown!==0;compareTable();adviserRender124();
}
// Local inquiry draft: no network contact, no personal fields and no automatic sending.
function hotelInquiry122(o,r,m,url,firm){
 const details=el('details','hotelInquiry122'),summary=el('summary','','اسأل عن تفاصيل الفندق');details.append(summary);
 details.addEventListener('toggle',()=>{if(!details.open||details.querySelector('textarea'))return;
  if(!live()||Number($('room').value)!==r){details.append(el('p','notice','حدّث البرنامج واختيار التسكين قبل تجهيز الاستفسار.'));return}
  const title=safe(D.querySelector('h1')?.textContent)||safe(m?.label)||'الفندق',draft=el('textarea','hotelInquiryDraft122');draft.readOnly=true;draft.rows=8;draft.setAttribute('aria-label','مسودة استفسار الفندق');
  const at=g.SafirAttribution130?.inquiry(url.href,o.id)||{url:url.href,code:''};draft.value=['📩 الرسالة دي جاية من موقع سفير','السلام عليكم، عايز أتأكد من تفاصيل الفندق ده قبل الحجز.','🏨 '+title,'🕋 '+safe(o.title)+' · '+firm,'📅 '+(iso(o.start)?dateLabel(o.start):safe(o.period)||'الموعد غير معلن'),'🛏 '+ROOMS[r],m?.conditional?'الفندق من البدائل المعلنة؛ محتاج تأكيد الفندق النهائي.':'محتاج تأكيد التسكين الفعلي في الفندق المذكور.','إيه أقرب بوابة ومسافة ومدة المشي الفعلية وطبيعة الطريق؟ وهل فيه انتقالات للحرم، مصاعد، وخدمات مناسبة لكبار السن؟ ممكن تأكيد تفاصيل الغرفة والخدمات والتصنيف؟',at.code,at.url].filter(Boolean).join('\n');
  const note=el('p','','راجع المسودة قبل النسخ. لم تُرسل أي رسالة.'),copy=el('button','outline','نسخ الاستفسار'),link=el('a','trip-link','افتح البرنامج للتواصل من سفير'),status=el('p','status','');status.setAttribute('role','status');copy.type='button';link.href=url.href;
  copy.addEventListener('click',async()=>{if(!live()||Number($('room').value)!==r){status.textContent='حدّث اختياراتك قبل النسخ.';return}try{await navigator.clipboard.writeText(draft.value);status.textContent='تم نسخ المسودة فقط؛ لم تُرسل أي رسالة.'}catch(_){draft.focus();draft.select();status.textContent='حددنا المسودة؛ انسخها يدويًا.'}});
  details.append(note,draft,copy,link,status);
 });return details;
}
function render(){
 if(isDirectory){renderDirectory();return}
 if(!live()){fail();return}
 dynamicInfo();hotelSaveProfile128();g.SafirHotelShare116?.reset();g.SafirHotelShare116?.prepare();const r=Number($('room').value),c=$('company').value,basis=$('cost').value,list=rows.filter(x=>(!c||x.firm.key===c)&&(basis==='all'||(basis==='partial'?!g.eligiblePrice95(x.o,r):g.eligiblePrice95(x.o,r))));
 const firms=new Set(rows.map(x=>x.firm.key)),conditional=rows.filter(x=>ambiguousHotel(x.matches.find(m=>m.identity===TARGET))).length;$('summary').textContent=list.length.toLocaleString('ar-EG')+' من '+rows.length.toLocaleString('ar-EG')+' برنامج مرتبط بالفندق • '+firms.size.toLocaleString('ar-EG')+' شركة • '+ROOMS[r]+(conditional?' · '+conditional.toLocaleString('ar-EG')+' من الأسماء البديلة أو المتقاربة':'');
 const frag=D.createDocumentFragment();
 for(const row of list){const {o,firm,matches}=row,m=matches.find(h=>h.identity===TARGET),card=el('article','program-card');card.dataset.id=o.id;card.append(el('span','company-name',firm.label),el('h3','',safe(o.title)||'برنامج عمرة'));if(g.SafirHotelPhoto115?.hasMedia())g.SafirHotelPhoto115.appendMarkup(card,g.SafirHotelPhoto115.offerCover(o,r,'profile',TARGET,matches.map(x=>({...x,conditional:ambiguousHotel(x)}))));
 const meta=el('div','program-meta');meta.append(el('p','',iso(o.start)?'السفر '+dateLabel(o.start)+(iso(o.returnDate||o.end)?' · العودة '+dateLabel(o.returnDate||o.end):''):safe(o.period)||'الموعد غير معلن'),el('p','',airport(o)),el('p','',Number.isInteger(o.days)&&o.days>0?o.days.toLocaleString('ar-EG')+' يومًا':'المدة غير معلنة'),el('p','','فندق مكة: '+safe(o.hotel)),el('p','','فندق المدينة: '+safe(o.madina)));card.append(meta);
 const price=positive(o.prices[r])&&String(o.currency||'EGP').toUpperCase()==='EGP'?(risk(o).starting?'يبدأ من ':'')+money(o.prices[r]):'السعر عند الطلب';
 const v=el('div','price',price);if(price!=='السعر عند الطلب')v.append(el('small','',' / للفرد'));card.append(v);
 const warning=note(o);if(warning)card.append(el('p','caution',warning));if(ambiguousHotel(m)&&!m.conditional)card.append(el('p','caution','الاسم في إعلان الرحلة مختلف قليلًا؛ تأكد من أنه الفندق نفسه قبل الحجز.'));if(m?.conditional||[o.hotel,o.madina].some(s=>/\s(?:أو|او)\s|\/|ما يماثله|راجع التسكين/.test(String(s||''))))card.append(el('p','caution','الفندق مذكور ضمن بدائل الإقامة؛ التسكين النهائي حسب تأكيد الشركة.'));
 card.append(el('p','terms',o.installments===true?'تقسيط معلن؛ الشروط حسب التأكيد.':'تقسيط غير معلن'));
 const a=el('a','trip-link','تفاصيل الرحلة');const url=new URL(ROOT);url.searchParams.set('trip',o.id);url.searchParams.set('room',String(r));a.href=url.href;card.append(a,hotelInquiry122(o,r,m,url,firm.label));frag.append(card)}
 if(!list.length)frag.append(el('p','notice','لا توجد برامج مطابقة للاختيارات دي حاليًا. جرّب تغيير الشركة أو نوع السعر.'));
 $('list').replaceChildren(frag);
}
function clear(){ready=false;rows=[];hotelSaveProfile128();if(isDirectory){renderDirectory();return}$('list').replaceChildren();$('summary').textContent='';$('controls').hidden=true}
function fail(){clear();if(!isDirectory)$('failure').hidden=false;$('state').textContent='تعذر الوصول لبيانات البرامج الحالية. لن نعرض أسعارًا قديمة.'}
function suspend(){serial++;controller?.abort();reader?.disconnect();clear();busy=false;clearTimeout(timer);if($('refresh'))$('refresh').disabled=false;$('state').textContent='سيتم تحديث البيانات عند العودة للصفحة أو الاتصال بالإنترنت.'}
function schedule(){clearTimeout(timer);if(!D.hidden&&navigator.onLine)timer=setTimeout(()=>load(false),pollDelay+Math.round(Math.random()*15000))}
async function load(force=true){
 if(D.hidden||!navigator.onLine){suspend();return}
 if(busy)return;busy=true;const n=++serial;controller?.abort();controller=new AbortController();const localController=controller,signal=localController.signal;
 const chosen=!isDirectory?$('company').value||new URLSearchParams(location.search).get('company')||'':'';
 clear();if(!isDirectory)$('failure').hidden=true;$('state').textContent='بنراجع البيانات الحالية من كتالوج سفير…';$('refresh').disabled=true;
 const timeout=setTimeout(()=>localController.abort(),12000);
 try{if(!g.SafirControlCore81||!g.UmrahMarket117?.fareRisk95||typeof g.eligiblePrice95!=='function'||typeof g.priceCaution95!=='function'||!g.DurationPrice119)throw Error('shared reader missing');
 const a=validateManifest(await get('site-live.json',signal,true)),transport=restTransport();
 let next=reader,b=a;
 if(force||!next||!release||!sameRelease(release,a)){const f=parseData(await get('data.js',signal));b=validateManifest(await get('site-live.json',signal,true));if(!sameRelease(a,b))throw Error('release changing');next=g.SafirControlCore81.create(f,{transport,maxRows:1000})}
 const m=await transport.manifest();if(!g.SafirControlCore81.manifest(m)||m.revision<highWater)throw Error('manifest downgrade');highWater=Math.max(highWater,m.revision);
 if(!await next.pull(m)||!next.state().fresh)throw Error('control stale');
 const c=validateManifest(await get('site-live.json',signal,true));if(!sameRelease(b,c)||n!==serial||D.hidden||!navigator.onLine||signal.aborted)throw Error('release changed');
 reader=next;release=c;rows=activeRows(reader.getFeed());if(isDirectory){const want=Number($('duration').value)||15;const durations=[...new Set([15,want,...rows.map(x=>g.DurationPrice119.duration(x.o)).filter(Boolean)])].sort((a,b)=>a-b);$('duration').replaceChildren(...durations.map(d=>new Option(d.toLocaleString('ar-EG')+' يومًا',String(d))));$('duration').value=String(want)}if(!isDirectory)rows=rows.filter(x=>x.matches.some(h=>h.identity===TARGET));revision=c.revision;lastRead=Date.now();pollDelay=POLL;
 if(!isDirectory){const opts=new Map(rows.map(x=>[x.firm.key,x.firm.label]));$('company').replaceChildren(new Option('كل الشركات',''),...[...opts].sort((a,b)=>a[1].localeCompare(b[1],'ar')).map(([k,v])=>new Option(v,k)));if(opts.has(chosen))$('company').value=chosen;else if(chosen){syncURL()}$('controls').hidden=false}
 ready=true;$('state').textContent='تم تحديث البرامج من الكتالوج الحالي؛ السعر والتوفر النهائي حسب تأكيد الشركة.';render();
 }catch(_){if(n===serial){fail();pollDelay=Math.min(3600000,pollDelay*2)}}finally{clearTimeout(timeout);if(n===serial){busy=false;$('refresh').disabled=false;schedule()}}
}
hotelSaveInit128();$('refresh').addEventListener('click',load);
if(isDirectory){
 if(['مكة المكرمة','المدينة المنورة'].includes(p.get('city')))$('hotel-city').value=p.get('city');$('hotel-search').value=(p.get('q')||'').slice(0,80);
 if(/^\d{1,2}$/.test(p.get('days')||'')&&+p.get('days')>0){$('duration').append(new Option((+p.get('days')).toLocaleString('ar-EG')+' يومًا',p.get('days')));$('duration').value=p.get('days')};for(const id of ['room','hotel-city','hotel-search','duration'])$(id).addEventListener(id==='hotel-search'?'input':'change',()=>{adviserInvalidate124();syncURL();renderDirectory()});
 $('hotel-list').addEventListener('change',e=>{const c=e.target;if(!c.matches('.compare-option'))return;if(c.checked&&comparison.size>=3){c.checked=false;$('compare-message').textContent='قارن بين ثلاثة فنادق كحد أقصى.';return}if(c.checked)comparison.add(c.value);else comparison.delete(c.value);$('compare-message').textContent='اخترت '+comparison.size.toLocaleString('ar-EG')+' فندق للمقارنة.';compareTable()});
 $('only-diff').addEventListener('change',compareTable);$('compare-clear').addEventListener('click',()=>{comparison.clear();D.querySelectorAll('.compare-option').forEach(x=>x.checked=false);$('compare-message').textContent='تم مسح الاختيارات.';compareTable()});
 adviserInit124();renderDirectory();
}else{
 for(const id of ['room','company','cost'])$(id).addEventListener('change',()=>{syncURL();render()});
 $('share').addEventListener('click',()=>g.SafirHotelShare116?.share())
 // Block stale actions while preserving access to source facts.
 D.addEventListener('click',e=>{if(e.target.closest?.('.program-card .trip-link')&&!live()){e.preventDefault();fail()}},true);
}
window.addEventListener('pagehide',suspend);window.addEventListener('pageshow',e=>{if(e.persisted)load(false)});window.addEventListener('offline',suspend);window.addEventListener('online',()=>load(false));D.addEventListener('visibilitychange',()=>D.hidden?suspend():load(false));
setInterval(()=>{if(ready&&!live()){fail();return}if(ready){const now=Date.now(),day=cairo(),next=rows.filter(x=>Date.parse(x.o.until)>now&&(!iso(x.o.start)||x.o.start>day));if(next.length!==rows.length){rows=next;render()}}},10000);
// Shared exact-property photo registry: no effect when no approved local media.
function loadHotelMedia115(){
 const loadScript=name=>new Promise((ok,no)=>{const x=D.createElement('script');x.src=new URL(name,ROOT).href;x.onload=ok;x.onerror=no;D.head.append(x)});
 loadScript('hotel-media115.js?site=hotel-next144').then(()=>loadScript('hotel-photo115.js?site=hotel-next144')).then(()=>loadScript('hotel-share116.js?site=hotel-registry143')).then(()=>{
  const api=g.SafirHotelPhoto115;if(!api)return;
  const css=D.createElement('link');css.rel='stylesheet';css.href=new URL('hotel-photo115.css?site=r116',ROOT).href;D.head.append(css);
  if(TARGET){const anchor=D.querySelector('.facts')||D.getElementById('programmes');if(anchor)api.appendMarkup(anchor,api.profileGallery(TARGET),'beforebegin');const loc=D.querySelector('.official');if(loc)api.appendMarkup(loc,api.locationMarkup(TARGET))}
  if(isDirectory||ready)render();if(!isDirectory)g.SafirHotelShare116?.prepare()
 }).catch(()=>{})
}
loadHotelMedia115();
load();
})();
