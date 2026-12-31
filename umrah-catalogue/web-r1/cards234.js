/* Safir R234 presentation only. Existing card renderers, actions, pricing and routing remain authoritative. */
(()=>{'use strict';
const D=document,W=window;
const old= W.card;if(typeof old!=='function')return;
const escText=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';');
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
let cachedFeed=null,cachedOrder=null;function indexOf(o){try{const feed=effectiveFeed();if(cachedFeed!==feed||!cachedOrder){cachedFeed=feed;cachedOrder=new Map(visibleOffers102().filter(publicEligibleOffer105).map((x,i)=>[x.id,i]))}return cachedOrder.get(o.id)??hash(String(o.id));}catch(_){return hash(String(o.id))}}
function asset(o){const list=(Array.isArray(W.SafirCardPhotos234)?W.SafirCardPhotos234:[]).filter(x=>typeof x==='string'&&/^card-photos234\/[\w.-]+\.webp$/.test(x));return list.length?list[indexOf(o)%list.length]:'hero31/makkah-city-384.webp'}
function shortRibbon(o){const r=W.programThumb106.ribbonStatus195(o);if(!r)return '';let label=r.text;if(['near','travel'].includes(r.kind))label=label.replace(/ على السفر$/,'');return '<small class="safirCardRibbon234" data-program-ribbon195="'+escText(r.kind)+'" title="'+escText(r.title)+'">'+escText(label)+'</small>'}
function changeCard(o,raw){
 const t=D.createElement('template');t.innerHTML=raw;const c=t.content.firstElementChild;
 if(!c?.classList.contains('homeV1Card'))return raw;
 const m=W.programThumb106.model(o,room,{format:fmt}), artwork=c.querySelector('.shopArtwork110'),body=c.querySelector('.v1CardBody'),tools=c.querySelector('.cardTools180');
 if(!artwork||!body||!tools)return raw;
 c.classList.add('safirCard234');c.dataset.offer234=o.id;
 const head=D.createElement('div');head.className='safirCardArt234';
 artwork.before(head);head.append(artwork,tools);artwork.innerHTML='<div class="safirCardPhoto234"><img src="'+escText(asset(o))+'" alt="صورة توضيحية للعمرة، مش للفندق" loading="lazy" decoding="async"></div><div class="safirCardSummary234">'+shortRibbon(o)+'<strong>'+escText(m.title)+'</strong><span>'+escText(m.date||m.period)+'</span><span>'+escText(m.days)+'</span></div>';
 body.querySelector('.program106title')?.remove();
 body.querySelector('.v1CardFacts')?.remove();
 for(const [i,k] of ['hotel','madina'].entries()){
   const lodging=body.querySelector('.v1CardLodging')?.children[i];
   const html=W.SafirHotelPhoto115?.compactVisual200(o,k,room);
   if(lodging&&html){const clip=D.createElement('span');clip.className='safirLodgingThumb234';clip.innerHTML=html;lodging.prepend(clip)}
 }
 const price=body.querySelector('.program106price');const amount=price?.querySelector('.program106amount');
 if(amount&&amount.parentElement)amount.parentElement.prepend(amount);
 const cmp=tools.querySelector('[data-action-icon220="compare"] svg');
 if(cmp)cmp.innerHTML='<rect x="2.5" y="5" width="8" height="15" rx="1.7"/><rect x="13.5" y="5" width="8" height="15" rx="1.7"/><path d="M5 9h3m-3 4h3m8-4h3m-3 4h3"/>';
 const details=c.querySelector('.cardActions73 button');if(details)details.textContent='باقي تفاصيل الرحلة';
 const booking=c.querySelector('.shopBook112');if(booking&&booking.textContent.includes('حجز مبدئي'))booking.textContent='خلّينا نحجز لك (استفسار)';
 const generic=c.querySelector('.v1GlanceContent218 > small');if(generic&&generic.textContent.startsWith('المعلومات حسب الإعلان'))generic.remove();
 return c.outerHTML;
}
W.card=function(o){return changeCard(o,old.apply(this,arguments))};
const oldCta=W.detailCta122;if(typeof oldCta==='function')W.detailCta122=function(){const t=oldCta.apply(this,arguments);return t==='اطلب حجز مبدئي'?'خلّينا نحجز لك (استفسار)':t};
const oldOccupancy=W.trip72Occupancy114;if(typeof oldOccupancy==='function')W.trip72Occupancy114=function(s){return oldOccupancy(s).replace('، الرجال مع الرجال والسيدات مع السيدات،','\nالرجال مع الرجال\nوالستات مع الستات،')};
let queued=false;
function paint(){
 queued=false;
 const page=D.getElementById('page');if(!page)return;
 if(document.body.dataset.view==='companies'){if(!page.querySelector('.logoBandR4')&&typeof W.logoRailR4==='function')page.querySelector('.companyMainHeading187')?.insertAdjacentHTML('afterend',W.logoRailR4());return}
 if(typeof active==='undefined'||active!=='home')return;
 page.querySelectorAll('.logoBandR4').forEach(x=>x.remove());
 page.querySelector('.resultsDisplay223')?.setAttribute('hidden','');
 const grid=page.querySelector('#results > .shopGrid110'),results=grid?[...grid.children].filter(x=>x.matches('.shopTrip110')):[],assist=page.querySelector('#homeSecondary73 .v1Assist');
 if(results.length>=6){let inline=grid.querySelector('.safirInlineAssist234');if(!inline){inline=D.createElement('section');inline.className='v1Assist safirInlineAssist234';inline.innerHTML='<h2>خلّينا نساعدك تختار</h2><div class="quickR4"><button type="button" onclick="go(\'matcher\')">على حسب الفلوس اللي معايا</button><button type="button" onclick="go(\'borg102\')">رحلات برج العرب</button><button type="button" onclick="go(\'compare\')">قارن البرامج</button></div><div class="webToolPair34">'+(typeof advisor117Button==='function'?advisor117Button():'')+(typeof market117Button==='function'?market117Button():'')+'</div>';results[5].after(inline)}if(assist)assist.hidden=true}
 else if(assist){assist.hidden=false}
 const recent=page.querySelector('#comfortResume79'),oldRecent=recent?.querySelector('.resumeLast79');
 if(recent&&oldRecent&&!recent.querySelector('.safirCard234')){
 try{const ids=read('r27RecentPublicOfferIds',[]),offers=visibleOffers102().filter(publicEligibleOffer105),o=ids.map(id=>offers.find(x=>x.id===id)).find(Boolean);if(o){oldRecent.insertAdjacentHTML('afterend',W.card(o));oldRecent.remove()}}catch(_){}
 }
}
function queue(){if(!queued){queued=true;requestAnimationFrame(paint)}}
function init(){new MutationObserver(queue).observe(D.getElementById('page')||D.body,{subtree:true,childList:true});queue()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
