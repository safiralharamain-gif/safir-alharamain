let discoveryMode101='price',discoveryIndex101=0,discoveryInteracted101=0,discoveryPaused101=read('discoveryPaused101',false);
const discoverModes101=[['price','أرخص البرامج'],['dayPrice','الأقل سعرًا / يوم'],['date','أقرب سفر'],['recent','أحدث مراجعة']];
function discoverRows101(mode=discoveryMode101){
 const a=visibleOffers102().filter(o=>!offerFirmConflict100(o)),price=o=>partialCost106(o)?Infinity:(Number(o.prices[room])||Infinity);
 let rows=a.filter(o=>mode==='price'?price(o)<Infinity:mode==='dayPrice'?price(o)<Infinity&&Number.isInteger(o.days)&&o.days>0:mode==='date'?/^\d{4}-\d{2}-\d{2}$/.test(o.start||'')&&Date.parse(o.start+'T23:59:59+02:00')>=Date.now():/^\d{4}-\d{2}-\d{2}$/.test(o.verified||''));
 rows.sort((a,b)=>mode==='price'?price(a)-price(b):mode==='dayPrice'?price(a)/a.days-price(b)/b.days:mode==='date'?a.start.localeCompare(b.start):b.verified.localeCompare(a.verified)||a.title.localeCompare(b.title,'ar'));
 return rows.slice(0,10)
}
function discovery101(){
 const rows=discoverRows101();if(!rows.length)return '';
 return '<section class="discover101 shopCurated110" aria-label="مختارات البرامج"><div class="shopCuratedHead110"><b>مختارات معلنة</b><select aria-label="معيار المختارات" onchange="pickDiscover101(this.value)">'+discoverModes101.map(([m,l])=>'<option value="'+m+'" '+(m===discoveryMode101?'selected':'')+'>'+l+'</option>').join('')+'</select><button aria-label="إيقاف أو تشغيل الحركة" aria-pressed="'+discoveryPaused101+'" onclick="toggleDiscover101()">'+(discoveryPaused101?'▶':'Ⅱ')+'</button></div><div class="discoverRail101" id="discoverRail101" tabindex="0" onpointerdown="holdDiscover101()" onwheel="holdDiscover101()" onfocusin="holdDiscover101()" onkeydown="holdDiscover101()">'+rows.map(o=>{const logo=verifiedLogo105(o.company,o.license);return '<button class="discoverCard101 shopMini110" onclick="holdDiscover101();go(\'details\',\''+esc(o.id)+'\')">'+(logo?'<img src="'+logo+'" alt="">':'<span class="miniFallback110">رحلة</span>')+'<span><strong>'+esc(o.hotel||o.title)+'</strong><small>'+esc(companyName(o))+'</small><b>'+esc(priceDisplay106(o,room))+'</b>'+(partialCost106(o)?'<small>'+esc(incompletePriceLabel106(o))+'</small>':'')+'</span></button>'}).join('')+'</div></section>'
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
