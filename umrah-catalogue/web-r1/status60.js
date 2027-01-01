'use strict';
(()=>{
 if(window.safirStatus60)return;
 const archived=[{"id":"fly1292_101_1","company":"فلاي نيمو للسياحه","hotel":"ريحان المشاعر","start":"2026-12-29","checked":"2026-12-27","kind":"closed_on_source"},{"id":"hawai101_2","company":"هاواى للسياحة","hotel":"الصفوة رويال أوركيد","start":"2026-12-29","checked":"2026-12-27","kind":"closed_on_source"},{"id":"fly1292_101_0","company":"فلاي نيمو للسياحه","hotel":"الماسة جراند","start":"2026-12-29","checked":"2026-12-27","kind":"closed_on_source"}];
 const months=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
 let showing='current';
 const validDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s||''));
 const today=()=>{try{if(window.Itinerary121?.cairoDay)return window.Itinerary121.cairoDay();const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day}catch(_){return new Date().toISOString().slice(0,10)}};
 const current=()=>data();
 function closed(){
  const available=new Set(current().map(o=>o.id)),map=new Map(),day=today(),now=Date.now();
  const sourceRows=(effectiveFeed()?.offers||[]).filter(x=>x&&!x.demo&&!x.paused&&publicIdentity107(x.company,x.license)&&publicSource105(x));
  const byId=new Map(sourceRows.map(x=>[x.id,x]));
  for(const x of archived)if(!available.has(x.id))map.set(x.id,{...(byId.get(x.id)||{}),...x});
  // A past published departure or elapsed advertised validity is historical, not evidence of completed travel/sold seats.
  for(const x of sourceRows){if(available.has(x.id)||map.has(x.id))continue;const past=validDate(x.start)&&x.start<day,until=Date.parse(x.until);
   if(past||Number.isFinite(until)&&until<=now)map.set(x.id,{...x,kind:past?'past_date':'expired_offer'});
  }
  return [...map.values()].sort((a,b)=>String(b.start||'').localeCompare(String(a.start||'')));
 }
 const E=(tag,cl,txt)=>{let e=document.createElement(tag);if(cl)e.className=cl;if(txt!=null)e.textContent=txt;return e};
 function button(label,cl,pressed,fn,count){let b=E('button',cl);b.type='button';b.setAttribute('aria-pressed',String(pressed));if(count===0){b.style.opacity='.62';b.setAttribute('title','لا توجد برامج مطابقة للاختيارات الحالية؛ تقدر تغيّر الموعد.')}b.append(E('b','',label));if(count!=null)b.append(E('small','',programsLabel122(count)));b.addEventListener('click',fn);return b}
 function dateBounds(m){const [y,v]=m.split('-').map(Number);return [m+'-01',m+'-'+String(new Date(Date.UTC(y,v,0)).getUTCDate()).padStart(2,'0')]}
 function selectedMonth(){if(!dateFrom&&!dateTo)return '';if(validDate(dateFrom)){let m=dateFrom.slice(0,7),x=dateBounds(m);if(x[0]===dateFrom&&x[1]===dateTo)return m}return null}
 function setMonth(m){const x=m?dateBounds(m):['',''];dateFrom=x[0];dateTo=x[1];shopPage110=1;showResults()}
 function changeMode(m){if(m===showing)return;showing=m;dateFrom=dateTo='';shopPage110=1;showResults()}
 function bar(){
  const a=current(),z=closed(),all=showing==='current'?a:z,counts=new Map();let rows;
  if(showing==='current'){const old=[dateFrom,dateTo,priceDuration119,priceChoices119,priceUnranked119];try{dateFrom=dateTo='';rows=['price','dayPrice'].includes(sortMode)?costFilter82(priceFacetBase109()):filteredOffers100()}finally{[dateFrom,dateTo,priceDuration119,priceChoices119,priceUnranked119]=old}}else rows=z.filter(x=>!q||archiveMatch207(x,q));
  for(const x of all)if(validDate(x.start))counts.set(x.start.slice(0,7),0);
  for(const x of rows)if(validDate(x.start)){const m=x.start.slice(0,7);counts.set(m,(counts.get(m)||0)+1)}
  const section=E('section','status60');section.setAttribute('aria-label','حالة البرامج ومواعيد السفر');
  const sw=E('div','status60Switch');sw.setAttribute('role','group');sw.setAttribute('aria-label','حالة البرامج');
  sw.append(button('برامج حالية','status60Tab',showing==='current',()=>changeMode('current'),a.length),button('مواعيد منتهية أو مقفولة','status60Tab',showing==='closed',()=>changeMode('closed'),z.length));section.append(sw);
  const rail=E('div','status60Months');rail.setAttribute('role','group');rail.setAttribute('aria-label','شهر السفر');const selected=selectedMonth();
  rail.append(button('شوف كل مواعيد الرحلة','status60Month',selected==='',()=>setMonth(''),rows.length));
  for(const [m,n] of [...counts.entries()].sort((a,b)=>a[0].localeCompare(b[0]))){
   const [y,v]=m.split('-').map(Number);rail.append(button(months[v-1]+' '+y,'status60Month',selected===m,()=>setMonth(m),n));
  }section.append(rail);
  if(showing==='current'){const missing=rows.filter(x=>!validDate(x.start)).length;if(missing&&!selected)section.append(E('small','status60Note','عدد البرامج التي تحتاج تأكيد موعد السفر بالميلادي: '+missing+'.'))}
  return section;
 }
 function archiveMatch207(x,v){
  const ref=window.SafirProgramReference173;if(ref?.isQuery(v))return ref.resolve(v)===x.id;
  return norm([x.title,x.company,x.hotel,x.madina,x.start,x.airport,x.flight].filter(Boolean).join(' ')).includes(norm(v));
 }
 function historicalState207(x){
  if(validDate(x.start)&&x.start<today())return {text:'رحلة سابقة',kind:'past',note:x.kind==='closed_on_source'?'موعد السفر المعلن مضى، والحجز مغلق في مصدر الإعلان.':'موعد السفر المعلن مضى؛ لا نؤكد تنفيذ الرحلة.'};
  if(x.kind==='travel_date'&&x.start===today())return {text:'موعد السفر اليوم',kind:'closed',note:'ده موعد السفر المعلن؛ لا نؤكد الانطلاق.'};
  if(x.kind==='closed_on_source'||x.status==='cutoff'&&x.start===today())return {text:'الحجز مغلق',kind:'closed',note:'الحجز مغلق حسب الإعلان؛ ليس تأكيدًا بأن الرحلة انتهت أو اكتملت.'};
  return {text:'عرض منتهي',kind:'closed',note:'انتهت صلاحية العرض المعلن؛ لا نؤكد إلغاء الرحلة أو تنفيذها.'};
 }
 function archivedCard207(x,allowDetails=true){
  const item=E('article','status60ClosedCard'),state=historicalState207(x),text=v=>typeof safePublicText100==='function'?safePublicText100(v):String(v||'').slice(0,180);
  item.dataset.archiveId207=x.id;const ribbonBox=E('div','status60RibbonBox207'),ribbon=E('span','status60Ribbon207',state.text);ribbon.dataset.programRibbon195=state.kind;ribbon.setAttribute('title',state.note);ribbonBox.append(ribbon);item.append(ribbonBox);
  const head=E('div','status60Company207');const logo=typeof verifiedLogo105==='function'?verifiedLogo105(x.company,x.license):'';if(logo){const img=E('img','status60Logo207');img.src=logo;img.alt='';img.loading='lazy';head.append(img)}
  const company=E('div','status60CompanyName207');company.append(E('strong','',text(x.company)));
  if(x.license&&typeof verifiedLicense100==='function'&&verifiedLicense100(x.company,x.license))company.append(E('small','','ترخيص '+text(x.license)));head.append(company);item.append(head);
  const title=E('h3','status60Title207',text(x.title)||('عمرة – '+(text(x.hotel)||'عرض سابق')));item.append(title);
  const ref=window.SafirProgramReference173?.display?.(x)||window.SafirProgramReference173?.label?.(x);if(ref){const label=E('small','status60Ref207','رقم البرنامج: ');const num=E('bdi','',String(ref));num.dir='ltr';label.append(num);item.append(label)}
  const dates=E('div','status60FactGrid207');const fact=(target,label,value)=>{if(value==null||value==='')return;const n=E('div','status60Fact207');n.append(E('small','',label),E('b','',text(value)));target.append(n)};
  fact(dates,'موعد السفر المعلن',x.start);fact(dates,'موعد العودة المعلن',x.returnDate||x.end);if(Number.isInteger(x.days)&&x.days>0)fact(dates,'المدة',daysLabel122(x.days));
  fact(dates,'مطار السفر',x.airport);fact(dates,'الطيران',x.flight);if(dates.childElementCount)item.append(dates);
  const hotels=E('div','status60Hotels207');for(const [field,city] of [['hotel','مكة'],['madina','المدينة']]){if(!text(x[field]))continue;const tile=E('div','status60Hotel207'),photo=window.SafirHotelPhoto115?.compactVisual200?.(x,field,0);if(photo){const visual=E('div','status60HotelVisual207');visual.innerHTML=photo;tile.append(visual)}tile.append(E('small','',city),E('strong','',text(x[field])));hotels.append(tile)}if(hotels.childElementCount)item.append(hotels);
  const prices=E('div','status60Prices207');let found=false;for(let i=0;i<3;i++){if(!(typeof x.prices?.[i]==='number'&&Number.isFinite(x.prices[i])&&x.prices[i]>0))continue;found=true;const p=E('div','');p.append(E('small','',rooms[i]),E('strong','',typeof priceDisplay106==='function'?priceDisplay106(x,i):fmt(x.prices[i])));prices.append(p)}
  if(found){item.append(E('small','status60PriceLabel207','سعر الفرد المعلن سابقًا'),prices);if(x.flightExcluded105===true||typeof partialFlight105==='function'&&partialFlight105(x))item.append(E('small','status60PriceLabel207','بدون تكلفة تذكرة الطيران'));else if(x.estimateOnly106||x.airfareUnknown108)item.append(E('small','status60PriceLabel207','السعر المعلن للخدمات الموضحة في الإعلان فقط'))}
  const extra=E('div','status60FactGrid207');if(Number.isInteger(x.makkahNights)&&x.makkahNights>=0)fact(extra,'ليالي مكة',x.makkahNights);if(Number.isInteger(x.medinaNights)&&x.medinaNights>=0)fact(extra,'ليالي المدينة',x.medinaNights);if(typeof x.kid==='number'&&x.kid>0)fact(extra,'سعر الطفل المعلن سابقًا',fmt(x.kid));if(typeof x.baby==='number'&&x.baby>0)fact(extra,'سعر الرضيع المعلن سابقًا',fmt(x.baby));if(x.installments===true)fact(extra,'السداد المعلن سابقًا','تقسيط');if(extra.childElementCount)item.append(extra);
  item.append(E('small','status60HistoryNote207',state.note+' غير متاح للحجز الآن.'));
  if(allowDetails){const raw=bundledFeed?.offers?.find(o=>o.id===x.id);if(raw&&!raw.paused&&(validDate(raw.start)&&raw.start<=today()||Number.isFinite(Date.parse(raw.until))&&Date.parse(raw.until)<=Date.now())){const b=E('button','status60Details207','تفاصيل العرض السابق');b.type='button';b.addEventListener('click',()=>go('details',x.id));item.append(b)}}
  return item;
 }
 function archivedResults(r){
  const rows=closed().filter(x=>(!q||archiveMatch207(x,q))&&(!dateFrom||x.start>=dateFrom)&&(!dateTo||x.start<=dateTo));
  const compact=typeof resultOptionsEligible219==='function'&&resultOptionsEligible219(!!(String(q||'').trim()||dateFrom||dateTo),rows.length),statusBar=bar();r.replaceChildren();const headline=E('div','shopResultsHead110');headline.append(E('h2','','مواعيد سابقة أو مقفولة ('+rows.length+')'));
  if(compact){headline.dataset.compactResults219='1';r.append(headline);r.insertAdjacentHTML('beforeend',resultOptionsMarkup219('',true));r.querySelector('.resultsOptionsBody219').append(statusBar)}else r.append(statusBar,headline);
  r.append(E('p','status60ArchiveNote','دي مواعيد محفوظة للتوضيح فقط، لا يمكن الحجز منها. إغلاق موعد على منصة الإعلان لا يعني إلغاء الرحلة من الشركة.'));
  if(!rows.length)r.append(E('section','card empty','ملقيناش مواعيد تناسب اختياراتك.'));
  else{const grid=E('div','status60ClosedGrid');for(const x of rows)grid.append(archivedCard207(x));r.append(grid)}
  r.renderRows127=null;
 }
 const original=window.showResults,chipOrig=window.shopChip110,resetOrig=window.resetSearch;
 if(typeof original!=='function')return;
 window.showResults=function(){const r=document.getElementById('results');if(!r)return original.apply(this,arguments);if(showing==='closed'){archivedResults(r);return}const out=original.apply(this,arguments),slot=r.querySelector('#resultsOptions219 .resultsOptionsBody219');(slot||r).prepend(bar());return out};
 if(typeof chipOrig==='function')window.shopChip110=function(){showing='current';return chipOrig.apply(this,arguments)};
 if(typeof resetOrig==='function')window.resetSearch=function(){showing='current';return resetOrig.apply(this,arguments)};
 window.safirArchiveCard207=(raw,kind)=>archivedCard207({...raw,kind},false);window.safirStatusReset109=()=>{showing='current'};window.safirStatus60=()=>({mode:showing,current:current().length,closed:closed().length});
 function init(){if(typeof active==='string'&&active==='home'&&document.getElementById('results'))window.showResults()}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
