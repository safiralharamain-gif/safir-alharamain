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
let catalogRows100=[],catalogOriginal105=[],catalogReturn100='home';
function catalogPublicRow100(o){
 if(!publicEligibleOffer105(o))return null;
 const r={};
 for(const k of ['id','title','period','company','hotel','madina','start','airport','flight','first','area','sourceLabel','verified','priceState','priceReviewDate'])if(typeof o[k]==='string'&&o[k])r[k]=safePublicText100(o[k]);
 r.company=safePublicText100(companyName(o));const lic=verifiedLicense100(o.company,o.license);
 if(lic)r.license=lic;
 r.prices=o.prices.map(x=>typeof x==='number'&&Number.isFinite(x)&&x>0?x:null);
 if(Number.isInteger(o.days)&&o.days>0&&o.days<100)r.days=o.days;
 r.until=o.until;r.paused=false;r.flightExcluded105=partialFlight105(o);r.estimateOnly106=!!o.estimateOnly106;r.airfareUnknown108=!!o.airfareUnknown108;r.installments=!!o.installments;
 // No free-form notes, custom images, contact directories, credentials, or user data.
 return r
}
function openCatalog100(rows){
 catalogReturn100=active;catalogOriginal105=rows.slice();catalogRows100=rows.map(catalogPublicRow100).filter(Boolean);
 go('catalog100');
}
function textCatalog100(a=catalogRows100){
 const out=['برامج العمرة · سفير الحرمين','كتالوج العروض المختارة ('+a.length+')','الأسعار للفرد حسب آخر عرض مسجل. تأكيد السعر والتوفر مع الشركة قبل الحجز.',''];
 for(const o of a){
  out.push(o.title+' | '+o.company+(o.license?' · ترخيص '+o.license:''));
  out.push([o.period,o.hotel,o.madina,o.days?o.days+' يوم':'',o.airport].filter(Boolean).join(' · '));
  out.push(rooms.map((room,i)=>room+': '+priceDisplay106(o,i)).join(' | ')+(partialCost106(o)?' · '+incompletePriceLabel106(o):''));
  if(o.sourceLabel)out.push('المصدر: '+o.sourceLabel+(o.verified?' · '+o.verified:''));
  out.push('');
 }
 return out.join('\n')
}
function catalogRefresh105(){const ids=new Set(data().map(o=>o.id));catalogRows100=catalogOriginal105.filter(o=>ids.has(o.id)).map(catalogPublicRow100).filter(Boolean)}
function catalog100(){
 catalogRefresh105();const a=catalogRows100;
 return head('الكتالوج المفلتر')+'<div class="rate">عدد العروض · <b>'+a.length+'</b></div><section class="card"><p>المعاينة تشمل فقط الأعمدة العامة للعروض؛ لا تشمل عناوين الشركات أو أرقامها أو ملاحظات الإدارة. راجع النص قبل اختيار المشاركة.</p><textarea id="catalogPreview100" rows="12" readonly dir="rtl">'+esc(textCatalog100())+'</textarea>'+(a.length?btn('مشاركة الكتالوج كنص','shareCatalog100()','primary'):'')+(a.length&&a.length<=30?btn('إنشاء رابط كتالوج الترشيحات','openSelectedCatalog79(catalogRows100.map(o=>o.id))','full minor'):a.length>30?'<small>لاختيار رابط ترشيحات مختصر، صفّي النتائج إلى 30 برنامج أو أقل.</small>':'')+'</section>'+btn('رجوع','go(catalogReturn100)','full')
}
function shareCatalog100(){catalogRefresh105();if(!catalogRows100.length)return;if(window.Device&&Device.share)Device.share(textCatalog100());else notice('المشاركة متاحة من تطبيق أندرويد')}
function logoCount100(){return directoryRecords102.filter(r=>r.logo).length}
function isFavoriteFirm100(key){return companyFavorites.some(x=>groupKey(canonicalFirmName100(x))===groupKey(canonicalFirmName100(key)))}
function openFirmCatalog100(){openCatalog100(data().filter(o=>groupKey(companyName(o))===chosenFirm))}

/* Curated read-only catalogue: exact public offer IDs only; prices always resolved from current eligible feed. */
const CATALOG_CAP79=30;
let sharedCatalogState79={ids:[],skipped:0};
const validCatalogId79=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,120}$/.test(x);
function readCatalog79(p){
 const v=p.getAll('catalog');let ids=[],skipped=0;
 if(v.length!==1||typeof v[0]!=='string'||v[0].length>4000){sharedCatalogState79={ids,skipped:1};return}
 const pieces=v[0].split(',');const seen=new Set();
 for(const raw of pieces.slice(0,CATALOG_CAP79)){if(!validCatalogId79(raw)){skipped++;continue}if(seen.has(raw)){skipped++;continue}seen.add(raw);ids.push(raw)}
 skipped+=Math.max(0,pieces.length-CATALOG_CAP79);sharedCatalogState79={ids,skipped};
}
function sharedCatalogSnapshot79(){return {ids:sharedCatalogState79.ids.slice(),skipped:sharedCatalogState79.skipped}}
function restoreSharedCatalog79(s){
 const ids=Array.isArray(s?.ids)?[...new Set(s.ids.slice(0,CATALOG_CAP79).filter(validCatalogId79))]:[];
 sharedCatalogState79={ids,skipped:Number.isInteger(s?.skipped)?Math.max(0,Math.min(4000,s.skipped)):0};
}
function sharedCatalogResolve79(ids=sharedCatalogState79.ids){
 const current=new Map(data().map(o=>[o.id,o])),rows=[];
 for(const id of [...new Set(ids.slice(0,CATALOG_CAP79))]){const o=validCatalogId79(id)&&current.get(id);if(o&&publicEligibleOffer105(o)&&publicTripURL49(o))rows.push(o)}
 return rows
}
function sharedCatalogURL79(ids=sharedCatalogState79.ids){
 const rows=sharedCatalogResolve79(ids);if(!rows.length)return '';
 const u=new URL('https://safiralharamain.com/umrah-catalogue/web-r1/');u.searchParams.set('catalog',rows.map(o=>o.id).join(','));return u.href
}
function openSelectedCatalog79(ids){
 const rows=sharedCatalogResolve79(Array.isArray(ids)?ids:[]);if(!rows.length)return notice('اختار برامج متاحة لإنشاء الكتالوج.');
 sharedCatalogState79={ids:rows.map(o=>o.id),skipped:0};go('sharedCatalog79')
}
function sharedCatalogCard79(o){
 const id=esc(o.id),h=x=>esc(safePublicText100(x||'غير معلن'));
 const caution=partialCost106(o)?incompletePriceLabel106(o):o.airfareBasisEGP?'الطيران محسوب على '+fmt(o.airfareBasisEGP)+'؛ النهائي حسب الشركة':'الأسعار والتوفر النهائي عند التواصل.';
 return '<section class="trip card sharedCatalogCard79"><h3>'+h(o.title)+'</h3><p><b>'+h(companyName(o))+'</b></p>'+thumbMarkup(o)+'<p>'+h([o.period,o.days?o.days+' يوم':null,o.airport].filter(Boolean).join(' · '))+'</p><p>مكة: '+h(o.hotel)+'<br>المدينة: '+h(o.madina)+'</p><p>'+rooms.map((label,i)=>esc(label)+': <b>'+esc(priceDisplay106(o,i))+'</b>').join(' · ')+'</p><small>'+esc(caution)+'</small><div class="actions"><button class="primary" onclick="go(&quot;details&quot;,&quot;'+id+'&quot;)">تفاصيل الرحلة</button><button onclick="openBooking112(&quot;'+id+'&quot;)">احجز لي في الرحلة</button></div></section>'
}
function sharedCatalog79Screen(){
 const rows=sharedCatalogResolve79(),unavailable=sharedCatalogState79.skipped+sharedCatalogState79.ids.length-rows.length;
 return head('ترشيحات سفير الحرمين')+'<section class="card"><h3>كتالوج الرحلات المختارة</h3><p>'+rows.length+' برنامج منشور حاليًا · الأسعار الحالية للفرد حسب الإعلان.</p><small>دي ترشيحات، مش تأكيد حجز أو ضمان توافر المقاعد.</small>'+(unavailable?'<p class="notice">بعض الاختيارات غير متاحة حاليًا أو تكررت في الرابط؛ لم نعرضها.</p>':'')+(rows.length?'<div class="actions"><button class="primary" onclick="copySharedCatalog79()">نسخ رابط الكتالوج</button><button onclick="shareSharedCatalog79()">مشاركة الترشيحات</button></div><textarea id="sharedCatalogCopy79" readonly hidden style="display:none!important" aria-label="رابط كتالوج الترشيحات"></textarea>':'')+'</section>'+(rows.length?'<div class="shopGrid110">'+rows.map(sharedCatalogCard79).join('')+'</div>':'<section class="card empty">لا توجد ترشيحات متاحة حاليًا. تصفّح البرامج الحالية.</section>')+btn('كل برامج العمرة','go(&quot;home&quot;)','full')
}
async function copySharedCatalog79(){const url=sharedCatalogURL79();if(!url)return notice('البرامج المختارة لم تعد متاحة.');try{await navigator.clipboard.writeText(url);notice('تم نسخ رابط الترشيحات')}catch(_){const t=$('sharedCatalogCopy79');if(t){t.hidden=false;t.style.removeProperty('display');t.value=url;t.focus();t.select();notice('حدد الرابط وانسخه يدويًا.')}}}
function shareSharedCatalog79(){const url=sharedCatalogURL79();if(!url)return notice('البرامج المختارة لم تعد متاحة.');const text='ترشيحات سفير الحرمين لرحلات العمرة: '+url+'\nالأسعار والتوفر النهائي حسب وقت الحجز.';if(window.Device?.share)Device.share(text);else copySharedCatalog79()}
