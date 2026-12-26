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
 return head('الكتالوج المفلتر')+'<div class="rate">عدد العروض · <b>'+a.length+'</b></div><section class="card"><p>المعاينة تشمل فقط الأعمدة العامة للعروض؛ لا تشمل عناوين الشركات أو أرقامها أو ملاحظات الإدارة. راجع النص قبل اختيار المشاركة.</p><textarea id="catalogPreview100" rows="12" readonly dir="rtl">'+esc(textCatalog100())+'</textarea>'+(a.length?btn('مشاركة الكتالوج كنص','shareCatalog100()','primary'):'')+'</section>'+btn('رجوع','go(catalogReturn100)','full')
}
function shareCatalog100(){catalogRefresh105();if(!catalogRows100.length)return;if(window.Device&&Device.share)Device.share(textCatalog100());else notice('المشاركة متاحة من تطبيق أندرويد')}
function logoCount100(){return directoryRecords102.filter(r=>r.logo).length}
function isFavoriteFirm100(key){return companyFavorites.some(x=>groupKey(canonicalFirmName100(x))===groupKey(canonicalFirmName100(key)))}
function openFirmCatalog100(){openCatalog100(data().filter(o=>groupKey(companyName(o))===chosenFirm))}
