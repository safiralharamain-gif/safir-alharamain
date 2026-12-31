let prefs=read('prefs09',{large:false,dark:false,arabic:false}),dateFrom='',dateTo='',durationMin='',durationMax='',searchCompany='',sortMode='default',companyFavorites=read('companyFav09',[]),onlyCompanyFavorites=false;
function applyPrefs(){document.body.classList.toggle('largeType',!!prefs.large||prefs.simple79===true);document.body.classList.toggle('darkType',!!prefs.dark);document.body.classList.toggle('simple79',prefs.simple79===true);document.documentElement.classList.toggle('simple79',prefs.simple79===true);window.SafirTheme218?.setMode(!!prefs.dark)}
function setting(key,value){if(key==='dark'&&window.SafirTheme218){window.SafirTheme218.run(()=>{prefs[key]=value;save('prefs09',prefs);applyPrefs();document.querySelectorAll('input[type=checkbox][onchange]').forEach(el=>{if(el.getAttribute('onchange')==="setting('dark',this.checked)")el.checked=!!prefs.dark})});return}prefs[key]=value;save('prefs09',prefs);applyPrefs();render()}
function settings09(){return head('راحة القراءة')+'<section class="card"><h3>اختار الشكل المريح لك</h3>'+comfort79Settings()+swipeSetting122()+'<label class="checkLine"><input type="checkbox" '+(prefs.large?'checked':'')+' onchange="setting(\'large\',this.checked)"> خط وأزرار أكبر · مناسب لكبار السن</label><label class="checkLine"><input type="checkbox" '+(prefs.dark?'checked':'')+' onchange="setting(\'dark\',this.checked)"> الوضع الليلي</label><label class="checkLine"><input type="checkbox" '+(prefs.arabic?'checked':'')+' onchange="setting(\'arabic\',this.checked)"> الأرقام العربية ١٢٣</label></section>'+navigate('home','رجوع للبرامج','primary')}
function localFmt(n){return n?Number(n).toLocaleString(prefs.arabic?'ar-EG':'en-US')+' ج':'غير محدد'}
function companyFavToggle(key){if(window.safirAccountStore65?.active()&&companyFavorites.length>=500&&!isFavoriteFirm100(key))return notice('وصلت للحد الحالي للشركات المتابَعة.');companyFavorites=isFavoriteFirm100(key)?companyFavorites.filter(x=>groupKey(canonicalFirmName100(x))!==groupKey(canonicalFirmName100(key))):companyFavorites.concat(key);save('companyFav09',companyFavorites);render()}
function showSavedCompanies(){onlyCompanyFavorites=true;onlyOffers=false;firmStatus107='all';firmPage=1;firmRegion='';firmQuery='';go('companies')}
/* R223: derive a real UTC calendar period from a preferred departure date. */
function flexibleDateRange223(day,offset){if(typeof day!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(day)||!['0','3','7'].includes(String(offset)))return null;const t=Date.parse(day+'T00:00:00Z');if(!Number.isFinite(t)||new Date(t).toISOString().slice(0,10)!==day)return null;const n=Number(offset)*86400000,from=new Date(t-n).toISOString(),to=new Date(t+n).toISOString();if(!/^\d{4}-\d{2}-\d{2}T/.test(from)||!/^\d{4}-\d{2}-\d{2}T/.test(to))return null;return {from:from.slice(0,10),to:to.slice(0,10)}}
function flexibleDateApply223(){const day=$('preferredDate223'),mode=$('dateTolerance223'),from=$('dateFrom'),to=$('dateTo'),msg=$('dateRangeStatus223');if(!day||!mode||!from||!to||!msg)return;const range=flexibleDateRange223(day.value,mode.value);if(!range){msg.textContent='اختار يوم سفر صحيح الأول.';day.focus();return}from.value=range.from;to.value=range.to;for(const e of [from,to]){e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}msg.textContent='الفترة المحددة: '+range.from+' إلى '+range.to+'. اضغط عرض النتائج لتشوف المواعيد المعلنة؛ مش تأكيد توافر.'}
function flexibleDateMarkup223(){return '<details class="card flexibleDate223"><summary>موعد سفر مرن</summary><label>اليوم اللي يناسبك<input type="date" id="preferredDate223" value="'+esc(dateFrom===dateTo?dateFrom:'')+'"></label><label>مدى المرونة<select id="dateTolerance223"><option value="0">نفس اليوم فقط</option><option value="3">قبل أو بعد 3 أيام</option><option value="7">قبل أو بعد 7 أيام</option></select></label><button type="button" class="minor full" onclick="flexibleDateApply223()">حدد فترة السفر</button><small id="dateRangeStatus223" role="status">يتم البحث داخل الفترة المختارة من المواعيد المعلنة فقط.</small></details>'}
function additionalFilters(){
 const opts=directory(data()).filter(g=>g.offers.length).map(g=>'<option value="'+esc(g.key)+'" '+(searchCompany===g.key?'selected':'')+'>'+esc(g.name)+'</option>').join('');
 return '<label>الشركة<select id="companyFilter"><option value="">كل الشركات</option>'+opts+'</select></label><div class="pair"><label>السفر من تاريخ<input type="date" id="dateFrom" value="'+esc(dateFrom)+'"></label><label>السفر إلى تاريخ<input type="date" id="dateTo" value="'+esc(dateTo)+'"></label></div>'+flexibleDateMarkup223()+'<div class="pair"><label>المدة من يوم<input type="number" min="1" max="60" id="durationMin" value="'+esc(durationMin)+'"></label><label>إلى يوم<input type="number" min="1" max="60" id="durationMax" value="'+esc(durationMax)+'"></label></div><small>تصفية التواريخ والمدة تعتمد على القيم الفعلية المعلنة فقط؛ البرامج ذات التاريخ غير المحدد لا تظهر عند استخدام هذه الفلاتر.</small>'
}
function readExtraFilters(){let from=$('dateFrom').value,to=$('dateTo').value,min=$('durationMin').value,max=$('durationMax').value;if(from&&to&&from>to||min&&max&&Number(min)>Number(max)){notice('راجع نطاق التواريخ أو المدة');return false}dateFrom=from;dateTo=to;durationMin=min;durationMax=max;searchCompany=$('companyFilter').value;return true}
let month234='',hotel234='',madina234='';
function hotelMatches234(o,city,identity){return !identity||(window.HotelSearch135?.records(o)||[]).some(h=>h.city===city&&!h.group&&h.identity===identity)}
function clearExtraFilters(){month234=hotel234=madina234='';dateFrom=dateTo=durationMin=durationMax=searchCompany='';sortMode='default';onlyCompanyFavorites=false}
function extraFilter(o){
 if(month234&&(!isDate102(o.start)||Number(o.start.slice(5,7))!==Number(month234)))return false;
 if(!hotelMatches234(o,'hotel',hotel234)||!hotelMatches234(o,'madina',madina234))return false;
 if(searchCompany&&searchCompany!==groupKey(companyName(o)))return false;
 if((dateFrom||dateTo)&&(!/^\d{4}-\d{2}-\d{2}$/.test(o.start||'')||(dateFrom&&o.start<dateFrom)||(dateTo&&o.start>dateTo)))return false;
 if((durationMin||durationMax)&&(!o.days||(durationMin&&o.days<Number(durationMin))||(durationMax&&o.days>Number(durationMax))))return false;
 return true
}
function sortOffers(a){const price=o=>eligiblePrice95(o,room)?o.prices[room]:Infinity;const start=o=>o.start?Date.parse(o.start):Infinity;const days=o=>o.days||Infinity;
 if(sortMode==='price')a.splice(0,a.length,...DurationPrice119.flatten(a,priceOpts119()));
 else if(sortMode==='latest60')a.sort((a,b)=>String(b.verified||'').localeCompare(String(a.verified||''))||start(a)-start(b));
 else if(sortMode==='date')a.sort((a,b)=>start(a)-start(b)||price(a)-price(b));
 else if(sortMode==='days')a.sort((a,b)=>days(a)-days(b)||price(a)-price(b));
 else if(sortMode==='dayPrice')a.splice(0,a.length,...DurationPrice119.flatten(a,priceOpts119()));
 else a.sort((a,b)=>priority(areaFor(a))-priority(areaFor(b)));
 return a
}
function dayCost(o){return eligiblePrice95(o,room)?'<small>حوالي '+localFmt(Math.round(o.prices[room]/o.days))+' / يوم للفرد</small>':''}
let matchSubmitted=false;let matchPrefs=read('match09',{count:2,budget:'',room:0,season:'الكل',gov:''});
matchPrefs={...{count:2,budget:'',room:0,season:'الكل',gov:''},...matchPrefs,basis:matchPrefs?.basis==='person'?'person':'total',airport:typeof matchPrefs?.airport==='string'?matchPrefs.airport:'',payment:paymentValue154(matchPrefs?.payment)};
let matchResultIds121=new Set();
function matchDraft121(){
 return {count:$('matchCount')?.value??matchPrefs.count,budget:$('matchBudget')?.value??matchPrefs.budget,room:+($('matchRoom')?.value??matchPrefs.room),season:$('matchSeason')?.value??matchPrefs.season,payment:paymentValue154($('matchPayment154')?.value??matchPrefs.payment),gov:$('matchGov')?.value??matchPrefs.gov,airport:airportChoice77($('matchAirport121')?.value??matchPrefs.airport),basis:$('matchBasis121')?.value==='person'?'person':'total'}
}
function matchEnter121(from,entry){
 if(from==='matcher'||entry==='resume121')return;
 if(['borg102','home','liveResults82'].includes(from)){
  matchPrefs={...matchPrefs,airport:from==='borg102'?'برج العرب':airportChoice77(airport),gov:region||'',room:room,season:from==='liveResults82'&&liveResultsState82?seasonValue154(liveResultsState82.season):seasonValue154(chip),payment:from==='liveResults82'&&liveResultsState82?paymentValue154(liveResultsState82.payment):payment154,...(from==='home'&&currentGroup180()?{budget:+group180.total,count:group180.count,basis:'total'}:(Number.isInteger(+limit)&&+limit>0)?{budget:+limit,basis:'person'}:{})};
  matchSubmitted=false;matchResultIds121.clear()
 }
}
function matchSelection121(id){
 if(active!=='matcher'||!matchSubmitted||!matchResultIds121.has(id))return;
 const o=activeBooking112(id);if(!o)return;
 const old=trip72States.get(id),same=old&&old.r===matchPrefs.room&&old.a===matchPrefs.count;
 room=matchPrefs.room;persons=matchPrefs.count;
 trip72States.set(id,trip81Norm({...(same?old:{pay:'ask'}),r:room,a:persons,quote:trip72Price(o,room),fromLink:false}))
}
function matcher(){
 matchPrefs.airport=airportChoice77(matchPrefs.airport);const airports=airportChoices77().map(v=>'<option value="'+esc(v)+'" '+(v===matchPrefs.airport?'selected':'')+'>'+esc(v||'كل المطارات')+'</option>').join('');
 return head('على حسب الفلوس اللي معايا')+'<form class="card" novalidate onsubmit="matchSearch(event)"><label>هتحسب للفرد ولا للمجموعة؟<select id="matchBasis121"><option value="total" '+(matchPrefs.basis!=='person'?'selected':'')+'>إجمالي البالغين</option><option value="person" '+(matchPrefs.basis==='person'?'selected':'')+'>للفرد البالغ</option></select></label><label>معاك لحد كام جنيه؟<input id="matchBudget" inputmode="numeric" type="number" min="1" required max="50000000" value="'+esc(matchPrefs.budget)+'"></label><label>عدد البالغين<input id="matchCount" type="number" min="1" max="50" required value="'+esc(matchPrefs.count)+'"></label><label>عاوز غرفة إيه؟<select id="matchRoom">'+rooms.map((s,i)=>'<option value="'+i+'" '+(i===matchPrefs.room?'selected':'')+'>'+esc(s)+'</option>').join('')+'</select></label><label>الموسم<select id="matchSeason">'+['الكل','رجب','شعبان','رمضان','العشر الأواخر'].map(s=>'<option '+(s===matchPrefs.season?'selected':'')+'>'+esc(s)+'</option>').join('')+'</select></label>'+paymentSelect154('matchPayment154',matchPrefs.payment)+'<label>مطار السفر<select id="matchAirport121">'+airports+'</select></label><label>شركة السياحة منين؟ (غير مطار السفر)<select id="matchGov">'+govOptions(matchPrefs.gov||'','كل المحافظات')+'</select></label><p class="sub">هنحسب للكبار بس، على حسب سعر الفرد في الغرفة اللي اخترتها. اسأل الشركة عن سعر الأطفال والغرف وشروط الحجز.</p><button class="primary">ورّيني البرامج المناسبة</button></form><div id="matchResults"></div>'
}
function matchSearch(e){
 e.preventDefault();const draft=matchDraft121(),num=Number(draft.count),budget=Number(draft.budget);if(!Number.isInteger(num)||num<1||num>50)return window.SafirRequest66.invalid('matchCount','عدد البالغين لازم يكون رقم صحيح من ١ إلى ٥٠.');if(!Number.isInteger(budget)||budget<1||budget>50000000)return window.SafirRequest66.invalid('matchBudget','اكتب ميزانية صحيحة بالجنيه من ١ إلى ٥٠ مليون، من غير كسور.');
 if(!validRoom139(draft.room,num)){$('matchResults').textContent=trip72Occupancy114({r:draft.room,a:num});return}
 matchSubmitted=true;matchPrefs={...draft,count:num,budget};save('match09',matchPrefs);room=matchPrefs.room;
 const cap=matchPrefs.basis==='person'?budget*num:budget,want=matchPrefs.airport;
 const candidates=visibleOffers102().filter(o=>paymentMatches154(o,matchPrefs.payment)&&(!matchPrefs.gov||areaFor(o)===matchPrefs.gov)&&(matchPrefs.season==='الكل'||norm([o.title,o.period,o.season].join(' ')).includes(norm(matchPrefs.season))));
 const total=o=>o.prices[room]*num,hasPrice=o=>DurationPrice119.currency(o)==='EGP'&&Number.isFinite(o.prices?.[room])&&o.prices[room]>0;
 const airportExact=o=>!want||airportClass77(o.airport)===want&&want!=='المطار يحتاج تحقق';
 const airportUncertain=o=>!!want&&(!airportExact(o)&&(airportClass77(o.airport)==='المطار يحتاج تحقق'||(airportClass77(o.airport)==='أكثر من مطار'&&airportMatch70(o,want))));
 const strict=o=>budgetEligible121(o,room)&&airportExact(o),within=o=>hasPrice(o)&&total(o)<=cap;
 const a=candidates.filter(o=>strict(o)&&within(o));
 const over=candidates.filter(o=>strict(o)&&!within(o)).sort((x,y)=>total(x)-total(y));
 const other=candidates.filter(o=>want&&!airportExact(o)&&!airportUncertain(o)&&budgetEligible121(o,room)&&within(o));
 const uncertain=candidates.filter(o=>airportUncertain(o)&&within(o)&&budgetEligible121(o,room));
 const partial=candidates.filter(o=>!budgetEligible121(o,room)&&within(o)&&airportExact(o));
 const partialOther=candidates.filter(o=>!budgetEligible121(o,room)&&within(o)&&!airportExact(o));
 const unpriced=candidates.filter(o=>!hasPrice(o)&&airportExact(o));
 const matchCard=(o,kind)=>{matchResultIds121.add(o.id);const price=o.prices?.[room],has=hasPrice(o),diff=has?cap-total(o):0;return '<div class="card matchOffer121" data-match-kind="'+kind+'" data-match-id="'+esc(o.id)+'">'+(has?'<b>سعر البالغ الواحد: '+localFmt(price)+'</b><div>إجمالي '+num+' من البالغين: '+localFmt(total(o))+(kind==='strict'||kind==='over'?'<p class="sub">'+(diff===0?'على نفس الميزانية تمامًا':diff>0?'أقل من ميزانيتك بـ '+localFmt(diff):'أعلى من ميزانيتك بـ '+localFmt(-diff))+(matchPrefs.basis==='person'&&diff!==0?' إجماليًا ('+localFmt(Math.abs(budget-price))+' للفرد)':'')+'</p>':'')+'</div>':'<p class="sub">سعر التسكين المطلوب غير معلن؛ لا يمكن حساب التكلفة أو فرق الميزانية.</p>')+(kind==='partial'||kind==='partialOther'?'<p class="notice">'+esc(priceCaution95(o)||'مدة الرحلة أو أساس التكلفة يحتاج تأكيدًا؛ المبلغ ليس تكلفة نهائية مكتملة.')+'</p>':'')+(kind==='uncertain'?'<p class="notice">راجع مطار السفر مع الشركة؛ '+esc(airportLabel77(o))+'</p>':'')+(kind==='other'||kind==='partialOther'?'<p class="sub">المطار المعلن: '+esc(airportLabel77(o))+' · طلبك: '+esc(want)+'</p>':'')+card(o).replace('onclick="openBooking112(\''+o.id+'\')"','onclick="matchSelection121(\''+o.id+'\');openBooking112(\''+o.id+'\')"').replace('onclick="share69Open(\''+o.id+'\')"','onclick="matchSelection121(\''+o.id+'\');share69Open(\''+o.id+'\')"')+'</div>'};
 const section=(id,title,explain,rows,kind,rank=false)=>rows.length?'<details class="card" id="'+id+'"><summary>'+title+' ('+rows.length+')</summary><p class="sub">'+explain+'</p>'+(rank?rankedGroupsMarkup119(rows.slice(0,8),o=>matchCard(o,kind)):rows.slice(0,8).map(o=>matchCard(o,kind)).join(''))+(rows.length>8?'<small>عرض أول 8 بدائل فقط.</small>':'')+'</details>':'';
 matchResultIds121.clear();
 $('matchResults').innerHTML='<h2>النتائج المطابقة '+a.length+'</h2><p class="sub">ميزانيتك: '+localFmt(cap)+' إجمالي البالغين'+(matchPrefs.basis==='person'?' ('+localFmt(budget)+' للفرد)':'')+' · '+(num===1?'بالغ واحد':num===2?'بالغان':num+' بالغين')+' · '+esc(rooms[room])+' · '+esc(want||'كل المطارات')+' · '+esc(matchPrefs.season)+' · '+esc(paymentLabels154[paymentValue154(matchPrefs.payment)])+' · محافظة الشركة: '+esc(matchPrefs.gov||'كل المحافظات')+'</p><p class="sub">نتائج بنفس الاختيارات وأساس تكلفة معلن قابل للمقارنة، وليس ضمانًا للسعر أو التوفر النهائي. فرق الميزانية للبالغين فقط، دون الأطفال أو مصاريف غير معلنة.</p>'+(a.length?rankedGroupsMarkup119(a,o=>matchCard(o,'strict')):'<p class="notice">لم نجد سعرًا مكتملًا قابلًا للمقارنة داخل ميزانيتك حاليًا. '+(partial.length?'فيه '+partial.length+' بدائل بنفس اختياراتك لكن تكلفتها غير مكتملة. ':'')+(over.length?'فيه '+over.length+' عروض بنفس باقي اختياراتك بسعر مكتمل فوق الحد؛ أقرب مبلغ معلن '+localFmt(matchPrefs.basis==='person'?over[0].prices[room]:total(over[0]))+' '+(matchPrefs.basis==='person'?'للفرد':'إجمالي البالغين')+'.':'')+'</p><button type="button" class="minor full" onclick="SafirWatch134.openMatch()">بلغني عند ظهور برنامج مشابه</button>')+'<button class="primary" onclick="window.SafirRequest66.startMatch()">اطلب برنامج يناسب ميزانيتك</button>'+section('matchOver121','لو تقدر تزود الميزانية','نفس اختياراتك وأساس تكلفة محدد، لكن الأسعار أعلى من ميزانيتك.',over,'over',true)+section('matchOtherAirport121','بدائل اختيارية من مطارات أخرى','دي مش مطابقة لمطار السفر اللي اخترته؛ الأسعار داخل الميزانية المعلنة فقط.',other,'other')+section('matchAirportUncertain121','بدائل تحتاج تأكيد المطار','تأكد من المطار النهائي. ليست مطابقة مؤكدة لمطارك.',uncertain,'uncertain')+section('matchAlternatives77','بدائل أسعارها غير مكتملة','السعر المعلن لبعض البنود ممكن يناسبك، لكن أساس التكلفة أو المدة يحتاج تأكيدًا. ليست مطابقة للميزانية ولا مرتبة بالأرخص.',partial,'partial')+section('matchPartialOther121','بدائل بمطار مختلف أو غير مؤكد وتكلفة غير مكتملة','ليست مطابقة لمطارك أو ميزانيتك. راجع الاختلافات والتكاليف مع الشركة.',partialOther,'partialOther')+section('matchUnpriced121','برامج سعرها يحتاج استفسار','لا توجد تكلفة معلنة للتسكين المطلوب يمكن مقارنتها بميزانيتك.',unpriced,'unpriced');
}
function trip09(){
 const t=read('myTrip09',{title:'',departure:'',returnDate:'',hotel:'',guide:'',notes:''});
 let days=null;try{if(t.departure&&window.Itinerary121)days=window.Itinerary121.daysBetween(window.Itinerary121.cairoDay(),t.departure)}catch(e){}
 return head('رحلتي')+(days!==null?'<section class="rate"><b>'+ (days>1?'باقي '+daysLabel122(days)+' على موعد السفر':days===1?'بكرة موعد سفرك':days===0?'النهارده موعد سفرك':'موعد السفر المحدد سابقًا')+'</b></section>':'')+'<form class="card" onsubmit="saveTrip09(event)"><label>اسم الرحلة<input id="myTitle" maxlength="100" value="'+esc(t.title)+'"></label><div class="pair"><label>السفر<input type="date" id="myDeparture" value="'+esc(t.departure)+'"></label><label>العودة<input type="date" id="myReturn" value="'+esc(t.returnDate)+'"></label></div><label>الفندق<input id="myHotel" maxlength="100" value="'+esc(t.hotel)+'"></label><label>تواصل المشرف (تدخله بنفسك)<input id="myGuide" maxlength="80" value="'+esc(t.guide)+'" inputmode="tel"></label><label>ملاحظاتي الخاصة<textarea id="myNotes" maxlength="2000">'+esc(t.notes)+'</textarea></label><p class="sub">لا تُرسل هذه البيانات لأي جهة؛ كل شيء على جهازك.</p><button class="primary">حفظ رحلتي</button></form>'+navigate('packing','قائمة تجهيز السفر','full')
}
function saveTrip09(e){
 e.preventDefault();let t={title:$('myTitle').value.trim(),departure:$('myDeparture').value,returnDate:$('myReturn').value,hotel:$('myHotel').value.trim(),guide:$('myGuide').value.trim(),notes:$('myNotes').value.trim()};
 if(t.departure&&t.returnDate&&t.departure>t.returnDate)return notice('تاريخ العودة قبل السفر');save('myTrip09',t);render();notice('حُفظت الرحلة على جهازك')
}
let moneyDraft77=null;
/* R196: money tools keep integer minor units and distinguish zero from unknown.
   The existing catalogue price formatter and saved keys are unchanged. */
function toolCents196(v){const n=Number(v);return Number.isFinite(n)&&Number.isSafeInteger(Math.round(n*100))?Math.round(n*100):null}
function toolMoney196(v){const c=v==null?null:toolCents196(v);return c===null?'غير محدد':new Intl.NumberFormat(prefs.arabic?'ar-EG':'en-US',{minimumFractionDigits:c%100===0?0:2,maximumFractionDigits:2}).format(c/100)+' ج'}
function spendSummary196(b){
 const amounts=b.spend.map(x=>toolCents196(x.amount));if(amounts.some(x=>x==null||x<0))return null;
 const total=amounts.reduce((a,x)=>a+x,0),rate=b.rate===''?null:toolCents196(b.rate),budget=b.budget===''?null:toolCents196(b.budget);
 const product=rate==null||rate<=0?null:total*rate;
 return Number.isSafeInteger(total)?{total:total/100,converted:product!==null&&Number.isSafeInteger(product)?Math.round(product/100)/100:null,left:budget===null?null:(budget-total)/100}:null
}
function money09(){
 let b=read('money09',{rate:'',budget:'',spend:[]});
 let summary=spendSummary196(b);
 const overview='<form class="card" onsubmit="saveBudget09(event)"><label>سعر الريال بالجنيه (أدخله بنفسك)<input id="sarRate" type="number" min="0.01" step="0.01" value="'+esc(moneyDraft77?moneyDraft77.rate:b.rate)+'"></label><label>ميزانية المصروفات بالريال<input type="number" min="0" step="0.01" id="sarBudget" value="'+esc(moneyDraft77?moneyDraft77.budget:b.budget)+'"></label><button class="primary">حفظ الميزانية</button></form><div id="moneySummary77" class="rate">'+(moneyDraft77?'<p>البيانات اتغيرت. احفظ الميزانية لتحديث الحساب.</p>':!summary?'راجع المصروفات المسجلة.':'المنصرف المسجل <b>'+summary.total.toFixed(2)+' ر.س</b>'+(summary.converted!==null?'<p>ما يعادل '+toolMoney196(summary.converted)+'</p>':b.rate?'<p>قيمة التحويل تحتاج مراجعة.</p>':'')+(summary.left!==null?'<p>المتبقي '+summary.left.toFixed(2)+' ر.س</p>':''))+'</div><p class="sub">سعر الصرف من إدخالك، وليس سعرًا حيًا.</p>';const record='<form class="card" onsubmit="addSpend09(event)"><label>المصروف<input id="spendName" required maxlength="100"></label><label>المبلغ بالريال<input id="spendAmount" type="number" required min="0.01" step="0.01" max="100000"></label><button class="primary">＋ تسجيل مصروف</button></form>';const ledger=b.spend.map((x,i)=>'<div class="row card"><span>'+esc(x.name)+' · '+esc(x.amount)+' ر.س</span>'+btn('حذف','removeSpend09('+i+')','minor')+'</div>').join('')||'<p class="sub">لسه مفيش مصروفات مسجلة.</p>';return head('ميزانية الرحلة')+(window.SafirPlanningTabs201?.markup('money',[['summary','الملخص',overview],['record','تسجيل مصروف',record],['ledger','السجل',ledger]])||overview+record+ledger)
}
function saveBudget09(e){e.preventDefault();let b=read('money09',{rate:'',budget:'',spend:[]});b.rate=$('sarRate').value;b.budget=$('sarBudget').value;if(b.rate!==''&&(!Number.isFinite(+b.rate)||+b.rate<=0)||b.budget!==''&&(!Number.isFinite(+b.budget)||+b.budget<0))return notice('راجع سعر الصرف والميزانية');moneyDraft77=null;save('money09',b);render()}
function addSpend09(e){e.preventDefault();let b=read('money09',{rate:'',budget:'',spend:[]}),amount=Number($('spendAmount').value),name=$('spendName').value.trim();if(!name||!Number.isFinite(amount)||amount<=0)return notice('راجع المصروف');b.spend.push({name,amount});save('money09',b);render()}
function removeSpend09(i){let b=read('money09',{rate:'',budget:'',spend:[]});if(confirm('حذف المصروف؟')){b.spend.splice(i,1);save('money09',b);render()}}
let compareCount=read('compareCount09',2),compareOrigin122=null;
function adultsLabel122(n){n=Number(n);return n===1?'بالغ واحد':n===2?'بالغان':n+' '+(n>=3&&n<=10?'بالغين':'بالغًا')}
/* Display-only Arabic counting: do not change stored numbers, program IDs or comparison rules. */
const ArabicUnits175=Object.freeze({day:['يوم','يوم واحد','يومان','يومين','أيام','يومًا'],night:['ليلة','ليلة واحدة','ليلتان','ليلتين','ليالٍ','ليلةً'],program:['برنامج','برنامج واحد','برنامجان','برنامجين','برامج','برنامجًا'],company:['شركة','شركة واحدة','شركتان','شركتين','شركات','شركةً'],record:['سجل','سجل واحد','سجلان','سجلين','سجلات','سجلًا'],alternative:['بديل','بديل واحد','بديلان','بديلين','بدائل','بديلًا']});
function arabicCountLabel175(n,unit,oblique=false){n=Number(n);const u=ArabicUnits175[unit];if(!u||!Number.isInteger(n)||n<0)return 'غير محدد';if(n===0)return '0 '+u[4];if(n===1)return u[1];if(n===2)return u[oblique===true?3:2];const rest=n%100;return n+' '+(rest>=3&&rest<=10?u[4]:rest===0?u[0]:u[5])}
function daysLabel122(n,oblique=false){return arabicCountLabel175(n,'day',oblique)}
function nightsLabel175(n,oblique=false){return arabicCountLabel175(n,'night',oblique)}
function companiesLabel175(n){return arabicCountLabel175(n,'company')}
function recordsLabel175(n){return arabicCountLabel175(n,'record')}
function programsLabel122(n,oblique=false){return arabicCountLabel175(n,'program',oblique)}
function programStateLabel175(n,kind){n=Number(n);if(!Number.isInteger(n)||n<0)return 'غير محدد';const state=kind==='published'?[' منشور',' منشوران',' منشورة',' منشورًا']:[' مطابق',' مطابقان',' مطابقة',' مطابقًا'],rest=n%100;return programsLabel122(n)+state[n===2?1:n===0||rest>=3&&rest<=10?2:n===1||rest===0?0:3]}
function alternativeStateLabel175(n){n=Number(n);if(!Number.isInteger(n)||n<0)return 'غير محدد';const rest=n%100;return arabicCountLabel175(n,'alternative')+(n===2?' يحتاجان تأكيدًا':n===0||rest>=3&&rest<=10?' تحتاج تأكيدًا':' يحتاج تأكيدًا')}
function durationCopy122(v){return String(v??'').replace(/(^|[^0-9٠-٩۰-۹])([0-9٠-٩۰-۹]{1,3})\s*(?:((?:ليلتان|ليالي|ليالٍ|ليال|ليلةً|ليلة|ليله))|(?:أيام|ايام|يومان|يومًا|يوماً|يوما|يوم))(?![\p{L}\p{M}])/gu,(_,prefix,n,night)=>prefix+(night?nightsLabel175:daysLabel122)(Number(n.replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)&15))))) }
function hotelCompare122(o,k){
 const raw=String(o?.[k]??'').trim(),records=(window.HotelSearch135?.records?.(o)||[]).filter(h=>h.city===k);
 if(!records.length){const key=compareValue102(raw);return {key,display:key==='__unknown__'?'غير معلن':raw,ids:[],conditional:false}}
 const conditional=records.some(h=>h.conditional)||records.length>1||/أو ما يعادل|او ما يعادل|بديل محتمل/.test(raw),group=records.some(h=>h.group);
 const ids=[...new Set(records.map(h=>h.identity))].sort();
 const label=records.map(h=>h.label).join(' أو ');
 return {key:JSON.stringify([ids,conditional,group]),display:label+(conditional?' · بدائل معلنة تحتاج تأكيدًا':group?' · مجموعة تحتاج تحديد الفندق':''),ids,conditional:conditional||group}
}
function compareFromTrip122(id){
 if(active!=='details'||detail!==id||!pair.includes(id))return;
 const o=activeBooking112(id);if(!o||!trip81CanAct(id))return;
 const st=trip72State(o),old=Number(compareCount);
 if(compareOrigin122?.id===id&&compareOrigin122.count===st.a&&compareOrigin122.r===st.r)return;
 if(st.a>50){compareOrigin122={id,count:st.a,r:st.r,exceeds:true};return}
 const previous=Number.isInteger(old)&&old>=1&&old<=50&&old!==st.a?old:null;
 compareCount=st.a;room=st.r;save('compareCount09',compareCount);
 compareOrigin122={id,count:st.a,r:st.r,previous};
}
function compareOriginMarkup122(){
 const x=compareOrigin122;
 if(!x||!pair.includes(x.id))return '';
 if(x.exceeds)return '<p class="notice">اختيار الرحلة '+adultsLabel122(x.count)+'، والمقارنة تدعم حتى 50 بالغًا. العدد المعروض في المقارنة مستقل؛ عدّله قبل المقارنة.</p>';
 if(x.count!==compareCount)return '';
 return '<section class="card compareOrigin122"><p>عدد المقارنة مطابق لاختيارك في الرحلة: <b>'+esc(adultsLabel122(x.count))+'</b>. الحساب للبالغين فقط.</p>'+(x.previous!==null&&x.previous!==undefined?'<button type="button" class="minor" onclick="restoreCompareCount122()">استخدم عدد المقارنة السابق ('+esc(adultsLabel122(x.previous))+')</button>':'')+'</section>'
}
function restoreCompareCount122(){const n=compareOrigin122?.previous;if(Number.isInteger(n)&&n>=1&&n<=50){compareOrigin122=null;compareCount=n;save('compareCount09',n);render()}}
function familyCompareRows(rows){let count=Math.max(1,Math.min(50,Math.trunc(Number(compareCount)||1)));
 return '<section class="card"><h3>تكلفة البالغين</h3><label>عدد البالغين<input type="number" min="1" max="50" value="'+count+'" onchange="setCompareCount(this.value)"></label><div id="familyCompareTotals77">'+(!validRoom139(room,count)?'':rows.map(o=>line(esc(companyName(o))+' · '+esc(o.title),DurationPrice119.currency(o)==='EGP'&&Number.isFinite(o.prices?.[room])&&o.prices[room]>0?(startPrice95(o)?'يبدأ من ':'')+localFmt(o.prices[room]*count)+(priceCaution95(o)?' · '+priceCaution95(o):''):'غير متاح')).join(''))+'</div><small>لا يشمل الأطفال أو رسومًا غير معلنة؛ التسكين النهائي يحتاج تأكيد الشركة.</small>'+(trip72Occupancy114({r:room,a:count})?'<p class="notice">'+esc(trip72Occupancy114({r:room,a:count}))+'</p>':'')+'</section>'
}
function setCompareCount(v){v=Number(v);if(!Number.isInteger(v)||v<1||v>50)return notice('اختار عددًا من 1 إلى 50');compareOrigin122=null;compareCount=v;save('compareCount09',v);render()}
function recent09(){
 const cutoff=Date.now()-7*86400000;
 const a=data().filter(o=>o.verified&&Date.parse(o.verified+'T00:00:00+02:00')>=cutoff);
 return head('عروض راجعناها مؤخرًا')+'<p class="notice">آخر 7 أيام حسب تاريخ قراءة المصدر؛ لا تعني ضمان توفر العرض.</p>'+(a.length?a.map(card).join(''):'<p class="sub">لا توجد عروض مؤرخة خلال آخر 7 أيام.</p>')
}
function recordPriceSnapshots(){
 if(viewLocal||window.SafirControl81&&!window.SafirControl81.fresh())return;
 let h=Object.assign(Object.create(null),read('priceHistory09',{})),ts=Date.now();
 for(let o of data().slice(0,300)){
  if(!fixedPublishedFare119(o))continue;const identity=UmrahMarket117.fareIdentity66(o);let a=Array.isArray(h[o.id])?h[o.id].filter(p=>p?.identity===identity):[];
  if(!a.length||JSON.stringify(a[a.length-1].prices)!==JSON.stringify(o.prices))a.push({identity,prices:o.prices.slice(),seen:ts});
  h[o.id]=a.slice(-12)
 }
 let keys=Object.keys(h).slice(-300),safe=Object.create(null);for(let k of keys)safe[k]=h[k];
 try{save('priceHistory09',safe)}catch(e){}
}
function priceHistory(o){
 if(window.SafirControl81&&(!window.SafirControl81.fresh()||window.SafirControl81.hasChanged(o)))return '';
 if(!fixedPublishedFare119(o))return '';const identity=UmrahMarket117.fareIdentity66(o);let h=(read('priceHistory09',{})[o.id]||[]).filter(p=>p?.identity===identity);
 if(!h.length)return '';
 return '<details><summary>سجل الأسعار التي شاهدها جهازك</summary><small>هذا سجل الأسعار المعلنة لنفس شروط البرنامج على جهازك، ليس أرشيفًا شاملاً ولا ضمانًا للسعر.</small>'+h.slice().reverse().map(p=>line(new Date(p.seen).toLocaleDateString('ar-EG'),rooms.map((r,i)=>r+' '+fmt(p.prices[i])).join(' | '))).join('')+'</details>'
}

/* R79 optional simplified catalogue and compact shortcuts derived solely from existing saved local choices. */
function motionSettings108(){if(webMotionNative108())return '';return '<label class="checkLine"><input type="checkbox" id="motionPreference108" '+(webMotionPref108()==='off'?'checked':'')+' onchange="webMotionSet108(this.checked?\'off\':\'auto\')" '+(prefs.simple79===true?'disabled':'')+'> تقليل الحركة الإضافية (يحترم إعداد الجهاز)</label>'}
function comfort79Settings(){return '<label class="checkLine"><input id="simpleSetting79" type="checkbox" '+(prefs.simple79===true?'checked':'')+' onchange="comfort79Toggle(this.checked)"> عرض مريح · خط أكبر، حركة أهدى، واختصارات أقل</label>'+motionSettings108()+'<label class="checkLine"><input id="resumeSetting79" type="checkbox" '+(prefs.resumeHidden79!==true?'checked':'')+' onchange="comfort79Resume(this.checked)"> اعرض اختصار «كمل من مكان ما وقفت»</label><p class="sub">اختيارات الشكل محفوظة على جهازك، وتقدر تعدّلها في أي وقت. إخفاء الاختصار لا يمسح المفضلة أو المقارنة أو الميزانية.</p>'}
function comfort79Toggle(on){prefs.simple79=on===true;save('prefs09',prefs);applyPrefs();if(typeof hero132SyncMotion==='function')hero132SyncMotion();if(prefs.simple79!==true)window.dispatchEvent(new Event('resize'));window.dispatchEvent(new CustomEvent('safir-comfort79'))}
function comfort79Resume(on){prefs.resumeHidden79=on!==true;save('prefs09',prefs);window.dispatchEvent(new CustomEvent('safir-comfort79'))}
;(()=>{'use strict';
 const D=document,ID='comfortResume79';let queued=false,last='';
 const el=(t,cls,txt)=>{const n=D.createElement(t);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
 function btn(label,cb,cls='minor'){const b=el('button',cls,label);b.type='button';b.onclick=cb;return b}
 function validRows(){return typeof visibleOffers102==='function'?visibleOffers102().filter(o=>!o.demo&&publicEligibleOffer105(o)):[]}
 function rows(){const ids=read('r27RecentPublicOfferIds',[]),recentIds=Array.isArray(ids)?ids.filter(id=>typeof id==='string'):[],comparedIds=Array.isArray(pair)?[...new Set(pair)]:[];
 const saved=read('match09',null),hasBudget=!!saved&&Number.isFinite(+saved.budget)&&+saved.budget>0&&Number.isInteger(+saved.count)&&+saved.count>=1&&+saved.count<=50&&[0,1,2].includes(+saved.room);
 const m=new Map((recentIds.length||comparedIds.length?validRows():[]).map(o=>[o.id,o])),recent=recentIds.find(id=>m.has(id)),o=recent?m.get(recent):null;
 const hotel=o?window.HotelSearch135?.records(o)?.find(h=>h.city==='hotel'&&!h.conditional&&!h.group&&h.label):null;
 const compared=comparedIds.filter(id=>m.has(id));
 return {m,o,hotel,compared,hasBudget}
 }
 function showHotel(id){const o=validRows().find(x=>x.id===id),h=o&&window.HotelSearch135?.records(o)?.find(v=>v.city==='hotel'&&!v.conditional&&!v.group&&v.label);if(!h)return notice('الفندق لم يعد ضمن البرامج الحالية');q=safePublicText100(h.label);limit=area=airport=region='';chip='الكل';clearExtraFilters();shopPage110=1;sortMode='default';go('home');requestAnimationFrame(()=>D.getElementById('results')?.scrollIntoView({block:'start',behavior:'auto'}))}
 function sync(){queued=false;const page=D.getElementById('page');if(!page)return;const setting=D.getElementById('simpleSetting79'),resumeSetting=D.getElementById('resumeSetting79');if(setting)setting.checked=prefs.simple79===true;if(resumeSetting)resumeSetting.checked=prefs.resumeHidden79!==true;const motion=D.getElementById('motionPreference108');if(motion){motion.checked=webMotionPref108()==='off';motion.disabled=prefs.simple79===true}
 if(active!=='home')return;
 const quick=page.querySelector('.quickR4');if(!quick)return;
 quick.querySelector('#simpleToggle79')?.remove();
 let shortcuts=page.querySelector('#simpleLinks79');if(!shortcuts){shortcuts=el('div','simpleLinks79');shortcuts.id='simpleLinks79';shortcuts.setAttribute('aria-label','اختصارات التصفح المبسط');shortcuts.append(btn('الشركات',()=>go('companies')),btn('دليل الفنادق',()=>go('explorer118Page')),btn('ساعدني أختار',()=>advisor117.start()));quick.after(shortcuts)}shortcuts.hidden=prefs.simple79!==true;
 const prior=page.querySelector('#'+ID),filtered=String(q||'').trim()||chip!=='الكل'||payment154!=='all'||!!limit||!!area||!!dateFrom||!!dateTo||!!durationMin||!!durationMax||!!searchCompany||sortMode!=='default';
 if(prefs.resumeHidden79===true||filtered){prior?.remove();last='';return}
 const a=rows(),sig=JSON.stringify([a.o?.id,a.hotel?.label,a.compared,a.hasBudget,!!window.safirAccountStore65?.active()]);
 if(!a.o&&!a.compared.length&&!a.hasBudget){prior?.remove();last='';return}
 if(prior&&sig===last)return;prior?.remove();last=sig;
 const box=el('section','card comfortResume79');box.id=ID;box.setAttribute('aria-labelledby','comfortResumeTitle79');
 const head=el('div','comfortResumeHead79'),h=el('h2','', 'كمل من مكان ما وقفت');h.id='comfortResumeTitle79';head.append(h,btn('إخفاء الاختصار',()=>comfort79Resume(false),'minor comfortHide79'));box.append(head);
 const list=el('div','comfortResumeLinks79');
 if(a.o){const id=a.o.id;list.append(btn('آخر رحلة: '+safePublicText100(a.o.hotel||a.o.title),()=>{if(validRows().some(o=>o.id===id))go('details',id);else{notice('الرحلة لم تعد ضمن البرامج الحالية');sync()}},'minor resumeLast79'));if(a.hotel)list.append(btn('برامج فندق '+safePublicText100(a.hotel.label),()=>showHotel(id)))}
 if(a.compared.length)list.append(btn('المقارنة المحفوظة ('+a.compared.length+')',()=>go('compare')));
 if(a.hasBudget)list.append(btn('كمل بحث الميزانية',()=>go('matcher','resume121')));
 box.append(list);
 const foot=el('small','','اختصارات من اختياراتك المحفوظة، من غير حفظ بيانات جديدة.');box.append(foot);
 if(a.o&&!window.safirAccountStore65?.active()){box.append(btn('مسح سجل آخر البرامج',()=>{if(!confirm('تمسح سجل آخر البرامج فقط؟ المقارنة والميزانية هيفضلوا زي ما هم.'))return;save('r27RecentPublicOfferIds',[]);render()},'minor comfortClear79'))}
 shortcuts.after(box);
 }
 function queue(){if(!queued){queued=true;requestAnimationFrame(sync)}}
 function init(){const s=D.createElement('style');s.textContent=`
#page .simpleToggle79{border:1px solid #b99150;min-height:44px;white-space:normal;line-height:1.35}
#page .simpleToggle79[aria-pressed=true]{background:#7c5a28;color:#fff}
#simpleLinks79:not([hidden]),.comfortResumeLinks79{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:7px;margin-block:7px}
#simpleLinks79[hidden]{display:none!important}.comfortResume79{padding:10px!important;margin:8px 0!important;min-width:0}
.comfortResumeHead79{display:flex;align-items:center;justify-content:space-between;gap:7px;flex-wrap:wrap}
.comfortResumeHead79 h2{font-size:16px;margin:0}.comfortResume79 button,#simpleLinks79 button{min-height:44px;min-width:0;white-space:normal;overflow-wrap:anywhere;line-height:1.4}
.comfortResume79 .comfortHide79,.comfortResume79 .comfortClear79{font-size:12px;min-height:38px}
.comfortResume79 small{display:block;margin-top:3px}
#page.r25SearchActive #comfortResume79,#page.r25SearchActive #simpleLinks79{display:none!important}
html.simple79,html.simple79 body,body.simple79 #viewport{scroll-behavior:auto!important}
body.simple79 #page :is(button,input,select,textarea),body.simple79 #bookingOverlay112 :is(button,input,select),body.simple79 #portal47 button{min-height:46px;font-size:16px!important;line-height:1.5!important}
body.simple79 #page :is(p,label,small,.shopMeta110,.line){font-size:16px!important;line-height:1.6!important}
body.simple79 #page h2{font-size:23px!important;line-height:1.45}
body.simple79 #page h3{font-size:20px!important;line-height:1.45}
body.simple79 #page .program106title{font-size:19px!important;line-height:1.5!important}
body.simple79 #page .program106lodging b{font-size:16px!important}
body.simple79 #page .program106amount{font-size:23px!important}
body.simple79 #page .shopBook112,body.simple79 #page .bookRed113,body.simple79 #page .trip72Inquiry{font-size:18px!important;min-height:54px!important;line-height:1.5!important}
body.simple79 #bookingOverlay112 .bookingChannels112 button{min-height:52px}
body.simple79 #page #homeSecondary73,body.simple79 #page #shopDiscovery110,body.simple79 #page .stories121Band{display:none!important}
body.simple79 #r24Ambient,body.simple79 #r24Halo{display:none!important}
body.simple79 #page *,body.simple79 #page *::before,body.simple79 #page *::after,body.simple79 #bookingOverlay112 *,body.simple79 #portal47 *{animation-duration:0s!important;transition-duration:0s!important;scroll-behavior:auto!important}
body.simple79 #page .home134-section,body.simple79 #page .home134-note{opacity:1!important;transform:none!important}
body.simple79 #page .shopTrip110,body.simple79 #page .shopArtwork110{transform:none!important}
body.simple79 #nav button{min-height:44px!important}
@media(max-width:440px){#simpleLinks79:not([hidden]){grid-template-columns:repeat(3,minmax(0,1fr))}body.simple79 #page .cardActions73{grid-template-columns:repeat(2,minmax(0,1fr))!important}body.simple79 #page .shareCard73{grid-column:1/-1}body.simple79 #page .webLayoutR2{min-width:0}body.simple79 #nav button{font-size:11px!important}}
@media(min-width:900px){body.simple79 #page .shopGrid110{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
`;D.head.append(s);const page=D.getElementById('page');if(page)new MutationObserver(queue).observe(page,{childList:true,subtree:true});window.addEventListener('safir-comfort79',queue);window.addEventListener('safir-motion-pref108',queue);window.addEventListener('storage',queue);window.addEventListener('safir-account-choice65',queue);queue()}
 if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',init,{once:true});else init()
})();

