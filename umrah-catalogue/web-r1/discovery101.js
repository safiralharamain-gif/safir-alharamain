let discoveryMode101='price',discoveryIndex101=0,discoveryInteracted101=0,discoveryPaused101=read('discoveryPaused101',false);
const discoverModes101=[['price','أرخص لنفس المدة'],['dayPrice','الأقل / يوم لنفس المدة'],['date','أقرب سفر'],['recent','أحدث مراجعة']];
function discoverRows101(mode=discoveryMode101){
 // Featured rail always uses the published exact quad price, never the selected room or an estimate.
 const price=o=>Number(o.prices?.[room]),a=visibleOffers102().filter(o=>!offerFirmConflict100(o)&&!partialCost106(o)&&!o.estimateOnly106&&Number.isFinite(price(o))&&price(o)>0&&isDate102(o.start));
 const grouped=DurationPrice119.groups(a,priceOpts119());discoverChoices119=grouped.groups.map(g=>g.days);discoverDuration119=chooseDuration119(grouped.groups,discoverDuration119);if(mode==='price'||mode==='dayPrice')return (grouped.groups.find(g=>g.days===discoverDuration119)?.rows||[]).slice(0,10);
 let rows=a.filter(o=>mode==='price'?true:mode==='dayPrice'?Number.isInteger(o.days)&&o.days>0:mode==='date'?Date.parse(o.start+'T23:59:59+02:00')>=Date.now():/^\d{4}-\d{2}-\d{2}$/.test(o.verified||''));
 rows.sort((a,b)=>mode==='price'?price(a)-price(b):mode==='dayPrice'?price(a)/a.days-price(b)/b.days:mode==='date'?a.start.localeCompare(b.start):b.verified.localeCompare(a.verified)||a.title.localeCompare(b.title,'ar'));
 return rows.slice(0,10)
}
function featuredDateR3(s){if(!isDate102(s))return '';return new Intl.DateTimeFormat('ar-EG',{day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(s+'T00:00:00Z'))}
function featuredHotelR3(o){const h=String(o.hotel||'').trim();return h?(/^(?:فندق|فنادق)\s/.test(h)?h:'فندق '+h):'الفندق غير معلن'}
function discovery101(){
 const rows=discoverRows101();if(!rows.length)return '';
 return '<section class="discover101 shopCurated110" aria-label="عمرات مميزة"><div class="shopCuratedHead110"><b>عمرات مميزة</b><div class="featuredControlsR3"><select aria-label="معيار المختارات" onchange="pickDiscover101(this.value)">'+discoverModes101.map(([m,l])=>'<option value="'+m+'" '+(m===discoveryMode101?'selected':'')+'>'+l+'</option>').join('')+'</select>'+((discoveryMode101==='price'||discoveryMode101==='dayPrice')?discoverySelector119():'')+'<button type="button" aria-label="المختارات السابقة" onclick="stepDiscover101(-1,true)">‹</button><button type="button" aria-label="المختارات التالية" onclick="stepDiscover101(1,true)">›</button><button id="pauseDiscover119" aria-label="إيقاف أو تشغيل الحركة" aria-pressed="'+discoveryPaused101+'" onclick="toggleDiscover101()">'+(discoveryPaused101?'▶':'Ⅱ')+'</button></div></div><div class="discoverRail101" id="discoverRail101" tabindex="0" onpointerdown="holdDiscover101()" onpointerup="holdDiscover101()" onpointercancel="holdDiscover101()" onwheel="holdDiscover101()" onfocusin="holdDiscover101()" onkeydown="holdDiscover101()">'+rows.map(o=>{const logo=verifiedLogo105(o.company,o.license),date=featuredDateR3(o.start);return '<button class="discoverCard101 shopMini110" data-id="'+esc(o.id)+'" onclick="holdDiscover101();go(\'details\',\''+esc(o.id)+'\')">'+(logo?'<img src="'+esc(logo)+'" alt="">':'<span class="miniFallback110">عمرة</span>')+'<span class="featuredInfoR3"><strong>'+esc(featuredHotelR3(o))+'</strong><small>'+esc(companyName(o))+'</small><span class="featuredBottomR3"><b>'+esc(rooms[room])+' '+esc(fmt(o.prices[room]))+'</b><small>'+esc(DurationPrice119.duration(o)||'مدة غير محددة')+' '+(DurationPrice119.duration(o)?'يوم':'')+'</small><span class="featuredDateR3">'+esc(date)+'</span></span></span></button>'}).join('')+'</div></section>'
}
function pickDiscover101(m){if(!discoverModes101.some(x=>x[0]===m))return;discoveryMode101=m;discoveryIndex101=0;holdDiscover101();render()}
function holdDiscover101(){discoveryInteracted101=Date.now()+25000}
function toggleDiscover101(){discoveryPaused101=!discoveryPaused101;if(discoveryPaused101&&typeof calmStop129==='function')calmStop129($('discoverRail101'));save('discoveryPaused101',discoveryPaused101);holdDiscover101();const b=$('pauseDiscover119');if(b){b.setAttribute('aria-pressed',String(discoveryPaused101));b.textContent=discoveryPaused101?'▶':'Ⅱ'}}
function stepDiscover101(delta,manual=false){
 const rail=$('discoverRail101');if(!rail||(!manual&&(discoveryPaused101||Date.now()<discoveryInteracted101||!motionAuto119(rail))))return;
 const cards=[...rail.querySelectorAll('.discoverCard101')];if(!cards.length)return;
 if(manual)holdDiscover101();
 discoveryIndex101=(discoveryIndex101+delta+cards.length)%cards.length;
 const card=cards[discoveryIndex101],offset=card.getBoundingClientRect().right-rail.getBoundingClientRect().right;
 if(typeof calmRail129==='function')calmRail129(rail,offset);else if(typeof rail.scrollBy==='function')rail.scrollBy({left:offset,behavior:motionReduced101()?'auto':'smooth'});
}
function motionReduced101(){return typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches}
setInterval(()=>{if(active==='home'&&!discoveryPaused101&&Date.now()>=discoveryInteracted101&&typeof motionAuto119==='function'&&motionAuto119($('discoverRail101')))stepDiscover101(1)},10000)
