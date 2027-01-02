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
function favoritePage105(a){if(window.SafirFavorites128)return window.SafirFavorites128.page(a);const rows=a.filter(o=>fav.includes(o.id));return head('المفضلة')+savedUnavailableNotice105(unavailableSaved105(fav,a))+(rows.map(card).join('')||'<div class="card empty">اضغط على ♡ لحفظ برنامج متاح هنا</div>')}
function firmCount105(){return publicFirms105().length}
function partialFlight105(o){return !!(o?.flightExcluded105||/تذكرة الطيران غير مشمول|غير شامل[ة]? (?:تذكرة )?الطيران|بدون (?:تذكرة )?طيران/.test(String(o?.excluded||'')+' '+String(o?.title||'')))}
function airfareUnclear106(o){return !!(o?.airfareUnknown108||(/الشركة والمطار غير مذكورين/.test(String(o?.flight||''))&&!/تذكرة الطيران|يشمل الطيران|شامل الطيران/.test(String(o?.included||''))))}
// Customer copy only: never change stored source facts or incomplete-price eligibility.
function fareCopy79(value){return String(value??'').replace(/السعر المنشور وشمول تذكرة الطيران يحتاجان تأكيد الشركة/g,'السعر النهائي حسب تأكيد الشركة').replace(/لم يحدد العرض شمول تذكرة الطيران صراحة/g,'بعض التكاليف لم تُذكر في الإعلان').replace(/شمول (?:تذكرة )?الطيران غير مؤكد(?: لهذا البرنامج)?(?:؛ لا يعتبر السعر كاملًا حتى التأكيد)?/g,'بعض التكاليف لم تُذكر في الإعلان').replace(/شمول (?:تذكرة )?الطيران يحتاج تأكيدًا/g,'بعض التكاليف لم تُذكر في الإعلان').replace(/شمول تذكرة الطيران غير مذكور بالإعلان/g,'بعض التكاليف لم تُذكر في الإعلان').replace(/وشمول الطيران غير محددة في الإعلان/g,'وبعض التكاليف غير محددة في الإعلان')}
function fareRisk95(o){return globalThis.UmrahMarket117?.fareRisk95?.(o)||{air:!!o?.airfareBasisEGP,basis:Number(o?.airfareBasisEGP)||null,fx:false,fees:false,starting:!!o?.estimateOnly106}}
function startPrice95(o){return fareRisk95(o).starting}
function hotelStatus95(value){const s=String(value||'').trim();return !s||/غير (?:معلن|محدد)|بدون مبيت/.test(s)?'missing':/\s(?:أو|او)\s|\s*\/\s*|ما يماثل|ما يعادل|مثيل|راجع التسكين/.test(s)?'alternate':/مجموعة|المنطقة المركزية/.test(s)?'group':'named'}
function hotelCaution95(o){const lines=[];if([o?.hotel,o?.madina].some(x=>hotelStatus95(x)==='alternate'))lines.push('فندق من البدائل المعلنة؛ الاسم النهائي والتسكين يحتاجان تأكيدًا.');if([o?.hotel,o?.madina].some(x=>hotelStatus95(x)==='group'))lines.push('اسم الفندق داخل المجموعة أو المنطقة يحتاج تحديدًا.');return lines.join(' ')}
function partialCost106(o){return !!(airfareUnclear106(o)||o?.estimateOnly106||partialFlight105(o))}
function priceCaution95(o,{proof=true,hotel=true}={}){
 if(!o)return '';const r=fareRisk95(o),out=[];
 if(partialFlight105(o))out.push('السعر لا يشمل تذكرة الطيران.');
 else if(r.air)out.push(r.basis?'تذكرة الطيران محسوبة تقديريًا على '+fmt(r.basis)+' وقابلة للتغيير.':'تكلفة تذكرة الطيران تقديرية وقابلة للتغيير.');
 if(r.fx)out.push('السعر يتأثر بتغير سعر الصرف.');
 if(r.fees)out.push('رسوم إضافية أو ضوابط جديدة محتملة.');
 if(r.starting)out.push('سعر يبدأ من؛ التفاصيل والتسكين حسب التأكيد.');
 if(airfareUnclear106(o)||o.estimateOnly106)out.push('في تكاليف مش مذكورة. أكّد الإجمالي قبل الحجز.');
 if(proof&&!fixedPublishedFare119(o)&&!out.length)out.push('السعر للخدمات المذكورة بس. أكّد إجمالي التكلفة مع الشركة.');
 if(proof&&!DurationPrice119.duration(o))out.push(DurationPrice119.dateDurationIssue(o)||'مدة الرحلة محتاجة تحديد؛ مش بتدخل في مقارنة السعر لنفس المدة.');
 if(hotel){const h=hotelCaution95(o);if(h)out.push(h)}
 return out.join(' ')
}
function cardCaution95(o){const r=fareRisk95(o),out=[];if(partialFlight105(o))out.push('الطيران غير مشمول');else if(r.air)out.push(r.basis?'التذكرة تقديرية '+fmt(r.basis)+' · قابلة للتغيير':'التذكرة تقديرية · قابلة للتغيير');if(r.fx)out.push('سعر الصرف متغير');if(r.starting)out.push('سعر يبدأ من');if(airfareUnclear106(o)||o.estimateOnly106)out.push('بعض التكاليف غير مذكورة');if(r.fees)out.push('رسوم محتملة');if(!out.length&&!fixedPublishedFare119(o))out.push('السعر النهائي عند الاستفسار');if(hotelCaution95(o))out.push('الفندق النهائي عند الاستفسار');return out.join(' · ')}
function materialWarning95(o){return priceCaution95(o,{proof:false})}
function incompletePriceLabel106(o){return priceCaution95(o,{proof:false,hotel:false})}
const flightLabel105=o=>{const warning=priceCaution95(o);return warning?'<div class="notice">'+esc(warning)+'</div>':''};
function priceDisplay106(o,r){return Number.isFinite(o?.prices?.[r])&&o.prices[r]>0?(startPrice95(o)?'يبدأ من ':'')+fmt(o.prices[r]):'السعر عند الطلب'}
function publicSource105(o){const base=bundledFeed.offers.find(r=>r.id===o.id);return !!base&&(referenceSignature113(base)===referenceSignature113(o)||window.SafirControl81?.isPublishedRow(o,base)===true)}

// Verification concerns the documented registry identity only, never trip approval or current licence validity.
const licenseRegistryBadge115=Object.freeze({"350":"دريمرز ترافيل","415":"الكستــورز للسياحة","651":"رويالتي للسياحة","1183":"كلاسي ايجيبت تورز","1219":"ميديا ورلد ترافيل","1247":"كادمار للسياحة","2015":"التقي للسياحة","2068":"بافلى ترافيل","2112":"ار. تى. أس. للسياحة والسفر","2184":"صفا تورز","2189":"داماس ترافيل","2242":"هاواى للسياحة","2244":"همسه للسياحة","2267":"الراشد والبيت العتيق تورز","2297":"البيه للسياحه","2391":"ايجبت مون ترافيل","2444":"ماربل تورز","1161":"ترو دريم للسياحة","324":"بلقيس للسياحة والسفريات","525":"سيلفر للسياحه","167":"ايتاس للسياحة و السفر","249":"سيسى ترافل","2090":"اثار ترافيل","1588":"ناشيونال بيرو اوف ايجيبت","1719":"انترناشيونال مصر الجديده للسياحه","790":"اتش ام للسياحه - H-M TOURS","2202":"يونيك ترافيل","2554":"الدهمه للسياحه","1978":"فيرست ماس انترناشيونال تورز","999":"المحمود للسياحة"});
function companyVerified115(name,license){const id=String(license||'');if(!/^\d{1,8}$/.test(id)||isAslBrand105(name)||!Object.prototype.hasOwnProperty.call(licenseRegistryBadge115,id))return false;const r=firmResolution100(name,id);return !r.conflict&&!!r.record&&r.record.license===id&&r.record.name===licenseRegistryBadge115[id]&&(!r.record.category||r.record.category==='أ')}
// Owner-confirmed publisher identity, not a tourism license or a program approval.
const ownBrandIds116=new Set(["asl1448_01","asl1448_02","asl1448_03","asl1448_04","asl1448_05","asl1448_06","asl1448_07","asl1448_08","asl1448_09","asl1448_10","asl1448_11","asl1448_12","asl1448_13_jan21","asl1448_14_jan16"]);
function companyOwnBrand116(name,license,programId){return name===aslBrand105&&!String(license||'')&&(programId===undefined||ownBrandIds116.has(programId))}
// R349: these are three different kinds of public information. Registry
// identity is not proof of a current contract, current licence, or a seat.
function companyBadgeKind349(name,license,programId){return companyVerified115(name,license)?'registry':companyOwnBrand116(name,license,programId)?'marketing':'unknown'}
function companyBadgeText115(name,license,programId){const kind=companyBadgeKind349(name,license,programId);return kind==='registry'?'تمت مراجعة بيانات الترخيص':kind==='marketing'?'هوية سفير: جهة التسويق والمتابعة':'بيانات الترخيص لم يتم التحقق منها'}
function companyBadgeGlyph349(kind,label,decorative=false){
 const cls=kind==='registry'?'licenseBlue115':kind==='marketing'?'licenseGold349 brandIdentity116':'licenseGrey115',glyph=kind==='registry'?'✓':kind==='marketing'?'◆':'؟';
 return '<span class="licenseCheck115 '+cls+'" data-company-badge349="'+kind+'" '+(decorative?'aria-hidden="true"':'role="img" aria-label="'+esc(label)+'" title="'+esc(label)+'"')+'><span aria-hidden="true">'+glyph+'</span></span>'
}
function companyBadge115(name,license,programId){return companyBadgeGlyph349(companyBadgeKind349(name,license,programId),companyBadgeText115(name,license,programId)+'؛ مش تأكيد تعاقد أو حجز')}
function tripBadge115(o){return companyBadge115(o?.company,o?.license,o?.id||'')}
function firmBadge115(name){return companyBadge115(name,companyLicense(name))}
function companyBadgeScope115(){return '<small class="licenseScope115">العلامة بتخص مراجعة بيانات الترخيص بس، مش تأكيد إن الترخيص ساري أو إن فيه تعاقد أو مكان متاح.</small>'}
function companyBadgeLegend349(collapsed=false){
 const items=[['registry','بيانات الترخيص اتراجعت'],['marketing','هوية جهة التسويق: سفير'],['unknown','بيانات الترخيص لسه مش متحقَّق منها']];
 const body='<div class="trustLegend349" aria-label="معنى علامات الشركات">'+items.map(([kind,label])=>'<span>'+companyBadgeGlyph349(kind,label,true)+' '+esc(label)+'</span>').join('')+'<small>العلامات مش تأكيد تعاقد أو حجز.</small></div>';
 return collapsed?'<details class="trustLegendDetails349"><summary>معنى علامات الشركات</summary>'+body+'</details>':body
}
function companyTrust349(name,license,programId,trip=false){
 const kind=companyBadgeKind349(name,license,programId),identity=kind==='registry'?'بيانات الترخيص اتراجعت':kind==='marketing'?'هوية سفير للتسويق والمتابعة، مش ترخيص شركة سياحة':'بيانات الترخيص لسه مش متحقَّق منها هنا';
 return '<dl class="companyTrust349" aria-label="الترخيص والتعاقد والتوافر"><div data-trust349="license"><dt>الترخيص والهوية</dt><dd>'+companyBadgeGlyph349(kind,identity,true)+' '+esc(identity)+'</dd></div><div data-trust349="contract"><dt>التعاقد مع سفير</dt><dd>تفاصيل التعاقد مش معروضة هنا</dd></div><div data-trust349="availability"><dt>توافر الحجز</dt><dd>'+(trip?'اسألنا عن الأماكن قبل الحجز':'اسألنا عن توافر كل برنامج')+'</dd></div></dl>'
}
