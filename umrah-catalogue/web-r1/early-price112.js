/* Desktop-only first-screen example from the current verified effective catalogue.
   No separate offer data, ranking, customer input, network, or mobile/native layout change. */
(()=>{'use strict';
const D=document,mq=matchMedia('(min-width:1100px) and (hover:hover) and (pointer:fine)');
const mk=(tag,cls,text)=>{const n=D.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
let queued=false,lastWrap=null,lastRoom=null,lastFeed=null,lastReady=false;
const clear=()=>{D.getElementById('earlyPrice112')?.remove();lastWrap=null;lastRoom=null;lastFeed=null;lastReady=false};
function defaultContext(){
 return typeof active==='string'&&active==='home'&&!viewLocal&&!isDemo()&&!String(q||'').trim()&&chip==='الكل'&&payment154==='all'&&!area&&!airport&&!region&&!limit&&!dateFrom&&!dateTo&&!durationMin&&!durationMax&&!searchCompany&&sortMode==='default'&&resultCostFilter82==='all';
}
function offer(r){
 // The example is not a lowest-price rank. Prefer fully identified hotels and
 // exact comparable announced price basis; select latest documented source,
 // then earliest departure, and use the stable source ID as final tie break.
 const rows=filteredOffers100().filter(o=>publicEligibleOffer105(o)&&eligiblePrice95(o,r)&&Number.isFinite(Number(o.prices?.[r]))&&Number(o.prices[r])>0&&publicTripURL49(o));
 rows.sort((a,b)=>Number(!!priceCaution95(a))-Number(!!priceCaution95(b))||String(b.verified||'').localeCompare(String(a.verified||''))||String(a.start||'').localeCompare(String(b.start||''))||String(a.id).localeCompare(String(b.id)));
 return rows[0]||null
}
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
 const copy=mk('span','earlyPriceCopy112');copy.append(mk('small','earlyPriceLabel112','عرض من البرامج الحالية · التفاصيل ←'),mk('strong','earlyPriceHotel112',featuredHotelR3(o)+' · '+companyName(o)));const date=share69Date(o.start),days=DurationPrice119.duration(o),meta=[safePublicText100(o.airport||''),date,days?daysLabel122(days):''].filter(Boolean).join(' · ');if(meta)copy.append(mk('small','earlyPriceMeta117',meta));
 const amount=mk('span','earlyPriceAmount112');amount.append(mk('b','earlyPriceValue112',price),mk('small','earlyPriceUnit112',roomPriceLabel114(r)));
 const note=mk('small','earlyPriceNote112',warning||'راجع السعر والتوفر مع الشركة.');
 a.append(copy,amount,note);
 a.addEventListener('click',e=>{if(!freshCurrent()||!defaultContext()){e.preventDefault();clear();return}const now=offer(r);if(!now||now.id!==o.id||snapshot115(now)!==leadSnapshot||priceDisplay106(now,r)!==price||priceCaution95(now)!==warning||room!==r){e.preventDefault();lastReady=false;sync();if(typeof notice==='function')notice('تم تحديث العرض، راجع السعر الحالي قبل المتابعة.');return}if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||typeof go!=='function'||!activeBooking112(o.id))return;e.preventDefault();const old=trip72States.get(o.id);trip72States.set(o.id,trip81Norm(old?{...old,r,quote:null,fromLink:false}:{r,a:1,pay:'ask',quote:null,fromLink:false}));go('details',o.id)});
 wrap.append(a)
}
window.safirMountLead119=sync;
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
