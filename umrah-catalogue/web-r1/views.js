let hubReturn110='',area='',airport='',kids=0,babies=0,filters=false,external=null,photo='',lastIDs='',lastURL=''
const navigate=(name,label,cls='')=>btn(label,`go('${name}')`,cls)
const head=s=>'<div class="top">'+back()+'<h2>'+s+'</h2></div>'
const short=(o)=>[o.title,o.period,o.hotel].filter(Boolean).join(' · ')
function isDemo(){return false}
function data(){
 let a=viewLocal?local():effectiveFeed().offers
 return a.filter(publicEligibleOffer105)
}
function badge(){$('status').textContent='الأسعار والتوفر النهائي حسب وقت الحجز'}
function go(t,id){if(active==='more'&&t!=='more')window.SafirServicesHub200?.capture('page');if(t==='filter'&&openFilter121())return;let sheetClosed=closeFilter121(false);if(booking112)closeBooking112(false);if(!PUBLIC_ROUTES.has(t))return notice('هذه الوظيفة غير متاحة في الكتالوج العام');if(active==='more'&&t!=='more')hubReturn110=t;else if(t==='home'||t==='more')hubReturn110='';if(t==='compare'&&active==='details'&&pair.includes(detail))compareFromTrip122(detail);if(t==='matcher')matchEnter121(active,id);if(t==='details'){groupTripSelection185(id);matchSelection121(id);prev=active;detail=id}if(active==='ad'&&t!=='ad'&&photo){URL.revokeObjectURL(photo);photo=''}if(active!==t&&typeof travel103Draft!=='undefined')travel103Draft={};familyCalcTransition169(active,t);active=t;document.body.dataset.view=active;render();if(typeof window.scrollTo==='function')window.scrollTo(0,0);$('viewport').scrollTop=0;if(sheetClosed)focusFilter121()}
function goHomeWebR2(){window.safirSectionMark218?.('home');if(active!=='home'&&window.safirSectionResume218?.('home')){go('home');return}homeReset109();go('home');if(typeof window.scrollTo==='function')window.scrollTo(0,0)}
function goProgramsWebR2(){if(active!=='home'){window.safirSectionResume218?.('home','jump');go('home')}window.safirSectionMark218?.('programs');const r=$('results');if(r&&typeof r.scrollIntoView==='function')r.scrollIntoView({block:'start',behavior:'auto'})}
function goBack(){if(typeof closeCompare71==='function'&&closeCompare71())return true;if(closePortal47())return true;if(active==='explorer118Page'){go('more');return true;}if(closeStories121())return true;if(closeFilter121())return true;if(closeBooking112())return true;if(active==='firm'&&companyTripBack112){const c=companyTripBack112;companyTripBack112=null;go('details',c.id);prev=c.previous;drawTabs();return true}if(hubReturn110&&active===hubReturn110){hubReturn110='';go('more');return true}if(active==='details'){go(prev);return true}if(active==='nationalCompany46'){national46Back();return true}if(active==='national46'){go('home');return true}if(['media47','supplies47','draft47','official47','check47'].includes(active)){go('more');return true}if(active==='firm'){if(lastFirmTab==='national46')national46Back();else go(lastFirmTab);return true}if(['phase2Travel','hotel103','meeting103','bus103','steps103','bags103','report103'].includes(active)){go('travel103');return true}if(['umrah','hajj','verify','faq','packing','ritualCounter'].includes(active)){go('guides');return true}if(active==='majlis106Questions'){go('majlis106Main');return true}if(active==='summary'){go('compare');return true}if(active==='filter'){go('home');return true}if(active==='catalog100'){go(catalogReturn100);return true}if(active==='sharedCatalog79'||active==='liveResults82'){go('home');return true}if(active==='home'){if(window.scrollY>15||$('viewport').scrollTop>15){window.scrollTo(0,0);$('viewport').scrollTop=0;return true}return false}go('more');return true}
function toggle(id,heart){toggleState121(id,heart)}
// Quick glance reads only existing public structured fields. No price, source or availability inference.
const glanceOpen218=new Set(),glanceMoreOpen221=new Set();
function glanceMoreSet221(id,open){if(open){if(glanceMoreOpen221.size>=100)glanceMoreOpen221.delete(glanceMoreOpen221.values().next().value);glanceMoreOpen221.add(id)}else glanceMoreOpen221.delete(id)}
function glanceSet218(id,open,el){if(open){if(glanceOpen218.size>=100)glanceOpen218.delete(glanceOpen218.values().next().value);glanceOpen218.add(id)}else{glanceOpen218.delete(id);if(el)quickDismiss238(el,id)}}
function quickGlance218(o){
 const rows=[],add=(label,value)=>{const v=safePublicText100(String(value||'')).trim();if(v&&v.length<=170)rows.push('<div><dt>'+esc(label)+'</dt><dd>'+esc(v)+'</dd></div>')};
 const i=window.Itinerary121?.itinerary(o);add('مطار السفر',o.airport);add('الطيران والمسار',o.flight);if(i?.end)add('موعد العودة المعلن',i.end);if(i?.nights){add('ليالي مكة',nightsLabel175(i.nights.m));add('ليالي المدينة',nightsLabel175(i.nights.d))}if(i?.order)add('بداية الرحلة',i.order==='m'?'مكة أولًا':'المدينة أولًا');add('الخدمات المشمولة',o.included);add('غير المشمول',o.excluded);add('الوجبات',o.meals);
 const body=rows.length?'<dl>'+rows.slice(0,2).join('')+'</dl>':'<p>باقي بيانات البرنامج تُراجع من التفاصيل والإعلان.</p>';
 const more=rows.length>2?'<details class="v1GlanceMore221" '+(glanceMoreOpen221.has(o.id)?'open ':'')+'ontoggle="glanceMoreSet221(\''+esc(o.id)+'\',this.open)"><summary>معلومات أكتر عن الرحلة</summary><dl>'+rows.slice(2).join('')+'</dl></details>':'';

 return '<details class="v1QuickGlance218" '+(glanceOpen218.has(o.id)?'open ':'')+'ontoggle="glanceSet218(\''+esc(o.id)+'\',this.open,this)"><summary>لمحة سريعة</summary><div class="v1GlanceContent218">'+body+more+quickEstimate238(o)+'<small>المعلومات حسب الإعلان؛ راجع الشروط والتوفر في زر تفاصيل الرحلة أسفل المعاينة.</small></div></details>'
}

/* Compact per-program selection. Existing family validation/calculator and booking state are authoritative.
 * No filtering, global-room change, new booking action, or automatic send. */
function quickState238(o){
 if(!trip72States.has(o.id)&&active==='home'){
  const g=typeof currentGroup180==='function'?currentGroup180():null;
  if(g&&validRoom139(g.room,g.count))return trip81Norm({r:g.room,a:g.count,pay:'ask',quote:trip72Price(o,g.room),fromLink:false});
 }
 return trip72State(o);
}
function quickCta238(o,s){return quoteRoom139(s)?detailCta122(o,s.r):'استفسر عن توزيع خاص للغرف'}
function quickSummary238(o,s){
 const current=trip72Price(o,s.r),valid=quoteRoom139(s),fresh=(!window.SafirControl81||window.SafirControl81.fresh())&&!window.safirRevisionPending50?.();
 const price=valid&&current!==null?'<div class="quickPrice238"><span>'+esc(roomPriceLabel114(s.r))+'</span><b>'+esc(priceDisplay106(o,s.r))+'</b></div>':'';
 const lines=trip81CostLines(o,s).map(x=>'<p>'+esc(x).replace(/\n/g,'<br>')+'</p>').join('');
 const caution=!fresh?'السعر من آخر بيانات محفوظة؛ حدّث قبل المتابعة.':priceCaution95(o);
 return price+lines+(caution?'<small>'+esc(caution)+'</small>':'');
}
function quickEstimate238(o){
 const s=quickState238(o),id=esc(o.id);
 const choices=rooms.map((r,i)=>'<option value="'+i+'" '+(s.r===i?'selected ':'')+(validRoom139(i,s.a)?'':'disabled')+'>'+esc(r+(validRoom139(i,s.a)?'':' · غير مناسب للعدد'))+'</option>').join('');
 return '<section class="quickEstimate238" data-quick-trip238="'+id+'" aria-label="حسبة سريعة للبرنامج"><h4>حسبة سريعة للبرنامج</h4><div class="quickFields238"><label>نوع الغرفة<select data-quick-field238="r">'+choices+'</select></label><label>عدد البالغين<input type="number" min="1" max="100" step="1" inputmode="numeric" data-quick-field238="a" value="'+s.a+'"></label></div><small>الرباعي بالمشاركة لأي عدد؛ الثنائي لفردين لكل غرفة والثلاثي لثلاثة.</small><div data-quick-bed238>'+fifthBox139(o,s)+'</div><details class="quickFamily238" '+(s.c||s.i?'open':'')+'><summary>أطفال ورضّع (اختياري)</summary>'+trip81Fields(s)+'</details><div class="quickQuote238" data-quick-summary238 aria-live="polite">'+quickSummary238(o,s)+'</div><p class="quickStatus238" data-quick-status238 role="status" hidden></p><small>الحسبة هنا للبرنامج المختار فقط، وسعر الكارت حسب فلاتر البحث. اختياراتك تنتقل إلى التفاصيل والاستفسار؛ التوفر والشروط حسب وقت الحجز.</small></section>';
}
function quickActionState238(panel,o){
 const card=panel.closest('.shopTrip110');if(!card)return;
 const invalid=!!panel.querySelector('[aria-invalid="true"]'),blocked=invalid||!o;
 for(const b of card.querySelectorAll('.shopBook112,.cardTools180 button')){
  if(blocked){if(!b.disabled)b.dataset.quickBlocked238='1';b.disabled=true}
  else if(b.dataset.quickBlocked238==='1'){delete b.dataset.quickBlocked238;b.disabled=false}
 }
 const cta=card.querySelector('.shopBook112');if(cta&&o)cta.textContent=quickCta238(o,quickState238(o));
 const summary=panel.querySelector('[data-quick-summary238]'),status=panel.querySelector('[data-quick-status238]');
 if(summary)summary.hidden=blocked;if(status){status.hidden=!blocked;status.textContent=!o?'البرنامج اتغيّر؛ راجع نتائج البحث من جديد.':invalid?'راجع القيمة غير الصحيحة قبل المتابعة، أو اقفل اللمحة للرجوع لآخر اختيار صحيح.':''}
}
function quickField238(el){
 const panel=el.closest('.quickEstimate238[data-quick-trip238]');if(!panel)return;
 const key=el.dataset.quickField238||el.dataset.family81;if(!['r','a','c','i','ca','cb','ia','fifth'].includes(key))return;
 const o=activeBooking112(panel.dataset.quickTrip238);if(!o){quickActionState238(panel,null);return}
 const k=Number(el.dataset.index81),before=quickState238(o),res=trip81Field(before,key,key==='fifth'?el.checked:el.value,k,!!el.validity?.badInput);
 if(res.msg){trip81Error126(el,res.msg);quickActionState238(panel,o);return}
 trip81Error126(el,'');
 // This is a deliberate per-program change only: do not mutate room/persons/filter or calculator draft.
 // Reuse the existing private-selection flag so optional ages/bed are not put in URL on opening details.
 const s=trip81Norm({...res.s,quote:trip72Price(o,res.s.r),fromLink:false,privateAdvisor:true});trip72States.set(o.id,s);
 if((key==='c'||key==='i')&&before[key]!==s[key]){const host=panel.querySelector('[data-minors81]');if(host)host.innerHTML=trip81MinorMarkup(s)}
 if(key==='a'||key==='r'){const bed=panel.querySelector('[data-quick-bed238]');if(bed)bed.innerHTML=fifthBox139(o,s);roomLabels139(panel.querySelector('[data-quick-field238="r"]'),s.a)}
 const summary=panel.querySelector('[data-quick-summary238]');if(summary)summary.innerHTML=quickSummary238(o,s);
 quickActionState238(panel,o);
}
function quickDismiss238(el,id){
 const panel=el?.querySelector('.quickEstimate238');if(!panel?.querySelector('[aria-invalid="true"]'))return;
 const o=activeBooking112(id);if(!o)return;
 panel.outerHTML=quickEstimate238(o);const next=el.querySelector('.quickEstimate238');if(next)quickActionState238(next,o);
}
document.addEventListener('input',e=>{const el=e.target;if(el?.closest('.quickEstimate238')&&el.tagName==='INPUT'&&el.type!=='checkbox')quickField238(el)},true);
document.addEventListener('change',e=>{const el=e.target;if(el?.closest('.quickEstimate238'))quickField238(el)},true);
// Only an invalid, uncommitted edit blocks this card's existing actions; normal details animation/routing is untouched.
function quickInvalidGuard238(e){const action=e.target.closest?.('.shopArtwork110,.cardActions73 button,.shopBook112,.cardTools180 button');if(!action||e.target.closest('a'))return;const panel=action.closest('.shopTrip110')?.querySelector('.quickEstimate238');if(!panel?.querySelector('[aria-invalid="true"]'))return;e.preventDefault();e.stopImmediatePropagation();const bad=panel.querySelector('[aria-invalid="true"]'),fold=bad?.closest('details');if(fold)fold.open=true;trip81FocusError126(panel)}
document.addEventListener('click',quickInvalidGuard238,true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')quickInvalidGuard238(e)},true);


function safirActionIcon220(kind){return window.SafirActionIcon315?.(kind)||''}
function safirActionLabel220(text){return '<span class="safirActionLabel220" aria-hidden="true">'+esc(text)+'</span>'}

function card(o){
 const id=o.id,chosen=pair.includes(id),saved=fav.includes(id),favLabel=saved?'إزالة من المفضلة':'حفظ في المفضلة',cmpLabel=chosen?'إزالة من المقارنة':eligiblePrice95(o,room)?'أضف إلى المقارنة':'قارن تفاصيل البرنامج';
 const v1=active==='home'&&window.programThumb106?.v1Parts?.(o,room,{format:fmt});
 if(v1)return `<section class="trip card shopTrip110 homeV1Card"><div class="shopArtwork110" role="button" tabindex="0" aria-label="تفاصيل البرنامج" onclick="go('details','${id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();go('details','${id}')}">${v1.media}</div><div class="v1CardBody">${v1.title}<div class="shopCardHead110">${cardCompanyIdentity202(o,true)}</div>${v1.facts}<div class="shopMeta110"><span>${esc(airportLabel77(o))}</span>${o.installments===true?'<span class="safirInstallmentInfo317">'+esc(installmentStatus72(o))+'</span>':''}${priceCaution95(o)?'<span class="shopWarn110" title="'+esc(priceCaution95(o))+'">'+esc(cardCaution95(o))+'</span>':''}</div>${v1.price}</div><div class="cardTools180" role="group" aria-label="إجراءات البرنامج"><button type="button" aria-label="${favLabel}" title="${favLabel}" aria-pressed="${saved}" class="heart cardIcon180 safirCardAction220" data-action-icon220="favorite" onclick="toggle('${id}',true)">${safirActionIcon220('favorite')}${safirActionLabel220('احفظ')}</button><button type="button" aria-label="${cmpLabel}" title="${cmpLabel}" aria-pressed="${chosen}" class="cardIcon180 cardCompare180 safirCardAction220 ${chosen?'accent':''}" data-action-icon220="compare" onclick="toggle('${id}')">${safirActionIcon220('compare')}${safirActionLabel220('قارن')}</button><button type="button" class="minor shareCard73 cardIcon180 safirCardAction220" data-action-icon220="share" title="مشاركة الرحلة" aria-label="مشاركة الرحلة" onclick="share69Open('${id}')">${safirActionIcon220('share')}${safirActionLabel220('ابعته')}</button></div>${swipeHandle122(o)}<div class="safirCardActions235 safirFallbackActions316"><div class="actions cardActions73"><button type="button" class="primary" onclick="go('details','${id}')">باقي التفاصيل</button></div><button type="button" class="shopBook112" onclick="openBooking112('${id}')">استفسر</button></div></section>`;
 return `<section class="trip card shopTrip110"><div class="shopCardHead110">${cardCompanyIdentity202(o,active!=='firm')}<div class="cardTools180" role="group" aria-label="إجراءات البرنامج"><button type="button" aria-label="${favLabel}" title="${favLabel}" aria-pressed="${saved}" class="heart cardIcon180 safirCardAction220" data-action-icon220="favorite" onclick="toggle('${id}',true)">${safirActionIcon220('favorite')}${safirActionLabel220('احفظ')}</button><button type="button" aria-label="${cmpLabel}" title="${cmpLabel}" aria-pressed="${chosen}" class="cardIcon180 cardCompare180 safirCardAction220 ${chosen?'accent':''}" data-action-icon220="compare" onclick="toggle('${id}')">${safirActionIcon220('compare')}${safirActionLabel220('قارن')}</button><button type="button" class="minor shareCard73 cardIcon180 safirCardAction220" data-action-icon220="share" title="مشاركة الرحلة" aria-label="مشاركة الرحلة" onclick="share69Open('${id}')">${safirActionIcon220('share')}${safirActionLabel220('ابعته')}</button></div></div>
 <div class="shopArtwork110" role="button" tabindex="0" aria-label="تفاصيل البرنامج" onclick="go('details','${id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();go('details','${id}')}">${thumbMarkup(o,false,room,true)}</div>
 <div class="shopMeta110"><span>${esc(airportLabel77(o))}</span>${o.installments===true?'<span class="safirInstallmentInfo317">'+esc(installmentStatus72(o))+'</span>':''}${priceCaution95(o)?'<span class="shopWarn110" title="'+esc(priceCaution95(o))+'">'+esc(cardCaution95(o))+'</span>':''}</div>
 ${swipeHandle122(o)}<div class="safirCardActions235 safirFallbackActions316"><div class="actions cardActions73"><button type="button" class="primary" onclick="go('details','${id}')">باقي التفاصيل</button></div><button type="button" class="shopBook112" onclick="openBooking112('${id}')">استفسر</button></div></section>`
}
function filter(){
 const menu=(id,label,choices,value)=>`<label>${label}<select id="${id}">${choices.map(x=>`<option value="${esc(x)}" ${x===value?'selected':''}>${esc(x||'الكل')}</option>`).join('')}</select></label>`
 const unique=k=>Array.from(new Set(['',...data().map(o=>o[k]).filter(Boolean)]))
 return head('فلترة البرامج')+`<form id="filterForm" onsubmit="applySearch(event)">
 <section class="card">
 ${menu('season','الموسم',['الكل','رجب','شعبان','رمضان','العشر الأواخر','شوال'],chip)}
 ${paymentSelect154('paymentFilter154',payment154)}
 ${menu('kind','نوع الغرفة',rooms,rooms[room])}
 <label>أقصى سعر للفرد بالجنيه<input type="number" inputmode="numeric" id="maxCost" value="${esc(limit)}" placeholder="أي سعر" min="0"></label>
 ${menu('zone','منطقة الفندق',unique('area'),area)}
 ${menu('governorate','محافظة الشركة',['',...(window.safirLocationGovOrder52?.(govs)||govs)],region)}
 ${menu('port','هتسافر من مطار إيه؟',airportChoices77(),airportChoice77(airport))}
 ${additionalFilters()}
 </section>
 <button class="primary">عرض النتائج</button>
 <button type="button" class="full" onclick="resetSearch()">امسح اختيارات البحث</button></form>`
}
function applySearch(e){
 e.preventDefault()
 const budget180=readBudget180();if(budget180.error){notice(budget180.error);return}
 if(!readExtraFilters())return;
 region=$('governorate').value;setSeasonPayment154($('season').value,$('paymentFilter154').value);room=rooms.indexOf($('kind').value);limit=budget180.limit;group180=budget180.count?budget180:null;area=$('zone').value;airport=$('port').value
 shopPage110=1;go('home')
}
function resetSearch(){homeReset109();go('home')}
function homeReset109(){group180=null;window.safirStatusReset109?.();resultCostFilter82='all';shopPage110=1;q=limit=area=airport=region='';chip='الكل';payment154='all';room=0;clearExtraFilters();priceDuration119=15;priceChoices119=[];priceUnranked119=0}
function facets109(){const a=[],push=(k,t)=>a.push([k,t]);if(month234)push('month234','شهر السفر: '+new Intl.DateTimeFormat('ar-EG',{month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(2027,Number(month234)-1,1))));if(hotel234)push('hotel234','فندق مكة: '+hotel234.split(':').slice(1).join(':'));if(madina234)push('madina234','فندق المدينة: '+madina234.split(':').slice(1).join(':'));if(q)push('q','البحث: '+q);if(chip!=='الكل')push('season','الموسم: '+chip);if(payment154!=='all')push('payment','الدفع: '+paymentLabels154[payment154]);if(room!==0)push('room','التسكين: '+rooms[room]);if(limit!=='')push('budget',currentGroup180()?'إجمالي البالغين ('+group180.count+') حتى '+group180.total+' جنيه':'حتى '+limit+' جنيه للفرد');if(area)push('area','المنطقة: '+area);if(airport)push('airport','المطار: '+airportChoice77(airport));if(region)push('region','المحافظة: '+region);if(dateFrom||dateTo)push('date','السفر: '+[dateFrom,dateTo].filter(Boolean).join(' إلى '));if(durationMin||durationMax)push('duration','المدة: '+[durationMin,durationMax].filter(Boolean).join(' إلى ')+' يوم');if(searchCompany){const o=data().find(o=>groupKey(companyName(o))===searchCompany);push('company','الشركة: '+(o?companyName(o):searchCompany))}if(sortMode!=='default')push('sort','الترتيب: '+({'price':'الأقل سعرًا لنفس المدة','dayPrice':'الأقل / يوم لنفس المدة','date':'أقرب سفر','latest60':'آخر تحديث','days':'أقصر مدة'}[sortMode]||sortMode));if(sortMode==='price'||sortMode==='dayPrice')push('priceDays','نفس المدة: '+priceDuration119+' يوم');if(resultCostFilter82!=='all')push('cost','حالة السعر: '+({complete:'سعر قابل للمقارنة',variable:'تكلفة متغيرة',verify:'تحتاج تأكيد',request:'سعر عند الطلب'}[resultCostFilter82]||''));return a}
function removeFacet109(k){switch(k){case'month234':month234='';break;case'hotel234':hotel234='';break;case'madina234':madina234='';break;case'q':q='';break;case'season':chip='الكل';break;case'payment':payment154='all';break;case'room':roomTransition121(0);break;case'budget':group180=null;limit='';break;case'area':area='';break;case'airport':airport='';break;case'region':region='';break;case'date':dateFrom=dateTo='';break;case'duration':durationMin=durationMax='';break;case'company':searchCompany='';break;case'sort':case'priceDays':sortMode='default';priceDuration119=15;break;case'cost':resultCostFilter82='all';break;default:return}shopPage110=1;const y=window.scrollY,v=$('viewport')?.scrollTop||0;render();requestAnimationFrame(()=>{window.scrollTo(0,y);if($('viewport'))$('viewport').scrollTop=v})}
function shortFacet218(k,label){
 if(k==='date'&&/^\d{4}-\d\d-01$/.test(dateFrom)&&/^\d{4}-\d\d-\d\d$/.test(dateTo)&&dateTo.slice(0,7)===dateFrom.slice(0,7)){const [y,m]=dateFrom.split('-').map(Number),last=new Date(Date.UTC(y,m,0)).toISOString().slice(0,10);if(dateTo===last)return new Intl.DateTimeFormat('ar-EG',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(dateFrom+'T00:00:00Z'))}
 return ['airport','season','payment','region'].includes(k)?String(label).replace(/^[^:]+:\s*/,''):label
}
function facetMarkup109(rows=facets109()){return rows.length?'<small class="facetTitle218">اختياراتك الحالية</small><div class="facetsRow218">'+rows.map(([k,t])=>'<button type="button" class="minor facet218" data-facet218="'+k+'" onclick="removeFacet218(\''+k+'\')" aria-label="إزالة '+esc(t)+'">'+esc(shortFacet218(k,t))+' <span aria-hidden="true">×</span></button>').join('')+'<button type="button" class="facetClear218" onclick="clearFacets218()">مسح الكل</button></div>':''}
function syncActiveFacets218(){
 if(active!=='home')return;const wrap=document.querySelector('.webSearchWrapR2'),box=wrap?.querySelector('.shopSearch110');if(!box)return;const closed=window.safirStatus60?.().mode==='closed',all=facets109(),rows=closed?all.filter(([k])=>k==='q'||k==='date'):all;
 let slot=wrap.querySelector('#activeFilters218');if(!rows.length){slot?.remove();return}const signature=JSON.stringify(rows);if(slot?.dataset.signature218===signature)return;
 if(!slot){slot=document.createElement('section');slot.id='activeFilters218';slot.setAttribute('aria-label','الفلاتر النشطة');box.after(slot)}slot.dataset.signature218=signature;slot.innerHTML=facetMarkup109(rows)
}
function removeFacet218(k){removeFacet109(k);requestAnimationFrame(()=>{syncActiveFacets218();(document.querySelector('#activeFilters218 .facet218')||document.querySelector('.shopSearch110 input'))?.focus({preventScroll:true})})}
function clearFacets218(){const y=scrollY,z=$('viewport')?.scrollTop||0;resetSearch();requestAnimationFrame(()=>{window.scrollTo(0,y);if($('viewport'))$('viewport').scrollTop=z;document.querySelector('.shopSearch110 input')?.focus({preventScroll:true})})}

function priceFacetBase109(includeOtherDuration=false){syncExactDuration153();const before={sortMode,limit,resultCostFilter82,priceChoices119,priceUnranked119};try{sortMode='default';limit='';resultCostFilter82='all';const rows=window.filteredOffers100();return rows.filter(o=>{const strict=before.sortMode==='price'||before.sortMode==='dayPrice';if(strict&&!includeOtherDuration&&!priceDurationMatch153(o))return false;if(before.limit!==''){const v=o.prices?.[room];if(!Number.isFinite(v)||v<=0||DurationPrice119.currency(o)!=='EGP'||v>Number(before.limit))return false}return true})}finally{({sortMode,limit,resultCostFilter82,priceChoices119,priceUnranked119}=before)}}
function uncertainFacet109(){return priceFacetBase109().filter(o=>!eligiblePrice95(o,room))}
const more138=new Map();
function reason138(o){
 const risk=fareRisk95(o),a=[];
 if(!(o.prices?.[room]>0))a.push('سعر الغرفة دي غير معلن');
 if(!DurationPrice119.duration(o))a.push(DurationPrice119.dateDurationIssue(o)||'مدة الرحلة محتاجة تأكيد');
 if(partialFlight105(o))a.push('تذكرة الطيران مش مشمولة');else if(risk.air)a.push('سعر التذكرة ممكن يتغير');
 if(risk.fx)a.push('السعر مرتبط بسعر الصرف');if(risk.fees)a.push('رسوم إضافية محتملة');if(airfareUnclear106(o))a.push('شمول بعض التكاليف غير مؤكد');
 if(startPrice95(o))a.push('السعر بيبدأ من مبلغ مبدئي');
 if(!a.length&&partialCost106(o))a.push('في تكاليف محتاجة تأكيد');
 return a.join(' · ')||'محتاجين نأكد السعر والخدمات المشمولة مع الشركة'
}
function announcedPrice153(o){return Number.isFinite(o?.prices?.[room])&&o.prices[room]>0}
function sortedAnnounced153(rows){return [...rows].sort((a,b)=>{const ca=DurationPrice119.currency(a),cb=DurationPrice119.currency(b);return (ca==='EGP'?0:1)-(cb==='EGP'?0:1)||ca.localeCompare(cb)||a.prices[room]-b.prices[room]||String(a.id).localeCompare(String(b.id))})}
function priceGroup153(rows,kind){return kind==='announced'?sortedAnnounced153(rows.filter(announcedPrice153)):kind==='request'?rows.filter(o=>!announcedPrice153(o)):rows}
function other138(rows,dates=false,kind=''){rows=priceGroup153(rows,kind);
 if(!rows.length)return '';
 const key=JSON.stringify([dates,kind,room,sortMode,priceDuration119,dateFrom,dateTo,rows.map(o=>o.id)]);
 const count=Math.min(rows.length,more138.get(key)||6);
 const title=dates?'برامج رمضان بموعد هجري':kind==='budget'?'رحلات سعرها المعلن في حدود فلوسك':kind==='announced'?'أسعار معلنة تحتاج تأكيدًا':kind==='request'?'برامج بدون سعر معلن':'عروض خارج ترتيب الأقل سعرًا';
 const note=kind==='budget'?'الأسعار المعلنة في حدود اختيارك. محتاجين نأكد التكلفة النهائية مع الشركة، وممكن تزيد عن الميزانية.':dates?'موعد السفر بالميلادي محتاج تأكيد. البرامج دي مش محسوبة ضمن الشهر المختار.':kind==='request'?'السعر غير معلن لنوع الغرفة المختار؛ اسأل فريق سفير عن السعر والتوفر.':kind==='announced'?'الترتيب تصاعدي حسب مبلغ الفرد المُعلن داخل كل عملة فقط، وليس التكلفة النهائية. لا تُقارن هذه الأسعار بالأسعار المكتملة.'+(limit!==''?' التكلفة النهائية ممكن تتجاوز ميزانيتك.':''):'دي أسعار معلنة محتاجة تأكيد قبل المقارنة.';
 return '<section class="other138 card" '+(dates?'data-hijri':kind?'data-price-group="'+kind+'"':'')+' aria-label="'+title+'"><h3>'+title+' ('+rows.length+')</h3><p>'+note+'</p><div class="shopGrid110">'+rows.slice(0,count).map(o=>'<div class="wrap138"><b>'+esc(dates?o.period:reason138(o))+'</b>'+card(o)+'</div>').join('')+'</div>'+(count<rows.length?'<button class="full minor" onclick="moreOffers138(this)">عرض المزيد · '+count+' من '+rows.length+'</button>':'')+'</section>'
}
function pending138(){
 if(!dateFrom||!dateTo||dateFrom.slice(0,7)!==dateTo.slice(0,7)||!dateFrom.endsWith('-01')||new Date(Date.parse(dateTo)+86400000).getUTCDate()!==1)return [];
 const old=[dateFrom,dateTo];
 try{dateFrom=dateTo='';return costFilter82(priceFacetBase109()).filter(o=>!o.start&&/رمضان/.test(o.period))}
 finally{[dateFrom,dateTo]=old}
}
function moreOffers138(btn){
 const box=btn.closest('.other138'),dates=box.hasAttribute('data-hijri'),kind=box.dataset.priceGroup||'';
 const rows=dates?pending138():priceGroup153(uncertainFacet109(),kind);
 const key=JSON.stringify([dates,kind,room,sortMode,priceDuration119,dateFrom,dateTo,rows.map(o=>o.id)]);
 if(more138.size>16)more138.clear();
 more138.set(key,(more138.get(key)||6)+12);showResults()
}
function outsideDuration153(){const excluded=priceFacetBase109(true).filter(o=>!priceDurationMatch153(o)&&DurationPrice119.duration(o)===null);return excluded.length?'<section class="card" aria-label="مدد أخرى تحتاج تأكيدًا"><p>فيه '+programsLabel122(excluded.length)+' بمدة غير مؤكدة خارج عدد النتائج للمدة المختارة. تقدر تشوفهم في كل العروض بعد إلغاء ترتيب نفس المدة.</p><button type="button" class="minor" onclick="removeFacet109(\'sort\')">عرض باقي العروض</button></section>':''}
function emptyPrice153(){if(!['all','complete'].includes(resultCostFilter82))return 'مفيش برامج مطابقة لحالة السعر المختارة حاليًا.';const u=uncertainFacet109(),a=u.filter(announcedPrice153).length,b=u.length-a;return 'مفيش سعر مكتمل قابل للمقارنة للمدة والتسكين المختارين حاليًا.'+(u.length?' عدد البرامج بسعر معلن يحتاج تأكيدًا: '+a+'، وبدون سعر معلن: '+b+'؛ '+(resultCostFilter82==='all'?'شوف البدائل تحت.':'اختار كل العروض لمراجعة البدائل.'):'')}
// The main count includes only comparable offers; make the other price groups visible before the cards.
function priceRankingSummary179(rows){
 if(sortMode!=='price'&&sortMode!=='dayPrice')return '';
 const comparable=rows.filter(o=>eligiblePrice95(o,room)).length;
 const announced=rows.filter(o=>!eligiblePrice95(o,room)&&announcedPrice153(o)).length;
 const request=rows.length-comparable-announced;
 const selected=resultCostFilter82;
 const jump=kind=>`<button type="button" class="minor" onclick="document.querySelector('#results [data-price-group=&quot;${kind}&quot;]')?.scrollIntoView({block:'start',behavior:'auto'})">${kind==='announced'?'عرض الأسعار المعلنة بالترتيب':'عرض برامج بدون سعر معلن'}</button>`;
 const note=selected==='variable'||selected==='verify'?'الفئة المعروضة مرتبة حسب مبلغ الفرد المعلن داخل نفس العملة، وليس التكلفة النهائية.':selected==='request'?'الفئة المعروضة لا يوجد لها سعر معلن للتسكين المختار.':'الأسعار القابلة للمقارنة أولًا، ثم الأسعار المعلنة التي تحتاج تأكيدًا مرتبة داخل كل عملة، ثم البرامج بدون سعر معلن.';
 const actions=selected==='all'?(announced?jump('announced'):'')+(request?jump('request'):''):`<button type="button" class="minor" onclick="resultCostSet82('all')">عرض كل فئات الأسعار</button>`;
 return '<section class="card" id="priceRankSummary179" aria-label="ملخص ترتيب الأسعار"><strong>نتائج المدة المختارة: '+rows.length+'</strong><p class="sub">قابلة للمقارنة: '+comparable+' · بسعر معلن يحتاج تأكيدًا: '+announced+' · بدون سعر معلن: '+request+'</p><p class="sub">'+note+' المبالغ المعلنة ليست ضمانًا للسعر النهائي أو التوفر.</p>'+(actions?'<div class="actions">'+actions+'</div>':'')+'</section>'
}
function uncertainMarkup109(){if(sortMode==='price'||sortMode==='dayPrice'){if(resultCostFilter82!=='all')return '';const rows=uncertainFacet109();return other138(rows,false,'announced')+other138(rows,false,'request')+outsideDuration153()}if(resultCostFilter82!=='all'||!(limit!==''||sortMode==='price'||sortMode==='dayPrice'))return '';const rows=uncertainFacet109();return other138(rows,false,'budget')}

function offerQueryMatch72(o,query){const ref=window.SafirProgramReference173;if(ref?.isQuery(query))return ref.resolve(query)===o.id;const license=window.SafirProgramNumber206?.license(query);if(license)return normalize091(o.license||companyLicense(o.company))===license;const s=normalize091(query);if(/^\d+$/.test(s)&&s.length<=8)return normalize091(o.license||companyLicense(o.company))===s;return norm([areaFor(o),o.title,o.hotel,o.area,o.period,o.madina,o.company,o.airport].join(' ')).includes(norm(query))||!!window.SafirMarketingName338?.matches(o,query)}
function filteredOffers100(){
 if(!['all','complete'].includes(resultCostFilter82)&&(limit!==''||sortMode==='price'||sortMode==='dayPrice')){const rows=costFilter82(uncertainFacet109());return ['price','dayPrice'].includes(sortMode)&&resultCostFilter82!=='request'?sortedAnnounced153(rows):rows}
 let a=visibleOffers102().filter(o=>extraFilter(o)&&(!region||areaFor(o)===region)&&offerQueryMatch72(o,q)&&(!area||o.area===area)&&airportMatch70(o,airport)&&(!limit||budgetEligible121(o,room)&&o.prices[room]<=Number(limit))&&(chip==='الكل'||norm([o.title,o.period,o.season||''].join(' ')).includes(norm(chip)))&&paymentMatches154(o))
 if(sortMode==='price'||sortMode==='dayPrice')return costFilter82(durationRows119(a));sortOffers(a);return costFilter82(a)
}
// R172: count actual alternatives and preview the effect of removing only the budget.
function withoutBudget172(){
 const before={limit,priceDuration119,priceChoices119,priceUnranked119};
 try{limit='';const rows=filteredOffers100(),basis=resultCostBase82();return {count:rows.length,review:rows.filter(o=>!eligiblePrice95(o,room)).length,extra:resultCostFilter82==='all'&&['price','dayPrice'].includes(sortMode)?basis.filter(o=>!eligiblePrice95(o,room)).length:0}}
 finally{({limit,priceDuration119,priceChoices119,priceUnranked119}=before)}
}
function budgetHelp240(){return '<div class="safirHelp240"><b>أحمد شريف – سفير الحرمين</b><span>معاك في اختيار رحلتك · 01150337383</span><button class="minor full" type="button" onclick="advisor117.start()">خلّينا نساعدك تلاقي الرحلة المناسبة</button></div>'}
function budgetHint172(basis,r,key,without,action){
 const exact=basis.filter(o=>eligiblePrice95(o,r)).length,review=basis.length-exact;
 const noExact=exact===0;if(noExact&&typeof without==='function')without=without();
 return '<section class="card" id="budgetHint172" aria-label="ملخص البحث بالميزانية"><strong>'+(!noExact?'لقينالك '+exact+' رحلة بسعر مكتمل في حدود فلوسك':review?'لقينالك '+review+' '+(review===1?'رحلة':review>=3&&review<=10?'رحلات':'رحلة')+' سعرها المعلن في حدود فلوسك 🎉':'ملقيناش سعر معلن في حدود فلوسك دلوقتي')+'</strong><p class="sub">'+(review?(noExact?'محتاجين بس نأكد التكلفة النهائية مع الشركة؛ ممكن تزيد عن ميزانيتك.':'فيه '+review+' بدائل بسعر معلن داخل الحد المختار؛ لكن التكلفة الكاملة أو المدة تحتاج تأكيدًا.'):'مفيش بدائل بسعر معلن داخل الحد المختار حاليًا.')+(noExact&&!review?' ده مش معناه إن ميزانيتك غير كافية أو إن مفيش رحلات تانية.':'')+'</p>'+(key!=='all'&&review?' <small>استعرض كل العروض والبدائل لتشوف الفئات الأخرى.</small>':'')+(!noExact||review&&key==='all'?'':'<p>بدون حد الميزانية، هتشوف '+without.count+' عروض بنفس باقي الاختيارات'+(without.review?' (منها '+without.review+' تحتاج تأكيدًا)':'')+(without.extra?'، بالإضافة إلى '+without.extra+' بدائل تحتاج تأكيدًا':'')+'.</p><button type="button" class="minor full" onclick="'+action+'">عرض النتائج بدون حد الميزانية</button>')+'</section>'
}
// Result controls remain reachable but folded on successful, explicitly filtered searches.
// The original row builders, counts, sort, cost eligibility and price disclosures are unchanged.
let resultOptionsOpen219=false,resultOptionsQuery219='';
function resultOptionsEligible219(filtered,count){const query=String(q||'').trim();if(query!==resultOptionsQuery219){resultOptionsQuery219=query;resultOptionsOpen219=false}if(!filtered){resultOptionsOpen219=false;return false}return count>0}
function resultOptionsSet219(open){resultOptionsOpen219=!!open}
function resultOptionsMarkup219(content,archive=false){const labels={all:'كل العروض',complete:'قابل للمقارنة',variable:'سعر متغيّر',verify:'السعر أو المدة يحتاج تأكيدًا',request:'سعر عند الطلب'};const activeLabel=archive?'المواعيد السابقة أو المقفولة':['برامج حالية',rooms[room],labels[resultCostFilter82]||labels.all].join(' · ');return '<details id="resultsOptions219" class="resultsOptions219" '+(resultOptionsOpen219?'open ':'')+'ontoggle="if(this.isConnected)resultOptionsSet219(this.open)"><summary><strong>رتّب الرحلات على مزاجك</strong><small>'+esc(activeLabel)+'</small></summary><div class="resultsOptionsBody219">'+content+'</div></details>'}

function showResults(){
 const a=filteredOffers100(),costBase=resultCostBase82();if(['price','dayPrice'].includes(sortMode)&&!['all','complete'].includes(resultCostFilter82)){priceChoices119=[...new Set([...priceFacetBase109(true).map(advertisedDuration153),priceDuration119])].filter(n=>Number.isInteger(n)&&n>=1&&n<=99).sort((a,b)=>a-b)}const filtered=!!(month234||hotel234||madina234||room!==0||resultCostFilter82!=='all'||q||area||airport||limit||region||chip!=='الكل'||payment154!=='all'||dateFrom||dateTo||durationMin||durationMax||searchCompany||sortMode!=='default');
 const rail=$('shopDiscovery110');if(rail)rail.hidden=filtered;document.querySelectorAll('.shopChips110 button').forEach((b,i)=>b.setAttribute('aria-pressed',String(shopChipActive154(['all','price','borg','installments','ramadan','date'][i]))));
 const initial=shopInitial127(),count=Math.min(a.length,initial*shopPage110),storyRow278=storyRow121();
 const budgetReviewOnly240=limit!==''&&sortMode!=='price'&&sortMode!=='dayPrice'&&resultCostFilter82==='all'&&!a.length&&costBase.some(o=>!eligiblePrice95(o,room));
 const compact=resultOptionsEligible219(filtered,a.length||budgetReviewOnly240),headline=`<div class="shopResultsHead110"${compact?' data-compact-results219="1"':''}><h2>${limit!==''?(budgetReviewOnly240?'رحلات بسعر معلن في حدود فلوسك':(['all','complete'].includes(resultCostFilter82)?'مطابقات الميزانية':'بدائل حسب السعر')):['price','dayPrice'].includes(sortMode)&&['all','complete'].includes(resultCostFilter82)?'عروض قابلة للمقارنة': 'البرامج'} <small role="status" aria-live="polite">(${budgetReviewOnly240?costBase.filter(o=>!eligiblePrice95(o,room)).length:a.length})</small><span class="layout109Shown" aria-live="polite">${budgetReviewOnly240?'السعر النهائي محتاج تأكيد':'معروض '+count+' من '+a.length}</span></h2>`,controls=`<div${compact?' class="resultRoomSort219"':''}>${roomSelect('shopPage110=1;render()')}<select aria-label="ترتيب البرامج" onchange="sortMode=this.value;shopPage110=1;showResults()">${[['default',typeof window.safirLocationSortLabel52==='function'?window.safirLocationSortLabel52():'الإسكندرية أولًا'],['price','الأقل سعرًا لنفس المدة'],['date','أقرب سفر'],['latest60','آخر تحديث'],['days','أقصر مدة'],['dayPrice','الأقل / يوم لنفس المدة']].map(([v,t])=>'<option value="'+v+'" '+(sortMode===v?'selected':'')+'>'+t+'</option>').join('')}</select></div>`;
 const costControls=resultCostBar82(costBase,room,resultCostFilter82,false,limit!=='')+(group66Eligible()?group66Checkbox():'')+(sortMode==='price'||sortMode==='dayPrice'?durationSelector119():'');
 // Budget and ranking explanations are deliberately outside the fold.
 const budgetNote=limit!==''?budgetHint172(costBase,room,resultCostFilter82,()=>withoutBudget172(),"removeFacet109('budget')"):'',rankNote=priceRankingSummary179(costBase);
 $('results').innerHTML=compact?headline+'</div>'+resultOptionsMarkup219(controls+costControls)+budgetNote+rankNote:headline+controls+'</div>'+budgetNote+costControls+rankNote;
 $('results').insertAdjacentHTML('beforeend',(filtered&&!facets109().length?'<button class="shopReset110 minor" onclick="shopPage110=1;resetSearch()">امسح اختيارات البحث ×</button>':'')+(a.length?'<div class="shopGrid110">'+(group66Can()?group66Rows(a.slice(0,count))+(!filtered?stories121Rail():''):a.slice(0,count).map((o,i)=>card(o)+(!filtered&&i===Math.min(count-1,storyRow278-1)?stories121Rail():'')).join(''))+'</div>'+(count<a.length?'<button class="full" id="showMore127" onclick="showMore127()">عرض المزيد · '+count+' من '+a.length+'</button>':'')+'<button class="full minor" onclick="openCatalog100(filteredOffers100(),captureFilter82())">'+(filtered?'كتالوج النتائج':'كل برامج العمرة')+' ('+a.length+')</button>':budgetReviewOnly240?'':'<section class="card empty">'+(['price','dayPrice'].includes(sortMode)?emptyPrice153():(limit!==''?'مفيش عروض في فئة النتائج الحالية ضمن ميزانيتك. شوف ملخص البحث والبدائل.':payment154==='cash'?'مفيش برنامج بسداد نقدي موثق مطابق لاختياراتك حاليًا. راجع شروط السداد مع الشركة.':'مفيش برامج مطابقة حاليًا.'))+''+((sortMode==='price'||sortMode==='dayPrice')?'<p>محتفظين باختيار '+priceDuration119+' يوم. تقدر تغيّر المدة أو الشهر.</p>':'')+(!data().length?'<p>مفيش عروض حالية موثقة؛ الموسم بيتجدد.</p>':'')+btn('امسح اختيارات البحث',"shopPage110=1;resetSearch()",'full')+(data().length?'':navigate('season108','استعد للموسم القادم','full')+navigate('archive108','الأرشيف الموسمي','full'))+'</section>')+uncertainMarkup109()+(limit!==''&&!a.length?budgetHelp240():''));
 const pending=pending138();if(pending.length){
  $('results').insertAdjacentHTML('beforeend',other138(pending,true));
  $('results').querySelector('.shopResultsHead110').insertAdjacentHTML('afterend','<button class="minor full" onclick="document.querySelector(&quot;#results [data-hijri]&quot;)?.scrollIntoView()">عرض '+programsLabel122(pending.length,true)+' لرمضان بموعد هجري · خارج عدد الشهر</button>');
 }
 $('results').renderRows127={ids:a.map(o=>o.id),feed:effectiveFeed(),room,shown:count,initial,storyRow:storyRow278};window.SafirWatch134?.mountEmpty();syncActiveFacets218();
}
function shopInitial127(){return matchMedia('(max-width: 767px)').matches?6:12}
function showMore127(){
 const r=$('results'),before=r?.renderRows127,g=r?.querySelector('.shopGrid110'),button=$('showMore127'),a=filteredOffers100(),initial=shopInitial127();
 shopPage110++;
 if(group66Can())return showResults();
 if(viewLocal||!before||!g||!button||before.feed!==effectiveFeed()||before.room!==room||before.initial!==initial||before.storyRow!==storyRow121()||before.ids.length!==a.length||!a.every((o,i)=>o.id===before.ids[i])||g.querySelectorAll('.shopTrip110').length!==before.shown)return showResults();
 const count=Math.min(a.length,initial*shopPage110);
 g.insertAdjacentHTML('beforeend',a.slice(before.shown,count).map(o=>card(o)).join(''));
 before.shown=count;const shown=r.querySelector(".layout109Shown");if(shown)shown.textContent="معروض "+count+" من "+a.length;
 if(count<a.length)button.textContent='عرض المزيد · '+count+' من '+a.length;
 else {button.textContent='تم عرض كل النتائج · '+count;button.disabled=true;button.setAttribute('aria-disabled','true')}
 button.setAttribute('aria-live','polite');
}
function shareOffers(ids){if(!Array.isArray(ids)||!ids.length)return notice('لا توجد برامج متاحة للمشاركة');if(ids.length===1)return share69Trip(ids[0]);const rows=sharedCatalogResolve79(ids);if(!rows.length||rows.length!==new Set(ids).size)return notice('اختار حتى 30 برنامجًا متاحًا لمشاركة كتالوج واحد.');const u=sharedCatalogURL79(rows.map(o=>o.id));return photoCatalog116('ترشيحات برامج العمرة',u,rows,()=>sharedCatalogResolve79(rows.map(o=>o.id)),()=>sharedCatalogURL79(rows.map(o=>o.id)))}
function detailCta122(o,r){if(o&&detail===o.id&&!quoteRoom139(trip72State(o)))return 'استفسر عن توزيع خاص للغرف';return Number.isFinite(o?.prices?.[r])&&o.prices[r]>0?'استفسر عن الرحلة':'استفسر عن سعر التسكين والتوافر'}
function detailSummary122(o){const i=window.Itinerary121?.itinerary(o),out=[];const add=(k,v)=>{if(v)out.push(line(k,safePublicText100(String(v))))};add('مطار السفر',o.airport);add('الطيران والمسار',o.flight);add('مدة البرنامج',o.days?daysLabel122(o.days):'');if(i?.order)add('بداية الرحلة',i.order==='m'?'مكة أولًا':'المدينة أولًا');else if(o.first)add('بداية الرحلة','ترتيب زيارة المدن يحتاج تأكيدًا من مصدر الإعلان');if(i?.nights){add('ليالي مكة',nightsLabel175(i.nights.m));add('ليالي المدينة',nightsLabel175(i.nights.d))}const dates=DurationPrice119.dates(o);if(dates.end)add(dates.source==='period'?'العودة حسب الإعلان':'موعد العودة',share69Date(dates.end));return out.length?'<section class="card" aria-label="ملخص الرحلة"><h3>ملخص الرحلة</h3>'+out.join('')+'</section>':''}
// Facts in the published offer only; never infer availability, mobility or an inclusive fare.
function detailPublicFact224(value){
 // Preserve published clauses while reusing the existing public sanitizer on each.
 return String(value??'').slice(0,720).replace(/([.؛])\s+/g,'$1\n').split('\n').slice(0,4).map(x=>safePublicText100(x)).filter(Boolean).join(' ');
}
// Display the same reviewed terms as the calculator, never infer an infant
// age band (or bed/airfare condition) from an advertised amount alone.
function detailMinor328(o){
 const terms=tripMinorRules237(o),price=x=>Number.isFinite(x)&&x>0;
 const describe=(rules,kind,amount)=>{
  if(!rules.length)return (price(amount)?'سعر '+kind+' مذكور في الإعلان. ':'سعر '+kind+' مش مذكور. ')+'شروط حساب '+(kind==='الطفل'?'الأطفال':'الرضّع')+' لسه محتاجة تأكيد.';
  return rules.map(r=>{
   const age='من '+r.minAge+' لحد أقل من '+r.maxAgeExclusive+(r.unit==='years'?' سنة':' شهر');
   const bed=r.bed==='yes'?'، بسرير':r.bed==='no'?'، من غير سرير':'';
   const air=r.airfare==='included'?'الطيران داخل في السعر':r.airfare==='excluded'?'الطيران مش داخل في السعر':'الطيران محتاج تأكيد';
   return kind+' '+age+bed+'؛ '+air+'.';
  }).join(' ');
 };
 return describe(terms.child,'الطفل',o.kid)+' '+describe(terms.infant,'الرضيع',o.baby)+' راجع العمر وقت السفر والتوافر.';
}
function detailPractical224(o){
 const clean=x=>durationCopy122(detailPublicFact224(x)).trim();
 const distance=clean(o.distance),meals=clean(o.meals),child=detailMinor328(o);
 return '<details open class="card detailPractical224" aria-label="هل الرحلة مناسبة لي؟"><summary><b>هل الرحلة مناسبة لي؟</b></summary><p class="sub">شوف اللي يهمك في الرحلة، واسألنا عن اللي مش مكتوب.</p>'+line('الوصول للحرم',distance?'حسب وصف الإعلان: '+distance:'وسيلة الوصول للحرم ومسافة المشي غير مذكورتين؛ اسأل الفريق.')+line('الوجبات حسب الإعلان',meals||'الوجبات غير محددة بشكل مستقل؛ راجع الخدمات المشمولة واسأل عن النظام.')+line('الأطفال والرضّع',child)+line('المشي والسلالم وسهولة الوصول','غير مذكورين في إعلان الرحلة؛ اسأل عن مسار المشي والسلالم والمصعد وتجهيزات الوصول قبل الحجز.')+'<p class="sub">مسار السفر في ملخص الرحلة أعلاه. تفاصيل الفندق لو متاحة لا تعني أن غرفة أو تجهيزًا معينًا متوفر في البرنامج.</p></details>'
}
// Keep one detailed cost disclosure beside the room prices; the selected price repeats only a short contextual caution.
function detailCostReview171(o){
 const caution=priceCaution95(o),parts=caution?caution.split(/\.\s+/).map(v=>v.trim()).filter(Boolean).map(v=>v.endsWith('.')?v:v+'.'):[];
 if(o.priceState==='needs_check'&&!parts.length)parts.push('السعر يحتاج مراجعة من الشركة.');
 const excluded=detailPublicFact224(o.excluded),included=detailPublicFact224(o.included),extra=[];
 // A priced optional extra is shown only when the source explicitly names the amount.
 const pricedRail=excluded==='قطار الحرمين اختياري 3500 ج، وأي فروق سعر صرف';
 if(pricedRail)extra.push('أي فروق سعر صرف تحتاج تأكيدًا.');
 const list=items=>'<ul style="margin:0;padding-inline-start:1.3em">'+items.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul>';
 return '<div class="notice" id="detailCostReview171" aria-label="معلومات مهمة قبل الحجز" style="text-align:start"><h3 style="margin:0 0 6px">السعر وإيه اللي شامل</h3><h4>إيه اللي داخل في السعر؟</h4>'+list([included||'مش مفصّل في الإعلان'])+'<h4>إيه اللي هتدفعه زيادة؟</h4>'+list([pricedRail?'قطار الحرمين اختياري 3500 ج حسب الإعلان؛ راجع السعر عند اختياره.':excluded||'مش محدد في الإعلان؛ لا يعني إنه مجاني.'])+'<h4>محتاجين نأكد إيه؟</h4>'+list(parts.concat(extra,['الأسعار والخدمات حسب الإعلان والتوفر وقت الحجز.','الحاسبة تعتمد على بنود السعر المعلن؛ أي إضافة أو تكلفة غير مؤكدة لا تُعتبر مشمولة تلقائيًا.']))+'</div>'
}
function detailDecisionNav222(o){
 const links=[...(detailSummary122(o)?[['[aria-label="ملخص الرحلة"]','المواعيد والمسار']]:[]),['#detailCostReview171','السعر وإيه اللي شامل'],['[aria-label="اختيار التسكين والمسافرين"]','الغرف وعدد المسافرين']];
 return '<nav aria-label="انتقل لأهم تفاصيل الرحلة" style="display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 12px">'+links.map(([selector,label])=>'<button type="button" class="minor" style="min-height:44px;max-width:100%;white-space:normal;margin:0" onclick="detailDecisionJump222('+esc(JSON.stringify(selector))+')">'+esc(label)+'</button>').join('')+'</nav>'
}
function detailDecisionJump222(selector){
 const allowed=['[aria-label="ملخص الرحلة"]','#detailCostReview171','[aria-label="اختيار التسكين والمسافرين"]'];
 if(!allowed.includes(selector))return;
 const target=document.querySelector('#page '+selector);if(!target)return;
 target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:'auto'});
}
// Review of an advertisement is not price confirmation or actual availability.
function detailPriceEvidence230(o,now=Date.now()){
 if(!o||o.demo)return '';
 const valid=x=>isDate102(x)&&Date.parse(x+'T00:00:00Z')<=now;
 const label=String(o.sourceLabel||'').trim(),changed=window.SafirControl81?.hasChanged(o)===true;
 const observed=valid(o.verified)?o.verified:'',fresh=(!window.SafirControl81||window.SafirControl81.fresh())&&!window.safirRevisionPending50?.(),risk=fareRisk95(o);
 const confirmed=fresh&&!changed&&o.priceState==='confirmed_owner'&&valid(o.priceReviewDate)?o.priceReviewDate:'';
 let kind='نوع مصدر الإعلان غير محدد';
 if(/(?:عمرتي|امرتي|4safar|umrahprice|omrahway|زوار النبي|لبيك|لبّيك|وسيط|منقول|منصة|مرآة)/i.test(label))kind='إعلان منقول أو منشور على وسيط';
 else if(/(?:سفير الحرمين|أصل المقام)/.test(label))kind='إعلان قدمه سفير';
 else if(/(?:رسمي|الموقع الرسمي|موقع الشركة|جدول الشركة)/.test(label))kind='إعلان منسوب إلى مصدر الشركة المنشور';
 const variable=risk.air||risk.fx||risk.fees||risk.starting;
 const state=!fresh||changed?'review':variable?'variable':confirmed?'recorded':o.priceState==='needs_check'?'review':'announced';
 const status={review:'مراجعة التفاصيل',variable:'سعر متغير',recorded:'تأكيد سعر مسجل',announced:'السعر المعروض'}[state];
 const text=!fresh?'اتأكد من السعر الحالي قبل الحجز.':changed?'السعر الحالي منشور من إدارة سفير؛ الإعلان الأصلي لا يؤكد السعر الحالي.':confirmed?'التوفر والسعر النهائي عند التعاقد.':variable?'التكلفة النهائية ممكن تتغير.':o.priceState==='needs_check'?'محتاجين نراجع مكونات السعر مع الشركة.':'';
 const stamp=(word,d)=>d?word+' <time datetime="'+esc(d)+'">'+esc(d)+'</time>':'';
 return '<div class="sourceLine priceEvidence242" data-price-evidence230 aria-label="حالة السعر"><div class="priceEvidenceHead242"><strong>حالة السعر</strong><span class="priceState242 '+state+'">'+esc(status)+'</span></div><ul>'+(text?'<li>'+esc(text)+'</li>':'')+(confirmed?'<li>'+stamp('تاريخ تأكيد السعر المسجل:',confirmed)+'</li>':'')+'<li>التوافر محتاج تأكيد منفصل.</li></ul><details><summary>مصدر السعر</summary><ul><li>'+esc(kind)+'</li><li>'+(observed?stamp('رصد الإعلان:',observed):'تاريخ رصد الإعلان غير موثق')+'</li></ul></details></div>'
}
function details(o){
 const returnSearch=window.safirHasSearchOrigin121?.()?'<button type="button" class="soft" onclick="safirReturnSearch121()">→ رجوع</button>':back();
 if(!o){const stale=window.SafirControl81&&!window.SafirControl81.fresh();return returnSearch+'<section class="card"><h2>'+(stale?'لم نقدر نتحقق من حالة البرنامج دلوقتي':'البرنامج غير متاح في الكتالوج الحالي')+'</h2><p class="sub">'+(stale?'جرّب لما الاتصال يرجع.':'ممكن تشوف البرامج المتاحة أو ترجع لنتائج بحثك. مش هنعرض لك سعر أو بيانات برنامج مختلف على إنه نفس العرض.')+'</p>'+navigate('home','شوف البرامج المتاحة','primary full')+'</section>'}
 const lines=keys=>keys.split(' ').map(k=>o[k]?line(fields[k],typeof o[k]==='string'?durationCopy122(typeof fareCopy79==='function'?fareCopy79(o[k]):o[k]):o[k]):'').join('')
 return '<div class="detailHead219"><div class="detailNav219">'+returnSearch+'<button type="button" class="heart" aria-label="'+(fav.includes(o.id)?'إزالة من المفضلة':'حفظ في المفضلة')+'" aria-pressed="'+fav.includes(o.id)+'" onclick="toggle(&quot;'+esc(o.id)+'&quot;,true)">'+(fav.includes(o.id)?'♥':'♡')+'</button></div><h2>'+esc(durationCopy122(o.title))+'</h2><p class="detailMeta219">'+detailOperatorLink230(o)+'<span data-travel-date116>'+esc(travelDate116(o))+'</span>'+(o.days?'<span>'+esc(daysLabel122(o.days))+'</span>':'')+'</p></div>'+detailDecisionNav222(o)+tripDetailSummary219(o)+detailSummary122(o)+`<section class="card">${thumbMarkup(o,true,trip72State(o).r)}${window.SafirHotelPhoto115?.offerGalleryDetails157(o,trip72State(o).r)||''}<span class="tag">${esc(o.period)}</span>${(lines('area mekkaDays madinaDays')?'<h2>الإقامة والانتقالات</h2>'+lines('area mekkaDays madinaDays'):'')+(isAslBrand105(o.company)?line('التسويق والمتابعة','أصل المقام – سفير الحرمين')+line('الشركة السياحية المنفذة','لم يُذكر اسمها'):line('شركة السياحة',companyName(o)))}<h2>سعر الفرد</h2>${window.SafirControl81?.hasChanged(o)?'<p class="sub">السعر الحالي منشور من إدارة سفير؛ تفاصيل البرنامج حسب الإعلان الأصلي.</p>':''}${detailCostReview171(o)}${rooms.map((r,i)=>line(r,priceDisplay106(o,i))).join('')}${ocr103Evidence(o)}${lines('kid baby plan deposit months')}${lines('notes')}${o.until&&!o.bundled?line('صالح حتى',new Date(o.until).toLocaleString('ar-EG')):''}</section>
 ${detailPractical224(o)}${(activeBooking112(o.id)&&window.SafirReturnCard227?.render(o))||''}${trip72Panel(o)}<button class="primary full bookRed113" onclick="openBooking112('${o.id}')">${detailCta122(o,trip72State(o).r)}</button><button class="primary full trip72Inquiry" onclick="trip72Inquiry('${o.id}')">استفسار سريع على واتساب</button>${share69Actions(o)}<br><section class="card" aria-label="خدمات سفير الحرمين"><h3>سفير الحرمين معاك في الاختيار</h3><p class="sub">نساعدك تقارن البرامج وتحسب التكلفة وتستفسر عن التفاصيل والتوافر. التواصل للاستفسار، مش تأكيد حجز.</p></section>${companyTrip112(o)}${priceHistory(o)}${navigate('calc','احسب تكلفة الأسرة المعلنة','primary')}<div class="actions">${btn(pair.includes(o.id)?'إزالة من السلة':eligiblePrice95(o,room)?'+ قارن':'+ قارن التفاصيل','toggle(detail)')}</div>${isHidden102(o)?btn('إظهار البرنامج','restoreHidden102(detail)','full'):btn('مش عاوز أشوف الرحلة دي','hideOffer102(detail)','full')}
 `
}
function options(a){return a.map(o=>`<option value="${o.id}" ${detail===o.id?'selected':''}>${esc(o.title+' · '+o.hotel)}</option>`).join('')}
function calc(a){a=a.filter(o=>o.prices?.some(n=>Number.isFinite(n)&&n>0));if(!a.length)return head('التكلفة')+'لا توجد برامج حاليًا';let o=a.find(o=>o.id===detail)||a[0];detail=o.id;const s=familyCalcState169(o),notice169=familyCalc169?.note;return head('تكلفة الأسرة حسب الإعلان')+'<section class="card trip72Panel" data-trip114="'+esc(o.id)+'"><label>البرنامج<select aria-label="البرنامج في حاسبة الأسرة" onchange="familyCalcChange169(this)">'+options(a)+'</select></label>'+(notice169?'<p class="notice" role="status" data-family-transfer169>'+esc(notice169)+'</p>':'')+(window.SafirHotelPhoto115?.offerCover(o,s.r,'calculator')||'')+trip81PanelFields(s)+'<div id="total">'+trip72PriceMarkup(o,s)+'</div><small>التكاليف حسب الخدمات المذكورة فقط؛ الشروط والتوفر النهائي عند التواصل.</small></section>'+btn('اطلب تسعيرًا للأسرة','familyCalcRequest169()','primary')}
function total(){const o=activeBooking112(detail),t=$('total');if(!o||!t||!trip81CanAct(detail))return;const s=trip72State(o);t.innerHTML=trip72PriceMarkup(o,s);const f=trip81Family(o,s);if(f.total!==null&&!s.c&&!s.i&&paymentTerms102(o,s.r,s.a)){const n=Math.round(f.total*100),down=Math.round(n*o.deposit/100),each=Math.floor((n-down)/o.months);t.innerHTML+=line('المقدم',fmt(down/100))+line('المتبقي',fmt((n-down)/100))+line('قسط × '+o.months,fmt(each/100))+((n-down)%o.months?line('آخر قسط بعد التقريب',fmt((each+(n-down)%o.months)/100)):'')}}
function ad(a){
 a=a.filter(o=>eligiblePrice95(o,room));
 return head('قارن بإعلان عندك')+`<section class="card"><p class="sub">افتح صورة الإعلان واكتب السعر الظاهر فيها يدويًا. قراءة الصورة الآلية غير مفعلة في نسخة الويب؛ الصورة تبقى على جهازك.</p><input type="file" accept="image/*" onchange="loadPhoto(this)"><img id="photo" class="cam"><label>سعر الفرد في الإعلان<input type="number" id="cost" oninput="delta()"></label><label>البرنامج عندنا<select id="choice" onchange="delta()">${options(a)}</select></label><label>التسكين${roomSelect('delta()')}</label><div id="delta"></div><small>راجع التواريخ وعدد الليالي والفنادق وتكلفة الطيران قبل الحكم على فرق السعر.</small></section>`
}
function loadPhoto(i){if(!i.files.length)return;let f=i.files[0];if(!/^image\/(jpeg|png|webp)$/i.test(f.type)||f.size>15000000)return notice('اختار صورة JPG أو PNG أو WebP حتى 15 ميجا');if(photo)URL.revokeObjectURL(photo);photo=URL.createObjectURL(f);$('photo').src=photo;notice('الصورة للمعاينة فقط. اكتب السعر الظاهر فيها.')}
function delta(){let o=data().find(o=>o.id===$('choice').value),x=+$('cost').value,p=o&&o.prices[room];$('delta').innerHTML=eligiblePrice95(o,room)?line('السعر المعلن عندنا',fmt(p))+(x>0?'<p class="notice">الفرق الرقمي في السعر المعلن '+fmt(Math.abs(p-x))+'؛ لا نقدر نحكم مين الأرخص إلا لو المدة ونوع الغرفة والخدمات المشمولة زي بعض.</p>':''):'السعر محتاج تأكيد قبل المقارنة'}
function custom(){
 let o=data().find(o=>detail===o.id)
 return head('اطلب برنامج يناسبك')+`<div class="card"><label>موعد السفر<input id="when" value="${esc(o&&o.period)}" placeholder="مثلاً أول رمضان"></label><label>المسافرون<input id="count" value="${persons} بالغ · ${kids} أطفال · ${babies} رضّع"></label><label>غرفة<input id="stay" value="${rooms[room]}"></label><label>الميزانية الإجمالية بالجنيه<input id="budget" inputmode="numeric" placeholder="اختياري"></label><label>طلبات خاصة<textarea id="notes" placeholder="المطار، التقسيط، أعمار الأطفال…" maxlength="550">${esc(o&&o.hotel)}</textarea></label><p class="sub">راجع طلبك في واتساب قبل إرساله للمكتب.</p><button class="primary" onclick="sendRequest()">فتح واتساب</button></div>`
}
function sendRequest(){let s='السلام عليكم، عاوز برنامج عمرة';for(let id of ['when','count','stay','budget','notes'])if($(id).value)s+='\n'+$(id).parentElement.firstChild.textContent+' '+$(id).value;openBooking112('',s+'\nمن فضلك أكدوا التوفر والسعر قبل الحجز.')}
function contact(){
 return head('تواصل معنا')+'<div class="rate"><b class="big">سفير الحرمين</b><p>أحمد شريف · رحلة تليق بمقامك</p></div><section class="card">الإسكندرية، الحضرة الجديدة، شارع التوحيد، مقابل ألبان الشوكي<hr>'+btn('اتصال أو واتساب · اختار الرقم','openBooking112()','primary full')+navigate('custom','طلب برنامج مخصص','full')+navigate('ad','مقارنة صورة إعلان','full')+'</section><details><summary>الخصوصية وحفظ البيانات</summary>تُخزّن المسودات والمفضلة محليًا. لا تُرفع صورة الإعلان. عند الاتصال بالإنترنت يطلب التطبيق ملف العروض من موقعنا. فتح واتساب أو مشاركة برنامج ينقل التفاصيل للخدمة المختارة. احفظ نسخة احتياطية من تفضيلاتك قبل حذف التطبيق.</details><p class="sub">برامج العمرة · نسخة الويب</p>'
}
const PUBLIC_ROUTES=new Set('majlis106Main majlis106Questions welcome home companies national46 nationalCompany46 firm more media47 supplies47 draft47 official47 check47 guides phase2Travel academy118 travel103 hotel103 meeting103 bus103 steps103 bags103 report103 membership packing ritualCounter matcher settings09 trip09 money09 recent09 catalog100 sharedCatalog79 liveResults82 borg102 leavePage102 doorPage102 paymentPage102 hiddenPage102 umrah hajj verify faq summary filter ad custom contact compare fav details calc archive108 season108 advisor117Page market117Page explorer118Page'.split(' '));
function render(){if(document.getElementById('portalBootR27')&&!window.safirReady83)return;if(!PUBLIC_ROUTES.has(active))active='home';document.body.dataset.view=active;document.body.classList.toggle('shopHome110',active==='home');let a=data();window.SafirWatch134?.scan(a);window.SafirFavorites128?.scan(a);lastIDs=a.map(o=>o.id).join('|');document.body.classList.toggle('intro',active==='welcome');drawTabs();$('nav').style.display=['filter','welcome'].includes(active)?'none':'grid';
const screens={explorer118Page,market117Page,advisor117Page,majlis106Main,majlis106Questions,welcome,home,companies,national46:national46Screen,nationalCompany46:national46DetailScreen,firm,more,media47,supplies47,draft47,official47,check47,guides,phase2Travel:travelPhase2Home,travel103:travel103Home,hotel103:travel103Hotel,meeting103:()=>travel103Place('meeting'),bus103:()=>travel103Place('bus'),steps103:travel103Steps,bags103:travel103Bags,report103:travel103Report,membership,packing,ritualCounter,matcher,settings09,trip09,money09,recent09,catalog100,sharedCatalog79:sharedCatalog79Screen,liveResults82:liveResults82Screen,borg102,leavePage102,doorPage102,paymentPage102,hiddenPage102,umrah:()=>guidePage('umrah'),hajj:()=>guidePage('hajj'),verify:()=>guidePage('verify'),faq:()=>guidePage('faq'),summary:()=>summary(a),filter,ad:()=>ad(a),custom,contact,compare:()=>compare(a),fav:()=>favoritePage105(a),details:()=>details(a.find(o=>o.id===detail)),calc:()=>calc(a)};
$('page').innerHTML=(screens[active]||home)();if(active==='explorer118Page')explorer118Draw();if(active==='market117Page')market117Draw();if(active==='filter')budgetSlider121();if(active==='companies')showFirms();if(active==='national46')national46Draw();if(active==='nationalCompany46'&&national46State.rows)national46DetailDraw();if(active==='home'){showResults();window.safirMountAirport119?.();window.safirMountNeeds119?.();window.safirMountLead119?.()}if($('total'))total();if($('delta'))delta();if(active==='matcher'&&matchSubmitted)matchSearch({preventDefault(){}});badge();window.SafirWatch134?.mount()}
tabs.contact='تواصل'
paths.push('M4 3H8L10 8L8 10Q9 14 14 16L16 14L21 16V20Q21 22 17 21Q5 19 3 7Q2 3 4 3Z')
initReferences113()
recordPriceSnapshots()
applyPrefs()
pair=getCart()
active='home'
let directInquiry316='';
{const p=new URLSearchParams(location.search);if(p.has('trip')){const id=p.get('trip');active='details';prev='home';detail=p.getAll('trip').length===1&&/^[A-Za-z0-9_-]{1,120}$/.test(id||'')?id:'';if(detail){trip72Read(detail,p);if(p.getAll('ask').length===1&&p.get('ask')==='1'&&!p.has('compare')&&!p.has('catalog')&&!p.has('results'))directInquiry316=detail}}else if(p.has('catalog')&&!p.has('compare')){readCatalog79(p);active='sharedCatalog79'}else if(p.has('results')&&!p.has('compare')){readLiveFilter82(p);active='liveResults82'}}
// One-shot explicit guide inquiry. Never transmit a message, and never reopen after reload.
document.addEventListener('safir-first-layout257',()=>{const id=directInquiry316;directInquiry316='';if(!id)return;const u=new URL(location.href);if(u.searchParams.has('ask')){u.searchParams.delete('ask');try{history.replaceState(history.state,'',u.href)}catch(_){}}queueMicrotask(()=>{if(active==='details'&&detail===id&&activeBooking112(id)&&trip81CanAct(id)&&!booking112)openBooking112(id)})},{once:true})
render()
setInterval(()=>{if(['home','details','calc','compare','fav','summary','companies','firm','sharedCatalog79','liveResults82'].includes(active)&&lastIDs!==data().map(o=>o.id).join('|')&&(!window.SafirControl81||!window.safirEditBusy50?.()&&!window.SafirControl81.renderPending()))render()},15000)
