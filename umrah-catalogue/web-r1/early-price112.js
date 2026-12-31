/* Desktop-only first-screen example from the current verified effective catalogue.
   No separate offer data, ranking, customer input, network, or mobile/native layout change. */
(()=>{'use strict';
const D=document,mq=matchMedia('(min-width:1100px) and (hover:hover) and (pointer:fine)');
const mk=(tag,cls,text)=>{const n=D.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
let queued=false,lastWrap=null,lastRoom=null,lastFeed=null,lastReady=false,currentId187=null,holdUntil187=0;
const clear=()=>{D.getElementById('earlyPrice112')?.remove();lastWrap=null;lastRoom=null;lastFeed=null;lastReady=false};
function defaultContext(){
 return typeof active==='string'&&active==='home'&&!viewLocal&&!isDemo()&&!String(q||'').trim()&&chip==='الكل'&&payment154==='all'&&!area&&!airport&&!region&&!limit&&!dateFrom&&!dateTo&&!durationMin&&!durationMax&&!searchCompany&&!month234&&!hotel234&&!madina234&&sortMode==='default'&&resultCostFilter82==='all';
}
function offers(r){
 // This is an announced-price advert, never a price ranking. Incomplete
 // costs remain explicit and clickable only while the exact public row is current.
 // filteredOffers100() already comes from visibleOffers102()/data() and publicEligibleOffer105.
 // Avoid rescanning the entire catalogue for each ID; publicTripURL49 validates the chosen row.
 const rows=filteredOffers100().filter(o=>/^[A-Za-z0-9_-]{1,120}$/.test(String(o.id||''))&&DurationPrice119.currency(o)==='EGP'&&typeof o.prices?.[r]==='number'&&Number.isFinite(o.prices[r])&&o.prices[r]>0);
 return discoveryRandomOrder187(rows,'quick-ad')
}
function offer(r){const rows=offers(r),o=rows.find(x=>x.id===currentId187)||rows[0]||null;currentId187=o?.id||null;return o}
function freshCurrent(){return navigator.onLine!==false&&window.SafirControl81?.fresh()===true&&!window.safirRevisionPending50?.()}
function sync(){
 queued=false;
 if(D.getElementById('portalBootR27')||!mq.matches||D.documentElement.classList.contains('safirNative43')||D.body.classList.contains('largeType')||!defaultContext()||!freshCurrent()){clear();return}
 const wrap=D.querySelector('#page>.webSearchWrapR2'),r=room,feed=window.SafirControl81.getFeed();
 if(!wrap||!wrap.querySelector('.r66Needs')){clear();return}
 if(lastReady&&wrap===lastWrap&&r===lastRoom&&feed===lastFeed)return;
 clear();lastWrap=wrap;lastRoom=r;lastFeed=feed;lastReady=true;
 const o=offer(r);if(!o)return;
 const href=publicTripURL49(o);if(!href)return;const url=new URL(href);url.searchParams.set('room',String(r));
 const price=priceDisplay106(o,r),warning=priceCaution95(o),leadSnapshot=snapshot115(o);
 const a=mk('a','earlyPrice112');a.id='earlyPrice112';a.href=url.href;a.dataset.id=o.id;a.dataset.room=String(r);
 const copy=mk('span','earlyPriceCopy112');copy.append(mk('small','earlyPriceLabel112','سعر معلن من البرامج الحالية · التفاصيل ←'),mk('strong','earlyPriceHotel112',featuredHotelR3(o)+' · '+companyName(o)));const date=share69Date(o.start),days=DurationPrice119.duration(o),meta=[safePublicText100(o.airport||''),date,days?daysLabel122(days):''].filter(Boolean).join(' · ');if(meta)copy.append(mk('small','earlyPriceMeta117',meta));
 const amount=mk('span','earlyPriceAmount112');amount.append(mk('b','earlyPriceValue112',price),mk('small','earlyPriceUnit112',roomPriceLabel114(r)));
 const note=mk('small','earlyPriceNote112',warning||'راجع السعر والتوفر مع الشركة.');
 const visual=mk('span','earlyPriceVisual205');
 visual.innerHTML=window.SafirHotelPhoto115?.compactVisual200(o,'hotel',r)||window.SafirHotelPhoto115?.compactVisual200(o,'madina',r)||'<span><img src="hero31/makkah-city-384.webp" alt="صورة توضيحية لمكة وليست للفندق" loading="lazy" decoding="async"><small>مكة · صورة عامة</small></span>';
 a.append(visual,copy,amount,note);
 a.addEventListener('click',e=>{if(!freshCurrent()||!defaultContext()){e.preventDefault();clear();return}const now=offers(r).find(x=>x.id===o.id);if(!now||snapshot115(now)!==leadSnapshot||priceDisplay106(now,r)!==price||priceCaution95(now)!==warning||room!==r){e.preventDefault();lastReady=false;sync();if(typeof notice==='function')notice('تم تحديث العرض، راجع السعر الحالي قبل المتابعة.');return}if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||typeof go!=='function'||!activeBooking112(o.id))return;e.preventDefault();const old=trip72States.get(o.id);trip72States.set(o.id,trip81Norm(old?{...old,r,quote:null,fromLink:false}:{r,a:1,pay:'ask',quote:null,fromLink:false}));go('details',o.id)});
 a.addEventListener('pointerdown',()=>{holdUntil187=Date.now()+15000});a.addEventListener('focusin',()=>{holdUntil187=Date.now()+15000});
 const anchor=D.querySelector('#page > .v1HomeControlRow')||D.querySelector('#page > #serviceStrip139');if(anchor)anchor.after(a);else wrap.append(a)
}
window.safirMountLead119=sync;
// Replace only the existing teaser; no home render, no network, no animation
// or changes while a pointer/focus/modal is on it, offscreen or hidden.
function rotate187(){
 const a=D.getElementById('earlyPrice112');if(!a||Date.now()<holdUntil187||!defaultContext()||!freshCurrent()||!motionAuto119(a)||a.matches(':hover')||a.contains(D.activeElement))return;
 const rows=offers(room);if(rows.length<2)return;const old=rows.findIndex(o=>o.id===a.dataset.id);currentId187=rows[(old+1)%rows.length].id;lastReady=false;sync()
}
setInterval(rotate187,12000);

function queue(){if(queued)return;queued=true;requestAnimationFrame(sync)}
function start(){
 const page=D.getElementById('page'),status=D.getElementById('control81-status');
 if(page)new MutationObserver(queue).observe(page,{childList:true,subtree:true});
 if(status)new MutationObserver(queue).observe(status,{attributes:true,childList:true,subtree:true,characterData:true});
 new MutationObserver(queue).observe(D.body,{childList:true,attributes:true,attributeFilter:['class','data-view']});
 mq.addEventListener?.('change',queue);window.addEventListener('offline',clear);window.addEventListener('online',queue);window.addEventListener('pageshow',queue);queue()
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start,{once:true});else start()
})();
