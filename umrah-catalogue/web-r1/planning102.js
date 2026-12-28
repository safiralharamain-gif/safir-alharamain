const planDates102={
 beh2297_101_0:['2027-02-02','2027-02-16'],beh2297_101_1:['2027-02-02','2027-02-16'],beh2297_101_2:['2026-12-29','2027-01-12'],
 hawai101_0:['2027-02-09','2027-03-15'],hawai101_1:['2027-02-09','2027-03-15'],hawai101_2:['2026-12-29','2027-01-07'],
 alex415_101_0:['2027-01-21','2027-01-30'],alex415_101_1:['2027-01-25','2027-02-03'],alex415_101_2:['2027-01-28','2027-02-11'],alex415_101_3:['2027-01-31','2027-02-14'],
 branch167_107_0:['2026-12-30','2027-01-11'],branch167_107_1:['2026-12-30','2027-01-11'],branch167_107_2:['2026-12-30','2027-01-11'],
 fly1292_101_0:['2026-12-29','2027-01-05'],fly1292_101_1:['2026-12-29','2027-01-05']
};
let hidden102=read('hiddenOffers102',[]),pin102=read('pin102',''),onlyDifferences102=read('onlyDifferences102',false);
let leave102=read('leave102',{from:'',to:'',off:[5,6]}),door102=read('door102',{people:2,individual:'',shared:'',other:'',budget:''}),payment102=read('payment102',{people:1,maxDown:'',maxMonth:'',scenarioPrice:'',scenarioPercent:60,scenarioMonths:5});
function isHidden102(o){return hidden102.includes(o.id)}
function visibleOffers102(){return data().filter(o=>!isHidden102(o))}
function hideOffer102(id){if(!data().some(o=>o.id===id))return;hidden102=[...new Set(hidden102.concat(id))];save('hiddenOffers102',hidden102);go('home');notice('اتخفى من نتائج الاكتشاف فقط. استرجعه من المزيد ← البرامج المخفية.')}
function restoreHidden102(id){hidden102=hidden102.filter(x=>x!==id);save('hiddenOffers102',hidden102);render()}
function restoreAll102(){hidden102=[];save('hiddenOffers102',hidden102);render()}
function hiddenPage102(){const rows=data().filter(isHidden102);return head('البرامج المخفية')+'<p class="sub">الإخفاء شخصي على جهازك فقط، ولا يحذف البرنامج أو المفضلة أو المقارنة.</p>'+btn('استعادة الكل','restoreAll102()','full')+(rows.map(o=>'<section class="card"><h3>'+esc(o.title)+'</h3><small>'+esc(o.period)+'</small>'+btn('إظهار من جديد',"restoreHidden102('"+o.id+"')",'full')+'</section>').join('')||'<p class="notice">لا توجد برامج مخفية.</p>')+(hidden102.length>rows.length?'<p class="sub">بعض البرامج المخفية انتهت صلاحيتها أو أصبحت غير متاحة.</p>':'')}
// Exact source airport classification; a qualified or unrecognized phrase is not a confirmed airport.
function airportKey77(x){return norm(String(x||'')).replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/\s+/g,' ').trim()}
const airportNames77=Object.freeze(['برج العرب','القاهرة','مطارات أخرى','أكثر من مطار','المطار يحتاج تحقق']);
const airportOtherExact77=new Set(['سفنكس','الأقصر','أسوان','سوهاج','أسيوط','الغردقة','شرم الشيخ','العلمين','مرسى مطروح','طابا','مرسى علم'].flatMap(n=>[airportKey77(n),airportKey77('مطار '+n)]));
function airportClass77(raw){const v=airportKey77(raw);if(['برج العرب','مطار برج العرب'].map(airportKey77).includes(v))return 'برج العرب';if(['القاهرة','مطار القاهرة'].map(airportKey77).includes(v))return 'القاهرة';if(v===airportKey77('القاهرة أو برج العرب')||v===airportKey77('برج العرب أو القاهرة'))return 'أكثر من مطار';if(airportOtherExact77.has(v))return 'مطارات أخرى';return 'المطار يحتاج تحقق'}
function airportChoice77(v){if(!String(v||'').trim())return '';return airportNames77.find(x=>airportKey77(x)===airportKey77(v))||airportClass77(v)}
function airportChoices77(){return ['',...airportNames77]}
function airportLabel77(o){const c=airportClass77(o?.airport);return c==='أكثر من مطار'?'القاهرة أو برج العرب':c==='مطارات أخرى'?String(o.airport):c==='المطار يحتاج تحقق'?'مطار يحتاج تأكيد':c}
function airportMatch70(o,requested){const want=airportChoice77(requested),actual=airportClass77(o?.airport);return !want||want===actual||actual==='أكثر من مطار'&&['برج العرب','القاهرة'].includes(want)}
function fromBorg102(o){return airportMatch70(o,'برج العرب')}
function borg102(){const a=visibleOffers102().filter(fromBorg102);return head('من مطار برج العرب')+'<section class="rate"><b class="big">'+a.length+' برنامج</b><p>برج العرب مطار معلن في المصدر؛ بعض البرامج تعرض اختيارًا بين برج العرب والقاهرة. المطار النهائي حسب الحجز.</p></section>'+roomSelect('render()')+(rankedGroupsMarkup119(a,card)||'<p class="notice">مفيش عروض مؤكدة من المطار حاليًا.</p>')}
function isDate102(s){return typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s}
function confirmedDates102(o){
 const v=planDates102[o.id],src=bundledFeed.offers.find(x=>x.id===o.id);
 if(!v||!src||src.period!==o.period||src.start!==o.start||src.days!==o.days||src.license!==o.license||src.company!==o.company||src.sourceUrl!==o.sourceUrl||!isDate102(v[0])||!isDate102(v[1]))return null;
 return v
}
function workdays102(from,to,off){if(!isDate102(from)||!isDate102(to)||from>to)return null;let a=Date.parse(from+'T00:00:00Z'),b=Date.parse(to+'T00:00:00Z'),n=0;if((b-a)/86400000>366)return null;for(let t=a;t<=b;t+=86400000)if(!off.includes(new Date(t).getUTCDay()))n++;return n}
function leavePage102(){
 const names=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
 return head('عمرتي في إجازتي')+'<form class="card" onsubmit="leaveSearch102(event)"><div class="pair"><label>من تاريخ<input id="leaveFrom" type="date" value="'+esc(leave102.from)+'" required></label><label>إلى تاريخ<input id="leaveTo" type="date" value="'+esc(leave102.to)+'" required></label></div><h3>أيام الراحات الأسبوعية عندك</h3><div class="weekday102">'+names.map((n,i)=>'<label><input type="checkbox" class="leaveDay102" value="'+i+'" '+(leave102.off.includes(i)?'checked':'')+'> '+n+'</label>').join('')+'</div><p class="sub">الأيام المحددة إجازة أسبوعية. حساب أيام العمل لا يفترض إجازات رسمية أو نصف يوم، ويشمل يومي السفر والعودة.</p><button class="primary">دور في إجازتي</button></form><div id="leaveResults102"></div>'
}
function leaveSearch102(e){e?.preventDefault();const from=$('leaveFrom').value,to=$('leaveTo').value,off=[...document.querySelectorAll('.leaveDay102:checked')].map(el=>+el.value);if(workdays102(from,to,off)===null)return notice('راجع التاريخين؛ اختر فترة لا تتجاوز سنة.');leave102={from,to,off};save('leave102',leave102);const rows=visibleOffers102().filter(o=>{const d=confirmedDates102(o);return d&&d[0]>=from&&d[1]<=to});$('leaveResults102').innerHTML='<p class="notice">'+rows.length+' اختيار مناسب · نستبعد العروض اللي معاد رجوعها مش معلن بشكل واضح.</p>'+rows.map(o=>{const d=confirmedDates102(o);return '<section class="card"><b>أيام عمل داخل الرحلة: '+workdays102(d[0],d[1],off)+'</b><p>'+esc(d.join(' ← '))+'</p>'+card(o)+'</section>'}).join('')}
function inputNum102(id,label,value,placeholder='0'){return '<label>'+label+'<input id="'+id+'" type="number" min="0" step="0.01" max="50000000" value="'+esc(value)+'" placeholder="'+placeholder+'" inputmode="decimal"></label>'}
function moneyValue102(value){if(String(value).trim()==='')return 0;const n=Number(value);return Number.isFinite(n)&&n>=0&&n<=50000000?n:null}
function validPeople102(n){return Number.isInteger(n)&&n>=1&&n<=100}
function doorTotal102(o,r,n,ind,shared,other){const p=o.prices[r];if(partialCost106(o)||!p||!validPeople102(n)||[ind,shared,other].some(v=>v==null||v<0||!Number.isFinite(v)))return null;return Math.round((p*n+ind*n+shared+other)*100)/100}
function doorPage102(){return head('من باب البيت')+'<form class="card" onsubmit="doorSearch102(event)"><label>عدد البالغين<input id="doorPeople" type="number" min="1" max="100" value="'+door102.people+'" required></label>'+inputNum102('doorIndividual','مواصلات الفرد ذهاب وعودة (ج)',door102.individual)+inputNum102('doorShared','مواصلات مشتركة لكل المجموعة (ج)',door102.shared)+inputNum102('doorOther','تكاليف إضافية للمجموعة (ج)',door102.other)+inputNum102('doorBudget','أقصى ميزانية للمجموعة (اختياري)',door102.budget,'بدون حد')+'<p class="sub">إجمالي تقديري للبالغين فقط. تدخل أنت المواصلات والتكاليف غير المشمولة؛ الخانات الفارغة لا تُضاف، وليست ضمانًا أن التكلفة صفر. كل تسكين محسوب بالسعر المعلن.</p><button class="primary">احسب وقارن بدائل التسكين</button></form><div id="doorResults102"></div>'}
function doorSearch102(e){e?.preventDefault();const people=+$('doorPeople').value,individual=$('doorIndividual').value,shared=$('doorShared').value,other=$('doorOther').value,budget=$('doorBudget').value,ind=moneyValue102(individual),sh=moneyValue102(shared),oth=moneyValue102(other),max=moneyValue102(budget);if(!validPeople102(people)||[ind,sh,oth,max].some(v=>v===null))return notice('راجع عدد المسافرين والمصاريف');door102={people,individual,shared,other,budget};save('door102',door102);const extras=ind*people+sh+oth;let rows=visibleOffers102().map(o=>({o,totals:rooms.map((_,r)=>doorTotal102(o,r,people,ind,sh,oth))})).filter(x=>x.totals.some(t=>t&&(!max||t<=max)));rows.sort((a,b)=>(DurationPrice119.duration(a.o)||Infinity)-(DurationPrice119.duration(b.o)||Infinity));$('doorResults102').innerHTML='<p class="notice">'+rows.length+' برنامج مناسب · ترتيب حسب المدة، بدون ترتيب بين أنواع الغرف · إضافاتك '+(extras?localFmt(extras):'0 ج')+'</p>'+rows.map(({o,totals})=>'<section class="card"><h3>'+esc(o.title)+'</h3><small>'+esc(companyName(o)+' · '+(o.airport||'الإقلاع غير محدد'))+'</small>'+totals.map((t,r)=>line(rooms[r],t?fmt(t)+(max&&t>max?' · أعلى من الميزانية':''):'غير معلن')).join('')+btn('التفاصيل',"go('details','"+o.id+"')",'primary')+'</section>').join('')}
function paymentTerms102(o,r,n){if(partialCost106(o)||o.priceState!=='confirmed_owner'||!o.priceReviewDate||!isDate102(o.priceReviewDate)||o.priceReviewDate>new Date().toISOString().slice(0,10)||!o.installments||!o.prices[r]||!(o.deposit>0&&o.deposit<100)||!Number.isInteger(o.months)||o.months<1||!validPeople102(n))return null;const t=paymentSchedule127(o.prices[r]*n,o.deposit,o.months);return t?{...t,month:t.regular}:null}
function installmentStatus72(o,r=room,n=1){
 if(o.installments!==true)return 'تقسيط غير معلن';
 return paymentTerms102(o,r,n)?'تقسيط مؤكد الشروط':'تقسيط معلن يحتاج مراجعة';
}
function paymentPage102(){return head('المقدم والقسط')+'<form class="card" onsubmit="confirmedPayment102(event)"><h3>ابحث عن التقسيط حسب المقدم والقسط</h3><label>عدد البالغين<input id="payPeople" type="number" min="1" max="100" value="'+payment102.people+'"></label>'+roomSelect('')+inputNum102('payDown','أقصى مقدم إجمالي (ج)',payment102.maxDown,'بدون حد')+inputNum102('payMonth','أقصى قسط شهري إجمالي (ج)',payment102.maxMonth,'بدون حد')+'<small>هنعرض المطابق لشروط التقسيط المؤكدة أولًا. والعروض اللي أعلنت التقسيط لكن شروطها محتاجة مراجعة هتظهر منفصلة، من غير ما نفترض مقدم أو قسط. السعر والشروط النهائية حسب تأكيد الشركة.</small><button class="primary">ابحث عن العروض</button></form><div id="payResults102"></div><form class="card" onsubmit="scenario102(event)"><h3>احسب سيناريو سداد شخصي</h3><p class="notice">حاسبة افتراضية وليست عرضًا من أي شركة. دون رسوم أو فوائد غير مدخلة.</p>'+inputNum102('scenarioPrice','إجمالي سعر الرحلة (ج)',payment102.scenarioPrice)+'<label>نسبة المقدم %<input id="scenarioPercent" type="number" min="0" max="100" value="'+payment102.scenarioPercent+'"></label><label>عدد الشهور<input id="scenarioMonths" type="number" min="1" max="120" value="'+payment102.scenarioMonths+'"></label><button>احسب السيناريو</button><div id="scenarioResults102"></div></form>'+comparePaymentForm127()}
function confirmedPayment102(e){e?.preventDefault();const people=+$('payPeople').value,maxDown=$('payDown').value,maxMonth=$('payMonth').value,a=moneyValue102(maxDown),b=moneyValue102(maxMonth);if(!validPeople102(people)||a===null||b===null)return notice('راجع عدد الأفراد والمبالغ');payment102={...payment102,people,maxDown,maxMonth};save('payment102',payment102);const announced=visibleOffers102().filter(o=>o.installments===true).map(o=>({o,t:paymentTerms102(o,room,people)}));const rows=announced.filter(x=>x.t&&(!a||x.t.down<=a)&&(!b||Math.max(x.t.month,x.t.last)<=b)), review=announced.filter(x=>!x.t);$('payResults102').innerHTML='<p class="notice">'+rows.length+' عرض بشروط تقسيط مؤكدة مطابقة</p>'+rows.map(({o,t})=>'<section class="card"><h3>'+esc(o.title)+'</h3>'+line('إجمالي السعر المعلن',fmt(t.total))+line('المقدم',fmt(t.down))+line('المتبقي',fmt(t.left))+line('الأقساط × '+t.months,fmt(t.month))+(t.last!==t.month?line('آخر قسط بعد التقريب',fmt(t.last)):'')+'<small>الرسوم غير المعلنة ليست محسوبة.</small>'+btn('التفاصيل',"go('details','"+o.id+"')",'primary')+'</section>').join('')+(review.length?'<section class="card" aria-labelledby="installReview72"><h3 id="installReview72">تقسيط معلن يحتاج مراجعة ('+review.length+')</h3><p class="sub">دي برامج أعلنت التقسيط، لكن مش قادرين نأكد إنها تناسب المقدم أو القسط اللي كتبته. اسألنا عن الشروط قبل الحجز.</p>'+review.map(({o})=>'<article class="card"><h4>'+esc(o.title)+'</h4><p>'+esc(companyName(o)+' · '+(o.hotel||'الفندق غير محدد'))+'</p><small>'+esc(installmentStatus72(o))+'</small>'+(!partialCost106(o)&&o.prices[room]>0?line('سعر الفرد المعلن',fmt(o.prices[room])):'<p class="sub">سعر التسكين الكامل غير متاح للحساب.</p>')+btn('التفاصيل',"go('details','"+o.id+"')",'primary')+'</article>').join('')+'</section>':'')+(announced.length===0?'<p class="notice">تقسيط غير معلن في البرامج الحالية. نقدر نساعدك تستفسر عن الشروط.</p>':'')}
function scenario102(e){e?.preventDefault();const scenarioPrice=$('scenarioPrice').value,scenarioPercent=+$('scenarioPercent').value,scenarioMonths=+$('scenarioMonths').value,total=moneyValue102(scenarioPrice);if(!total||$('scenarioPercent').value.trim()===''||!(scenarioPercent>=0&&scenarioPercent<=100)||!Number.isInteger(scenarioMonths)||scenarioMonths<1||scenarioMonths>120)return notice('راجع السعر والمقدم والشهور');const down=Math.ceil(total*scenarioPercent)/100;payment102={...payment102,scenarioPrice,scenarioPercent,scenarioMonths};save('payment102',payment102);$('scenarioResults102').innerHTML='<div class="rate">'+line('المقدم الافتراضي',(down?fmt(down):'0 ج'))+line('المتبقي',total-down?fmt(total-down):'0 ج')+line('القسط التقريبي',total-down?fmt(Math.ceil((total-down)*100/scenarioMonths)/100):'0 ج')+'</div>'}
function pinCompare102(id){if(!pair.includes(id))return;pin102=pin102===id?'':id;save('pin102',pin102);render()}
function compareOrder102(rows){return rows.slice().sort((a,b)=>Number(b.id===pin102)-Number(a.id===pin102))}
function compareValue102(v){const x=String(v??'').normalize('NFKC').replace(/[ـ\u064b-\u065f]/g,'').replace(/\s+/g,' ').trim();return !x||/^(?:[-—؟]+|غير (?:معلن|محدد|معروف|متوفر|متاح|مذكور)(?: بالإعلان)?|لم (?:يعلن|يذكر|يحدد)(?: تقسيط)?|يحتاج تأكيد)$/.test(x)?'__unknown__':x}
function differenceField102(rows,k){return !onlyDifferences102||new Set(rows.map(o=>compareValue102(o[k]))).size>1}
function toggleDiff102(on){onlyDifferences102=on;save('onlyDifferences102',on);render()}
function pinDifference102(o,rows){const base=rows.find(x=>x.id===pin102);if(!base||base.id===o.id)return '';const diff=globalThis.UmrahComparison103?.samePrice79(o,base,room)?o.prices[room]-base.prices[room]:null,days=o.days&&base.days?o.days-base.days:null;return '<small>'+esc((diff===null?'لا مقارنة سعرية مباشرة لو المدة أو مكونات السعر مختلفة أو ناقصة':diff===0?'نفس السعر':fmt(Math.abs(diff))+(diff>0?' أغلى':' أوفر'))+' · '+(days===null?'فرق المدة غير معلوم':days===0?'نفس المدة':Math.abs(days)+' يوم '+(days>0?'أطول':'أقصر')))+' مقارنة بالمثبت</small>'}

/* R77: results reflect exactly the last submitted input. Editing invalidates derived results
   immediately, preserves draft fields, and requires a new explicit calculation. */
;(()=>{'use strict';
const d=document, by=id=>d.getElementById(id), value=id=>by(id)?.value??'';
const message='البيانات اتغيرت. اضغط على زر الحساب أو البحث علشان تشوف النتيجة الجديدة.';
function invalidate(id){const box=by(id);if(!box||!box.hasChildNodes())return;if(box.dataset.fresh77==='dirty'&&box.textContent===message)return;box.replaceChildren();const msg=d.createElement('p');msg.className='notice';msg.setAttribute('role','status');msg.textContent=message;box.append(msg);box.dataset.fresh77='dirty';}
function draft(form){
 const handler=form?.getAttribute('onsubmit')||'';
 switch(handler){
  case 'scenario102(event)': payment102={...payment102,scenarioPrice:value('scenarioPrice'),scenarioPercent:value('scenarioPercent'),scenarioMonths:value('scenarioMonths')};invalidate('scenarioResults102');break;
  case 'confirmedPayment102(event)': payment102={...payment102,people:value('payPeople'),maxDown:value('payDown'),maxMonth:value('payMonth')};invalidate('payResults102');break;
  case 'doorSearch102(event)': door102={...door102,people:value('doorPeople'),individual:value('doorIndividual'),shared:value('doorShared'),other:value('doorOther'),budget:value('doorBudget')};invalidate('doorResults102');break;
  case 'leaveSearch102(event)': leave102={...leave102,from:value('leaveFrom'),to:value('leaveTo'),off:[...d.querySelectorAll('.leaveDay102:checked')].map(el=>+el.value)};invalidate('leaveResults102');break;
  case 'matchSearch(event)': matchSubmitted=false;matchPrefs={count:value('matchCount'),budget:value('matchBudget'),room:+value('matchRoom'),season:value('matchSeason'),gov:value('matchGov')};invalidate('matchResults');break;
  case 'cashCompare127(event)': cashDraft77=Object.fromEntries(['cash','down','monthly','months','last','fees'].map(k=>[k,value('cc127'+k)]));invalidate('cashResult127');break;
  case 'saveBudget09(event)': moneyDraft77={rate:value('sarRate'),budget:value('sarBudget')};invalidate('moneySummary77');break;
 }
}
let tripBlocked77=new WeakMap();
function tripInput(e){const t=e.target;if(t.id!=='trip72Adults'||typeof active==='undefined'||active!=='details')return false;
 const a=trip72Int(t.value,1,100),valid=a!==null;
 d.querySelectorAll('#page .share69Actions textarea').forEach(x=>x.remove());
 if(!valid){t.setAttribute('aria-invalid','true');const box=by('trip72Price');if(box){box.replaceChildren();const p=d.createElement('p');p.className='notice';p.textContent='اكتب عدد بالغين صحيح من 1 إلى 100 لحساب السعر.';box.append(p)}
  d.querySelectorAll('#page .bookRed113,#page .trip72Inquiry,#page .share69Actions button,#page .share69Actions a,#page [data-share-photo]').forEach(b=>{if(!tripBlocked77.has(b)){tripBlocked77.set(b,{disabled:!!b.disabled,aria:b.getAttribute('aria-disabled'),tab:b.getAttribute('tabindex')});if('disabled' in b)b.disabled=true;b.setAttribute('aria-disabled','true');b.setAttribute('tabindex','-1')}});
  // Existing onchange reverts invalid input to old count; do not restore an outdated quote silently.
  if(e.type==='change'){e.stopImmediatePropagation();e.preventDefault()}return true;
 }
 t.removeAttribute('aria-invalid');d.querySelectorAll('#page [aria-disabled=true]').forEach(b=>{if(!tripBlocked77.has(b))return;const old=tripBlocked77.get(b);if('disabled' in b)b.disabled=old.disabled;if(old.aria===null)b.removeAttribute('aria-disabled');else b.setAttribute('aria-disabled',old.aria);if(old.tab===null)b.removeAttribute('tabindex');else b.setAttribute('tabindex',old.tab);tripBlocked77.delete(b)});
 if(e.type==='input'){trip72Change(detail,'adults',t.value)}return true;
}
function handle(e){const t=e.target;if(!(t instanceof HTMLElement)||!t.matches('input,select,textarea'))return;
 if(tripInput(e))return;
 draft(t.closest('form'));
 if(/^cp103-(priority|airport|hotel|budget)$/.test(t.id))invalidate('cp103-matches');
 if(t.getAttribute('onchange')?.includes('setCompareCount(')&&e.type==='input')invalidate('familyCompareTotals77');
}
// Capture input for immediate invalidation; regular change after built-in handlers to track the selected room.
// Invalid trip count requires capture-level guard before legacy onchange can restore the old value.
d.addEventListener('input',handle,true);
d.addEventListener('change',e=>{if(e.target?.id==='trip72Adults')tripInput(e);else if(['trip72Room','trip72Pay'].includes(e.target?.id)&&by('trip72Adults')?.getAttribute('aria-invalid')==='true'){e.stopImmediatePropagation();e.preventDefault();const state=trip72State(data().find(o=>o.id===detail));e.target.value=e.target.id==='trip72Room'?state.r:state.pay;notice('اكتب عدد البالغين الصحيح أولًا')}},true);
d.addEventListener('change',e=>{if(e.target?.id!=='trip72Adults')handle(e)});
d.addEventListener('click',e=>{const a=e.target.closest?.('#page [aria-disabled=true]');if(a&&tripBlocked77.has(a)){e.preventDefault();e.stopImmediatePropagation()}},true);
})();
