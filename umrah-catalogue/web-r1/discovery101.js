let discoveryMode101='price',discoveryIndex101=0,discoveryInteracted101=0,discoveryPaused101=read('discoveryPaused101',false);
const discoverModes101=[['price','أرخص البرامج'],['dayPrice','الأقل سعرًا / يوم'],['date','أقرب سفر'],['recent','أحدث مراجعة']];
function discoverRows101(mode=discoveryMode101){
 // Featured rail always uses the published exact quad price, never the selected room or an estimate.
 const price=o=>Number(o.prices?.[0]),a=visibleOffers102().filter(o=>!offerFirmConflict100(o)&&!partialCost106(o)&&!o.estimateOnly106&&Number.isFinite(price(o))&&price(o)>0&&isDate102(o.start));
 let rows=a.filter(o=>mode==='price'?true:mode==='dayPrice'?Number.isInteger(o.days)&&o.days>0:mode==='date'?Date.parse(o.start+'T23:59:59+02:00')>=Date.now():/^\d{4}-\d{2}-\d{2}$/.test(o.verified||''));
 rows.sort((a,b)=>mode==='price'?price(a)-price(b):mode==='dayPrice'?price(a)/a.days-price(b)/b.days:mode==='date'?a.start.localeCompare(b.start):b.verified.localeCompare(a.verified)||a.title.localeCompare(b.title,'ar'));
 return rows.slice(0,10)
}
function featuredDateR3(s){if(!isDate102(s))return '';return new Intl.DateTimeFormat('ar-EG',{day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(s+'T00:00:00Z'))}
function featuredHotelR3(o){const h=String(o.hotel||'').trim();return h?(/^(?:فندق|فنادق)\s/.test(h)?h:'فندق '+h):'الفندق غير معلن'}
function discovery101(){
 const rows=discoverRows101();if(!rows.length)return '';
 return '<section class="discover101 shopCurated110" aria-label="عمرات مميزة"><div class="shopCuratedHead110"><b>عمرات مميزة</b><div class="featuredControlsR3"><select aria-label="معيار المختارات" onchange="pickDiscover101(this.value)">'+discoverModes101.map(([m,l])=>'<option value="'+m+'" '+(m===discoveryMode101?'selected':'')+'>'+l+'</option>').join('')+'</select><button aria-label="إيقاف أو تشغيل الحركة" aria-pressed="'+discoveryPaused101+'" onclick="toggleDiscover101()">'+(discoveryPaused101?'▶':'Ⅱ')+'</button></div></div><div class="discoverRail101" id="discoverRail101" tabindex="0" onpointerdown="holdDiscover101()" onwheel="holdDiscover101()" onfocusin="holdDiscover101()" onkeydown="holdDiscover101()">'+rows.map(o=>{const logo=verifiedLogo105(o.company,o.license),date=featuredDateR3(o.start);return '<button class="discoverCard101 shopMini110" data-id="'+esc(o.id)+'" onclick="holdDiscover101();go(\'details\',\''+esc(o.id)+'\')">'+(logo?'<img src="'+esc(logo)+'" alt="">':'<span class="miniFallback110">عمرة</span>')+'<span class="featuredInfoR3"><strong>'+esc(featuredHotelR3(o))+'</strong><small>'+esc(companyName(o))+'</small><span class="featuredBottomR3"><b>رباعي '+esc(fmt(o.prices[0]))+'</b><span class="featuredDateR3">'+esc(date)+'</span></span></span></button>'}).join('')+'</div></section>'
}
function pickDiscover101(m){if(!discoverModes101.some(x=>x[0]===m))return;discoveryMode101=m;discoveryIndex101=0;holdDiscover101();render()}
function holdDiscover101(){discoveryInteracted101=Date.now()+25000}
function toggleDiscover101(){discoveryPaused101=!discoveryPaused101;save('discoveryPaused101',discoveryPaused101);render()}
function stepDiscover101(delta,manual=false){
 const rail=$('discoverRail101');if(!rail)return;
 const cards=[...rail.querySelectorAll('.discoverCard101')];if(!cards.length)return;
 if(manual)holdDiscover101();
 discoveryIndex101=(discoveryIndex101+delta+cards.length)%cards.length;
 const card=cards[discoveryIndex101],offset=card.getBoundingClientRect().right-rail.getBoundingClientRect().right;
 if(typeof rail.scrollBy==='function')rail.scrollBy({left:offset,behavior:manual&&motionReduced101()?'auto':'smooth'});
}
function motionReduced101(){return typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches}
setInterval(()=>{if(active==='home'&&!document.hidden&&!discoveryPaused101&&!motionReduced101()&&Date.now()>=discoveryInteracted101&&!$('discoverRail101')?.contains(document.activeElement))stepDiscover101(1)},6500)
