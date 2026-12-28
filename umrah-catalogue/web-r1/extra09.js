let prefs=read('prefs09',{large:false,dark:false,arabic:false}),dateFrom='',dateTo='',durationMin='',durationMax='',searchCompany='',sortMode='default',companyFavorites=read('companyFav09',[]),onlyCompanyFavorites=false;
function applyPrefs(){document.body.classList.toggle('largeType',!!prefs.large);document.body.classList.toggle('darkType',!!prefs.dark)}
function setting(key,value){prefs[key]=value;save('prefs09',prefs);applyPrefs();render()}
function settings09(){return head('راحة القراءة')+'<section class="card"><h3>اختار الشكل المريح لك</h3>'+swipeSetting122()+'<label class="checkLine"><input type="checkbox" '+(prefs.large?'checked':'')+' onchange="setting(\'large\',this.checked)"> خط وأزرار أكبر · مناسب لكبار السن</label><label class="checkLine"><input type="checkbox" '+(prefs.dark?'checked':'')+' onchange="setting(\'dark\',this.checked)"> الوضع الليلي</label><label class="checkLine"><input type="checkbox" '+(prefs.arabic?'checked':'')+' onchange="setting(\'arabic\',this.checked)"> الأرقام العربية ١٢٣</label></section>'+navigate('home','رجوع للبرامج','primary')}
function localFmt(n){return n?Number(n).toLocaleString(prefs.arabic?'ar-EG':'en-US')+' ج':'غير محدد'}
function companyFavToggle(key){if(window.safirAccountStore65?.active()&&companyFavorites.length>=500&&!isFavoriteFirm100(key))return notice('وصلت للحد الحالي للشركات المتابَعة.');companyFavorites=isFavoriteFirm100(key)?companyFavorites.filter(x=>groupKey(canonicalFirmName100(x))!==groupKey(canonicalFirmName100(key))):companyFavorites.concat(key);save('companyFav09',companyFavorites);render()}
function showSavedCompanies(){onlyCompanyFavorites=true;onlyOffers=false;firmStatus107='all';firmPage=1;firmRegion='';firmQuery='';go('companies')}
function additionalFilters(){
 const opts=directory(data()).filter(g=>g.offers.length).map(g=>'<option value="'+esc(g.key)+'" '+(searchCompany===g.key?'selected':'')+'>'+esc(g.name)+'</option>').join('');
 return '<label>الشركة<select id="companyFilter"><option value="">كل الشركات</option>'+opts+'</select></label><div class="pair"><label>السفر من تاريخ<input type="date" id="dateFrom" value="'+esc(dateFrom)+'"></label><label>السفر إلى تاريخ<input type="date" id="dateTo" value="'+esc(dateTo)+'"></label></div><div class="pair"><label>المدة من يوم<input type="number" min="1" max="60" id="durationMin" value="'+esc(durationMin)+'"></label><label>إلى يوم<input type="number" min="1" max="60" id="durationMax" value="'+esc(durationMax)+'"></label></div><small>تصفية التواريخ والمدة تعتمد على القيم الفعلية المعلنة فقط؛ البرامج ذات التاريخ غير المحدد لا تظهر عند استخدام هذه الفلاتر.</small>'
}
function readExtraFilters(){let from=$('dateFrom').value,to=$('dateTo').value,min=$('durationMin').value,max=$('durationMax').value;if(from&&to&&from>to||min&&max&&Number(min)>Number(max)){notice('راجع نطاق التواريخ أو المدة');return false}dateFrom=from;dateTo=to;durationMin=min;durationMax=max;searchCompany=$('companyFilter').value;return true}
function clearExtraFilters(){dateFrom=dateTo=durationMin=durationMax=searchCompany='';sortMode='default';onlyCompanyFavorites=false}
function extraFilter(o){
 if(searchCompany&&searchCompany!==groupKey(companyName(o)))return false;
 if((dateFrom||dateTo)&&(!/^\d{4}-\d{2}-\d{2}$/.test(o.start||'')||(dateFrom&&o.start<dateFrom)||(dateTo&&o.start>dateTo)))return false;
 if((durationMin||durationMax)&&(!o.days||(durationMin&&o.days<Number(durationMin))||(durationMax&&o.days>Number(durationMax))))return false;
 return true
}
function sortOffers(a){const price=o=>partialCost106(o)?Infinity:(o.prices[room]||Infinity);const start=o=>o.start?Date.parse(o.start):Infinity;const days=o=>o.days||Infinity;
 if(sortMode==='price')a.splice(0,a.length,...DurationPrice119.flatten(a,priceOpts119()));
 else if(sortMode==='latest60')a.sort((a,b)=>String(b.verified||'').localeCompare(String(a.verified||''))||start(a)-start(b));
 else if(sortMode==='date')a.sort((a,b)=>start(a)-start(b)||price(a)-price(b));
 else if(sortMode==='days')a.sort((a,b)=>days(a)-days(b)||price(a)-price(b));
 else if(sortMode==='dayPrice')a.splice(0,a.length,...DurationPrice119.flatten(a,priceOpts119()));
 else a.sort((a,b)=>priority(areaFor(a))-priority(areaFor(b)));
 return a
}
function dayCost(o){return !partialCost106(o)&&o.days&&o.prices[room]?'<small>حوالي '+localFmt(Math.round(o.prices[room]/o.days))+' / يوم للفرد</small>':''}
let matchSubmitted=false;let matchPrefs=read('match09',{count:2,budget:'',room:0,season:'الكل',gov:'الإسكندرية'});
function matcher(){
 return head('اختار عمرتك')+'<form class="card" onsubmit="matchSearch(event)"><label>أقصى ميزانية إجمالية بالجنيه<input id="matchBudget" inputmode="numeric" type="number" min="1" required max="50000000" value="'+esc(matchPrefs.budget)+'"></label><label>عدد البالغين<input id="matchCount" type="number" min="1" max="50" required value="'+esc(matchPrefs.count)+'"></label><label>نوع التسكين<select id="matchRoom">'+rooms.map((s,i)=>'<option value="'+i+'" '+(i===matchPrefs.room?'selected':'')+'>'+esc(s)+'</option>').join('')+'</select></label><label>الموسم<select id="matchSeason">'+['الكل','رجب','شعبان','رمضان','العشر الأواخر'].map(s=>'<option '+(s===matchPrefs.season?'selected':'')+'>'+esc(s)+'</option>').join('')+'</select></label><label>محافظة الشركة<select id="matchGov">'+govOptions(matchPrefs.gov,'كل المحافظات')+'</select></label><p class="sub">الحساب للبالغين فقط حسب السعر المعلن للفرد؛ الأطفال والتسكين النهائي وشروط الحجز تحتاج تأكيد الشركة.</p><button class="primary">رشح لي البرامج المناسبة</button></form><div id="matchResults"></div>'
}
function matchSearch(e){
 e.preventDefault();const num=Number($('matchCount').value),budget=Number($('matchBudget').value);if(!Number.isInteger(num)||num<1||num>50||!Number.isFinite(budget)||budget<1)return notice('راجع العدد والميزانية');
 matchSubmitted=true;matchPrefs={count:num,budget,room:+$('matchRoom').value,season:$('matchSeason').value,gov:$('matchGov').value};save('match09',matchPrefs);room=matchPrefs.room;
 const candidates=visibleOffers102().filter(o=>(!matchPrefs.gov||areaFor(o)===matchPrefs.gov)&&(matchPrefs.season==='الكل'||norm([o.title,o.period,o.season].join(' ')).includes(norm(matchPrefs.season))));
 const a=candidates.filter(o=>budgetEligible121(o,room)&&o.prices[room]*num<=budget);
 const alternatives=candidates.filter(o=>partialCost106(o)&&DurationPrice119.currency(o)==='EGP'&&Number.isFinite(o.prices?.[room])&&o.prices[room]>0&&o.prices[room]*num<=budget);
 $('matchResults').innerHTML='<h2>النتائج '+a.length+'</h2><p class="sub">برامج مطابقة للميزانية حسب سعر التسكين الكامل المعلن. التوفر والسعر النهائي حسب الحجز.</p>'+(a.length?rankedGroupsMarkup119(a,o=>'<div class="card"><b>إجمالي أسعار البالغين المعلنة: '+localFmt(o.prices[room]*num)+'</b>'+card(o)+'</div>'):'<p class="notice">مفيش عرض كامل مطابق حاليًا. جرّب ميزانية أو موسم مختلف.</p>'+navigate('custom','اطلب برنامج يناسب ميزانيتك','primary'))+(alternatives.length?'<section class="card" id="matchAlternatives77"><h3>بدائل أسعارها غير مكتملة ('+alternatives.length+')</h3><p class="sub">السعر المعلن لبعض البنود ممكن يناسبك، لكن تكلفة الطيران أو السعر النهائي مش مؤكدة. دي مش نتائج مطابقة للميزانية ولا مرتبة بالأرخص.</p>'+alternatives.slice(0,8).map(o=>card(o)).join('')+(alternatives.length>8?'<small>عرض أول 8 بدائل فقط.</small>':'')+'</section>':'');
}
function trip09(){
 const t=read('myTrip09',{title:'',departure:'',returnDate:'',hotel:'',guide:'',notes:''});
 let days=null;try{if(t.departure&&window.Itinerary121)days=window.Itinerary121.daysBetween(window.Itinerary121.cairoDay(),t.departure)}catch(e){}
 return head('رحلتي')+(days!==null?'<section class="rate"><b>'+ (days>1?'باقي '+days+' يوم على موعد السفر':days===1?'بكرة موعد سفرك':days===0?'النهارده موعد سفرك':'موعد السفر المحدد سابقًا')+'</b></section>':'')+'<form class="card" onsubmit="saveTrip09(event)"><label>اسم الرحلة<input id="myTitle" maxlength="100" value="'+esc(t.title)+'"></label><div class="pair"><label>السفر<input type="date" id="myDeparture" value="'+esc(t.departure)+'"></label><label>العودة<input type="date" id="myReturn" value="'+esc(t.returnDate)+'"></label></div><label>الفندق<input id="myHotel" maxlength="100" value="'+esc(t.hotel)+'"></label><label>تواصل المشرف (تدخله بنفسك)<input id="myGuide" maxlength="80" value="'+esc(t.guide)+'" inputmode="tel"></label><label>ملاحظاتي الخاصة<textarea id="myNotes" maxlength="2000">'+esc(t.notes)+'</textarea></label><p class="sub">لا تُرسل هذه البيانات لأي جهة؛ كل شيء على جهازك.</p><button class="primary">حفظ رحلتي</button></form>'+navigate('packing','قائمة تجهيز السفر','full')
}
function saveTrip09(e){
 e.preventDefault();let t={title:$('myTitle').value.trim(),departure:$('myDeparture').value,returnDate:$('myReturn').value,hotel:$('myHotel').value.trim(),guide:$('myGuide').value.trim(),notes:$('myNotes').value.trim()};
 if(t.departure&&t.returnDate&&t.departure>t.returnDate)return notice('تاريخ العودة قبل السفر');save('myTrip09',t);render();notice('حُفظت الرحلة على جهازك')
}
let moneyDraft77=null;
function money09(){
 let b=read('money09',{rate:'',budget:'',spend:[]});
 let total=b.spend.reduce((n,x)=>n+Number(x.amount||0),0);
 return head('ميزانية الرحلة')+'<form class="card" onsubmit="saveBudget09(event)"><label>سعر الريال بالجنيه (أدخله بنفسك)<input id="sarRate" type="number" min="0.01" step="0.01" value="'+esc(moneyDraft77?moneyDraft77.rate:b.rate)+'"></label><label>ميزانية المصروفات بالريال<input type="number" min="0" step="0.01" id="sarBudget" value="'+esc(moneyDraft77?moneyDraft77.budget:b.budget)+'"></label><button class="primary">حفظ الميزانية</button></form><div id="moneySummary77" class="rate">'+(moneyDraft77?'<p>البيانات اتغيرت. احفظ الميزانية لتحديث الحساب.</p>':'المنصرف <b>'+total.toFixed(2)+' ر.س</b>'+(b.rate?'<p>ما يعادل '+localFmt(Math.round(total*b.rate))+'</p>':'')+(b.budget!==''?'<p>المتبقي '+(Number(b.budget)-total).toFixed(2)+' ر.س</p>':''))+'</div><form class="card" onsubmit="addSpend09(event)"><label>المصروف<input id="spendName" required maxlength="100"></label><label>المبلغ بالريال<input id="spendAmount" type="number" required min="0.01" step="0.01" max="100000"></label><button class="primary">＋ تسجيل مصروف</button></form>'+b.spend.map((x,i)=>'<div class="row card"><span>'+esc(x.name)+' · '+esc(x.amount)+' ر.س</span>'+btn('حذف','removeSpend09('+i+')','minor')+'</div>').join('')+'<p class="sub">سعر الصرف من إدخالك، وليس سعرًا حيًا.</p>'
}
function saveBudget09(e){e.preventDefault();let b=read('money09',{rate:'',budget:'',spend:[]});b.rate=$('sarRate').value;b.budget=$('sarBudget').value;if(b.rate!==''&&(!Number.isFinite(+b.rate)||+b.rate<=0)||b.budget!==''&&(!Number.isFinite(+b.budget)||+b.budget<0))return notice('راجع سعر الصرف والميزانية');moneyDraft77=null;save('money09',b);render()}
function addSpend09(e){e.preventDefault();let b=read('money09',{rate:'',budget:'',spend:[]}),amount=Number($('spendAmount').value),name=$('spendName').value.trim();if(!name||!Number.isFinite(amount)||amount<=0)return notice('راجع المصروف');b.spend.push({name,amount});save('money09',b);render()}
function removeSpend09(i){let b=read('money09',{rate:'',budget:'',spend:[]});if(confirm('حذف المصروف؟')){b.spend.splice(i,1);save('money09',b);render()}}
let compareCount=read('compareCount09',2);
function familyCompareRows(rows){let count=Math.max(1,Math.min(50,Math.trunc(Number(compareCount)||1)));
 return '<section class="card"><h3>إجمالي تكلفة البالغين</h3><label>عدد البالغين<input type="number" min="1" max="50" value="'+count+'" onchange="setCompareCount(this.value)"></label><div id="familyCompareTotals77">'+rows.map(o=>line(esc(companyName(o))+' · '+esc(o.title),o.prices[room]?localFmt(o.prices[room]*count):'غير متاح')).join('')+'</div><small>لا يشمل الأطفال أو رسومًا غير معلنة؛ التسكين النهائي يحتاج تأكيد الشركة.</small></section>'
}
function setCompareCount(v){v=Number(v);if(!Number.isInteger(v)||v<1||v>50)return notice('اختار عددًا من 1 إلى 50');compareCount=v;save('compareCount09',v);render()}
function recent09(){
 const cutoff=Date.now()-7*86400000;
 const a=data().filter(o=>o.verified&&Date.parse(o.verified+'T00:00:00+02:00')>=cutoff);
 return head('عروض راجعناها مؤخرًا')+'<p class="notice">آخر 7 أيام حسب تاريخ قراءة المصدر؛ لا تعني ضمان توفر العرض.</p>'+(a.length?a.map(card).join(''):'<p class="sub">لا توجد عروض مؤرخة خلال آخر 7 أيام.</p>')
}
function recordPriceSnapshots(){
 if(viewLocal)return;
 let h=Object.assign(Object.create(null),read('priceHistory09',{})),ts=Date.now();
 for(let o of data().slice(0,300)){
  let a=Array.isArray(h[o.id])?h[o.id]:[];
  if(!a.length||JSON.stringify(a[a.length-1].prices)!==JSON.stringify(o.prices))a.push({prices:o.prices.slice(),seen:ts});
  h[o.id]=a.slice(-12)
 }
 let keys=Object.keys(h).slice(-300),safe=Object.create(null);for(let k of keys)safe[k]=h[k];
 try{save('priceHistory09',safe)}catch(e){}
}
function priceHistory(o){
 let h=read('priceHistory09',{})[o.id]||[];
 if(!h.length)return '';
 return '<details><summary>سجل الأسعار التي شاهدها جهازك</summary><small>هذا السجل محلي، ليس أرشيفًا شاملاً لأسعار الشركة ولا ضمانًا للسعر.</small>'+h.slice().reverse().map(p=>line(new Date(p.seen).toLocaleDateString('ar-EG'),rooms.map((r,i)=>r+' '+fmt(p.prices[i])).join(' | '))).join('')+'</details>'
}
