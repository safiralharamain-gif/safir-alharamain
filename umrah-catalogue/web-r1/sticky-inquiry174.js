/* Compact, non-blocking inquiry shortcut for the current programme only. The existing reviewed WhatsApp path owns validation and messaging. */
(()=>{'use strict';if(window.SafirStickyInquiry174)return;window.SafirStickyInquiry174=true;
const bar=document.createElement('section');bar.id='safirStickyInquiry174';bar.hidden=true;bar.setAttribute('role','region');bar.setAttribute('aria-label','ملخص السعر والاستفسار');
bar.innerHTML='<small data-sticky-room174></small><strong data-sticky-price174 aria-live="polite"></strong><small data-sticky-warn174></small><button type="button" class="primary" data-sticky-ask174 aria-label="راجع رسالة واتساب للاستفسار عن الرحلة">استفسر الآن</button>';
document.body.append(bar);
const roomLabel=bar.querySelector('[data-sticky-room174]'),priceLabel=bar.querySelector('[data-sticky-price174]'),warnLabel=bar.querySelector('[data-sticky-warn174]'),ask=bar.querySelector('[data-sticky-ask174]');
let scheduled=false,observedPage=null,currentId='',signature='';
const rect=e=>e?.getClientRects().length?e.getBoundingClientRect():null;
const visible=e=>{const r=rect(e);return !!r&&r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'};
const modal=()=>[...document.querySelectorAll('#bookingOverlay112,[aria-modal="true"],dialog[open]')].some(visible);
const details=()=>typeof active!=='undefined'&&active==='details'&&document.body.dataset.view==='details';
function hide(){bar.hidden=true;currentId=''}
function update(){scheduled=false;const page=document.getElementById('page');if(!details()||!page){pageObserver.disconnect();observedPage=null;hide();return}if(observedPage!==page){pageObserver.disconnect();pageObserver.observe(page,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-invalid','disabled']});observedPage=page}
 const o=typeof activeBooking112==='function'&&activeBooking112(detail);if(!o||!window.SafirControl81?.fresh()||window.safirRevisionPending50?.()||modal()||document.hidden){hide();return}
 const focus=document.activeElement;if(focus&&page.contains(focus)&&focus.matches('input,select,textarea,[contenteditable="true"]')){hide();return}
 const s=trip72State(o),f=trip81Family(o,s),can=trip81CanAct(o.id),valid=quoteRoom139(s),r=fareRisk95(o),label=roomPriceLabel114(s.r),amount=priceDisplay106(o,s.r);
 let warning=!valid?'توزيع الغرف يحتاج تأكيدًا':f.n===null?'سعر التسكين يحتاج تأكيدًا':partialFlight105(o)?'الطيران غير مشمول':r.air?(r.basis?'التذكرة تقديرية '+fmt(r.basis):'تكلفة التذكرة تقديرية')+(r.fx?' · سعر الصرف متغير':'')+(r.fees?' · رسوم محتملة':''):priceCaution95(o)?'السعر أو بعض التفاصيل تحتاج تأكيدًا':'السعر والتوفر حسب وقت الحجز';
 if(!can)warning='راجع بيانات المسافرين أولًا';
 const next=JSON.stringify([o.id,label,amount,warning,can]);if(next!==signature){signature=next;roomLabel.textContent=label;priceLabel.textContent=amount;warnLabel.textContent=warning;ask.disabled=!can;ask.setAttribute('aria-disabled',String(!can))}
 const nav=document.getElementById('nav'),nr=rect(nav),vh=window.innerHeight,navTop=nr&&visible(nav)&&getComputedStyle(nav).position==='fixed'&&nr.top>0&&nr.top<vh?nr.top:vh;
 const bottom=Math.max(10,Math.round(vh-navTop+8));if(bar.style.bottom!==bottom+'px')bar.style.bottom=bottom+'px';
 const header=rect(document.querySelector('.webHeaderR2')),top=Math.max(0,Math.min(vh,header?.bottom||0));
 const hasCTA=[...page.querySelectorAll('.bookRed113,.trip72Inquiry,.tripSummaryBook219')].some(e=>{const rr=rect(e);return rr&&rr.top>=top+4&&rr.bottom<=navTop-4&&visible(e)});
 const scrolling=Math.max(window.scrollY,document.getElementById('viewport')?.scrollTop||0)>120;
 currentId=o.id;bar.classList.toggle('stickyLarge174',parseFloat(getComputedStyle(roomLabel).fontSize)>16);bar.hidden=!(scrolling&&(!hasCTA||bar.contains(focus)));if(!bar.hidden){const reserve=Math.max(116,Math.ceil(bar.getBoundingClientRect().height)+18)+'px';if(page.style.getPropertyValue('--stickyReserve174')!==reserve)page.style.setProperty('--stickyReserve174',reserve)}}
function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(update)}
const pageObserver=new MutationObserver(schedule),routeObserver=new MutationObserver(schedule);
routeObserver.observe(document.body,{attributes:true,attributeFilter:['data-view'],childList:true});
if(typeof ResizeObserver==='function'){const sizeObserver=new ResizeObserver(schedule);sizeObserver.observe(bar)}
for(const t of ['scroll','input','change','focusin','focusout'])document.addEventListener(t,()=>{if(details()||!bar.hidden)schedule()},{capture:true,passive:true});
window.addEventListener('resize',schedule,{passive:true});window.visualViewport?.addEventListener('resize',schedule,{passive:true});document.addEventListener('visibilitychange',schedule);window.addEventListener('pageshow',schedule);
ask.addEventListener('click',()=>{const id=currentId;if(!id||!details()||detail!==id||!window.SafirControl81?.fresh()||window.safirRevisionPending50?.()||!trip81CanAct(id)){schedule();return}bar.hidden=true;trip72Inquiry(id)});
schedule();
})();

