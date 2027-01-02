/* Safir public startup pack: exact ordered sources. Regenerate via tools/build-safir-packs251.py. */

;/* request66.js */
/* R66: improve the existing custom enquiry route and empty results. No auto
   message, no public intake, and no new customer-record schema. */
(()=>{'use strict';
const D=document,E=(tag,cls,t)=>{const e=D.createElement(tag);if(cls)e.className=cls;if(t!==undefined)e.textContent=t;return e};
const seasons=['رجب','شعبان','رمضان','العشر الأواخر','شوال','الحج','أخرى'],rooms66=['غير محدد','رباعي','ثلاثي','ثنائي','خماسي أو أكثر'],airports242=['غير محدد','القاهرة','برج العرب','سفنكس','مطار تاني'];
const airportChoice242=v=>/برج|إسكندر|اسكندر|HBE/i.test(v||'')?'برج العرب':/سفنكس|SPX/i.test(v||'')?'سفنكس':/القاهر|CAI/i.test(v||'')?'القاهرة':v&&v!=='غير محدد'?'مطار تاني':'غير محدد';
const clean=(v,max=120)=>String(v??'').trim().slice(0,max),sel=(items,value)=>items.map(x=>'<option value="'+esc(x)+'" '+(x===value?'selected':'')+'>'+esc(x)+'</option>').join('');
let context=null,returnView='';
// Only the direct home request keeps a draft in this page's memory; no URL, storage or account writes.
let homeDraft=null,homeEntry={season:'أخرى',adults:'1',open:false},homeReturn=null;
const fmtMonth=m=>new Intl.DateTimeFormat('ar-EG',{year:'numeric',month:'long',timeZone:'UTC'}).format(new Date(m+'-01T00:00:00Z'));
const monthOf=(from,to)=>{if(!/^\d{4}-\d{2}-01$/.test(from)||!to)return '';const m=from.slice(0,7),[y,v]=m.split('-').map(Number);return to===m+'-'+String(new Date(Date.UTC(y,v,0)).getUTCDate())?m:''};
function dateLabel(c){const m=monthOf(c.from,c.to);return m?fmtMonth(m):c.from&&c.from===c.to?c.from:[c.from,c.to].filter(Boolean).join(' إلى ')}
function seasonOf(s){return seasons.includes(s)?s:'أخرى'}
function invalid(id,msg){const el=D.getElementById(id);if(!el)return false;let p=el.parentElement.querySelector('.reqError82');if(!p){p=E('small','reqError82');p.setAttribute('role','alert');p.style.color='#a32132';el.after(p)}p.textContent=msg;el.setAttribute('aria-invalid','true');el.scrollIntoView({block:'center'});el.focus({preventScroll:true});return false}
D.addEventListener('input',e=>{if(e.target.getAttribute?.('aria-invalid')==='true'&&e.target.parentElement.querySelector('.reqError82')){e.target.removeAttribute('aria-invalid');e.target.parentElement.querySelector('.reqError82')?.remove()}},true);
const oldGo=window.go,oldBack=window.goBack;
function keepHomeDraft(){if(!context?.homeRequest||!D.getElementById('request66Form'))return;const v=id=>D.getElementById(id)?.value??'';homeDraft={airport:v('reqAirport242'),season:v('reqSeason66'),adults:v('reqAdults66'),room:v('stay'),kids:v('reqKids66'),babies:v('reqBabies66'),basis:v('reqBasis82'),budget:v('budget'),when:v('when'),notes:v('notes')};homeEntry.season=seasons.includes(homeDraft.season)?homeDraft.season:'أخرى';homeEntry.adults=homeDraft.adults;homeEntry.open=true}
window.go=function(t,id){if(t!=='custom'){keepHomeDraft();context=null;returnView=''}else if(active!=='custom'&&!context){returnView=active}return oldGo.apply(this,arguments)};
function restoreHomeEntry(r){if(!r)return;requestAnimationFrame(()=>{const host=D.getElementById('homeCustom228');if(!host)return;host.open=true;window.scrollTo(0,r.y);const vp=D.getElementById('viewport');if(vp)vp.scrollTop=r.v;host.querySelector('summary')?.focus({preventScroll:true})})}
window.goBack=function(){if(active==='custom'&&returnView&&!booking112){const t=returnView,r=context?.homeRequest?homeReturn:null;keepHomeDraft();context=null;returnView='';window.go(t);restoreHomeEntry(r);return true}return oldBack.apply(this,arguments)};
function transfer(c){context=c;returnView=active;go('custom')}
function homeStart(e){e.preventDefault();const form=e.currentTarget,season=form.elements.homeSeason228.value,adults=Number(form.elements.homeAdults228.value);if(!seasons.includes(season)||!Number.isSafeInteger(adults)||adults<1||adults>100||form.elements.homeAdults228.validity.badInput){invalid('homeAdults228','اختار عدد بالغين صحيح من ١ إلى ١٠٠.');return}
 homeEntry={season,adults:String(adults),open:true};homeReturn={y:window.scrollY,v:D.getElementById('viewport')?.scrollTop||0};
 const d=homeDraft||{};transfer({season,adults,kids:d.kids??0,babies:d.babies??0,room:d.room||'غير محدد',basis:d.basis||'total',budget:d.budget??'',when:d.when||'',airport:d.airport||'',homeRequest:true,requestDraft:d});
 requestAnimationFrame(()=>D.getElementById('reqSeason66')?.focus({preventScroll:true}))
}
function attachHomeEntry(){if(D.body.dataset.view!=='home'||window.safirStatus60?.().mode==='closed')return;const wrap=D.querySelector('.webSearchWrapR2');if(!wrap||wrap.querySelector('#homeCustom228'))return;
 const el=E('details','homeCustom228');el.id='homeCustom228';el.open=homeEntry.open;el.innerHTML='<summary><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 5h16v14H4zM4 9h16m-12 5h8M8 3v4m8-4v4"/></svg> مش لاقي اللي يناسبك؟ صمّم العمرة بنفسك</summary><p>قول لنا إمتى وكم مسافر. نساعدك تختار مجانًا، من غير تسجيل إجباري أو حجز مؤكد.</p><form novalidate><label>الموسم المفضل<select id="homeSeason228" name="homeSeason228">'+sel(seasons,homeEntry.season)+'</select></label><label>عدد البالغين<input id="homeAdults228" name="homeAdults228" type="number" min="1" max="100" step="1" inputmode="numeric" required value="'+esc(homeEntry.adults)+'"></label><button type="submit" class="primary">كمّل طلبك</button></form><button type="button" class="homeCustomReset228"'+(homeDraft?'':' hidden')+'>ابدأ طلب جديد</button>';
 const form=el.querySelector('form');form.addEventListener('submit',homeStart);form.addEventListener('input',()=>{homeEntry.season=form.elements.homeSeason228.value;homeEntry.adults=form.elements.homeAdults228.value});el.addEventListener('toggle',()=>{if(el.isConnected)homeEntry.open=el.open});el.querySelector('.homeCustomReset228').addEventListener('click',()=>{homeDraft=null;homeEntry={season:'أخرى',adults:'1',open:true};form.elements.homeSeason228.value='أخرى';form.elements.homeAdults228.value='1';el.querySelector('.homeCustomReset228').hidden=true;form.elements.homeSeason228.focus()});wrap.append(el)
}
function startMatch(){if(!matchSubmitted)return;transfer({season:seasonOf(matchPrefs.season),payment:paymentValue154(matchPrefs.payment),room:rooms[matchPrefs.room],adults:matchPrefs.count,kids:0,babies:0,budget:matchPrefs.budget,basis:matchPrefs.basis,airport:matchPrefs.airport,region:matchPrefs.gov})}
function startAdvisor(p){transfer({season:seasonOf(p.season),room:rooms[p.room],adults:p.adults,kids:p.kids,babies:p.babies,budget:p.budget,basis:p.basis,airport:p.airport==='borg'?'برج العرب':p.airport==='cairo'?'القاهرة':'',from:p.from,to:p.to,min:p.duration||'',max:p.duration||'',chip:p.install?'تقسيط':'',mobility:p.mobility,advisor:true,advisorContext:[['فرد','أسرة','أصدقاء','مجموعة'].includes(p.party)&&'نوع المجموعة: '+p.party,p.hotel&&'الفندق المطلوب: '+p.hotel,p.company&&'الشركة المطلوبة: '+p.company,p.destination&&'المدينة المطلوبة: '+p.destination,p.airport&&'مرونة المطار: '+(p.airportMode==='preferred'?'مفضل والبدائل منفصلة':'شرط أساسي'),(p.from||p.to)&&'مرونة الموعد: '+(p.dateMode==='preferred'?'فترة مفضلة والبدائل منفصلة':'شرط أساسي'),p.priorityLabel&&'الأولوية: '+p.priorityLabel,p.ageContext&&'أعمار وقت السفر: '+p.ageContext].filter(Boolean).join('\n')})}

function capture(){return{q:clean(q),season:seasonOf(chip),chip:clean(chip),payment:payment154,room:rooms66.includes(rooms[room])?rooms[room]:'غير محدد',airport:clean(airport),area:clean(area),region:clean(region),from:clean(dateFrom),to:clean(dateTo),min:clean(durationMin||((sortMode==='price'||sortMode==='dayPrice')?priceDuration119:'')),max:clean(durationMax||((sortMode==='price'||sortMode==='dayPrice')?priceDuration119:'')),budget:clean(currentGroup180()?.total??limit),basis:currentGroup180()?'total':'person',sort:sortMode,adults:currentGroup180()?.count??null,kids:0,babies:0,company:clean(searchCompany)}}
function notes(c){return [c.payment&&c.payment!=='all'?'طريقة السداد: '+paymentLabels154[paymentValue154(c.payment)]:'',c.q&&'بحثت عن: '+c.q,c.chip&&c.chip!=='الكل'&&c.chip!==c.season?'نوع البرنامج: '+c.chip:'',c.airport&&airportChoice242(c.airport)==='مطار تاني'&&'مطار مذكور في البحث: '+c.airport,c.area&&'المنطقة: '+c.area,c.region&&'محافظة الشركة: '+c.region,'',(c.min||c.max)&&'المدة: '+[c.min,c.max].filter(Boolean).join(' إلى ')+' يوم',c.mobility&&'أحتاج تأكيد تجهيزات الإتاحة وسهولة الحركة',c.advisorContext,c.company&&'الشركة: '+(data().find(o=>groupKey(companyName(o))===c.company)?.company||c.company),c.sort&&c.sort!=='default'&&'طريقة البحث: '+({price:'الأقل سعرًا لنفس المدة',dayPrice:'الأقل في اليوم لنفس المدة',date:'أقرب سفر',latest60:'آخر تحديث',days:'أقصر مدة'}[c.sort]||c.sort)].filter(Boolean).join('\n')}
function start(){const c=capture();c.advisorContext=[month234&&'شهر السفر: '+new Intl.DateTimeFormat('ar-EG',{month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(2027,Number(month234)-1,1))),hotel234&&'فندق مكة: '+hotel234.split(':').slice(1).join(':'),madina234&&'فندق المدينة: '+madina234.split(':').slice(1).join(':')].filter(Boolean).join('\n');transfer(c)}
function startLive(){if(active!=='liveResults82'||!liveResultsState82)return;const f=validFilter82(liveResultsState82);if(!f)return;transfer({q:f.q,season:seasonOf(f.season),chip:f.season,payment:f.payment,room:rooms[f.room],airport:f.airport,area:f.area,region:f.region,from:f.from,to:f.to,min:f.min||(['price','dayPrice'].includes(f.sort)?String(f.priceDays):''),max:f.max||(['price','dayPrice'].includes(f.sort)?String(f.priceDays):''),budget:f.budget,basis:'person',sort:f.sort,adults:null,kids:0,babies:0,company:f.company})}
function attach(){
 attachHomeEntry();
 const results=D.getElementById('results');if(!results||D.body.dataset.view!=='home'||window.safirStatus60?.().mode==='closed')return;
 const empty=results.querySelector('.card.empty');if(!empty||empty.querySelector('#request66Empty'))return;
 const box=E('div','request66-empty');box.id='request66Empty';
 box.append(E('strong','','مش لاقي رحلتك؟ ولا يهمك ❤️'),E('p','','قول لنا اللي بتدور عليه، وهنساعدك تلاقي أنسب بديل مجانًا. هنحتفظ باختيارات البحث في طلبك.'));
 const b=E('button','primary full','اطلب رحلة تناسبني');b.type='button';b.addEventListener('click',start);box.append(b);empty.prepend(box)
}
const origShow=window.showResults;if(typeof origShow==='function')window.showResults=function(){const out=origShow.apply(this,arguments);attach();return out};
const origCustom=window.custom;
window.custom=function(){
 const o=context||returnView!=='details'?null:data().find(x=>x.id===detail),c=context||{season:'أخرى',room:rooms[room],q:'',chip:'',airport:'',area:'',region:'',from:'',to:'',min:'',max:'',maxPerson:'',company:''};
 if(o){c.season=seasons.includes(o.season)?o.season:'أخرى';c.room=rooms[room];c.airport=o.airport||''}
 const prefill=c.homeRequest?(c.requestDraft?.notes||''):[notes(c),o&&('البرنامج المرغوب: '+o.title+'\nالفندق: '+(o.hotel||'غير معلن')+'\nالشركة: '+companyName(o)+'\nكود البرنامج: '+o.id)].filter(Boolean).join('\n');
 const date=c.homeRequest?c.when||'':o?.period||dateLabel(c);
 return head('عمرتك على مزاجك')+'<section class="card request66"><p class="request66-intro">قولنا نفسك تسافر إزاي، وفريق سفير يدورلك على الاختيارات المناسبة مجانًا.</p><form id="request66Form" novalidate onsubmit="window.SafirRequest66.whatsapp(event)"><div class="request66-pair"><label>الموسم<select id="reqSeason66">'+sel(seasons,c.season)+'</select></label><label>موعد السفر (اختياري)<input id="when" value="'+esc(date)+'" maxlength="100" placeholder="مثلاً أول شعبان"></label></div><div class="request66-pair"><label>عدد البالغين<input type="number" min="1" max="100" step="1" id="reqAdults66" value="'+(context&&c.adults===null?'':Math.max(1,Math.min(100,Number.isInteger(c.adults)?c.adults:context?1:Number.isInteger(persons)?persons:1)))+'" required></label><label>نوع الغرفة<select id="stay">'+sel(rooms66,c.room)+'</select></label></div><div class="request66-pair"><label>أطفال (اختياري)<input type="number" id="reqKids66" min="0" max="99" step="1" value="'+(c.homeRequest?esc(c.kids):Math.max(0,Math.min(99,Number.isInteger(c.kids)?c.kids:context?0:Number.isInteger(kids)?kids:0)))+'"></label><label>رضّع (اختياري)<input type="number" id="reqBabies66" min="0" max="99" step="1" value="'+(c.homeRequest?esc(c.babies):Math.max(0,Math.min(99,Number.isInteger(c.babies)?c.babies:context?0:Number.isInteger(babies)?babies:0)))+'"></label></div><label>هتسافر من مطار إيه؟<select id="reqAirport242">'+sel(airports242,airportChoice242(c.airport))+'</select></label><label>نوع الميزانية<select id="reqBasis82"><option value="total" '+(c.basis!=='person'?'selected':'')+'>إجمالي المجموعة</option><option value="person" '+(c.basis==='person'?'selected':'')+'>للبالغ الواحد</option></select></label><label>الميزانية بالجنيه (اختياري)<input id="budget" type="number" min="1" max="100000000" step="1" inputmode="numeric" value="'+esc(c.budget??'')+'" placeholder="مثلاً ١٠٠ ألف"></label><label>تفاصيل تساعدنا نختار ليك<textarea id="notes" maxlength="'+(c.advisor?2400:550)+'" placeholder="المطار، التقسيط، الفندق، أعمار الأطفال…">'+esc(prefill.slice(0,c.advisor?2400:550))+'</textarea></label>'+((context&&c.from&&c.season!=='أخرى')?'<p class="notice">اخترت الموسم '+esc(c.season)+' والموعد '+esc(dateLabel(c))+'. ممكن تكون الاختيارات مش متوافقة؛ راجعها أو عدّلها قبل الطلب.</p>':'')+'<div class="requestSummary242" aria-label="ملخص طلبك"><h3>طلبك في سطور</h3><ul><li>عدد المسافرين: <b data-request-summary242="party">—</b></li><li>الفلوس اللي معاك: <b data-request-summary242="budget">—</b></li><li>مطار السفر: <b data-request-summary242="airport">—</b></li></ul></div><p class="sub">طلبك هيروح لفريق سفير أولًا بعد ما تراجع رسالة واتساب وتبعتها بنفسك. مش حجز مؤكد.</p><button class="primary full">خلّي سفير يدورلك</button></form><details class="request66-account"><summary>أو احفظ طلبًا في حسابك على سفير</summary><p class="sub">هنحفظ الموسم وعدد المسافرين والتسكين والميزانية فقط، من غير الملاحظات أو رقم الهاتف. الاستفسار ينتظر مراجعة فريق سفير؛ مفيش حجز مؤكد أو إرسال تلقائي لإدارة الحجز.</p><label class="request66-consent"><input type="checkbox" id="reqConsent66"> موافق إن فريق سفير يراجع طلب العمرة ده.</label><button type="button" class="full" id="reqSave66" onclick="window.SafirRequest66.account()">احفظ الاستفسار في حسابي</button><p id="reqStatus66" role="status"></p><a href="https://safir-accounts.web.app/?mode=customer">افتح حسابك لمتابعة طلباتك</a></details></section>'
};
function readForm(){
 const val=k=>D.getElementById(k)?.value||'',adults=Number(val('reqAdults66')),children=Number(val('reqKids66')),infants=Number(val('reqBabies66')),budget=val('budget')===''?0:Number(val('budget')),season=val('reqSeason66'),stay=val('stay');
 for(const [id,n,min,max] of [['reqAdults66',adults,1,100],['reqKids66',children,0,99],['reqBabies66',infants,0,99],['budget',budget,val('budget')===''?0:1,1e8]])if(!Number.isSafeInteger(n)||n<min||n>max||D.getElementById(id).validity.badInput){invalid(id,id==='budget'?'اكتب ميزانية صحيحة بالجنيه من غير كسور، أو سيبها فاضية.':'اكتب عدد صحيح للمسافرين في الحدود المسموحة.');return null}if(adults+children+infants>100){invalid('reqAdults66','مجموع المسافرين لازم يكون ١٠٠ أو أقل.');return null}if(!seasons.includes(season)||!rooms66.includes(stay))return null;
 return {airport:airports242.includes(val('reqAirport242'))?val('reqAirport242'):'غير محدد',basis:val('reqBasis82'),adults,children,infants,partySize:adults+children+infants,budget,season,room:stay,when:clean(val('when'),100),notes:clean(val('notes'),context?.advisor?2400:550)}
}
window.SafirRequest66={startSearch234:start,startMatch,startAdvisor,startLive,invalid,
 whatsapp(e){e?.preventDefault();const r=readForm();if(!r)return notice('راجع عدد المسافرين والميزانية (من ١ إلى ١٠٠ مسافر).');const msg=['السلام عليكم، محتاج مساعدة سفير الحرمين في اختيار رحلة عمرة.','الموسم: '+r.season,r.when&&'الموعد المفضل: '+r.when,r.airport!=='غير محدد'&&'مطار السفر: '+r.airport,'عدد المسافرين: '+r.adults+' بالغ'+(r.children?'، '+r.children+' طفل':'')+(r.infants?'، '+r.infants+' رضيع':''),'نوع التسكين: '+r.room,r.budget?(r.basis==='person'?'ميزانية البالغ الواحد: ':'ميزانية المجموعة: ')+r.budget.toLocaleString('ar-EG')+' جنيه':'',r.notes&&'التفاصيل: '+r.notes,'من فضلكم ساعدوني أتأكد من البرنامج المناسب وتوفره وسعره.'].filter(Boolean).join('\n');openBooking112('',msg)},
 async account(){const r=readForm(),out=D.getElementById('reqStatus66'),b=D.getElementById('reqSave66');if(!r){out.textContent='راجع عدد المسافرين والميزانية.';return}if(r.season==='العشر الأواخر'){out.textContent='الحساب لا يدعم حفظ موسم العشر الأواخر بالتحديد حاليًا؛ جهّز استفسار واتساب حتى نحافظ على اختيارك.';return}if(r.basis==='person'&&r.budget){out.textContent='حسابك يحفظ ميزانية المجموعة فقط. اختار إجمالي المجموعة أو جهّز استفسار واتساب بنفس ميزانية الفرد.';return}if(r.partySize>20){out.textContent='للأعداد الأكبر من ٢٠ مسافر، جهّز استفسار واتساب للفريق مباشرة.';return}if(!D.getElementById('reqConsent66')?.checked){out.textContent='فعّل الموافقة لو حابب تحفظ الطلب في حسابك.';return}
  const a=window.SafirAccountRequest66;if(!a?.available()){out.textContent='سجّل دخولك من فوق على الموقع، أو افتح بوابة الحساب في المتصفح. طلبك لسه ما اتحفظش.';return}
  b.disabled=true;out.textContent='بنحفظ طلبك في حسابك…';try{const res=await a.submit({season:r.season,partySize:r.partySize,room:r.room,budget:r.budget,consentSafir:true});out.textContent=res==='saved'?'طلبك اتحفظ في حسابك ✓ تقدر تتابعه من بوابة الحساب.':res==='active'?'عندك طلب حالي بالفعل. تابعه أو اسحبه أولًا من بوابة الحساب؛ ما استبدلناهوش.':'ما قدرناش نأكد حفظ الطلب. جرّب تاني.'}catch{out.textContent='ما قدرناش نأكد حفظ الطلب. جرّب تاني.'}finally{b.disabled=false}}
};
function updateRequestSummary242(){const form=D.getElementById('request66Form');if(!form)return;const v=id=>D.getElementById(id)?.value||'',n=['reqAdults66','reqKids66','reqBabies66'].map(k=>Number(v(k)));const p=n.every(Number.isSafeInteger)&&n[0]>=1&&n[1]>=0&&n[2]>=0&&n.reduce((a,b)=>a+b,0)<=100?n.reduce((a,b)=>a+b,0):null;const money=Number(v('budget')),airport=v('reqAirport242');for(const [key,t] of [['party',p===null?'راجع العدد':p.toLocaleString('ar-EG')],['budget',Number.isSafeInteger(money)&&money>0&&money<=1e8?money.toLocaleString('ar-EG')+' ج · '+(v('reqBasis82')==='person'?'للبالغ الواحد':'للمجموعة'):'لسه مش محددة'],['airport',airports242.includes(airport)?airport:'غير محدد']]){const e=form.querySelector('[data-request-summary242="'+key+'"]');if(e&&e.textContent!==t)e.textContent=t}}
D.addEventListener('input',e=>{if(e.target.closest?.('#request66Form'))updateRequestSummary242()});D.addEventListener('change',e=>{if(e.target.closest?.('#request66Form'))updateRequestSummary242()});const ob242=new MutationObserver(()=>updateRequestSummary242());ob242.observe(D.body,{childList:true,subtree:true});attach();updateRequestSummary242();
})();

;

;/* compare71.js */
/* R71: explicit, local-only comparison share preview. No network uploads or private UI capture. */
(()=>{
'use strict';
let modal=null,urls=[],files=[],nativeImages44=[],state=null,sequence=0,focus=null,watch=null,timer=0;
const clean=x=>safePublicText100(String(x??''));
// Date and duration are independent facts. Never treat a period label containing
// duration or a Ramadan range as a different confirmed departure date.
const compareISO166=v=>typeof v==='string'&&/^20\d{2}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v+'T00:00:00Z'))&&new Date(v+'T00:00:00Z').toISOString().slice(0,10)===v?v:'';
function compareDates166(o){
 const d=DurationPrice119.dates(o);return {start:d.start,end:d.end};
}
window.compareDates166=compareDates166;
window.compare71Date=o=>share69Date(compareDates166(o).start)||'';
window.compareReturn166=o=>share69Date(compareDates166(o).end)||'';
window.comparePeriod166=o=>!compareDates166(o).start?clean(durationCopy122(o?.period||'')):'';

const native=()=>typeof SAFIR_LIVE42!=='undefined'&&SAFIR_LIVE42;const nativePhoto44=()=>!!window.SafirNativePhoto44?.enabled;
function node(tag,text,cls){const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n}
function btn71(label,action,cls){const b=node('button',label,cls);b.type='button';b.addEventListener('click',action);return b}
function exportFields203(rows,fields,r){return fields.filter(([label])=>label!=='تنبيه السعر والفندق').map(([label,values])=>[label.replace(/\s*\(الموعد يحتاج تأكيدًا\)/g,''),values.map(v=>publicShareKnown203(clean(v)))]).concat([['أساس السعر المعلن',rows.map(o=>o.prices?.[r]>0?publicSharePriceHint203(o):'')]]).filter(([,v])=>v.some(Boolean))}
function caption(rows,r,url,diffs,fields,compact=false){
 const n=Number(new URL(url).searchParams.get('adults')),adults=Number.isInteger(n)&&n>=1&&n<=50?n:[4,3,2][r];const lines=['🕋 مقارنة برامج العمرة | سفير الحرمين','✨ التسكين: '+roomPriceLabel114(r).replace('سعر الفرد في ','')+' · '+programsLabel122(rows.length)+' · '+adultsLabel122(adults),trip72Occupancy114({r,a:adults}),''];
 rows.slice(0,8).forEach((o,i)=>{
  if(diffs||compact){lines.push((i+1)+') '+clean(companyName(o))+' · '+clean(window.SafirMarketingName338?.label(o,durationCopy122(o.title))||durationCopy122(o.title)));for(const [label,values] of fields)if(label!=='تنبيه السعر والفندق'&&label!=='التسكين وعدد البالغين'){const v=publicShareKnown203(clean(values[i]));if(v)lines.push(clean(label)+': '+v)};if(!fields.length)lines.push('لا توجد تفاصيل مختلفة بين القيم المعلنة.');lines.push('');return}
  const date=compare71Date(o),end=compareReturn166(o),days=DurationPrice119.duration(o),period=comparePeriod166(o);
  lines.push((i+1)+') '+[publicShareKnown203(companyName(o)),clean(window.SafirMarketingName338?.label(o,durationCopy122(o.title))||durationCopy122(o.title))].filter(Boolean).join(' · '));if(date)lines.push('موعد السفر: '+date);if(end)lines.push('موعد العودة: '+end);if(days)lines.push('مدة الرحلة: '+daysLabel122(days));
  if(publicShareKnown203(period))lines.push('الفترة المعلنة: '+period);
  const hotels=[publicShareKnown203(o.hotel)?'مكة: '+publicShareKnown203(o.hotel):'',publicShareKnown203(o.madina)?'المدينة: '+publicShareKnown203(o.madina):''].filter(Boolean);if(hotels.length)lines.push(hotels.join(' | '));const air=[publicShareKnown203(o.airport),publicShareKnown203(o.flight)].filter(Boolean);if(air.length)lines.push(air.join(' · '));if(o.prices?.[r]>0)lines.push(roomPriceLabel114(r)+' حسب الإعلان: '+priceDisplay106(o,r));
  if(validRoom139(r,adults)&&DurationPrice119.currency(o)==='EGP'&&Number.isFinite(o.prices?.[r])&&o.prices[r]>0)lines.push('إجمالي أسعار البالغين المعلنة: '+(startPrice95(o)?'يبدأ من ':'')+fmt(o.prices[r]*adults));
  if(o.installments===true)lines.push('تقسيط معلن');
  lines.push('');
 });
 const warnings=new Map();rows.forEach((o,i)=>{const w=o.prices?.[r]>0?publicSharePriceHint203(o):'';if(w){const a=warnings.get(w)||[];a.push(i+1);warnings.set(w,a)}});for(const [w,ids] of warnings)lines.push((ids.length===rows.length?'أساس الأسعار':'البرامج '+ids.join('، '))+': '+w);if(warnings.size)lines.push('');
 if(rows.length>8)lines.push('وباقي '+(rows.length-8)+' برنامج في صورة الجدول والرابط.','');
 lines.push(!validRoom139(r,adults)?'الأسعار للفرد فقط.':'الإجمالي المعلن للبالغين فقط.','التفاصيل الكاملة لكل برنامج في الرابط.', '',(window.SafirBusinessContacts168?.list||[]).map(c=>c.phone).reduce((a,n,i)=>(a+(i===0?'':i===4?'\n':'  |  ')+n),''),'','📲 افتح نفس المقارنة'+(diffs?' (الاختلافات فقط)':'')+':','',url);
 return lines.join('\n')
}
function valid(){if(!state||window.SafirControl81?.fresh()!==true||window.safirRevisionPending50?.())return false;try{if(state.selection&&state.selection()!==state.selectionKey)return false;const current=new Map(data().map(o=>[o.id,o]));return state.rows.every(o=>{const now=current.get(o.id);return now&&snapshot115(now)===state.snapshots.get(o.id)})}catch(_){return false}}
function stopWatcher(){watch?.disconnect();watch=null;clearInterval(timer);timer=0}
function invalidatePreview(){if(!modal||!state)return;sequence++;stopWatcher();urls.forEach(x=>URL.revokeObjectURL(x));urls=[];files=[];nativeImages44=[];state=null;modal.querySelector('.compare71Images')?.replaceChildren();const ta=modal.querySelector('textarea');if(ta){ta.value='';ta.closest('details')?.remove()}modal.querySelectorAll('.compare71Actions button,.compare71Mode128 button').forEach(b=>b.disabled=true);modal.querySelector('.compare71Status').textContent='المقارنة اتغيرت أو برنامج لم يعد متاحًا. اقفلها وافتح المقارنة الحالية من جديد.';}
function currentPreview(){if(valid())return true;invalidatePreview();return false}
function watchPreview(){const page=document.getElementById('page');if(page){watch=new MutationObserver(()=>{if(state&&!valid())invalidatePreview()});watch.observe(page,{childList:true,subtree:false})}timer=setInterval(()=>{if(state&&!valid())invalidatePreview()},1000)}
function close(){if(!modal)return false;sequence++;stopWatcher();urls.forEach(x=>URL.revokeObjectURL(x));urls=[];files=[];nativeImages44=[];state=null;const d=modal;modal=null;try{if(d.open)d.close()}catch(_){}d.remove();focus?.focus?.({preventScroll:true});focus=null;return true}
window.closeCompare71=close;
function balancedWords(ctx,text,max){const units=String(text||'').trim().replace(/(\d[\d,٬.]*)(?=\s+(?:جنيه|ج(?:\s|$)|يومًا|أيام|ليالٍ|ليلة))/g,'$1').split(/\s+/).filter(Boolean),out=[];let line='';for(let i=0;i<units.length;i++){let w=units[i];if(/^\d[\d,٬.]*$/.test(w)&&/^(?:جنيه|ج|يومًا|أيام|ليالٍ|ليلة)$/.test(units[i+1]||''))w+=' '+units[++i];const next=line?line+' '+w:w;if(ctx.measureText(next).width<=max){line=next;continue}if(line){out.push(line);line=''}if(ctx.measureText(w).width<=max){line=w;continue}for(const c of Array.from(w)){if(line&&ctx.measureText(line+c).width>max){out.push(line);line=''}line+=c}}if(line)out.push(line);if(out.length>1&&out.at(-1).split(' ').length===1){const p=out.at(-2).split(' '),last=out.at(-1);const take=/^(?:جنيه|ج|يومًا|أيام|ليالٍ|ليلة)$/.test(p.at(-1))&&/^\d[\d,٬.]*$/.test(p.at(-2)||'')?2:1,tail=p.slice(-take).join(' ');if(p.length>take+1&&ctx.measureText(tail+' '+last).width<=max){out[out.length-2]=p.slice(0,-take).join(' ');out[out.length-1]=tail+' '+last}}return out}
function wrap(ctx,value,width,trusted=false){const x=(trusted?String(value??''):clean(value));return x?balancedWords(ctx,x,width):[]}
function fields128(fields,mode){
 if(mode!=='compact')return fields;
 return fields.filter(([label])=>label===roomPriceLabel114(state.r)||label.startsWith('إجمالي أسعار ')||['التسكين وعدد البالغين','موعد السفر','موعد العودة','مدة الرحلة','الفترة المعلنة (الموعد يحتاج تأكيدًا)','مطار السفر','فندق مكة','فندق المدينة','تنبيه السعر والفندق'].includes(label))
}
async function image(rows,table,r,i,total,mode){
 await document.fonts.ready;const portrait=await safirOwnerPortrait220();
 const n=rows.length,pad=22,labelW=280,cellW=440,W=labelW+n*cellW;
 const c=document.createElement('canvas');c.width=W;c.height=900;const g=c.getContext('2d');if(!g)throw Error('canvas');
 const font=(size,b=false)=>(b?'700 ':'400 ')+size+'px Shamel, Arial, sans-serif';
 const blocks=[['التفاصيل',rows.map(o=>[publicShareKnown203(companyName(o)),clean(window.SafirMarketingName338?.label(o,durationCopy122(o.title))||durationCopy122(o.title))].filter(Boolean).join(' | '))],...exportFields203(rows,table,r)];
 const layouts=blocks.map(([label,values],k)=>{
  g.font=font(k===0?30:27,k===0||label===roomPriceLabel114(r));const merged=k>0&&['تنبيه السعر والفندق','التسكين وعدد البالغين'].includes(label)&&values.every(v=>v===values[0]);let lines=merged?[wrap(g,values[0],n*cellW-pad*2,label==='تنبيه السعر والفندق')]:values.map(v=>wrap(g,v,cellW-pad*2,label==='تنبيه السعر والفندق'));g.font=font(26,true);let labels=wrap(g,label,labelW-pad*2);
  let h=Math.max(k===0?104:74,Math.max(labels.length,...lines.map(a=>a.length))*40+pad*2);return {label,labels,lines,h,merged}
 });
 const H=183+layouts.reduce((a,x)=>a+x.h,0)+208;if(H>4500||W*H>13e6)throw Error('large image');
 c.height=H;g.fillStyle='#fffdf8';g.fillRect(0,0,W,H);g.direction='rtl';g.textAlign='center';g.textBaseline='top';
 g.fillStyle='#292f33';g.fillRect(0,0,W,165);g.fillStyle='#f2dfad';g.font=font(38,true);safirPaintPortrait220(g,portrait,20,16,128);g.fillText('سفير الحرمين | مقارنة برامج العمرة',(W+145)/2,30,W-180);
 g.fillStyle='#fff';g.font=font(25);g.fillText('التسكين: '+roomPriceLabel114(r).replace('سعر الفرد في ','')+' | '+(mode==='compact'?'مختصرة':'تفصيلية')+' | '+(i+1)+' / '+total,(W+145)/2,91,W-180);
 let y=183;
 for(let k=0;k<layouts.length;k++){
  const l=layouts[k],price=l.label===roomPriceLabel114(r);
  g.fillStyle=k===0?'#e7d5aa':price?'#f7e8c6':k%2?'#faf5e8':'#fff';g.fillRect(0,y,W,l.h);
  g.strokeStyle='#d4bd87';g.lineWidth=1;g.strokeRect(0,y,W,l.h);
  g.font=font(26,true);g.fillStyle='#3c3020';l.labels.forEach((line,j)=>g.fillText(line,W-labelW/2,y+pad+j*40));
  g.font=font(k===0?30:27,k===0||price);g.fillStyle=price?'#8a5712':'#292f33';
  for(let x=0;x<(l.merged?1:n);x++){const right=W-labelW-x*cellW;g.strokeStyle='#d4bd87';g.beginPath();g.moveTo(right,y);g.lineTo(right,y+l.h);g.stroke();l.lines[x].forEach((line,j)=>g.fillText(line,right-(l.merged?n*cellW:cellW)/2,y+pad+j*40))}
  y+=l.h
 }
 g.font=font(24);g.fillStyle='#3c3020';g.fillText('إجمالي البالغين فقط؛ الأطفال والتكاليف غير المعلنة ليست ضمن الإجمالي.',W/2,y+14);g.fillText('التفاصيل الكاملة لكل برنامج في الرابط.',W/2,y+54);
 const registry=window.SafirBusinessContacts168;const contacts=registry?.list||[],primary=contacts.slice(0,4),other=contacts.slice(4),contactText=a=>a.map(c=>c.phone).join('  |  ');g.fillStyle='#f1e6cc';g.fillRect(22,y+88,W-44,91);g.direction='ltr';g.textAlign='center';g.fillStyle='#26392e';g.font=font(27,true);g.fillText(contactText(primary),W/2,y+98,W-88);g.fillText(contactText(other),W/2,y+137,W-88);
 return window.SafirImageQuality140.encode(c,Math.floor(900000/Math.max(total,2)),.85)
}
async function prepare(rows,fields,r,mode){
 const token=++sequence,display=modal.querySelector('.compare71Images'),status=modal.querySelector('.compare71Status'),share=modal.querySelector('[data-compare-file71]');
 try{
  const batches=[];for(let i=0;i<rows.length;i+=3)batches.push(rows.slice(i,i+3));
  for(let k=0;k<batches.length;k++){
   const part=batches[k],offset=k*3,cols=fields.map(([label,v])=>[label,v.slice(offset,offset+part.length)]);
   const blob=await image(part,cols,r,k,batches.length,mode);if(token!==sequence||!modal||!currentPreview())return;
   const u=URL.createObjectURL(blob);urls.push(u);if(nativePhoto44()&&batches.length<=3){try{const encoded=await window.SafirNativePhoto44.encode(blob);if(token!==sequence||!modal||!currentPreview())return;nativeImages44.push(encoded)}catch(_){nativeImages44=[]}}
   if(typeof File==='function')files.push(new File([blob],'مقارنة-العمرة-'+(k+1)+'.jpg',{type:'image/jpeg'}));
   const fig=node('figure'),pan=node('div',null,'compare71Pan');const img=node('img');img.src=u;img.alt='صورة جدول المقارنة '+(k+1)+' من '+batches.length;pan.append(img);fig.append(pan,btn71('تكبير الصورة',e=>{const big=pan.classList.toggle('compare71Zoom');e.currentTarget.textContent=big?'تصغير الصورة':'تكبير الصورة';},'minor'));
   const cap=node('figcaption','الصورة '+(k+1)+' من '+batches.length);fig.append(cap);
   {const a=node('a','حفظ الصورة','compare71Save');a.href=u;a.download='مقارنة-العمرة-'+(k+1)+'.jpg';a.addEventListener('click',e=>{if(!currentPreview())e.preventDefault()});fig.append(a)}
   display.append(fig);
  }
  if(token!==sequence||!modal||!currentPreview())return;
  share.hidden=false;share.disabled=files.length!==batches.length;status.textContent=share.disabled?'تعذر تجهيز كل صور المقارنة. لم تتم المشاركة.':'الصورة والكابشن جاهزين للمراجعة. اختار المشاركة أو الحفظ بنفسك.';// Text sharing stays available even when image rendering fails.
 }catch(e){if(token===sequence&&modal)status.textContent='تعذر تجهيز صورة المقارنة. تقدر تشارك النص والرابط، ولم يتم إرسال شيء.'}
}
window.compare71Open=function(rows,r,url,diffs,fields,selection=null){
 if(window.SafirControl81?.fresh()!==true||window.safirRevisionPending50?.())return notice('فيه تحديث جديد. راجع السعر الحالي بعد تحديث الصفحة قبل المتابعة.');
 if(rows.length<2||rows.length>50||!url)return notice('اختار برنامجين على الأقل للمقارنة');
 close();focus=document.activeElement;state={rows,r,url,diffs,fields,mode:'detailed',selection,selectionKey:selection?selection():null,text:caption(rows,r,url,diffs,fields),snapshots:new Map(rows.map(o=>[o.id,snapshot115(o)]))};
 const d=node('dialog',null,'compare71Dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','مشاركة وصورة المقارنة');modal=d;
 const top=node('div',null,'compare71Top');top.append(node('h2','شارك المقارنة'),btn71('إغلاق ×',close,'minor'));d.append(top);
 d.append(node('p','نفس البرامج ونفس نوع التسكين. شارك النص والرابط مباشرة أو اختار الصورة؛ فتح واتساب مش معناه إرسال.','sub'));
 const choices=node('div',null,'compare71Mode128');choices.setAttribute('role','group');choices.setAttribute('aria-label','نوع بطاقة المقارنة');
 const switchMode=mode=>{if(!currentPreview()||state.mode===mode)return;photoShare116.clearDesktop(d);sequence++;urls.forEach(x=>URL.revokeObjectURL(x));urls=[];files=[];nativeImages44=[];state.mode=mode;const selected=fields128(fields,mode);state.text=caption(rows,r,url,diffs,selected,mode==='compact');d.querySelector('textarea').value=state.text;d.querySelector('.compare71Images').replaceChildren();share.disabled=true;status.textContent='النص والرابط جاهزين؛ بنجهز الصورة الاختيارية…';for(const b of choices.children)b.setAttribute('aria-pressed',String(b.dataset.mode===mode));prepare(rows,selected,r,mode)};
 for(const [mode,label] of [['detailed','مقارنة تفصيلية'],['compact','مقارنة مختصرة']]){const b=btn71(label,()=>switchMode(mode),'minor');b.dataset.mode=mode;b.setAttribute('aria-pressed',String(mode==='detailed'));choices.append(b)}d.append(choices);
 const status=node('p','النص والرابط جاهزين؛ بنجهز الصورة الاختيارية…','compare71Status');status.setAttribute('aria-live','polite');
 const actions=node('div',null,'compare71Actions');
 const share=btn71(share69Desktop()?'احفظ الصور وانسخ الكابشن لواتساب':'شارك الصورة والكابشن',async()=>{if(!currentPreview())return notice('المقارنة اتغيرت. افتحها من جديد.');const reviewed=state,ticket=sequence,still=()=>state===reviewed&&sequence===ticket&&currentPreview();const yes=await photoShare116.deliver([...files],reviewed.text,still,d,status,[...nativeImages44]);if(yes&&still())status.textContent='اتسلّم طلب المشاركة لتطبيق المشاركة؛ سفير ما يقدرش يؤكد النشر أو الإرسال.'},'primary');share.dataset.compareFile71='1';share.hidden=false;share.disabled=true;const copy=btn71('نسخ الكابشن والرابط',async()=>{if(!currentPreview())return;const reviewed=state,ticket=sequence;try{if(!navigator.clipboard?.writeText)throw Error('clipboard');await navigator.clipboard.writeText(reviewed.text);if(state===reviewed&&sequence===ticket&&currentPreview())status.textContent='تم نسخ الكابشن والرابط؛ لم يتم الإرسال.'}catch(_){if(state===reviewed&&sequence===ticket&&currentPreview())status.textContent='تعذر النسخ. يمكنك تحديد النص في المعاينة ونسخه.'}},'minor');copy.dataset.compareCopy128='1';copy.disabled=false;const textWA=btn71('افتح واتساب بالنص والرابط',()=>{if(!currentPreview())return;const href='https://wa.me/?text='+encodeURIComponent(state.text);if(href.length>24000)return status.textContent='النص طويل؛ انسخه بدل فتح واتساب مباشرة.';const a=node('a');a.href=href;a.target='_blank';a.rel='noopener noreferrer';document.body.append(a);try{a.click();status.textContent='تم طلب فتح واتساب بالنص والرابط. راجع التطبيق واضغط إرسال بنفسك؛ لم يتم الإرسال من سفير.'}catch(_){status.textContent='تعذر فتح واتساب؛ انسخ النص والرابط وحاول تاني.'}finally{a.remove()}},'primary'),copyLink=btn71('انسخ الرابط فقط',async()=>{if(!currentPreview())return;const reviewed=state,ticket=sequence;try{if(!navigator.clipboard?.writeText)throw Error();await navigator.clipboard.writeText(reviewed.url);if(state===reviewed&&sequence===ticket&&currentPreview())status.textContent='تم نسخ الرابط فقط؛ لم تتم مشاركة أو إرسال شيء.'}catch(_){if(state===reviewed&&sequence===ticket&&currentPreview())status.textContent='تعذر نسخ الرابط. تقدر تحدده من النص في المعاينة.'}},'minor');actions.append(textWA,copy,copyLink,share);
 d.append(actions,status,node('div',null,'compare71Images'));const preview=node('details');preview.open=true;preview.append(node('summary','معاينة النص والرابط'));const ta=node('textarea');ta.readOnly=true;ta.value=state.text;ta.rows=12;ta.setAttribute('aria-label','نص المشاركة');preview.append(ta);d.append(preview);
 d.addEventListener('cancel',e=>{e.preventDefault();close()});d.addEventListener('close',close,{once:true});d.addEventListener('click',e=>{if(e.target===d)close()});document.body.append(d);d.showModal();watchPreview();prepare(rows,fields,r,'detailed')
};
})();


;

;/* compare66.js */
/* R66 — public comparisons: real data only; ephemeral shared view, explicit draft review */
(()=>{
'use strict';
const validId=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,120}$/.test(x);
const validRoom=r=>Number.isInteger(r)&&r>=0&&r<3;
function resolve(ids){
 const seen=new Set(),rows=[];let unavailable=0;
 for(const id of ids){if(!validId(id)){unavailable++;continue}if(seen.has(id))continue;seen.add(id);
 const o=activeBooking112(id);if(!o||!publicTripURL49(o)){unavailable++;continue}rows.push(o)}
 return {rows,unavailable};
}
function known(x){return x!==null&&x!==undefined&&String(x).trim()&&!/غير (?:معلن|محدد|معروف|متوفر|متاح|مذكور)|يحتاج تأكيد|لم يُعلن|لم يعلن|^[-—؟]+$/.test(String(x))}
function count66(v){const n=Number(v);return Number.isInteger(n)&&n>=1&&n<=50?n:Math.max(1,Math.min(50,Math.trunc(Number(compareCount)||1)))}
function occupancy66(r,n){return trip72Occupancy114({r,a:n})}
function total66(o,r,n){if(!validRoom139(r,n))return null;if(DurationPrice119.currency(o)!=='EGP'&&Number.isFinite(o.prices?.[r])&&o.prices[r]>0)return 'العملة مختلفة؛ إجمالي البالغين بالجنيه غير متاح';return DurationPrice119.currency(o)==='EGP'&&Number.isFinite(o.prices?.[r])&&o.prices[r]>0?(startPrice95(o)?'يبدأ من ':'')+fmt(o.prices[r]*n)+(priceCaution95(o)?' · تكلفة تحتاج تأكيدًا':''):'غير معلن'}
function tableModel71(rows,r,diffs,adults=count66(compareCount)){
 const cols=[[roomPriceLabel114(r),o=>o.prices?.[r]>0?comparisonPrice234(o,r):null],['إجمالي أسعار البالغين المعلنة ('+adultsLabel122(adults)+')',o=>total66(o,r,adults)],['التسكين وعدد البالغين',o=>roomPriceLabel114(r).replace('سعر الفرد في ','')+' · '+adultsLabel122(adults)+(occupancy66(r,adults)?' · '+occupancy66(r,adults):'')],['موعد السفر',o=>compare71Date(o)],['موعد العودة',o=>compareReturn166(o)],['الفترة المعلنة (الموعد يحتاج تأكيدًا)',o=>comparePeriod166(o)],['مدة الرحلة',o=>{const d=DurationPrice119.duration(o);return d?daysLabel122(d):null}],['مطار السفر',o=>o.airport],['شركة الطيران',o=>o.flight],['فندق مكة',o=>hotelCompare122(o,'hotel').display],['فندق المدينة',o=>hotelCompare122(o,'madina').display],['طريقة السداد',o=>o.installments===true?'تقسيط معلن':'لم يُعلن تقسيط'],['تنبيه السعر والفندق',o=>priceCaution95(o)||'الأسعار والتوفر حسب وقت الحجز']];
 return cols.filter(([key])=>(validRoom139(r,adults)||!key.startsWith('إجمالي أسعار '))&&(key!=='الفترة المعلنة (الموعد يحتاج تأكيدًا)'||rows.some(o=>known(comparePeriod166(o))))).map(([name,get])=>[name,rows.map(get)]).filter(([_,v])=>!diffs||(_==='تنبيه السعر والفندق'&&rows.some(o=>priceCaution95(o)))||_.startsWith('إجمالي أسعار ')||_===roomPriceLabel114(r)||_==='التسكين وعدد البالغين'||new Set(_==='فندق مكة'?rows.map(o=>hotelCompare122(o,'hotel').key):_==='فندق المدينة'?rows.map(o=>hotelCompare122(o,'madina').key):v.map(compareValue102)).size>1)
}
/* Screen-only comparison semantics: a missing value never proves equality. Export retains
 * its existing price/context model and never receives display-only labels. */
function compareCell218(name,value,o){
 const hotel=name==='فندق مكة'?'hotel':name==='فندق المدينة'?'madina':null;
 const fact=hotel?hotelCompare122(o,hotel):null;
 const raw=String(value??'').trim(),key=fact?fact.key:compareValue102(raw);
 if(name==='الفترة المعلنة (الموعد يحتاج تأكيدًا)'&&!raw&&compareDates166(o).start)
  return {key:'__exact_date__',text:'موعد محدد',missing:false,uncertain:false};
 const missing=key==='__unknown__'||!raw||/^(?:غير (?:معلن|محدد|معروف|متوفر|متاح|مذكور|مؤكد)(?:ة| بالإعلان)?|السعر عند الطلب|تحتاج? تأكيد(?:ًا|اً|ا)?|يحتاج تأكيد(?:ًا|اً|ا)?|لم يُ?علن(?: تقسيط)?|لم يُ?ذكر)$/u.test(raw);
 const priceUncertain=(name==='تنبيه السعر والفندق'||name.startsWith('سعر الفرد في ')||name.startsWith('إجمالي أسعار '))&&!!priceCaution95(o);
 const uncertain=!missing&&(!!fact?.conditional||priceUncertain||name==='الفترة المعلنة (الموعد يحتاج تأكيدًا)'||/يحتاج تأكيد|تحتاج تأكيد|تحتاج تحديد|غير مؤكد|يبدأ من/.test(raw));
 return {key:missing?'__unknown__':key,text:missing?(name==='طريقة السداد'&&raw?'تحتاج تأكيدًا · '+raw:'تحتاج تأكيدًا'):raw,missing,uncertain};
}
function comparisonRows218(rows,r,diffs,adults){
 const model=tableModel71(rows,r,false,adults);
 const fact=o=>typeof o==='string'&&o.trim()?safePublicText100(o).trim():null;
 const idx=model.findIndex(([name])=>name==='طريقة السداد');
 model.splice(idx<0?model.length:idx,0,
  ['الوجبات حسب الإعلان',rows.map(o=>fact(o.meals))],
  ['المشمول حسب الإعلان',rows.map(o=>fact(o.included))],
  ['غير المشمول والإضافات',rows.map(o=>fact(o.excluded))],
  ['أساس المقارنة السعرية',rows.map(o=>eligiblePrice95(o,r)?(UmrahComparison103.priceKey79(o,r)?'سعر معلن على أساس طيران مشمول؛ يُقارن مع نفس الموسم والمطار والشروط فقط':'الموسم أو المطار أو تكاليف ومكونات السعر تحتاج تأكيدًا'):(o.prices?.[r]>0?'خارج المقارنة السعرية؛ راجع الشروط':'السعر يحتاج تأكيدًا'))]);
 return model.map(([name,values])=>{
  const cells=values.map((v,i)=>compareCell218(name,v,rows[i]));
  const uncertain=cells.some(v=>v.missing||v.uncertain);
  const different=new Set(cells.filter(v=>!v.missing).map(v=>v.key)).size>1;
  return {name,cells,different,uncertain};
 }).filter(row=>!diffs||row.different||row.uncertain)
}
function table(rows,r,diffs,adults=count66(compareCount)){
 const model=comparisonRows218(rows,r,diffs,adults);
 if(!document.getElementById('compareHeading234')){const st=document.createElement('style');st.id='compareHeading234';st.textContent='.webCompareScrollR2.compareHeading234{max-height:min(70vh,620px);overflow:auto;overscroll-behavior:auto;scrollbar-width:auto}.compareHeading234 .webCompareTableR2 thead th{position:sticky;top:0;z-index:2;overflow-wrap:break-word;word-break:normal;max-width:190px}.compareHeading234 .webCompareTableR2 thead th:first-child{z-index:3}.compareHeading234 .webCompareTableR2 thead th small{display:block;white-space:normal;line-height:1.45}.compareHeading234 .webCompareTableR2 th:first-child{min-width:98px;max-width:115px;overflow-wrap:normal}.compareHeading234 .webCompareTableR2 [data-compare-photo-row234] .hotelPhoto115{max-width:180px}.compareHeading234 .webCompareTableR2 [data-compare-photo-row234] img{max-height:140px;object-fit:contain}@media(max-width:480px){.compareHeading234 .webCompareTableR2 th,.compareHeading234 .webCompareTableR2 td{font-size:13px;padding:8px 9px;min-width:145px}.compareHeading234 .webCompareTableR2 th:first-child{min-width:98px;max-width:105px}}@media print{.webCompareScrollR2.compareHeading234{max-height:none;overflow:visible}.compareHeading234 .webCompareTableR2{min-width:0;table-layout:fixed}.compareHeading234 .webCompareTableR2 th,.compareHeading234 .webCompareTableR2 td{position:static!important;min-width:0;max-width:none;font-size:10pt;overflow-wrap:anywhere}.compareHeading234 .webCompareTableR2 [data-compare-photo-row234]{display:none}}';document.head.append(st)}
 const label=different=>different?'اختلاف معلن':'تحتاج تأكيدًا';
 const shade='box-shadow:inset 0 0 0 999px rgba(180,140,74,.10)';
 // Photos and complete property credits remain available, but not in the sticky
 // heading: the header should identify programmes, not cover half the viewport.
 const covers=rows.map(o=>window.SafirHotelPhoto115?.offerCover(o,r,'compare')||'');
 const photoRow=covers.some(Boolean)?'<tr data-compare-photo-row234><th scope="row">صور الإقامة</th>'+covers.map(v=>'<td>'+ (v||'لا توجد صورة متاحة في الكتالوج')+'</td>').join('')+'</tr>':'';
 return companyBadgeLegend349()+'<p class="sub" id="compareScrollHint234">حرّك الجدول يمين وشمال أو لأعلى وأسفل؛ عناوين البرامج ونوع المعلومة ثابتة جوه الجدول.</p><div class="webCompareScrollR2 compareHeading234" role="region" aria-label="جدول مقارنة البرامج" aria-describedby="compareScrollHint234" tabindex="0"><table class="webCompareTableR2"><thead><tr><th scope="col">التفاصيل</th>'+rows.map(o=>'<th scope="col">'+esc(companyName(o))+tripBadge115(o)+'<br><small>'+esc(window.SafirMarketingName338?.label(o,durationCopy122(o.title))||durationCopy122(o.title))+'</small></th>').join('')+'</tr></thead><tbody>'+photoRow+model.map(({name,cells,different,uncertain})=>'<tr data-compare-row218="'+(different?'different':uncertain?'uncertain':'same')+'"><th scope="row"'+(different?' style="'+shade+'"':'')+'>'+esc(({'طريقة السداد':'هتدفع إزاي؟','المشمول حسب الإعلان':'إيه اللي شامل في الرحلة؟','غير المشمول والإضافات':'إيه اللي ممكن تدفعه زيادة؟','أساس المقارنة السعرية':'إمتى الأسعار ينفع تتقارن؟'})[name]||name)+((different||uncertain)?'<small style="display:block;font-weight:normal;margin-top:3px;color:inherit">'+label(different)+(different&&uncertain?' · تحتاج تأكيدًا':'')+'</small>':'')+'</th>'+cells.map(c=>'<td'+(different?' style="'+shade+'"':'')+(c.missing?' data-compare-missing218="true"':'')+'>'+esc(c.text==='السعر يحتاج تأكيدًا'?'محتاجين نأكد السعر مع الشركة':c.text)+(c.uncertain&&!/تحتاج|يحتاج|غير مؤكد/.test(c.text)?'<small style="display:block;color:inherit">تحتاج تأكيدًا</small>':'')+'</td>').join('')+'</tr>').join('')+(model.length?'':'<tr><td colspan="'+(rows.length+1)+'">مفيش اختلافات في التفاصيل المعلنة؛ تقدر تعرض كل التفاصيل مرة تانية.</td></tr>')+'</tbody></table></div><p class="sub" id="compareDifferenceNote218" role="status">'+(diffs?'أخفينا التفاصيل المتطابقة فقط. التفاصيل الناقصة أو غير المؤكدة لسه ظاهرة.':'الخلفية الخفيفة بتوضح الاختلافات المعلنة، والمعلومات الناقصة تحتاج تأكيدًا.')+' لا تعني الخلفية إن برنامج أفضل من التاني.</p>'
}
function tradeoffs(rows,r,adults=count66(compareCount)){
 const groups=UmrahComparison103.groups79(rows,r).filter(g=>g.rows.length>=2),lines=[];
 for(const g of groups.slice(0,4)){const low=g.rows[0],high=g.rows.at(-1),diff=high.prices[r]-low.prices[r],basis=g.key.split('|').at(-1);
  lines.push(daysLabel122(DurationPrice119.duration(low))+' · '+UmrahMarket117.seasonOf(low)+' · '+UmrahMarket117.airportOf(low.airport)+' · '+roomPriceLabel114(r).replace('سعر الفرد في ','')+': '+(diff===0?'السعر المعلن متساوٍ ('+fmt(low.prices[r])+').':'فرق سعر الفرد المعلن '+fmt(diff)+' بين '+companyName(low)+' · '+low.title+' و'+companyName(high)+' · '+high.title+'.')+(basis.startsWith('basis:')?' نفس أساس حساب التذكرة المعلن؛ قد يتغير السعر النهائي.':' الطيران مشمول في الإعلانين.'));
  // Only the existing strict price group may produce a difference; no child,
  // unknown fee, or incomplete occupancy enters the adult-only arithmetic.
  const cents=Math.round(diff*100);
  if(diff>0&&validRoom139(r,adults)&&Number.isSafeInteger(cents)&&Math.abs(cents/100-diff)<.000001&&Number.isSafeInteger(cents*adults))
   lines.push('فرق الأسعار المعلنة لنفس '+adultsLabel122(adults)+' فقط: '+fmt(cents*adults/100)+' (بدون الأطفال أو المصاريف غير المعلنة؛ مش إجمالي حجز مؤكد).');

 }
 const matched=new Set(groups.flatMap(g=>g.rows.map(o=>o.id)));
 if(groups.length)for(const group of groups)lines.push('سعر الفرد داخل نفس المجموعة المتوافقة، من الأقل: '+group.rows.map(o=>companyName(o)+' · '+o.title+' '+fmt(o.prices[r])).join('؛ ')+'.');
 const outside=rows.filter(o=>!matched.has(o.id));
 if(outside.length)lines.push('خارج الترتيب المباشر: '+outside.map(o=>companyName(o)+' · '+o.title+' ('+(!eligiblePrice95(o,r)?'أساس السعر أو المدة غير مكتمل':!UmrahComparison103.priceKey79(o,r)?'الموسم أو المطار أو مكونات التكلفة تحتاج تأكيدًا':'لا يوجد برنامج بنفس المدة والموسم والمطار والمكونات المعلنة')+')').join('؛ ')+'. قارن تفاصيلهم من غير ترتيب سعري مباشر.');
 if(groups.length>4)lines.push('فيه مجموعات تانية من نفس المدة؛ راجع التفاصيل في الجدول.');
 if(rows.length>1)for(const [label,key] of [['فنادق مكة','hotel'],['فنادق المدينة','madina'],['مطارات السفر','airport'],['شركات الطيران أو المسارات','flight']]){
  if(key==='hotel'||key==='madina'){const facts=rows.map(o=>hotelCompare122(o,key)),vals=[...new Map(facts.filter(x=>x.key!=='__unknown__').map(x=>[x.key,x])).values()];if(vals.length>1){const same=vals.some((a,i)=>vals.slice(i+1).some(b=>a.ids.some(id=>b.ids.includes(id))));lines.push(label+(same?' لها خيارات مشتركة ومختلفة حسب الإعلان؛ لا يعني ذلك تأكيد نفس الفندق: ':' مختلفة حسب الإعلان: ')+vals.slice(0,3).map(x=>x.display).join('، ')+(vals.length>3?' وغيرها.':'.'))}}else{const vals=[...new Set(rows.map(o=>o[key]).filter(known).map(x=>String(x).trim()))];if(vals.length>1)lines.push(label+' مختلفة حسب الإعلان: '+vals.slice(0,3).join('، ')+(vals.length>3?' وغيرها.':'.'))}
 }
 // Show factual differences even if two prices cannot be compared. Transport is
 // quoted only from an explicit published inclusion; no guessed transfer route.
 if(rows.length>1)for(const [label,field] of [
  ['الوجبات المعلنة',o=>o.meals],
  ['النقل والخدمات حسب الإعلان',o=>/قطار|انتقال|مواصلات|(?:^|[ ،])نقل|باص|أتوبيس/.test(String(o.included||''))?o.included:null]
 ]){
  const facts=rows.map(o=>{const v=typeof field(o)==='string'?safePublicText100(field(o)).trim():'';return known(v)&&v.length<=210?v:''});
  if(!facts.some(Boolean))continue;
  if(new Set(facts.filter(Boolean)).size>1||facts.some(v=>!v)){
   lines.push(label+': '+facts.map((v,i)=>'البرنامج '+(i+1)+' ('+companyName(rows[i])+'): '+(v||'تحتاج تأكيدًا')).join('؛ ')+'.');
  }
 }
 // Compare exact calendar dates separately; unknown is not evidence of equality.
 if(rows.length>1){
  const dates=rows.map(o=>compareDates166(o)),starts=dates.map(x=>x.start),ends=dates.map(x=>x.end),durations=rows.map(o=>DurationPrice119.duration(o)||null);
  const compareDateField=(values,label)=>{
   const knownDates=[...new Set(values.filter(Boolean))],all=values.every(Boolean),nice=knownDates.map(share69Date);
   if(all&&knownDates.length===1)return label+' نفسه في كل البرامج: '+nice[0]+'.';
   if(knownDates.length>1)return label+' مختلف حسب البيانات المعلنة: '+nice.join('، ')+(all?'.':'؛ بعض البرامج تحتاج تأكيد الموعد.');
   return values.some(v=>!v)?label+' يحتاج تأكيدًا'+(knownDates.length?' لبعض البرامج.':'.'):'';
  };
  const startLine=compareDateField(starts,'موعد السفر'),endLine=compareDateField(ends,'موعد العودة');
  const ds=[...new Set(durations.filter(Boolean))];
  if(rows.length===2&&starts.every(Boolean)&&starts[0]===starts[1]&&durations.every(Boolean)&&durations[0]!==durations[1]){
   const longer=durations[1]>durations[0]?'الثاني':'الأول',diff=Math.abs(durations[1]-durations[0]);lines.push('البرنامجان بنفس موعد السفر: '+share69Date(starts[0])+'؛ البرنامج '+longer+' أطول بـ'+daysLabel122(diff,true)+'.');
  }else{
   if(startLine)lines.push(startLine);
   if(ds.length>1)lines.push('مدة الرحلة مختلفة: '+ds.map(daysLabel122).join('، ')+(durations.every(Boolean)?'.':'؛ مدة بعض البرامج تحتاج تأكيدًا.'));
   else if(durations.every(Boolean)&&ds.length===1)lines.push('مدة الرحلة نفسها في كل البرامج: '+daysLabel122(ds[0])+'.');
   else if(durations.some(x=>!x))lines.push('مدة الرحلة تحتاج تأكيدًا'+(ds.length?' لبعض البرامج.':'.'));
  }
  if(endLine)lines.push(endLine);
 }
 const nights=rows.map(o=>{const m=o.makkahNights,d=o.medinaNights;return Number.isInteger(m)&&Number.isInteger(d)&&m>0&&d>0&&m+d+1===DurationPrice119.duration(o)?{m,d}:null});
 if(nights.every(Boolean)&&new Set(nights.map(x=>x.m+'|'+x.d)).size>1)lines.push('توزيع الليالي المعلن مختلف: '+nights.slice(0,3).map((x,i)=>'البرنامج '+(i+1)+': '+nightsLabel175(x.m)+' في مكة و'+nightsLabel175(x.d)+' في المدينة').join('؛ ')+'.');
 return '<details class="card compareTrade66"><summary>الفرق بين البرامج بالتفصيل</summary>'+lines.map(x=>'<p>'+esc(x)+'</p>').join('')+'<small>الفرق في السعر وحده مش معناه إن خدمة معينة هي سبب الزيادة. الأسعار المعلنة والتوفر حسب وقت الحجز.</small></details>';
}
window.webCompareTableR2=rows=>table(rows,room,onlyDifferences102);
function link(rows,r,diffs=false,adults=count66(compareCount)){
 if(rows.length<2||rows.length>50||!validRoom(r))return '';
 const u=new URL('https://safiralharamain.com/umrah-catalogue/web-r1/');u.searchParams.set('compare',rows.map(o=>o.id).join(','));u.searchParams.set('room',String(r));u.searchParams.set('adults',String(adults));if(diffs)u.searchParams.set('diff','1');return window.SafirAttribution130?.decorate(u.href)||u.href
}
function sharedTripLink66(o,r,adults=count66(compareCount)){const raw=publicTripURL49(o);if(!raw||!validRoom(r))return '';const u=new URL(raw);u.searchParams.set('room',String(r));u.searchParams.set('adults',String(adults));return u.href}
function sharePanel(rows,r,missing=0,diffs=false,adults=count66(compareCount)){
 const url=link(rows,r,diffs,adults);if(!url)return rows.length>50?'<p class="sub">اختار 50 برنامجًا أو أقل لمشاركة المقارنة.</p>':'';
 return '<section class="card compareShare66"><h3>شارك المقارنة بالصورة والرابط</h3><p class="sub">نفس البرامج ونفس نوع التسكين وعدد البالغين. الأسعار حسب البيانات الحالية وقت فتح الرابط.'+(missing?' عدد البرامج المستبعدة لعدم التوفر: '+missing+'.':'')+'</p><input readonly dir="ltr" aria-label="رابط المقارنة" value="'+esc(url)+'"><div class="actions"><button class="primary" data-compare-share66 data-compare-image71>شارك المقارنة بالصورة</button></div></section>'
}
let shared=null,resumeLocal295=false;
const initial=new URL(location.href),p=initial.searchParams;
if(p.has('compare')&&p.getAll('compare').length===1&&p.getAll('room').length===1&&/^[012]$/.test(p.get('room'))&&!p.has('trip')&&p.get('compare').length<=6050&&(!p.has('diff')||p.getAll('diff').length===1&&/^[01]$/.test(p.get('diff')))&&(!p.has('adults')||p.getAll('adults').length===1&&/^(?:[1-9]|[1-4][0-9]|50)$/.test(p.get('adults')))){
 const ids=p.get('compare').split(',');
 if(ids.length>=1&&ids.length<=50){
  // An ordinary shared link is always separate from the recipient's saved cart.
  // Only an exact local cart plus a valid history / own release checkpoint can resume locally.
  const nav=performance.getEntriesByType('navigation')[0]?.type||'',same=Array.isArray(pair)&&pair.length===ids.length&&new Set(ids).size===ids.length&&ids.every(id=>pair.includes(id));
  let checkpoint=false;try{const c=JSON.parse(sessionStorage.getItem('safir-public-reload-r41')||'null');checkpoint=!!c&&c.route==='summary'&&c.nav121?.r==='summary'&&c.path===location.pathname&&typeof c.v==='string'&&c.v===p.get('live')&&Number.isFinite(c.at)&&Date.now()-c.at>=0&&Date.now()-c.at<=120000}catch(_){}
  resumeLocal295=p.getAll('localcompare').length===1&&p.get('localcompare')==='1'&&same&&ids.length>=2&&((['reload','back_forward'].includes(nav)&&history.state?.safirBack65?.r==='summary')||checkpoint);
  if(!resumeLocal295)shared={ids,r:Number(p.get('room')),diff:p.get('diff')==='1',adults:p.has('adults')?Number(p.get('adults')):[4,3,2][Number(p.get('room'))]};
 }
}
function leaveShared(){shared=null;const u=new URL(location.href);u.searchParams.delete('compare');u.searchParams.delete('room');u.searchParams.delete('diff');u.searchParams.delete('adults');history.replaceState(history.state,'',u.href);}
const originalSummary=window.summary;
window.summary=function(a){
 if(!shared)return originalSummary(a);
 const {rows,unavailable}=resolve(shared.ids);
 return head('مقارنة مشتركة')+'<section class="card compareShared66"><p>المقارنة دي جت لك من رابط مشاركة. سلة المقارنة بتاعتك لسه محفوظة زي ما هي.</p>'+(shared.ids.length>4?'<p class="notice">ده رابط مقارنة قديم فيه أكتر من 4 برامج. احتفظنا بكل البرامج المتاحة زي ما وصلت لك؛ الاختيارات الجديدة بحد أقصى 4 برامج.</p>':'')+(unavailable?'<p class="sub">عدد البرامج المستبعدة لعدم التوفر أو الصلاحية: '+unavailable+'.</p>':'')+'<button data-compare-return66>ارجع لسلتي</button></section>'+
 (rows.length?'<label>التسكين: <select data-compare-room66>'+rooms.map((v,i)=>'<option value="'+i+'" '+(i===shared.r?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label><label><input type="checkbox" data-compare-diff66 '+(shared.diff?'checked':'')+'> اعرض اختلافات التفاصيل فقط</label>'+ '<label>عدد البالغين <input data-compare-adults66 aria-label="عدد البالغين في المقارنة المشتركة" type="number" min="1" max="50" value="'+shared.adults+'"></label><p class="sub">'+esc(occupancy66(shared.r,shared.adults)||'إجمالي البالغين فقط؛ الأطفال والتكاليف غير المعلنة ليست ضمن الإجمالي.')+'</p>'+(rows.length>=2?comparisonDecision240(rows,shared.r,shared.adults,false):'')+tradeoffs(rows,shared.r,shared.adults)+table(rows,shared.r,shared.diff,shared.adults)+'<div class="webCompareGridR2">'+rows.map(o=>'<section class="card"><b>'+esc(companyName(o))+tripBadge115(o)+'</b><h3>'+esc(durationCopy122(o.title))+'</h3><a href="'+esc(sharedTripLink66(o,shared.r,shared.adults))+'">تفاصيل الرحلة</a></section>').join('')+'</div>'+sharePanel(rows,shared.r,unavailable,shared.diff,shared.adults):'<section class="card">البرامج المشاركة غير متاحة حاليًا. تقدر تختار برامج جديدة من سلتك.</section>')
};
let starting=!!shared;
const oldRender=window.render;
window.render=function(...args){
 const v=oldRender.apply(this,args);
 if(active!=='compare'||pair.length)window.invalidateCompareClear234?.();
 if(!starting&&shared&&active!=='summary')leaveShared();if(active==='summary')resumeLocal295=false;if(active!=='summary'&&!resumeLocal295){const u=new URL(location.href);if(u.searchParams.has('localcompare')){for(const k of ['localcompare','compare','diff','adults'])u.searchParams.delete(k);if(active!=='details')u.searchParams.delete('room');history.replaceState(history.state,'',u.href)}}
 const page=document.getElementById('page');if(!page)return v;
 if(active==='summary'){const control=page.querySelector('[data-compare-diff66],input[onchange="toggleDiff102(this.checked)"]');if(control&&page.querySelector('#compareDifferenceNote218')){control.setAttribute('aria-describedby','compareDifferenceNote218');control.setAttribute('aria-label','إظهار الاختلافات فقط');control.style.cssText+=';width:20px;min-height:20px;flex:0 0 auto;margin:0;accent-color:#B48C4A';const l=control.closest('label');if(l){l.classList.add('compareDiffToggle218');l.style.cssText+=';display:flex;align-items:center;gap:10px;min-height:44px;cursor:pointer';const tn=[...l.childNodes].find(n=>n.nodeType===3&&n.textContent.includes('اعرض اختلافات'));if(tn)tn.textContent=' إظهار الاختلافات فقط'}}}
 if(active==='summary'&&shared){page.querySelector('.cp103')?.remove();}
 else if(['summary','compare'].includes(active)){
 page.querySelectorAll('.compareTrade66,.compareShare66').forEach(el=>el.remove());
 const res=resolve(pair),rows=compareOrder102(res.rows),unavailable=res.unavailable;
 if(pair.length>4&&!page.querySelector('.compareLegacy156')){const note=document.createElement('p');note.className='notice compareLegacy156';note.textContent='سلتك فيها '+pair.length+' برامج محفوظة سابقًا. احتفظنا بيهم؛ للإضافة الجديدة قلّل العدد أو اختار الاستبدال حتى 4 برامج.';page.insertBefore(note,page.children[1]||null)}
 if(rows.length>=2&&active==='summary')page.querySelector('.webCompareScrollR2')?.insertAdjacentHTML('beforebegin',tradeoffs(rows,room,count66(compareCount)));
 if(rows.length>=2)page.insertAdjacentHTML('beforeend',sharePanel(rows,room,unavailable,active==='summary'&&onlyDifferences102));
 if(active==='summary'&&rows.length>=2){const u=new URL(location.href),href=link(rows,room,onlyDifferences102);const params=new URL(href).searchParams;for(const k of ['compare','room','diff','adults']){if(params.has(k))u.searchParams.set(k,params.get(k));else u.searchParams.delete(k)}for(const k of ['trip','catalog','section','results'])u.searchParams.delete(k);u.searchParams.set('localcompare','1');if(u.href!==location.href)history.replaceState(history.state,'',u.href);window.safirCommitHistory122?.()}
 }
 return v;
};
function comparePreviewKey66(){return JSON.stringify(shared&&active==='summary'?['shared',shared.ids,shared.r,shared.diff,shared.adults]:[active,pair,room,active==='summary'&&onlyDifferences102,pin102,count66(compareCount)])}
// Keep a real share-pointer gesture on the existing button while a number field is focused.
// The click commits the latest visible count exactly once before rebuilding the preview.
const compareShareTrigger128='[data-compare-share66],[data-compare-image71],button[onclick="compare71OpenLocal()"]';
const compareCountInput128='[data-compare-adults66],input[onchange="setCompareCount(this.value)"]';
function commitCompareCount128(){
 const el=document.querySelector('#page '+compareCountInput128.split(',').join(',#page '));
 if(!el)return true;const n=Number(el.value);
 if(!Number.isInteger(n)||n<1||n>50||el.validity?.badInput){el.focus({preventScroll:true});notice('اختار عددًا من 1 إلى 50');return false}
 if(shared&&active==='summary'){
  if(n!==shared.adults){shared.adults=n;const u=new URL(location.href);u.searchParams.set('adults',String(n));history.replaceState(history.state,'',u.href);render()}
 }else if(n!==count66(compareCount)){setCompareCount(n)}
 return true
}
function openCurrentCompare128(){
 if(!commitCompareCount128())return;
 const isShared=!!shared&&active==='summary',rows=isShared?resolve(shared.ids).rows:compareOrder102(resolve(pair).rows),r=isShared?shared.r:room,diffs=isShared?shared.diff:active==='summary'&&onlyDifferences102,adults=isShared?shared.adults:count66(compareCount);
 if(rows.length<2||!validRoom(r))return notice('اختار برنامجين على الأقل للمقارنة');
 compare71Open(rows,r,link(rows,r,diffs,adults),diffs,tableModel71(rows,r,diffs,adults),comparePreviewKey66)
}
window.compare71OpenLocal=openCurrentCompare128;
document.addEventListener('pointerdown',e=>{if(e.isPrimary!==false&&e.button===0&&e.target.closest(compareShareTrigger128)&&document.activeElement?.matches(compareCountInput128))e.preventDefault()},true);
document.addEventListener('click',e=>{
 const btn=e.target.closest(compareShareTrigger128);if(btn){e.preventDefault();e.stopImmediatePropagation();openCurrentCompare128();return}
 const back=e.target.closest('[data-compare-return66]');if(back){leaveShared();go('compare')}
},true);
document.addEventListener('change',e=>{
 if(!shared)return;
 if(e.target.matches('[data-compare-adults66]')){const n=Number(e.target.value);if(!Number.isInteger(n)||n<1||n>50){e.target.value=shared.adults;return notice('اختار عددًا من 1 إلى 50')}shared.adults=n;const u=new URL(location.href);u.searchParams.set('adults',String(n));history.replaceState(history.state,'',u.href);render();return}
 if(e.target.matches('[data-compare-room66]')&&validRoom(Number(e.target.value))){shared.r=Number(e.target.value);const u=new URL(location.href);u.searchParams.set('room',String(shared.r));history.replaceState(history.state,'',u.href);render()}
 if(e.target.matches('[data-compare-diff66]')){shared.diff=e.target.checked;const u=new URL(location.href);if(shared.diff)u.searchParams.set('diff','1');else u.searchParams.delete('diff');history.replaceState(history.state,'',u.href);render()}
});
if(shared){setTimeout(()=>{const u=new URL(location.href);if(u.searchParams.has('localcompare')){u.searchParams.delete('localcompare');history.replaceState(history.state,'',u.href)}starting=false;go('summary')},0)}
/* WhatsApp: require traveler and payment choices before opening the reviewed draft. */
function draft(b,o,x){return bookingPrefix69(trip77InquiryText(o,x.s,b.context126))}
const draw=window.drawBooking112,launch=window.launchBooking112;
window.drawBooking112=function(){
 draw();const b=booking112,o=b&&activeBooking112(b.id);if(!b||b.fast137||!o||b.channel!=='wa'||!publicTripURL49(o))return;
 const x=b.review66||(b.review66={s:trip81Norm(b.selection||trip72State(o)),reviewed:'',bad:{}});bookingClearReview126(b);
 const sheet=document.querySelector('.bookingSheet112');if(!sheet)return;const actions=sheet.querySelector('.bookingActions112'),panel=document.createElement('section');panel.className='bookingReview66';
 panel.innerHTML='<h3>راجع اختياراتك</h3><details data-family-edit186><summary>عدّل عدد المسافرين والغرف وطريقة الدفع</summary><div class="bookingFields66"><label>عدد البالغين<input data-field66="a" type="number" min="1" max="100" step="1" inputmode="numeric" value="'+x.s.a+'"></label><label>التسكين<select data-field66="r">'+rooms.map((r,i)=>'<option value="'+i+'" '+(x.s.r===i?'selected':'')+'>'+esc(r)+'</option>').join('')+'</select></label><label>هتدفع إزاي؟<select data-field66="pay">'+Object.entries(trip72Pays).map(([k,v])=>'<option value="'+k+'" '+(x.s.pay===k?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label></div><div data-bed139>'+fifthBox139(o,x.s,true)+'</div>' +trip81Fields(x.s)+'</details><p class="sub" style="white-space:pre-line" data-occupancy114 '+(trip72Occupancy114(x.s)?'':'hidden')+'>'+esc(trip72Occupancy114(x.s))+'</p><p class="sub" data-review-status66>راجع عدد المسافرين والغرف وطريقة الدفع. بعدها جهّز الرسالة وافتح واتساب بنفسك.</p><button data-review66 class="full">راجع الرسالة قبل واتساب</button><textarea readonly aria-label="معاينة رسالة واتساب" hidden style="display:none!important"></textarea>';
 (sheet.querySelector('.bookingPreview126')||sheet).append(panel);const proceed=actions?.querySelector('button.primary,a.bookingWaReady112'),preview=panel.querySelector('textarea'),status=panel.querySelector('[data-review-status66]'),ready=document.createElement('a'),copy=document.createElement('button');
 const review=panel.querySelector('[data-review66]');ready.className='primary bookingWaReady112 bookingWa126';ready.textContent='افتح واتساب مع '+(businessContacts112.find(c=>c.international===b.number)?.label||'فريق سفير');if(proceed)proceed.replaceWith(ready);else panel.append(ready);if(actions&&review){review.classList.add('primary','bookingWa126');actions.prepend(review)}copy.type='button';copy.textContent='نسخ تفاصيل الرسالة';const photo=document.createElement('button');photo.type='button';photo.className='minor';photo.dataset.optionalPhoto273='1';photo.textContent='أعد تجهيز صورة الاستفسار';panel.append(copy,photo);const textOnly=bookingTextAnchor186(b,actions||panel,()=>{const now=activeBooking112(b.id);return now&&!errors().length&&x.reviewed&&draft(b,now,x)===x.reviewed?x.reviewed:''});
 function hide(el){el.hidden=true;el.style.setProperty('display','none','important')}
 function show(el){el.hidden=false;el.style.removeProperty('display')}
 function invalidate(){bookingClearReview126(b);preview.value='';hide(preview);hide(ready);ready.removeAttribute('href');hide(textOnly);textOnly.removeAttribute('href');hide(copy);hide(photo);photo.textContent='أعد تجهيز صورة الاستفسار';show(review)}
 function fieldId(el){return (el.dataset.field66||el.dataset.family81)+':'+(el.dataset.index81||'')}
 function errors(){return Object.values(x.bad).concat(trip81AgeIssue330(x.s)?[{msg:trip81AgeIssue330(x.s)}]:[])}
 function syncBackground(){b.selection=trip81Commit(o,x.s);b.room=x.s.r;if(active==='details'&&detail===o.id){const block=document.querySelector('#page .trip72Panel');if(block)block.outerHTML=trip72Panel(o);trip72RefreshThumb114(o,x.s);if(typeof share69Prepare==='function')share69Prepare();window.SafirDetail122?.refresh(o,x.s)}bookingRefreshFamily126(o,b,errors().length>0);if(!errors().length)bookingWarmImage274(b)}
 function edit(e){const el=e.target,key=el.dataset.field66||el.dataset.family81;if(!key)return;invalidate();const before=x.s,fid=fieldId(el),res=trip81Field(x.s,key,key==='fifth'?el.checked:el.value,Number(el.dataset.index81),!!el.validity?.badInput);
 if(res.msg){x.bad[fid]={msg:res.msg,val:el.value};trip81Error126(el,res.msg);status.textContent='';bookingRefreshFamily126(o,b,true);return}
 delete x.bad[fid];trip81Error126(el,'');x.s=res.s;
 if((key==='c'||key==='i')&&before[key]!==x.s[key]){panel.querySelector('[data-minors81]').innerHTML=trip81MinorMarkup(x.s);for(const k of Object.keys(x.bad))if(k.startsWith('ca:')||k.startsWith('cb:')||k.startsWith('ia:'))delete x.bad[k]}
 if(key==='r'){const adult=panel.querySelector('[data-field66=a]');if(!x.bad['a:'])adult.value=x.s.a}
 if(key==='a'||key==='r'){panel.querySelector('[data-bed139]').innerHTML=fifthBox139(o,x.s,true);roomLabels139(panel.querySelector('[data-field66=r]'),x.s.a)}
 const heading=document.getElementById('bookingTitle112');if(heading)heading.textContent=!quoteRoom139(x.s)?'استفسار عن توزيع خاص للغرف':trip72Price(o,x.s.r)===null?'استفسار عن سعر التسكين والتوافر':'استفسر عن الرحلة';const occupancy=panel.querySelector('[data-occupancy114]');if(occupancy){occupancy.textContent=trip72Occupancy114(x.s);occupancy.hidden=!occupancy.textContent}syncBackground();status.textContent=errors().length?'':'الاختيار اتحدث. راجع الرسالة قبل فتح واتساب.'}
 for(const el of panel.querySelectorAll('[data-field66],[data-family81]')){const bad=x.bad[fieldId(el)];if(bad){el.value=bad.val;trip81Error126(el,bad.msg)}}
 roomLabels139(panel.querySelector('[data-field66=r]'),x.s.a);if(errors().length)panel.querySelector('[data-family-edit186]').open=true;panel.addEventListener('input',edit);panel.addEventListener('change',edit);invalidate();bookingRefreshFamily126(o,b,errors().length>0);
 copy.addEventListener('click',async()=>{if(window.safirRevisionPending50?.())return notice('راجع التحديث الجديد قبل نسخ الرسالة.');const now=activeBooking112(b.id);if(!now||errors().length||!x.reviewed||draft(b,now,x)!==x.reviewed||!bookingCanonicalWA126(b,x.reviewed))return;try{await navigator.clipboard.writeText(x.reviewed);notice('تم نسخ الرسالة')}catch(_){preview.focus();preview.select();notice('حدد النص وانسخه يدويًا.')}});
 ready.addEventListener('click',e=>{const now=activeBooking112(b.id),href=bookingReadyWA112(b,x.reviewed||'');if(!now||errors().length||!x.reviewed||draft(b,now,x)!==x.reviewed||!href||ready.getAttribute('href')!==href){e.preventDefault();notice('راجع الرسالة الأول.')}});
 review.addEventListener('click',()=>{if(window.SafirControl81&&!window.SafirControl81.fresh()){status.textContent=window.SafirControl81.staleNote();return}invalidate();if(errors().length){status.textContent='';panel.querySelector('[data-family-edit186]').open=true;trip81FocusError126(panel);return}if(!b.number){status.textContent='اختار رقم واتساب من فريقنا.';return}const now=activeBooking112(b.id);if(!now||b.snapshot!==snapshot115(now)){status.textContent='العرض اتغير؛ افتح تفاصيله من جديد.';return}const content=draft(b,now,x);if(content.length>3500){status.textContent='الرسالة طويلة؛ تواصل مع المكتب بالاتصال.';return}syncBackground();x.reviewed=content;bookingMarkReviewed126(b,content);preview.value=content;show(preview);trip81ResizePreview126(preview);status.textContent='بنجهّز الصورة والرسالة مع بعض. راجعهم وابعتهم بنفسك.';if(!bookingCanonicalWA126(b,content)){status.textContent='راجع العرض الحالي.';return}bookingTextAction186(b,textOnly,content);textOnly.textContent='افتح واتساب بالنص فقط لو لزم';show(photo);hide(review);bookingPhoto126(b,content,panel,status,ready,copy,photo,preview)});
 photo.addEventListener('click',()=>{const now=activeBooking112(b.id);if(!now||errors().length||!x.reviewed||draft(b,now,x)!==x.reviewed||!bookingCanonicalWA126(b,x.reviewed)){status.textContent='راجع الرسالة الأول.';return}bookingPhoto126(b,x.reviewed,panel,status,ready,copy,photo,preview)})
};
window.launchBooking112=function(){const b=booking112,x=b?.review66;if(!x||b.channel!=='wa')return launch();const o=activeBooking112(b.id);if(!o||!x.reviewed||Object.keys(x.bad).length||trip81AgeIssue330(x.s)||draft(b,o,x)!==x.reviewed)return notice('راجع الرسالة الأول.');return launch()};
})();

;
