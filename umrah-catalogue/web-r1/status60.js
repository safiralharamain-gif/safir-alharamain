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
  const available=new Set(current().map(o=>o.id)),map=new Map();
  for(const x of archived)if(!available.has(x.id))map.set(x.id,x);
  // Previously published departures whose date has elapsed; never infer seats sold from a missing listing.
  for(const x of (effectiveFeed()?.offers||[]))if(validDate(x.start)&&x.start<today()&&!available.has(x.id)&&!map.has(x.id)&&publicIdentity107(x.company,x.license)&&publicSource105(x))map.set(x.id,{id:x.id,company:x.company,hotel:x.hotel,start:x.start,kind:'past_date'});
  return [...map.values()].sort((a,b)=>String(b.start).localeCompare(String(a.start)));
 }
 const E=(tag,cl,txt)=>{let e=document.createElement(tag);if(cl)e.className=cl;if(txt!=null)e.textContent=txt;return e};
 function button(label,cl,pressed,fn,count){let b=E('button',cl);b.type='button';b.setAttribute('aria-pressed',String(pressed));if(count===0){b.style.opacity='.62';b.setAttribute('title','لا توجد برامج مطابقة للاختيارات الحالية؛ تقدر تغيّر الموعد.')}b.append(E('b','',label));if(count!=null)b.append(E('small','',programsLabel122(count)));b.addEventListener('click',fn);return b}
 function dateBounds(m){const [y,v]=m.split('-').map(Number);return [m+'-01',m+'-'+String(new Date(Date.UTC(y,v,0)).getUTCDate()).padStart(2,'0')]}
 function selectedMonth(){if(!dateFrom&&!dateTo)return '';if(validDate(dateFrom)){let m=dateFrom.slice(0,7),x=dateBounds(m);if(x[0]===dateFrom&&x[1]===dateTo)return m}return null}
 function setMonth(m){const x=m?dateBounds(m):['',''];dateFrom=x[0];dateTo=x[1];shopPage110=1;showResults()}
 function changeMode(m){if(m===showing)return;showing=m;dateFrom=dateTo='';shopPage110=1;showResults()}
 function bar(){
  const a=current(),z=closed(),all=showing==='current'?a:z,counts=new Map();let rows;
  if(showing==='current'){const old=[dateFrom,dateTo,priceDuration119,priceChoices119,priceUnranked119];try{dateFrom=dateTo='';rows=['price','dayPrice'].includes(sortMode)?costFilter82(priceFacetBase109()):filteredOffers100()}finally{[dateFrom,dateTo,priceDuration119,priceChoices119,priceUnranked119]=old}}else rows=z.filter(x=>!q||norm([x.company,x.hotel,x.start].join(' ')).includes(norm(q)));
  for(const x of all)if(validDate(x.start))counts.set(x.start.slice(0,7),0);
  for(const x of rows)if(validDate(x.start)){const m=x.start.slice(0,7);counts.set(m,(counts.get(m)||0)+1)}
  const section=E('section','status60');section.setAttribute('aria-label','حالة البرامج ومواعيد السفر');
  const sw=E('div','status60Switch');sw.setAttribute('role','group');sw.setAttribute('aria-label','حالة البرامج');
  sw.append(button('برامج حالية','status60Tab',showing==='current',()=>changeMode('current'),a.length),button('مواعيد منتهية أو مقفولة','status60Tab',showing==='closed',()=>changeMode('closed'),z.length));section.append(sw);
  const rail=E('div','status60Months');rail.setAttribute('role','group');rail.setAttribute('aria-label','شهر السفر');const selected=selectedMonth();
  rail.append(button('كل المواعيد','status60Month',selected==='',()=>setMonth(''),rows.length));
  for(const [m,n] of [...counts.entries()].sort((a,b)=>a[0].localeCompare(b[0]))){
   const [y,v]=m.split('-').map(Number);rail.append(button(months[v-1]+' '+y,'status60Month',selected===m,()=>setMonth(m),n));
  }section.append(rail);
  if(showing==='current'){const missing=rows.filter(x=>!validDate(x.start)).length;if(missing&&!selected)section.append(E('small','status60Note','عدد البرامج التي تحتاج تأكيد موعد السفر بالميلادي: '+missing+'.'))}
  return section;
 }
 function archivedResults(r){
  const rows=closed().filter(x=>(!q||norm([x.company,x.hotel,x.start].join(' ')).includes(norm(q)))&&(!dateFrom||x.start>=dateFrom)&&(!dateTo||x.start<=dateTo));
  r.replaceChildren(bar());const headline=E('div','shopResultsHead110');headline.append(E('h2','','مواعيد سابقة أو مقفولة ('+rows.length+')'));r.append(headline,E('p','status60ArchiveNote','دي مواعيد محفوظة للتوضيح فقط، لا يمكن الحجز منها. إغلاق موعد على منصة الإعلان لا يعني إلغاء الرحلة من الشركة.'));
  if(!rows.length)r.append(E('section','card empty','لا توجد مواعيد مطابقة.'));
  else{const grid=E('div','status60ClosedGrid');for(const x of rows){const item=E('article','status60ClosedCard');const badge=E('small','status60ClosedBadge',x.kind==='past_date'?'موعد السفر مضى':'الحجز مغلق في مصدر الإعلان');badge.dataset.programRibbon195=x.kind==='past_date'?'past':'closed';badge.title=x.kind==='past_date'?'الموعد المعلن مضى؛ لا يؤكد تنفيذ الرحلة.':'الإغلاق في مصدر الإعلان لا يعني اكتمال الحجوزات.';item.append(badge,E('h3','','فندق '+(x.hotel||'غير معلن')),E('p','',x.company),E('b','',x.start));grid.append(item)}r.append(grid)}
  r.renderRows127=null;
 }
 const original=window.showResults,chipOrig=window.shopChip110,resetOrig=window.resetSearch;
 if(typeof original!=='function')return;
 window.showResults=function(){const r=document.getElementById('results');if(!r)return original.apply(this,arguments);if(showing==='closed'){archivedResults(r);return}const out=original.apply(this,arguments);r.prepend(bar());return out};
 if(typeof chipOrig==='function')window.shopChip110=function(){showing='current';return chipOrig.apply(this,arguments)};
 if(typeof resetOrig==='function')window.resetSearch=function(){showing='current';return resetOrig.apply(this,arguments)};
 window.safirStatusReset109=()=>{showing='current'};window.safirStatus60=()=>({mode:showing,current:current().length,closed:closed().length});
 function init(){if(typeof active==='string'&&active==='home'&&document.getElementById('results'))window.showResults()}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
