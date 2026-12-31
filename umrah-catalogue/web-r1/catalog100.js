const firmNameIndex100=new Map(),firmLicenseIndex100=new Map(),nameNormCache100=new Map();
for(const r of directoryRecords102){
 const key=normalize091(r.name);if(key){if(firmNameIndex100.has(key))firmNameIndex100.set(key,null);else firmNameIndex100.set(key,r)}
 firmLicenseIndex100.set(r.license,r);
}
function firmNameNorm100(name){
 const raw=String(name||'');if(nameNormCache100.has(raw))return nameNormCache100.get(raw);
 const key=normalize091(raw);if(nameNormCache100.size>=2048)nameNormCache100.clear();nameNormCache100.set(raw,key);return key
}
function firmResolution100(name,license){
 const normName=firmNameNorm100(name);
 const official=firmNameIndex100.get(normName)||null;
 const supplied=license==null?'':digits(String(license)).trim();
 const byLicense=firmLicenseIndex100.get(supplied);
 // Only automatically canonicalize unique normalized matches; names must agree with an explicitly recorded license.
 if(supplied&&((official&&official.license!==supplied)||(byLicense&&(!official||official.license!==byLicense.license))))return {record:null,conflict:true};
 return {record:official,conflict:false}
}
function canonicalFirmName100(name,license){
 const n=String(name||'').trim().replace(/\s+/g,' ')||'بدون شركة محددة';
 return firmResolution100(n,license).record?.name||n
}
function offerFirmConflict100(o){return firmResolution100(o.company,o.license).conflict}
function verifiedLicense100(name,license){return firmResolution100(name,license).record?.license||''}
function safePublicText100(s){
 // Public export excludes comments, phone, email, private contact data and links.
 // Remove phone-shaped strings from the permitted display fields too.
 return digits(String(s||'')).replace(/(?:https?:\/\/|www\.)\S+/gi,'').replace(/\b[\w.+-]+@[\w.-]+\.\w+\b/g,'').replace(/(?:\+?20[\s-]*)?0?1[0125](?:[\s().-]*\d){8}(?!\d)/g,'').replace(/\b0?3(?:[\s-]*\d){7}(?!\d)/g,'').replace(/\s+/g,' ').trim().slice(0,180)
}
let catalogRows100=[],catalogOriginal105=[],catalogReturn100='home',catalogRoom128=0;
function catalogPublicRow100(o){
 if(!publicEligibleOffer105(o))return null;
 const r={};
 for(const k of ['id','title','period','company','hotel','madina','start','airport','flight','first','area','sourceLabel','verified','priceState','priceReviewDate'])if(typeof o[k]==='string'&&o[k])r[k]=safePublicText100(o[k]);
 r.company=safePublicText100(companyName(o));const lic=verifiedLicense100(o.company,o.license);
 if(lic)r.license=lic;
 r.prices=o.prices.map(x=>typeof x==='number'&&Number.isFinite(x)&&x>0?x:null);
 if(Number.isInteger(o.days)&&o.days>0&&o.days<100)r.days=o.days;
 r.until=o.until;r.paused=false;r.flightExcluded105=partialFlight105(o);r.estimateOnly106=!!o.estimateOnly106;r.airfareUnknown108=!!o.airfareUnknown108;r.priceCaption95=rooms.map((_,i)=>priceDisplay106(o,i));r.warning95=priceCaution95(o);r.installments=!!o.installments;
 // No free-form notes, custom images, contact directories, credentials, or user data.
 return r
}
function openCatalog100(rows,filter=null){
 catalogReturn100=active;catalogFilter82=filter&&validFilter82(filter);catalogRoom128=catalogFilter82?.room??room;catalogOriginal105=rows.slice();catalogRows100=rows.map(catalogPublicRow100).filter(Boolean);
 go('catalog100');
}
function textCatalog100(a=catalogRows100,r=catalogRoom128,link=catalogShareURL82()){
 r=[0,1,2].includes(r)?r:0;const liveByID=new Map(data().map(o=>[o.id,o])),names=[...new Set(a.map(o=>o.company))];
 const out=['برامج العمرة · سفير الحرمين',names.length===1?'الشركة: '+names[0]:'كتالوج العروض المختارة','عدد البرامج: '+a.length+' · التسكين المختار: '+rooms[r],'الأسعار للفرد حسب آخر إعلان. السعر والتوفر النهائي يحتاجان تأكيد الشركة.',''];
 if(link){out.push('رابط الكتالوج الكامل: '+link);out.push('')}
 for(const o of a){const live=liveByID.get(o.id);if(!live)continue;
  out.push(durationCopy122(o.title)+' | '+o.company+(o.license?' · ترخيص '+o.license:''));
  const date=/^\d{4}-\d{2}-\d{2}$/.test(o.start||'')?'السفر '+o.start: durationCopy122(o.period)||'الموعد غير معلن';out.push([date,o.days?daysLabel122(o.days):'',o.airport].filter(Boolean).join(' · '));
  out.push('مكة: '+(o.hotel||'غير معلن')+' · المدينة: '+(o.madina||'غير معلن'));
  out.push('التسكين المختار '+rooms[r]+': '+o.priceCaption95[r]);out.push('باقي التسكين: '+rooms.map((label,i)=>i!==r?label+': '+o.priceCaption95[i]:null).filter(Boolean).join(' | '));
  if(o.warning95)out.push('تنبيه: '+o.warning95);if(o.sourceLabel)out.push('المصدر: '+o.sourceLabel+(o.verified?' · '+o.verified:''));
  const link=publicTripURL49(live);if(link){const u=new URL(link,location.origin);u.searchParams.set('room',String(r));out.push('رابط البرنامج: '+u.href)}out.push('');
 }
 return out.join('\n')
}
async function copyCatalogText128(kind='current'){if(window.SafirControl81&&!window.SafirControl81.fresh())return notice(window.SafirControl81.staleNote());let a,r;if(kind==='selected'){a=sharedCatalogResolve79().map(catalogPublicRow100).filter(Boolean);r=sharedCatalogState79.r}else{catalogRefresh105();a=catalogRows100;r=catalogRoom128}if(!a.length)return notice('لا توجد برامج متاحة.');const t=textCatalog100(a,r,kind==='selected'?sharedCatalogURL79():catalogShareURL82());try{await navigator.clipboard.writeText(t);notice('تم نسخ نص البرامج والأسعار والتنبيهات الحالية؛ لم يتم الإرسال.')}catch(_){const box=document.createElement('textarea');box.readOnly=true;box.rows=12;box.value=t;box.setAttribute('aria-label','نسخ تفاصيل الكتالوج يدويًا');const host=$('catalogFull82')||$('sharedCatalogCopy79')?.parentElement;if(host){host.append(box);box.focus();box.select()}notice('حددنا التفاصيل؛ انسخها يدويًا.')}} 
function catalogRefresh105(){const current=new Map(data().map(o=>[o.id,o]));const rows=catalogFilter82?filterRows82(catalogFilter82):catalogOriginal105.map(o=>current.get(o.id)).filter(Boolean);catalogRows100=rows.map(catalogPublicRow100).filter(Boolean)}
function catalog100(){
 catalogRefresh105();const a=catalogRows100,url=catalogShareURL82(),text=captionCatalog82(url,a.length,a,catalogRoom128);
 return head('كتالوج النتائج')+'<div class="rate">عدد البرامج المطابقة حاليًا · <b>'+a.length+'</b></div><section class="card"><p>شارك رابط واحد يفتح نفس اختيارات البحث بالأسعار الحالية. العدد والأسعار قابلين للتحديث، ومش تأكيد حجز.</p>'+(url?'<textarea id="catalogPreview100" rows="4" readonly dir="rtl">'+esc(text)+'</textarea><div class="actions">'+btn('مشاركة الكتالوج بالصورة','shareCatalog100()','primary')+btn('نسخ رابط النتائج','copyCatalog82()','minor')+'</div>':'<p class="notice">الرابط غير متاح لهذه الاختيارات؛ اختار بحثًا باسم برنامج أو شركة أو فندق منشور.</p>')+(a.length&&a.length<=30?btn('إنشاء رابط كتالوج الترشيحات','openSelectedCatalog79(catalogRows100.map(o=>o.id))','full minor'):'')+'</section><details class="card"><summary>التفاصيل النصية الكاملة (اختياري)</summary><p>ملف طويل للمراجعة الإدارية، لا يصلح كرسالة واتساب واحدة. لن يُرسل تلقائيًا. يشمل الأسعار وروابط الرحلات الفردية.</p>'+btn('نسخ نص الشركة والبرامج','copyCatalogText128()','minor')+btn('عرض التفاصيل الكاملة','expandCatalog82()','minor')+btn('تحميل الكتالوج كملف نصي','downloadCatalog82()','minor')+'<div id="catalogFull82"></div></details>'+btn('رجوع','go(catalogReturn100)','full')
}
function catalogShareURL82(){return catalogFilter82?filterURL82(catalogFilter82):catalogRows100.length<=30?sharedCatalogURL79(catalogRows100.map(o=>o.id),catalogRoom128):''}
function captionCatalog82(url,count,rows=[],r=0){const names=[...new Set(rows.map(o=>publicShareKnown203(o.company||companyName(o))).filter(Boolean))],phones=(window.SafirBusinessContacts168?.list||[]).map(c=>c.phone);return url?'برامج العمرة · سفير الحرمين\n'+(names.length===1?'الشركة: '+names[0]+'\n':'')+programStateLabel175(count,'matched')+' حاليًا · '+rooms[r]+'\n\n'+phones.slice(0,4).join(' | ')+'\n'+phones.slice(4).join(' | ')+'\n\nتفاصيل البرامج والأسعار المعلنة:\n\n'+url:''}
function shareCatalog100(){if(window.SafirControl81&&!window.SafirControl81.fresh())return notice(window.SafirControl81.staleNote());catalogRefresh105();const url=catalogShareURL82();return photoCatalog116('كتالوج النتائج',url,catalogRows100.slice(),()=>{catalogRefresh105();return catalogRows100},()=>catalogShareURL82())}
async function copyCatalog82(){if(window.SafirControl81&&!window.SafirControl81.fresh())return notice(window.SafirControl81.staleNote());catalogRefresh105();const url=catalogShareURL82();if(!url)return notice('الرابط غير متاح.');try{await navigator.clipboard.writeText(url);notice('تم نسخ رابط النتائج')}catch(_){const t=$('catalogPreview100');if(t){t.focus();t.select();notice('حدد الرابط أو النص وانسخه يدويًا.')}}}
function expandCatalog82(){catalogRefresh105();const box=$('catalogFull82');if(!box)return;const t=document.createElement('textarea');t.rows=12;t.readOnly=true;t.setAttribute('aria-label','التفاصيل النصية الكاملة');t.value=textCatalog100();box.replaceChildren(t)}
function downloadCatalog82(){catalogRefresh105();if(!catalogRows100.length)return;try{const u=URL.createObjectURL(new Blob([textCatalog100()],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download='safir-umrah-catalogue.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)}catch(_){expandCatalog82()}}
function logoCount100(){return directoryRecords102.filter(r=>r.logo).length}
function isFavoriteFirm100(key){return companyFavorites.some(x=>groupKey(canonicalFirmName100(x))===groupKey(canonicalFirmName100(key)))}
function openFirmCatalog100(){openCatalog100(data().filter(o=>groupKey(companyName(o))===chosenFirm),{...emptyFilter82(),company:chosenFirm,room})}

/* Curated read-only catalogue: exact public offer IDs only; prices always resolved from current eligible feed. */
const CATALOG_CAP79=30;
let sharedCatalogState79={ids:[],skipped:0,r:0};
const validCatalogId79=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,120}$/.test(x);
function readCatalog79(p){
 const v=p.getAll('catalog');let ids=[],skipped=0;
 if(v.length!==1||typeof v[0]!=='string'||v[0].length>4000){sharedCatalogState79={ids,skipped:1,r:0};return}
 const pieces=v[0].split(',');const seen=new Set();
 for(const raw of pieces.slice(0,CATALOG_CAP79)){if(!validCatalogId79(raw)){skipped++;continue}if(seen.has(raw)){skipped++;continue}seen.add(raw);ids.push(raw)}
 skipped+=Math.max(0,pieces.length-CATALOG_CAP79);sharedCatalogState79={ids,skipped,r:p.getAll('room').length===1&&/^[012]$/.test(p.get('room'))?Number(p.get('room')):0};
}
function sharedCatalogSnapshot79(){return {ids:sharedCatalogState79.ids.slice(),skipped:sharedCatalogState79.skipped,r:sharedCatalogState79.r}}
function restoreSharedCatalog79(s){
 const ids=Array.isArray(s?.ids)?[...new Set(s.ids.slice(0,CATALOG_CAP79).filter(validCatalogId79))]:[];
 sharedCatalogState79={ids,skipped:Number.isInteger(s?.skipped)?Math.max(0,Math.min(4000,s.skipped)):0,r:[0,1,2].includes(s?.r)?s.r:0};
}
function sharedCatalogResolve79(ids=sharedCatalogState79.ids){
 const current=new Map(data().map(o=>[o.id,o])),rows=[];
 for(const id of [...new Set(ids.slice(0,CATALOG_CAP79))]){const o=validCatalogId79(id)&&current.get(id);if(o&&publicEligibleOffer105(o)&&publicTripURL49(o))rows.push(o)}
 return rows
}
function sharedCatalogURL79(ids=sharedCatalogState79.ids,r=ids===sharedCatalogState79.ids?sharedCatalogState79.r:room){
 const rows=sharedCatalogResolve79(ids);if(!rows.length)return '';
 const u=new URL('https://safiralharamain.com/umrah-catalogue/web-r1/');u.searchParams.set('catalog',rows.map(o=>o.id).join(','));u.searchParams.set('room',String([0,1,2].includes(r)?r:0));return window.SafirAttribution130?.decorate(u.href)||u.href
}
function openSelectedCatalog79(ids){
 const rows=sharedCatalogResolve79(Array.isArray(ids)?ids:[]);if(!rows.length)return notice('اختار برامج متاحة لإنشاء الكتالوج.');
 sharedCatalogState79={ids:rows.map(o=>o.id),skipped:0,r:active==='catalog100'?catalogRoom128:room};go('sharedCatalog79')
}
function selectedOffer128(id,book=false){const o=activeBooking112(id);if(!o)return notice('البرنامج غير متاح حاليًا.');const prior=trip72States.get(id);trip72States.set(id,trip81Norm({...prior,r:sharedCatalogState79.r,a:prior?.a??1,pay:prior?.pay??'ask',quote:null,fromLink:false}));go('details',id);if(book)openBooking112(id)}
function sharedCatalogCard79(o){const id=esc(o.id),h=x=>esc(safePublicText100(x||'غير معلن')),r=sharedCatalogState79.r,caution=priceCaution95(o)||'الأسعار والتوفر النهائي عند التواصل.';
 return '<section class="trip card sharedCatalogCard79">'+cardCompanyIdentity202(o)+' '+thumbMarkup(o,false,r,true)+'<small>'+esc(caution)+'</small><div class="actions"><button class="primary" onclick="selectedOffer128(&quot;'+id+'&quot;)">تفاصيل الرحلة</button><button onclick="selectedOffer128(&quot;'+id+'&quot;,true)">' + esc(detailCta122(o,r)) + '</button></div></section>'
}
function sharedCatalog79Screen(){
 const rows=sharedCatalogResolve79(),unavailable=sharedCatalogState79.skipped+sharedCatalogState79.ids.length-rows.length;
 return head('ترشيحات سفير الحرمين')+'<section class="card"><h3>كتالوج الرحلات المختارة</h3><p>'+programStateLabel175(rows.length,'published')+' حاليًا · التسكين '+esc(rooms[sharedCatalogState79.r])+' · الأسعار للفرد حسب الإعلان.</p><small>دي ترشيحات، مش تأكيد حجز أو ضمان توافر المقاعد.</small>'+(unavailable?'<p class="notice">بعض الاختيارات غير متاحة حاليًا أو تكررت في الرابط؛ لم نعرضها.</p>':'')+(rows.length?'<div class="actions"><button class="primary" onclick="copySharedCatalog79()">نسخ رابط الكتالوج</button><button onclick="shareSharedCatalog79()">مشاركة الترشيحات بالصورة</button><button onclick="copyCatalogText128(&quot;selected&quot;)">نسخ تفاصيل الترشيحات</button></div><textarea id="sharedCatalogCopy79" readonly hidden style="display:none!important" aria-label="رابط كتالوج الترشيحات"></textarea>':'')+'</section>'+(rows.length?'<div class="shopGrid110">'+rows.map(sharedCatalogCard79).join('')+'</div>':'<section class="card empty">لا توجد ترشيحات متاحة حاليًا. تصفّح البرامج الحالية.</section>')+btn('كل برامج العمرة','go(&quot;home&quot;)','full')
}
async function copySharedCatalog79(){if(window.SafirControl81&&!window.SafirControl81.fresh())return notice(window.SafirControl81.staleNote());const url=sharedCatalogURL79();if(!url)return notice('البرامج المختارة لم تعد متاحة.');try{await navigator.clipboard.writeText(url);notice('تم نسخ رابط الترشيحات')}catch(_){const t=$('sharedCatalogCopy79');if(t){t.hidden=false;t.style.removeProperty('display');t.value=url;t.focus();t.select();notice('حدد الرابط وانسخه يدويًا.')}}}
function shareSharedCatalog79(){if(window.SafirControl81&&!window.SafirControl81.fresh())return notice(window.SafirControl81.staleNote());const url=sharedCatalogURL79();return photoCatalog116('كتالوج الترشيحات',url,sharedCatalogResolve79(),()=>sharedCatalogResolve79(),()=>sharedCatalogURL79())}
/* Live-filter link: public filter values only, no personal hidden/favorite choices, no URL prices. */
let resultCostFilter82='all',catalogFilter82=null,liveResultsState82=null,liveResultsPage82=1;
const resultCostKeys82=['all','complete','variable','verify','request'];
function priceClass82(o,r){const p=o?.prices?.[r];if(!Number.isFinite(p)||p<=0)return 'request';if(eligiblePrice95(o,r))return 'complete';const risk=fareRisk95(o);return risk.air||risk.fx?'variable':'verify'}
function costFilter82(rows,r=room,key=resultCostFilter82){return key==='all'?rows:rows.filter(o=>priceClass82(o,r)===key)}
function resultCostBase82(){if(limit!==''||sortMode==='price'||sortMode==='dayPrice')return priceFacetBase109();const old=resultCostFilter82;try{resultCostFilter82='all';return filteredOffers100()}finally{resultCostFilter82=old}}
function resultCostSet82(k){if(!resultCostKeys82.includes(k))return;resultCostFilter82=k;shopPage110=1;showResults()}
function resultCostBar82(rows,r=room,key=resultCostFilter82,live=false,budgetMix=false){const names={all:budgetMix?'كل العروض والبدائل':'كل العروض',complete:'سعر قابل للمقارنة',variable:'سعر متغيّر',verify:'السعر أو المدة محتاج تأكيد',request:'سعر عند الطلب'};const counts=Object.fromEntries(resultCostKeys82.map(k=>[k,costFilter82(rows,r,k).length]));
 return '<section class="card" aria-label="حالة الأسعار"><div class="actions">'+resultCostKeys82.map(k=>'<button type="button" aria-pressed="'+(k===key)+'" onclick="'+(live?'liveCostSet82':'resultCostSet82')+'(&quot;'+k+'&quot;)">'+names[k]+' ('+counts[k]+')</button>').join('')+'</div><small>'+(budgetMix?'العدد هنا يجمع الأسعار المعلنة ضمن الحد، بما فيها البدائل غير المكتملة؛ عدد المطابقات الدقيقة موضح منفصلًا. ':'')+'بنقارن نفس المدة ونوع الغرفة فقط. أكّد السعر والتوفر مع الشركة.</small></section>'
}
function emptyFilter82(){return {q:'',season:'الكل',payment:'all',room:0,budget:'',area:'',airport:'',region:'',from:'',to:'',min:'',max:'',company:'',sort:'default',priceDays:15,cost:'all',month234:'',hotel234:'',madina234:''}}
function captureFilter82(){return {q,season:chip,payment:payment154,room,budget:String(limit||''),area,airport:airportChoice77(airport),region,from:dateFrom,to:dateTo,min:String(durationMin||''),max:String(durationMax||''),company:searchCompany,sort:sortMode,priceDays:priceDuration119,cost:resultCostFilter82,month234,hotel234,madina234}}
function publicFilterQuery82(q){
 const x=String(q||'').trim();if(!x)return '';const numeric=window.SafirProgramNumber206;if(numeric?.isQuery(x))return numeric.resolve(x)?x:null;const lic=numeric?.license(x);if(lic)return bundledFeed.offers.some(o=>String(o.license||companyLicense(o.company)||'')===lic)?x:null;const ref=window.SafirProgramReference173;if(ref?.isQuery(x)){const id=ref.resolve(x);return id&&bundledFeed.offers.some(o=>o.id===id)?x:null}if(x.length>80||!/^[-\p{L}\p{N}\p{M} .،()/]+$/u.test(x))return null;
 const known=bundledFeed.offers||[],nd=digits(x);if(/^\d{1,8}$/.test(nd))return known.some(o=>String(o.license||companyLicense(o.company)||'')===nd)?x:null;
 if(/\d{7,}/.test(nd)||/[\d]+[ -]+[\d]+[ -]+[\d]+/.test(nd))return null;
 return known.some(o=>offerQueryMatch72(o,x)||window.HotelSearch135?.matches?.(o,x)?.length)?x:null
}
function validFilter82(raw){
 if(!raw||typeof raw!=='object')return null;
 const f={...emptyFilter82(),...raw},publicRows=bundledFeed.offers||[];
 if(f.month234&&!/^(?:[1-9]|1[012])$/.test(f.month234))return null;for(const [k,city] of [['hotel234','hotel'],['madina234','madina']])if(f[k]&&!publicRows.some(o=>hotelMatches234(o,city,f[k])))return null;
 if(!Object.hasOwn(paymentLabels154,f.payment))return null;if(f.season==='تقسيط'){if(f.payment!=='all'&&f.payment!=='installments')return null;f.season='الكل';f.payment='installments'}
 if(!['الكل','رجب','شعبان','رمضان','العشر الأواخر','شوال'].includes(f.season)||![0,1,2].includes(f.room)||!airportChoices77().includes(f.airport)||!['default','price','date','latest60','days','dayPrice'].includes(f.sort)||!resultCostKeys82.includes(f.cost))return null;
 const query=publicFilterQuery82(f.q);if(query===null)return null;f.q=query;
 if(f.area&&!publicRows.some(o=>o.area===f.area)||f.region&&!govs.includes(f.region)||f.company&&!publicRows.some(o=>groupKey(companyName(o))===f.company))return null;
 if(f.budget!==''&&(!/^\d{1,8}(?:\.\d{1,2})?$/.test(f.budget)||+f.budget>10000000))return null;
 for(const k of ['from','to'])if(f[k]&&(!isDate102(f[k])||f[k]<'2020-01-01'||f[k]>'2100-12-31'))return null;
 for(const k of ['min','max'])if(f[k]&&(!/^\d{1,2}$/.test(f[k])||+f[k]<1||+f[k]>60))return null;
 if(f.from&&f.to&&f.from>f.to||f.min&&f.max&&+f.min>+f.max||!Number.isInteger(f.priceDays)||f.priceDays<0||f.priceDays>100)return null;
 return Object.fromEntries(Object.keys(emptyFilter82()).map(k=>[k,f[k]]))
}
const liveFilterKeys82=Object.keys(emptyFilter82());
function filterURL82(raw){const f=validFilter82(raw);if(!f)return '';const u=new URL('https://safiralharamain.com/umrah-catalogue/web-r1/');u.searchParams.set('results','1');const e=emptyFilter82();for(const k of liveFilterKeys82)if(f[k]!==e[k])u.searchParams.set(k,String(f[k]));return window.SafirAttribution130?.decorate(u.href)||u.href}
function readLiveFilter82(p){
 if(p.getAll('results').length!==1||p.get('results')!=='1'||p.toString().length>2400){liveResultsState82=null;return}
 const f=emptyFilter82();for(const k of liveFilterKeys82){const v=p.getAll(k);if(v.length>1){liveResultsState82=null;return}if(v.length===1)f[k]=['room','priceDays'].includes(k)?(/^\d{1,3}$/.test(v[0])?Number(v[0]):NaN):v[0]}
 liveResultsState82=validFilter82(f);liveResultsPage82=1
}
function liveFilterSnapshot82(){return liveResultsState82?{...liveResultsState82}:null}
function restoreLiveFilter82(s){liveResultsState82=validFilter82(s);liveResultsPage82=1}
function filterWith82(f,callback){
 const old={q,season:chip,payment:payment154,room,budget:limit,area,airport,region,from:dateFrom,to:dateTo,min:durationMin,max:durationMax,company:searchCompany,sort:sortMode,priceDays:priceDuration119,cost:resultCostFilter82,hidden:hidden102,priceChoices:priceChoices119,priceUnranked:priceUnranked119,onlyCompanyFavorites,month234,hotel234,madina234};
 const apply=x=>{q=x.q;setSeasonPayment154(x.season,x.payment);room=x.room;limit=x.budget;area=x.area;airport=x.airport;region=x.region;dateFrom=x.from;dateTo=x.to;durationMin=x.min;durationMax=x.max;searchCompany=x.company;sortMode=x.sort;priceDuration119=x.priceDays;resultCostFilter82=x.cost;month234=x.month234||'';hotel234=x.hotel234||'';madina234=x.madina234||''};
 try{apply(f);hidden102=[];onlyCompanyFavorites=false;return callback()}finally{apply(old);hidden102=old.hidden;priceChoices119=old.priceChoices;priceUnranked119=old.priceUnranked;onlyCompanyFavorites=old.onlyCompanyFavorites}
}
function filterRows82(f){return filterWith82(f,()=>filteredOffers100())}
function liveCostSet82(k){if(!liveResultsState82||!resultCostKeys82.includes(k))return;liveResultsState82.cost=k;liveResultsPage82=1;render();const u=filterURL82(liveResultsState82);if(u)history.replaceState(history.state,'',u)}
function liveRemoveBudget172(){
 if(!liveResultsState82||liveResultsState82.budget==='')return;
 liveResultsState82.budget='';liveResultsPage82=1;render();const u=filterURL82(liveResultsState82);if(u)history.replaceState(history.state,'',u)
}
function filteredOffer82(id){if(!liveResultsState82||!activeBooking112(id))return notice('البرنامج غير متاح حاليًا.');const r=liveResultsState82.room;const prior=trip72States.get(id);trip72States.set(id,trip81Norm({...prior,r,a:prior?.a??1,pay:prior?.pay??'ask',quote:null,fromLink:false}));go('details',id)}
function filteredCard82(o,r){
 const id=esc(o.id),h=x=>esc(safePublicText100(x||'غير معلن')),artwork=thumbMarkup(o,false,r,true);
 return '<section class="trip card liveResultCard82">'+cardCompanyIdentity202(o)+artwork+(priceCaution95(o)?'<small>'+esc(priceCaution95(o))+'</small>':'')+btn('تفاصيل وحجز الرحلة','filteredOffer82(&quot;'+id+'&quot;)','primary full')+'</section>'
}
function liveResults82Screen(){
 const f=liveResultsState82;if(!f)return head('نتائج برامج العمرة')+'<section class="card empty">الرابط غير صالح أو يحتوي على اختيارات لم تعد متاحة.</section>'+btn('كل برامج العمرة','go(&quot;home&quot;)','full');
 const base=filterWith82({...f,cost:'all'},()=>resultCostBase82()),rows=filterRows82(f),alternatives=f.cost==='all'&&(f.budget!==''||f.sort==='price'||f.sort==='dayPrice')?base.filter(o=>!eligiblePrice95(o,f.room)&&!rows.some(x=>x.id===o.id)):[],labels=[f.season!=='الكل'?f.season:'كل المواسم',f.payment!=='all'?paymentLabels154[f.payment]:'',rooms[f.room],f.q,f.airport,f.company,f.area,f.region,f.from||f.to?[f.from,f.to].filter(Boolean).join(' إلى '):'',f.budget?'حتى '+fmt(+f.budget):'',f.min||f.max?[f.min,f.max].filter(Boolean).join('–')+' يوم':''].filter(Boolean).map(esc);
 const noBudget=f.budget!==''?()=>filterWith82({...f,budget:''},()=>{const rr=filteredOffers100(),bb=resultCostBase82();return {count:rr.length,review:rr.filter(o=>!eligiblePrice95(o,f.room)).length,extra:f.cost==='all'&&['price','dayPrice'].includes(f.sort)?bb.filter(o=>!eligiblePrice95(o,f.room)).length:0}}):null;
 return head('كتالوج نتائج البحث')+'<section class="card"><h3>'+((f.budget!==''||f.sort==='price'||f.sort==='dayPrice')&&!['all','complete'].includes(f.cost)?alternativeStateLabel175(rows.length):programStateLabel175(rows.length,'matched')+' حاليًا')+'</h3><p>'+labels.join(' · ')+'</p><small>نفس اختيارات البحث على البيانات الحالية؛ العدد والأسعار والتوفر قابلين للتحديث.</small><div class="actions">'+btn('مشاركة الكتالوج بالصورة','shareLiveResults82()','primary')+btn('نسخ الرابط','copyLiveResults82()','minor')+'</div><textarea id="liveCopy82" readonly hidden style="display:none!important" aria-label="رابط النتائج"></textarea></section>'+resultCostBar82(base,f.room,f.cost,true,f.budget!=='')+(noBudget?budgetHint172(base,f.room,f.cost,noBudget,'liveRemoveBudget172()'):'')+(rows.length?'<div class="shopGrid110">'+filterWith82(f,()=>rows.slice(0,liveResultsPage82*shopInitial127()).map(o=>filteredCard82(o,f.room)).join(''))+'</div>'+(rows.length>liveResultsPage82*shopInitial127()?btn('عرض المزيد · '+Math.min(rows.length,liveResultsPage82*shopInitial127())+' من '+rows.length,'liveResultsPage82++;render()','full'):''):'<section class="card empty">مفيش برامج مطابقة حاليًا. راجع اختياراتك أو تصفح كل البرامج.<button type="button" class="primary full" onclick="SafirRequest66.startLive()">اطلب رحلة تناسبني</button></section>')+(alternatives.length?'<section class="card" aria-label="بدائل تحتاج تأكيدًا"><h3>بدائل تحتاج تأكيدًا ('+alternatives.length+')</h3><p>تكلفة أو مدة تحتاج مراجعة؛ ليست ضمن ترتيب السعر أو مطابقة مؤكدة للميزانية.</p><div class="shopGrid110">'+filterWith82(f,()=>alternatives.slice(0,6).map(o=>filteredCard82(o,f.room)).join(''))+'</div></section>':'')+btn('كل برامج العمرة','go(&quot;home&quot;)','full')
}
async function copyLiveResults82(){if(window.SafirControl81&&!window.SafirControl81.fresh())return notice(window.SafirControl81.staleNote());const url=filterURL82(liveResultsState82);if(!url)return;try{await navigator.clipboard.writeText(url);notice('تم نسخ الرابط')}catch(_){const t=$('liveCopy82');if(t){t.hidden=false;t.style.removeProperty('display');t.value=url;t.focus();t.select()}}}
function shareLiveResults82(){if(window.SafirControl81&&!window.SafirControl81.fresh())return notice(window.SafirControl81.staleNote());const url=filterURL82(liveResultsState82);return photoCatalog116('نتائج برامج العمرة',url,filterRows82(liveResultsState82),()=>filterRows82(liveResultsState82),()=>filterURL82(liveResultsState82))}
function photoCatalog116(title,url,rows,resolve,getUrl){
 if(!url||!rows?.length)return notice('لا توجد نتائج متاحة للمشاركة.');const r=Number(new URL(url,location.origin).searchParams.get('room')||0),i=[0,1,2].includes(r)?r:0,msg=captionCatalog82(url,rows.length,rows,i),signature=JSON.stringify(rows.map(o=>[o.id,snapshot115(o)])),still=()=>!!window.SafirControl81?.fresh()&&getUrl()===url&&JSON.stringify(resolve().map(o=>[o.id,snapshot115(o)]))===signature;
 const liveByID=new Map(data().map(o=>[o.id,o])),lines=[programStateLabel175(rows.length,'published')+' حاليًا · '+rooms[i],'نماذج من النتائج (ليست ترتيبًا سعريًا):',...rows.slice(0,2).flatMap(row=>{const o=liveByID.get(row.id)||row;const price=o.prices?.[i]>0?priceDisplay106(o,i):'';return [[safePublicText100(o.title),publicShareKnown203(companyName(o))].filter(Boolean).join(' · '),[share69Date(o.start)||publicShareKnown203(o.period),price?'سعر معلن: '+price:''].filter(Boolean).join(' · '),price?publicSharePriceHint203(o):''].filter(Boolean)}), 'تفاصيل البرامج في الرابط.'];
 photoShare116.open(title,msg,()=>photoShare116.card(title,lines).then(f=>[f]),still,false)
}
