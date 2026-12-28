const aslBrand105='أصل المقام – سفير الحرمين';
function isAslBrand105(n){return firmNameNorm100(n)===firmNameNorm100(aslBrand105)}
function verifiedLogo105(n,license){
 if(isAslBrand105(n)&&!license)return 'logowide.png';
 const r=firmResolution100(n,license).record;
 return r&&(r.logoChecked||r.verifiedDate)&&r.logoSource&&/^firm\d+\.png$/.test(r.logo||'')?r.logo:''
}
function publicEligibleOffer105(o){
 if(!o||o.paused||!Number.isFinite(Date.parse(o.until))||Date.parse(o.until)<=Date.now()||offerFirmConflict100(o)||!ocr103Publishable(o)||!publicIdentity107(o.company,o.license)||!String(o.period||'').trim())return false;
 if(o.start&&(!isDate102(o.start)||o.start<new Date().toISOString().slice(0,10)))return false;
 return Array.isArray(o.prices)&&o.prices.some(x=>Number.isFinite(x)&&x>0)&&publicSource105(o)
}
function publicIdentity107(name,license){return !!(isAslBrand105(name)&&!license||firmResolution100(name,license).record)}
function publicFirms105(){return directory(data()).filter(g=>g.offers.length)}
let firmStatus107='all';
function firmStatusMatch107(g){return firmStatus107==='offers'?g.offers.length>0:firmStatus107==='incomplete'?(!g.offers.length||!verifiedLogo105(g.name,companyLicense(g.name))):true}
function firmStatus107Set(v){if(!['all','offers','incomplete'].includes(v))return;firmStatus107=v;onlyOffers=false;firmPage=1;showFirms()}
function publicOfferFirmCount107(){return publicFirms105().filter(g=>g.offers.length>0).length}
function availableCart105(){const ids=new Set(data().map(o=>o.id));return pair.filter(id=>ids.has(id))}
function unavailableSaved105(ids,rows){const have=new Set(rows.map(o=>o.id));return ids.filter(id=>!have.has(id)).length}
function savedUnavailableNotice105(n){return n?'<p class="notice">'+n+' اختيار محفوظ غير معروض حاليًا لعدم اكتمال شروط النشر أو انتهاء العرض. لم يُحذف من جهازك وسيظهر تلقائيًا عند توفره.</p>':''}
function favoritePage105(a){const rows=a.filter(o=>fav.includes(o.id));return head('المفضلة')+savedUnavailableNotice105(unavailableSaved105(fav,a))+(rows.map(card).join('')||'<div class="card empty">اضغط على ♡ لحفظ برنامج متاح هنا</div>')}
function firmCount105(){return publicFirms105().length}
function partialFlight105(o){return !!(o?.flightExcluded105||/تذكرة الطيران غير مشمول|غير شامل[ة]? (?:تذكرة )?الطيران|بدون (?:تذكرة )?طيران/.test(String(o?.excluded||'')+' '+String(o?.title||'')))}
function airfareUnclear106(o){return !!(o?.airfareUnknown108||(/الشركة والمطار غير مذكورين/.test(String(o?.flight||''))&&!/تذكرة الطيران|يشمل الطيران|شامل الطيران/.test(String(o?.included||''))))}
// Customer copy only: never change stored source facts or incomplete-price eligibility.
function fareCopy79(value){return String(value??'').replace(/السعر المنشور وشمول تذكرة الطيران يحتاجان تأكيد الشركة/g,'السعر النهائي حسب تأكيد الشركة').replace(/لم يحدد العرض شمول تذكرة الطيران صراحة/g,'بعض التكاليف لم تُذكر في الإعلان').replace(/شمول (?:تذكرة )?الطيران غير مؤكد(?: لهذا البرنامج)?(?:؛ لا يعتبر السعر كاملًا حتى التأكيد)?/g,'بعض التكاليف لم تُذكر في الإعلان').replace(/شمول (?:تذكرة )?الطيران يحتاج تأكيدًا/g,'بعض التكاليف لم تُذكر في الإعلان').replace(/شمول تذكرة الطيران غير مذكور بالإعلان/g,'بعض التكاليف لم تُذكر في الإعلان').replace(/وشمول الطيران غير محددة في الإعلان/g,'وبعض التكاليف غير محددة في الإعلان')}
const flightLabel105=o=>partialFlight105(o)?'<div class="notice"><b>السعر لا يشمل تذكرة الطيران</b> · تكلفة الرحلة الكاملة تحتاج تسعير الطيران.</div>':o?.estimateOnly106?'<div class="notice"><b>السعر المعلن يبدأ من</b> · تاريخ السفر والفندق وبعض التكاليف غير معلنة؛ اطلب التفاصيل قبل الحجز.</div>':airfareUnclear106(o)?'<div class="notice"><b>السعر المعلن للخدمات الموضحة</b> · بعض التكاليف لم تُذكر في الإعلان.</div>':'';
function partialCost106(o){return !!(airfareUnclear106(o)||o?.estimateOnly106||partialFlight105(o))}
function priceDisplay106(o,r){return o?.prices?.[r]?(o.estimateOnly106?'يبدأ من ':'')+fmt(o.prices[r]):'السعر عند الطلب'}
function incompletePriceLabel106(o){return partialFlight105(o)?'السعر لا يشمل تذكرة الطيران.':o?.estimateOnly106?'سعر يبدأ من؛ التاريخ والفندق وبعض التكاليف يحتاجون مراجعة.':airfareUnclear106(o)?'بعض التكاليف لم تُذكر في الإعلان؛ السعر المعلن ليس تكلفة كاملة مؤكدة.':''}
function publicSource105(o){const base=bundledFeed.offers.find(r=>r.id===o.id);return !!base&&(referenceSignature113(base)===referenceSignature113(o)||window.SafirControl81?.isPublishedRow(o,base)===true)}
