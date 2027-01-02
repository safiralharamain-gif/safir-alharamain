(() => {
'use strict';
const months=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const seasons=['الكل','رجب','شعبان','رمضان','العشر الأواخر','شوال'];
const opt=(value,label)=>[String(value),label??String(value)];
function safeSelect(id,label,items,value=''){return '<label>'+esc(label)+'<select id="'+id+'">'+items.map(([v,t])=>'<option value="'+esc(v)+'" '+(v===String(value)?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label>'}
function hotels(city){const m=new Map();for(const o of data())for(const h of (window.HotelSearch135?.records(o)||[]))if(h.city===city&&!h.group&&h.label&&h.identity)m.set(h.identity,h.label);return [['','كل الفنادق'],...[...m].sort((a,b)=>a[1].localeCompare(b[1],'ar'))]}
function seasonOptions(){return [['الكل','أي وقت'],...[8,9,10,11,12,1,2,3,4,5,6,7].map(m=>['m'+m,months[m-1]]),...seasons.slice(1).map(x=>[x,x])]}
let expanded=false;
/* R352: the six requested marketing shortcuts are entry points to the
   existing search form only; no second catalogue, calculator or GPS. */
const quickChoices352=[
 ['budget','عمرتك على قد ميزانيتك'],['airport','سافر من أقرب مطار ليك'],
 ['ramadan','استقبل رمضان في الحرم'],['hotel','اختار الفندق اللي يناسبك'],
 ['installments','اعتمر بتسهيلات في السداد'],['family','عمرة ليك ولوالديك']
];
function quickMarkup352(){
 const box=document.createElement('section');box.className='searchQuick352';box.setAttribute('aria-label','اختيارات سريعة للعمرة');
 box.innerHTML='<div class="searchQuickHead352"><b class="searchQuickTitle352">اختيارات سريعة</b><small class="searchQuickHint352" aria-hidden="true">اسحب عشان تشوف الباقي ←</small></div><div class="searchQuickRail352" role="group" aria-label="اختيار الرحلة">'+quickChoices352.map(([key,label])=>'<button type="button" data-quick352="'+key+'">'+esc(label)+'</button>').join('')+'</div>';
 return box
}


/* R235: accessible select-only combobox enhancement. The original select stays
 * the single source of truth for all search logic and programmatic integrations.
 * The list opens into a fixed overlay, avoiding clipping by grid and card. */
let popup235=null,sequence235=0;
function closeOptions235(restore=false){
 const p=popup235;if(!p)return;popup235=null;
 p.button.setAttribute('aria-expanded','false');p.button.removeAttribute('aria-activedescendant');p.button.removeAttribute('aria-controls');
 p.panel.remove();if(restore&&p.button.isConnected)p.button.focus({preventScroll:true});
}
function moveOption235(p,i,scroll=true){
 i=Math.max(0,Math.min(p.items.length-1,i));p.active=i;
 p.items.forEach((n,j)=>{n.classList.toggle('focus235',j===i);});
 if(p.items[i]){p.button.setAttribute('aria-activedescendant',p.items[i].id);
 if(scroll){const r=p.items[i].getBoundingClientRect(),b=p.panel.getBoundingClientRect();if(r.top<b.top)p.panel.scrollTop-=b.top-r.top;else if(r.bottom>b.bottom)p.panel.scrollTop+=r.bottom-b.bottom;}}
}
function chooseOption235(p,i){
 if(!p)return;const o=p.select.options[i];if(!o||o.disabled)return;
 p.select.selectedIndex=i;p.select.dispatchEvent(new Event('input',{bubbles:true}));
 p.select.dispatchEvent(new Event('change',{bubbles:true}));closeOptions235(true);
}
function openOptions235(select,button){
 if(popup235?.button===button){closeOptions235();return}
 closeOptions235();
 const panel=document.createElement('div');panel.id=button.id+'-list';panel.className='searchOptions235';panel.setAttribute('role','listbox');panel.setAttribute('aria-labelledby',button.getAttribute('aria-labelledby').split(' ')[0]);panel.dir='rtl';
 const items=Array.from(select.options,(o,i)=>{
  const n=document.createElement('div');n.id=panel.id+'-'+i;n.className='searchOption235';n.setAttribute('role','option');n.setAttribute('aria-selected',String(o.selected));n.textContent=o.text;
  if(o.disabled)n.setAttribute('aria-disabled','true');
  n.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')e.preventDefault()});
  n.addEventListener('click',()=>chooseOption235(popup235,i));
  panel.append(n);return n;
 });
 document.body.append(panel);
 const rect=button.getBoundingClientRect(),vw=document.documentElement.clientWidth,vh=window.visualViewport?.height||innerHeight;
 const width=Math.min(vw-20,Math.max(rect.width,196));
 const roomBelow=vh-rect.bottom-12,roomAbove=rect.top-12;
 const above=roomBelow<180&&roomAbove>roomBelow;
 const max=Math.max(84,Math.min(296,above?roomAbove:roomBelow));
 panel.style.width=width+'px';
 panel.style.left=Math.max(10,Math.min(vw-width-10,rect.right-width))+'px';
 panel.style.maxHeight=max+'px';
 if(above)panel.style.bottom=Math.max(10,vh-rect.top+5)+'px';else panel.style.top=(rect.bottom+5)+'px';
 const p={panel,button,select,items,active:Math.max(0,select.selectedIndex),typed:'',typedAt:0};popup235=p;
 button.setAttribute('aria-expanded','true');button.setAttribute('aria-controls',panel.id);moveOption235(p,p.active);
}
function selectEnhance235(select){
 if(select.dataset.enhanced235)return;
 let label=select.closest('label');if(!label)return;
 select.dataset.enhanced235='1';
 const title=document.createElement('span');title.id='searchTitle235-'+(++sequence235);title.className='searchLabel235';
 const labelNodes=Array.from(label.childNodes).filter(x=>x.nodeType===Node.TEXT_NODE);
 title.textContent=labelNodes.map(n=>n.textContent).join('').trim();labelNodes.forEach(n=>n.remove());
 label.prepend(title);
 const button=document.createElement('button');button.type='button';button.id='searchToggle235-'+select.id;button.className='searchChoice235';button.setAttribute('role','combobox');button.setAttribute('aria-haspopup','listbox');button.setAttribute('aria-expanded','false');
 const value=document.createElement('span');value.id=button.id+'-value';value.className='searchValue235';button.setAttribute('aria-labelledby',title.id+' '+value.id);
 const chevron=document.createElementNS('http://www.w3.org/2000/svg','svg');chevron.setAttribute('width','18');chevron.setAttribute('height','18');chevron.setAttribute('viewBox','0 0 24 24');chevron.setAttribute('aria-hidden','true');chevron.innerHTML='<path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
 button.append(value,chevron);select.after(button);
 function refresh(){value.textContent=select.selectedOptions[0]?.text||'';button.classList.toggle('chosen235',!!select.value&&!['الكل','all'].includes(select.value));}
 refresh();select.addEventListener('change',refresh);select.hidden=true;select.tabIndex=-1;
 button.addEventListener('click',()=>openOptions235(select,button));
 button.addEventListener('keydown',e=>{
  let p=popup235?.button===button?popup235:null;
  if(e.key==='Escape'){if(p){e.preventDefault();e.stopPropagation();closeOptions235(true)}return}
  if(e.key==='Tab'){if(p)closeOptions235();return}
  if(['ArrowDown','ArrowUp','Home','End','Enter',' '].includes(e.key)){
   e.preventDefault();if(!p){openOptions235(select,button);p=popup235;if(e.key==='Home')moveOption235(p,0);if(e.key==='End')moveOption235(p,p.items.length-1);return}
   if(e.key==='Enter'||e.key===' '){chooseOption235(p,p.active);return}
   if(e.key==='Home')moveOption235(p,0);else if(e.key==='End')moveOption235(p,p.items.length-1);else moveOption235(p,p.active+(e.key==='ArrowDown'?1:-1));return;
  }
  if(e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
   e.preventDefault();if(!p){openOptions235(select,button);p=popup235}
   const now=Date.now();p.typed=(now-p.typedAt>650?'':p.typed)+e.key;p.typedAt=now;
   const normalize=s=>s.toLocaleLowerCase('ar').replace(/[أإآ]/g,'ا').replace(/[\u064b-\u065f]/g,'').trim();
   const hit=p.items.findIndex(n=>normalize(n.textContent).startsWith(normalize(p.typed)));if(hit>=0)moveOption235(p,hit);
  }
 });
}
document.addEventListener('pointerdown',e=>{if(popup235&&!popup235.panel.contains(e.target)&&!popup235.button.contains(e.target))closeOptions235()},true);
window.addEventListener('resize',()=>closeOptions235());
window.addEventListener('scroll',e=>{if(popup235&&(!(e.target instanceof Node)||!popup235.panel.contains(e.target)))closeOptions235()},true);

function placeDirect305(form,hero){
 const direct=$('directSearch305');if(!direct||!form||!hero)return;
 if(matchMedia('(max-width: 767px)').matches){if(direct.nextElementSibling!==hero)hero.before(direct)}
 else if(direct.parentElement!==form){form.querySelector('h2').after(direct)}
}
window.addEventListener('resize',()=>{if(active==='home')placeDirect305($('search234'),$('v1Opening'))},{passive:true});
function attach(){
 if(typeof active==='undefined'||active!=='home'||document.getElementById('portalBootR27')||window.safirStatus60?.().mode==='closed')return;
 const w=document.querySelector('#page>.webSearchWrapR2'),hero=$('v1Opening');if(!w||!hero)return;
 // The trust strip is now an intentional sibling directly below the opening.
 // Keep the search wrapper stable after it; repeated reparenting loses input focus.
 const anchor=hero.nextElementSibling?.classList.contains('safirTrust342')?hero.nextElementSibling:hero;
 if(anchor.nextElementSibling!==w)anchor.after(w);
 for(const child of w.querySelectorAll(':scope > .homeValue174,:scope > .shopSearch110,:scope > .r25-airport,:scope > .r66Needs,:scope > #homeCustom228')) child.style.setProperty('display','none','important');
 if(popup235&&!popup235.button.isConnected)closeOptions235();
 if(w.querySelector('#search234')){placeDirect305($('search234'),hero);return;}
 w.classList.add('searchReady234');
 const form=document.createElement('form');form.id='search234';
 const group=currentGroup180(),budget=group?.total??limit;
 form.innerHTML='<h2>دوّر على الرحلة اللي تناسبك</h2><div id="directSearch305" class="searchDirect269"><label for="query234">رقم البرنامج أو اسم الفندق أو الشركة</label><div class="directRow305"><input id="query234" form="search234" type="search" value="'+esc(q)+'" placeholder="اكتب رقم البرنامج أو الاسم" autocomplete="off"><button type="submit" form="search234" class="primary" aria-label="دوّر بالاسم أو رقم البرنامج">دوّر</button></div><small id="queryError305" role="status"></small></div><div class="searchFields234">'+safeSelect('gov234','شركة السياحة منين؟',[['','كل المحافظات'],...govs.map(x=>opt(x))],region)+safeSelect('duration234','مدة الرحلة كام يوم؟',[['','أي مدة'],...Array.from({length:31},(_,i)=>opt(i+5,(i+5)+((i+5)<=10?' أيام':' يوم')))],durationMin&&durationMin===durationMax?durationMin:'')+safeSelect('airport234','هتسافر من مطار إيه؟',[['','أي مطار'],['القاهرة','القاهرة'],['برج العرب','برج العرب (إسكندرية)'],['سفنكس','سفنكس'],['مطارات أخرى','مطار تاني'],...(airport&&['أكثر من مطار','المطار يحتاج تحقق'].includes(airport)?[[airport,airport]]:[])],airportChoice77(airport))+safeSelect('season234','هتسافر إمتى؟',seasonOptions(),month234?'m'+month234:chip)+'<label>على حسب الفلوس اللي معايا<select id="budget234"><option value="">أي سعر</option>'+[30000,40000,50000,60000,70000,80000,90000,100000].map(n=>'<option value="'+n+'" '+(String(n)===String(budget)?'selected':'')+'>أقل من '+n/1000+' ألف جنيه</option>').join('')+'<option value="custom" '+(budget&&!([30000,40000,50000,60000,70000,80000,90000,100000].includes(Number(budget)))?'selected':'')+'>مبلغ تاني</option></select></label><label id="customLabel234" hidden>المبلغ بالجنيه<input type="number" id="customBudget234" min="1" max="50000000" inputmode="numeric" value="'+esc(budget)+'"></label></div><div class="searchButtons234"><button type="submit" class="primary">شوف البرامج</button><button id="moreSearch234" type="button" class="minor" aria-expanded="'+expanded+'" aria-controls="advanced234">بحث أوسع⌄</button></div><section id="advanced234" '+(expanded?'':'hidden')+' class="searchFields234">'+safeSelect('pay234','هتدفع إزاي؟',[['all','كل طرق الدفع'],['cash','نقدي'],['installments','تقسيط'],...(payment154==='terms'?[['terms','حسب شروط البرنامج']]:[])],payment154)+'<label>هتسافر من إمتى؟<input id="from234" type="date" value="'+esc(dateFrom)+'"></label><label>لحد إمتى؟<input id="to234" type="date" value="'+esc(dateTo)+'"></label>'+safeSelect('hotel234','عاوز فندق إيه في مكة؟',hotels('hotel'),hotel234)+safeSelect('madina234','عاوز فندق إيه في المدينة؟',hotels('madina'),madina234)+safeSelect('room234','نوع الغرفة',rooms.map((x,i)=>opt(i,x)),room)+safeSelect('basis234','الميزانية',[['person','للفرد'],['total','إجمالي المجموعة']],group?'total':'person')+'<label id="countLabel234">عدد البالغين<input id="count234" type="number" min="1" max="100" value="'+(group?.count??2)+'"></label><button type="submit" class="primary">شوف البرامج</button><button type="button" class="minor" id="oldFilters234">باقي أدوات البحث</button></section><p id="error234" role="status"></p><div class="searchHelp234"><button type="button" id="custom234">صمّم عمرتك</button><button type="button" id="advisor234">مستشار العمرة</button><button type="button" id="market234">مؤشر الأسعار</button></div>';
 w.prepend(form);placeDirect305(form,hero);
 const quick=quickMarkup352();form.after(quick);
 form.querySelectorAll('select').forEach(selectEnhance235);
 const val=id=>$(id).value;
 function fields(){ $('customLabel234').hidden=val('budget234')!=='custom';$('countLabel234').hidden=val('basis234')!=='total';}
 fields();form.addEventListener('change',fields);
 $('moreSearch234').addEventListener('click',()=>{expanded=!expanded;$('advanced234').hidden=!expanded;$('moreSearch234').setAttribute('aria-expanded',String(expanded))});
 $('oldFilters234').addEventListener('click',()=>go('filter'));
 function apply(){
  const b=val('budget234')==='custom'?val('customBudget234'):val('budget234'),r=Number(val('room234')),party=Number(val('count234')),basis=val('basis234'),start=val('from234'),end=val('to234');
  if(start&&end&&start>end){$('error234').textContent='راجع تاريخ السفر من وإلى';return false}
  if(b&&(!Number.isSafeInteger(+b)||+b<1||+b>50000000)){ $('error234').textContent='اكتب ميزانية صحيحة بالجنيه';return false }
  if(b&&basis==='total'&&(!Number.isSafeInteger(party)||party<1||party>100||!validRoom139(r,party))){$('error234').textContent='راجع عدد البالغين ونوع الغرفة';return false}
  homeReset109();q=val('query234').trim();region=val('gov234');durationMin=durationMax=val('duration234');airport=val('airport234');const season=val('season234');month234=/^m\d+$/.test(season)?season.slice(1):'';setSeasonPayment154(month234?'الكل':season,val('pay234'));dateFrom=start;dateTo=end;hotel234=val('hotel234');madina234=val('madina234');room=r;limit=b;group180=null;if(b&&basis==='total'){limit=String(Math.floor(Number(b)*100/party)/100);group180={count:party,total:b,room:r,limit}}shopPage110=1;
  $('error234').textContent='';$('queryError305').textContent='';return true;
 }
 function showSearch352(preserve=false){
  // Normal submit keeps its existing behavior. Marketing shortcuts retain
  // filters not represented in this compact form, including sorting.
  const prior=preserve?{area,searchCompany,sortMode,priceDuration119,resultCostFilter82,durationMin,durationMax}:null;
  if(!apply())return false;
  if(prior){area=prior.area;searchCompany=prior.searchCompany;sortMode=prior.sortMode;priceDuration119=prior.priceDuration119;resultCostFilter82=prior.resultCostFilter82;
   if(!val('duration234')&&prior.durationMin&&prior.durationMax&&prior.durationMin!==prior.durationMax){durationMin=prior.durationMin;durationMax=prior.durationMax}
  }
  go('home');requestAnimationFrame(()=>{document.getElementById('results')?.scrollIntoView({block:'start',behavior:'auto'});if(window.SafirControl81?.fresh()===true&&!filteredOffers100().length&&!document.querySelector('#results .other138 .safirCard235'))window.SafirLocalBell206?.empty()});return true
 }
 function revealAdvanced352(){if($('advanced234').hidden)$('moreSearch234').click()}
 function focusChoice352(id,advanced=false){
  if(advanced)revealAdvanced352();
  const button=$('searchToggle235-'+id);if(!button||!button.isConnected)return;
  const select=$(id);closeOptions235();button.scrollIntoView({block:'center',behavior:'instant'});button.focus({preventScroll:true});
  // The original popup intentionally closes on scrolling. Let the page settle
  // before opening it; do not reopen if the customer has moved elsewhere.
  requestAnimationFrame(()=>requestAnimationFrame(()=>{if(active==='home'&&button.isConnected&&select?.isConnected&&document.activeElement===button&&button.getAttribute('aria-expanded')!=='true')openOptions235(select,button)}))
 }
 function quickFilter352(id,value){
  closeOptions235();const select=$(id);if(!select||!Array.from(select.options).some(o=>o.value===value&&!o.disabled))return;
  select.value=value;select.dispatchEvent(new Event('change',{bubbles:true}));showSearch352(true)
 }
 quick.addEventListener('click',e=>{
  const button=e.target.closest('button[data-quick352]');if(!button||!quick.contains(button))return;
  switch(button.dataset.quick352){
   case 'budget':focusChoice352('budget234');break;
   case 'airport':focusChoice352('airport234');break;
   case 'ramadan':quickFilter352('season234','رمضان');break;
   case 'hotel':focusChoice352('hotel234',true);break;
   case 'installments':quickFilter352('pay234','installments');break;
   case 'family':revealAdvanced352();if(val('basis234')==='total'){const field=$('count234');field.scrollIntoView({block:'center',behavior:'auto'});field.focus({preventScroll:true})}else focusChoice352('basis234',true);break;
  }
 });
 function exactNumber269(){
  const raw=val('query234').trim(),ascii=raw.replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776));
  if(!/^(?:رقم(?:\s+البرنامج)?\s*:?\s*)?[1-9][0-9]{2,8}$/.test(ascii))return false;
  const id=window.SafirProgramNumber206?.resolve(raw);
  if(!id){$('queryError305').textContent='ملقيناش برنامج بالرقم ده';return true}
  if(!activeBooking112(id)){$('queryError305').textContent=window.SafirControl81?.fresh()===false?'بنراجع البرنامج، جرّب تاني بعد التحميل':'البرنامج ده مش متاح دلوقتي';return true}
  $('queryError305').textContent='';$('error234').textContent='';
  if(typeof window.SafirCardOpen235==='function')window.SafirCardOpen235(id,0);else go('details',id);
  return true;
 }
 form.addEventListener('submit',e=>{e.preventDefault();if(exactNumber269())return;showSearch352()});
 $('advisor234').addEventListener('click',()=>advisor117.start());
 $('market234').addEventListener('click',()=>go('market117Page'));
 $('custom234').addEventListener('click',()=>{if(apply())window.SafirRequest66?.startSearch234?.()});
}
// Build the direct field in the same render before scroll restoration or another
// card action; avoid a frame where the old search layout moves click targets.
const previousRender305=window.render;
if(typeof previousRender305==='function')window.render=function(){const result=previousRender305.apply(this,arguments);attach();return result};
document.addEventListener('safir-first-layout257',attach,{once:true});
let rq=false;function queue(){if(rq)return;rq=true;requestAnimationFrame(()=>{rq=false;if(popup235&&!popup235.button.isConnected)closeOptions235();attach()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{new MutationObserver(queue).observe(document.body,{childList:true,subtree:true});queue()},{once:true});else{new MutationObserver(queue).observe(document.body,{childList:true,subtree:true});queue()}
})();

