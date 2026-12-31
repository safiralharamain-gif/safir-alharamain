(() => {
'use strict';
const months=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const seasons=['الكل','رجب','شعبان','رمضان','العشر الأواخر','شوال'];
const opt=(value,label)=>[String(value),label??String(value)];
function safeSelect(id,label,items,value=''){return '<label>'+esc(label)+'<select id="'+id+'">'+items.map(([v,t])=>'<option value="'+esc(v)+'" '+(v===String(value)?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label>'}
function hotels(city){const m=new Map();for(const o of data())for(const h of (window.HotelSearch135?.records(o)||[]))if(h.city===city&&!h.group&&h.label&&h.identity)m.set(h.identity,h.label);return [['','كل الفنادق'],...[...m].sort((a,b)=>a[1].localeCompare(b[1],'ar'))]}
function seasonOptions(){return [['الكل','أي وقت'],...[8,9,10,11,12,1,2,3,4,5,6,7].map(m=>['m'+m,months[m-1]]),...seasons.slice(1).map(x=>[x,x])]}
let expanded=false;
function attach(){
 if(typeof active==='undefined'||active!=='home'||document.getElementById('portalBootR27')||window.safirStatus60?.().mode==='closed')return;
 const w=document.querySelector('#page>.webSearchWrapR2'),hero=$('v1Opening');if(!w||!hero)return;
 if(hero.nextElementSibling!==w)hero.after(w);
 for(const child of w.querySelectorAll(':scope > .homeValue174,:scope > .shopSearch110,:scope > .r25-airport,:scope > .r66Needs,:scope > #homeCustom228')) child.style.setProperty('display','none','important');
 if(w.querySelector('#search234'))return;
 w.classList.add('searchReady234');
 const form=document.createElement('form');form.id='search234';
 const group=currentGroup180(),budget=group?.total??limit;
 form.innerHTML='<h2>دوّر على البرنامج بتاعك</h2><div class="searchFields234">'+safeSelect('gov234','شركة السياحة منين؟',[['','كل المحافظات'],...govs.map(x=>opt(x))],region)+safeSelect('duration234','مدة الرحلة كام يوم؟',[['','أي مدة'],...Array.from({length:31},(_,i)=>opt(i+5,(i+5)+((i+5)<=10?' أيام':' يوم')))],durationMin&&durationMin===durationMax?durationMin:'')+safeSelect('airport234','هتسافر من مطار إيه؟',[['','أي مطار'],['القاهرة','القاهرة'],['برج العرب','برج العرب (إسكندرية)'],['سفنكس','سفنكس'],['مطارات أخرى','مطار تاني'],...(airport&&['أكثر من مطار','المطار يحتاج تحقق'].includes(airport)?[[airport,airport]]:[])],airportChoice77(airport))+safeSelect('season234','هتسافر إمتى؟',seasonOptions(),month234?'m'+month234:chip)+'<label>على حسب الفلوس اللي معايا<select id="budget234"><option value="">أي سعر</option>'+[30000,40000,50000,60000,70000,80000,90000,100000].map(n=>'<option value="'+n+'" '+(String(n)===String(budget)?'selected':'')+'>أقل من '+n/1000+' ألف جنيه</option>').join('')+'<option value="custom" '+(budget&&!([30000,40000,50000,60000,70000,80000,90000,100000].includes(Number(budget)))?'selected':'')+'>مبلغ تاني</option></select></label><label id="customLabel234" hidden>المبلغ بالجنيه<input type="number" id="customBudget234" min="1" max="50000000" inputmode="numeric" value="'+esc(budget)+'"></label></div><div class="searchButtons234"><button type="submit" class="primary">شوف البرامج</button><button id="moreSearch234" type="button" class="minor" aria-expanded="'+expanded+'" aria-controls="advanced234">بحث أوسع⌄</button></div><section id="advanced234" '+(expanded?'':'hidden')+' class="searchFields234">'+safeSelect('pay234','طريقة السداد',[['all','جميع طرق السداد'],['cash','نقدي'],['installments','تقسيط'],...(payment154==='terms'?[['terms','حسب شروط البرنامج']]:[])],payment154)+'<label>السفر من<input id="from234" type="date" value="'+esc(dateFrom)+'"></label><label>السفر لحد<input id="to234" type="date" value="'+esc(dateTo)+'"></label>'+safeSelect('hotel234','فندق مكة',hotels('hotel'),hotel234)+safeSelect('madina234','فندق المدينة',hotels('madina'),madina234)+safeSelect('room234','نوع الغرفة',rooms.map((x,i)=>opt(i,x)),room)+safeSelect('basis234','الميزانية',[['person','للفرد'],['total','إجمالي المجموعة']],group?'total':'person')+'<label id="countLabel234">عدد البالغين<input id="count234" type="number" min="1" max="100" value="'+(group?.count??2)+'"></label><label>اسم برنامج أو فندق أو شركة<input id="query234" type="search" value="'+esc(q)+'" placeholder="اكتب الاسم"></label><button type="submit" class="primary">شوف البرامج</button><button type="button" class="minor" id="oldFilters234">باقي أدوات البحث</button></section><p id="error234" role="status"></p><div class="searchHelp234"><button type="button" id="advisor234">محتار تختار؟ <b>ساعدني أختار ←</b></button><button type="button" id="custom234">مش لاقي اللي يناسبك؟ <b>صمّم عمرتك بنفسك ←</b></button></div>';
 w.prepend(form);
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
  $('error234').textContent='';return true;
 }
 form.addEventListener('submit',e=>{e.preventDefault();if(apply()){go('home');requestAnimationFrame(()=>document.getElementById('results')?.scrollIntoView({block:'start',behavior:'auto'}))}});
 $('advisor234').addEventListener('click',()=>advisor117.start());
 $('custom234').addEventListener('click',()=>{if(apply())window.SafirRequest66?.startSearch234?.()});
}
let rq=false;function queue(){if(rq)return;rq=true;requestAnimationFrame(()=>{rq=false;attach()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{new MutationObserver(queue).observe(document.body,{childList:true,subtree:true});queue()},{once:true});else{new MutationObserver(queue).observe(document.body,{childList:true,subtree:true});queue()}
})();

