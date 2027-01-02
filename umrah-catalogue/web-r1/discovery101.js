let discoveryMode101='mixed',discoveryIndex101=0,discoveryInteracted101=0,discoveryPaused101=false,discoveryPage205=0,discoveryTotal205=0;
const discoveryBatch205=12;
const discoverModes101=[['mixed','مختارات متنوعة'],['price','أرخص لنفس المدة'],['dayPrice','الأقل / يوم لنفس المدة'],['date','أقرب سفر'],['recent','أحدث مراجعة']];
/* Per-page random seed; derive a stable order per ID, so ordinary renders and filters never reshuffle a displayed offer. */
const discoverySeed187=Math.floor(Math.random()*4294967296)>>>0;
function discoveryRandomOrder187(rows,salt='featured'){
 const rank=id=>{let h=(2166136261^discoverySeed187)>>>0;for(const ch of salt+'|'+String(id)){h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0}h=Math.imul(h^(h>>>16),0x7feb352d)>>>0;h=Math.imul(h^(h>>>15),0x846ca68b)>>>0;return (h^(h>>>16))>>>0};
 const seen=new Set();return rows.filter(o=>o?.id&&!seen.has(o.id)&&seen.add(o.id)).map(o=>({o,rank:rank(o.id)})).sort((a,b)=>a.rank-b.rank||String(a.o.id).localeCompare(String(b.o.id))).map(x=>x.o)
}
/* R347: preserve the first rotation over every represented company, then
   distribute the larger inventories over the remaining mixed batches so
   smaller companies do not all disappear from later pages. Keep the seeded
   order within each company. First occurrences precede repeats in each batch.
   Ranked modes and actual customer search order never use this scheduler. */
function discoveryMixed187(rows){
 const ordered=discoveryRandomOrder187(rows),chosen=[],groups=new Map();
 for(let i=0;i<ordered.length;i++){const offer=ordered[i],key=String(offer.license||companyName(offer)).trim();if(!groups.has(key))groups.set(key,{key,queue:[],next:0});groups.get(key).queue.push({offer,rank:i});}
 const buckets=[...groups.values()],remaining=g=>g.queue.length-g.next,nextRank=g=>g.queue[g.next].rank;
 let left=ordered.length;
 while(left){
  const first=[],repeat=[],used=new Map(),pages=Math.ceil(left/discoveryBatch205);
  for(let slot=0;slot<discoveryBatch205&&left;slot++){
   const available=buckets.filter(g=>remaining(g)>0),unseen=available.filter(g=>!g.next);
   let eligible=unseen;
   if(!eligible.length){
    const count=g=>used.get(g.key)||0,quota=available.filter(g=>remaining(g)>pages&&count(g)<Math.ceil((remaining(g)+count(g))/pages));
    const once=available.filter(g=>!count(g));
    eligible=quota.length?quota:once.length?once:available;
    eligible.sort((a,b)=>remaining(b)-remaining(a)||nextRank(a)-nextRank(b));
   }else eligible.sort((a,b)=>nextRank(a)-nextRank(b));
   const g=eligible[0],offer=g.queue[g.next++].offer,count=used.get(g.key)||0;
   (count?repeat:first).push(offer);used.set(g.key,count+1);left--;
  }
  chosen.push(...first,...repeat);
 }
 return chosen
}
function discoverRows101(mode=discoveryMode101){
 const price=o=>Number(o.prices?.[room]),a=visibleOffers102().filter(o=>!offerFirmConflict100(o)&&isDate102(o.start));
 const ranked=a.filter(o=>!partialCost106(o)&&!o.estimateOnly106&&Number.isFinite(price(o))&&price(o)>0);
 const grouped=DurationPrice119.groups(ranked,priceOpts119());
 discoverChoices119=[...new Set([...grouped.groups.map(g=>g.days),discoverDuration119])].filter(n=>Number.isInteger(n)&&n>0&&n<=99).sort((a,b)=>a-b);
 if(mode==='price'||mode==='dayPrice')return discoverBatch205(grouped.groups.find(g=>g.days===discoverDuration119)?.rows||[]);
 if(mode==='mixed')return discoverBatch205(discoveryMixed187(a));
 const rows=a.filter(o=>mode==='date'?Date.parse(o.start+'T23:59:59+02:00')>=Date.now():/^\d{4}-\d{2}-\d{2}$/.test(o.verified||''));
 rows.sort((a,b)=>mode==='date'?a.start.localeCompare(b.start):b.verified.localeCompare(a.verified)||a.title.localeCompare(b.title,'ar'));
 return discoverBatch205(discoverDiverse109(rows,mode))
}

function discoverBatch205(rows){discoveryTotal205=rows.length;discoveryPage205=Math.max(0,Math.min(discoveryPage205,Math.ceil(rows.length/discoveryBatch205)-1));return rows.slice(discoveryPage205*discoveryBatch205,(discoveryPage205+1)*discoveryBatch205)}
function discoverMore205(){discoveryPage205=(discoveryPage205+1)%Math.max(1,Math.ceil(discoveryTotal205/discoveryBatch205));discoveryIndex101=0;holdDiscover101();const host=$('shopDiscovery110');if(host){host.innerHTML=discovery101();host.querySelector('.discoverMore205 button')?.focus({preventScroll:true})}}
/* Non-price featured modes: fair first pass across distinct listed companies, sorted date groups.
   Cheapest/day-price remain unchanged. No fabricated hotel/airport fields. */
function discoverDiverse109(rows,mode){
 const normFact=v=>String(v??'').trim().replace(/\s+/g,' ');
 const key=o=>String(o.license||'').trim()||('name:'+normFact(companyName(o)));
 const rank=o=>mode==='date'?o.start:o.verified;
 const fact=o=>[normFact(o.hotel),normFact(o.madina),normFact(o.airport),String(DurationPrice119.duration(o)||'')].map((x,i)=>x&&!/غير (?:مذكور|معلن|محدد)|تحتاج|لم يعلن/.test(x)?i+':'+x:'').filter(Boolean);
 const chosen=[],companies=new Set(),facts=new Set(),order=new Map(rows.map((o,i)=>[o.id,i]));
 const take=o=>{chosen.push(o);companies.add(key(o));fact(o).forEach(x=>facts.add(x))};
 for(let i=0;i<rows.length&&chosen.length<discoveryBatch205;){let j=i+1;while(j<rows.length&&rank(rows[j])===rank(rows[i]))j++;const group=rows.slice(i,j);while(chosen.length<discoveryBatch205){const eligible=group.filter(o=>!companies.has(key(o)));if(!eligible.length)break;eligible.sort((a,b)=>fact(b).filter(x=>!facts.has(x)).length-fact(a).filter(x=>!facts.has(x)).length||order.get(a.id)-order.get(b.id));take(eligible[0])}i=j}
 for(const o of rows){if(!chosen.includes(o))take(o)}
 return chosen.sort((a,b)=>order.get(a.id)-order.get(b.id))
}
function featuredDateR3(s){if(!isDate102(s))return"";return new Intl.DateTimeFormat("ar-EG",{day:"numeric",month:"long",timeZone:"UTC"}).format(new Date(s+"T00:00:00Z"))}
function featuredHotelR3(o){const h=String(o.hotel||"").trim();return h?/^(?:فندق|فنادق)\s/.test(h)?h:"فندق "+h:"الفندق غير معلن"}
function discovery101(){
 const rows=discoverRows101(),rankedMode=discoveryMode101==='price'||discoveryMode101==='dayPrice';
 return '<section class="discover101 shopCurated110" aria-label="عمرات مميزة"><div class="shopCuratedHead110"><b>عمرات مميزة</b><div class="featuredControlsR3"><select aria-label="معيار المختارات" onchange="pickDiscover101(this.value)">'+discoverModes101.map(([m,l])=>'<option value="'+m+'" '+(m===discoveryMode101?'selected':'')+'>'+l+'</option>').join('')+'</select>'+((discoveryMode101==='price'||discoveryMode101==='dayPrice')?discoverySelector119():'')+'<button type="button" aria-label="المختارات السابقة" onclick="stepDiscover101(-1,true)"'+(rows.length<2?' disabled':'')+'>‹</button><button type="button" aria-label="المختارات التالية" onclick="stepDiscover101(1,true)"'+(rows.length<2?' disabled':'')+'>›</button></div></div><p class="featuredNoticeRecovery99">'+(rankedMode?'ترتيب السعر المعلن لنفس المدة والتسكين مع أساس تكلفة محدد، وليس تأكيدًا للتوفر.':(discoveryMode101==='mixed'?'مختارات متنوعة من برامج الشركات الحالية، وليست ترتيبًا للأرخص؛ راجع السعر والتوفر.':'مختارات متنوعة من الشركات حسب الموعد أو آخر مراجعة للمصدر، وليست ترتيبًا للأرخص؛ راجع السعر والتوفر.'))+'</p>'+(rows.length?'':'<p class="featuredEmptyRecovery99" role="status">'+(rankedMode?'مفيش عروض بأساس سعر قابل للمقارنة للمدة والتسكين المختارين. جرّب أحدث مراجعة أو أقرب سفر.':'مفيش برامج مطابقة لهذا المعيار حاليًا. جرّب المختارات المتنوعة أو معيارًا آخر.')+'</p>')+'<div class="discoverRail101" id="discoverRail101" tabindex="0" onpointerdown="holdDiscover101()" onpointerup="holdDiscover101()" onpointercancel="holdDiscover101()" onwheel="holdDiscover101()" onfocusin="holdDiscover101()" onkeydown="holdDiscover101()">'+rows.map(o=>'<article class="discoverCard101 safirFeatured235" data-id="'+esc(o.id)+'">'+(window.SafirCompactCard235?window.SafirCompactCard235(o,room):card(o))+'</article>').join('')+'</div>'+(discoveryTotal205>discoveryBatch205?'<div class="discoverMore205"><small>'+((discoveryPage205*discoveryBatch205)+1)+'–'+Math.min(discoveryTotal205,(discoveryPage205+1)*discoveryBatch205)+' من '+discoveryTotal205+'</small><button type="button" onclick="discoverMore205()">'+((discoveryPage205+1)*discoveryBatch205>=discoveryTotal205?'العودة للأول':'عرض المزيد')+'</button></div>':'')+'</section>'
}
function pickDiscover101(m){if(!discoverModes101.some(x=>x[0]===m))return;discoveryMode101=m;discoveryIndex101=0;discoveryPage205=0;holdDiscover101();render()}
function holdDiscover101(){discoveryInteracted101=Date.now()+25e3}
function toggleDiscover101(){discoveryPaused101=false}
function stepDiscover101(delta,manual=false){const rail=$("discoverRail101");if(!rail||!manual&&(discoveryPaused101||Date.now()<discoveryInteracted101||!motionAuto119(rail)))return;const cards=[...rail.querySelectorAll(".discoverCard101")];if(!cards.length)return;if(manual)holdDiscover101();discoveryIndex101=(discoveryIndex101+delta+cards.length)%cards.length;const card=cards[discoveryIndex101],offset=card.getBoundingClientRect().right-rail.getBoundingClientRect().right;if(typeof calmRail129==="function")calmRail129(rail,offset);else if(typeof rail.scrollBy==="function")rail.scrollBy({left:offset,behavior:motionReduced101()?"auto":"smooth"})}
function motionReduced101(){return typeof matchMedia==='function'&&webMotionQuery108().matches}
setInterval(()=>{if(active==="home"&&!discoveryPaused101&&Date.now()>=discoveryInteracted101&&typeof motionAuto119==="function"&&motionAuto119($("discoverRail101")))stepDiscover101(1)},1e4);
;(function(){"use strict";const mq=webMotionQuery108(),desk=matchMedia("(hover:hover) and (pointer:fine) and (min-width:768px)");let queued=false,sidebarClosed=false,ctaSeen=null,themeBusy=false,bookJump=null,halo=null,cursorRAF=0,cursorPoint=null;const css=`
@keyframes r24BookGlow{0%,76%,100%{box-shadow:0 3px 8px #7a182e30}85%{box-shadow:0 5px 15px #9b234966,0 0 0 2px #b7506629}}
@keyframes r24FanIn{from{opacity:0;transform:translate(-9px,12px) rotate(-3deg) scale(.96)}to{opacity:1;transform:none}}
@keyframes r24FanInB{from{opacity:0;transform:translate(9px,12px) rotate(3deg) scale(.96)}to{opacity:1;transform:none}}
@keyframes r24SoftIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes r24AmbientMotion{from{transform:translate3d(-1%,0,0) scale(1)}to{transform:translate3d(2%,2%,0) scale(1.04)}}
#page .bookRed113{background:linear-gradient(115deg,#741d39,#a62c48 48%,#781b37)!important;color:#fff!important;border:1px solid #6d1833!important;animation:r24BookGlow 6.4s ease-in-out infinite}
#page .bookRed113:focus-visible{outline:3px solid #d4b56a;outline-offset:3px}
#r24BookJump{position:fixed;z-index:28;inset-inline-end:12px;bottom:96px;min-height:44px;min-width:44px;padding:7px 12px;border:1px solid #ad8356;border-radius:18px;background:#fffaf0e8;color:#70243a;font-weight:bold;box-shadow:0 4px 15px #49352622;backdrop-filter:blur(5px)}
#r24BookJump[hidden]{display:none!important}
.r24Booking .bookingChannels112>button{min-height:51px;border-radius:15px;transform-origin:50% 85%}
.r24Booking .bookingChannels112>button:first-child{animation:r24FanIn .45s cubic-bezier(.2,.7,.3,1) both}
.r24Booking .bookingChannels112>button+button{animation:r24FanInB .45s cubic-bezier(.2,.7,.3,1) both}
.r24Booking fieldset,.r24Booking .bookingActions112{animation:r24SoftIn .28s ease-out both}
.r24Booking .bookingNumber112{border:1px solid #cbb88f;border-radius:13px;margin:7px 0;padding:8px;cursor:pointer;min-height:59px}
.r24Booking .bookingNumber112:last-child{border:1px solid #cbb88f}
.r24Booking .bookingNumber112:has(input:checked){border-color:#986d36;box-shadow:0 0 0 2px #c59b5127;background:#f8edda}
.darkType .r24Booking .bookingNumber112:has(input:checked){background:#4b3c36}
.r24Booking .r24RoleBadge{flex:none;display:grid!important;place-items:center;width:36px;height:36px;border:1px solid #dbbd84;border-radius:12px;background:#f0dfb8;color:#624522;font-size:16px;font-weight:900}
.r24Booking .r24Steps{display:flex;gap:6px;margin:5px 0;align-items:center;font-size:12px;color:inherit}
.r24Booking .r24StepDot{flex:1;text-align:center;padding:5px 2px;border:1px solid #cdb98d;border-radius:8px;opacity:.7}
.r24Booking .r24StepDot[aria-current=step]{opacity:1;font-weight:bold;background:#e9d5a9;color:#442d1b}
#bookingOverlay112 .r24Booking{background:#fffaf1f5;backdrop-filter:blur(9px);box-shadow:0 10px 40px #33291f30}
.darkType #bookingOverlay112 .r24Booking{background:#292b35f5!important;color:#f5ecd9}
.r24Wizard .r24ProgressRow{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12px;margin:5px 0}
.r24Wizard progress{display:block;width:100%;height:10px;accent-color:#b18943;margin:6px 0 18px;border-radius:9px;overflow:hidden;appearance:none;background:#eadfc5;border:0}.r24Wizard progress::-webkit-progress-bar{background:#eadfc5}.r24Wizard progress::-webkit-progress-value{background:linear-gradient(90deg,#94703b,#d2ac61)}
.r24Wizard label:not([hidden]),.r24Wizard .r24Review:not([hidden]){animation:r24SoftIn .28s ease-out}
.r24Wizard [hidden]{display:none!important}
.r24Wizard .r24WizardActions{display:flex;gap:9px;margin-top:12px}
.r24Wizard .r24WizardActions>button{flex:1;min-height:44px}
.r24Wizard .r24Review{border:1px solid #d5bd8e;border-radius:12px;padding:10px;margin:10px 0;overflow-wrap:anywhere}
.r24Wizard .r24Review dt{font-size:12px;color:inherit;font-weight:bold;margin-top:7px}
.r24Wizard .r24Review dd{margin:0;font-size:14px;white-space:pre-wrap}
#r24Ambient{position:fixed;inset:0;pointer-events:none;z-index:1;opacity:.07;background:radial-gradient(ellipse at 85% 8%,#b48a43 0,transparent 36%),radial-gradient(ellipse at 12% 21%,#e9c78c 0,transparent 28%);animation:r24AmbientMotion 17s ease-in-out alternate infinite}
.darkType #r24Ambient{opacity:.06}
#r24Halo{position:fixed;z-index:90;left:0;top:0;width:19px;height:19px;pointer-events:none;border:0;background:transparent;color:#b89248;opacity:0;transform:translate(-100px,-100px);transition:opacity .15s;filter:drop-shadow(0 1px 1px #5c472744)}
#r24Halo svg{width:100%;height:100%;display:block;pointer-events:none}#r24Halo.on{opacity:.88}#r24Halo.interact{opacity:1}
@media(min-width:768px){
.webLayoutR2.r24SidebarLayout{transition:grid-template-columns .36s cubic-bezier(.22,.65,.3,1);grid-template-columns:215px minmax(0,1fr)}
.webLayoutR2.r24SidebarLayout.r24SidebarClosed{grid-template-columns:57px minmax(0,1fr)}
.webLayoutR2.r24SidebarLayout .webSidebarR2{min-width:0;overflow:hidden;transition:padding .28s}
.webLayoutR2.r24SidebarLayout .r24SideToggle{display:grid;place-items:center;min-width:44px;min-height:44px;max-width:100%;margin:0 0 7px;padding:5px 7px}
.webLayoutR2.r24SidebarLayout .webSidebarR2 h2,.webLayoutR2.r24SidebarLayout .webSidebarR2 .shopChips110{transition:opacity .24s,transform .24s;transform-origin:right top}
.webLayoutR2.r24SidebarClosed .webSidebarR2 h2,.webLayoutR2.r24SidebarClosed .webSidebarR2 .shopChips110{opacity:0;transform:translateX(12px);visibility:hidden;pointer-events:none}
.webLayoutR2.r24SidebarClosed .webSidebarR2{padding:5px}
}
@media(max-width:767px){.r24SideToggle{display:none!important}}
@media(hover:hover) and (pointer:fine){img[data-verified-hotel-image=true],.home134-hotel .home134-city{transition:transform .28s ease;transform-origin:center}img[data-verified-hotel-image=true]:hover,.home134-hotel:hover .home134-city{transform:scale(1.06)}}
html.r24ThemeSwitch::view-transition-old(root){animation:none;mix-blend-mode:normal}
html.r24ThemeSwitch::view-transition-new(root){animation:r24ThemeCircle .54s ease-out both;mix-blend-mode:normal}
@keyframes r24ThemeCircle{from{clip-path:circle(0 at var(--r24ThemeX,50%) var(--r24ThemeY,50%))}to{clip-path:circle(var(--r24ThemeR,150vmax) at var(--r24ThemeX,50%) var(--r24ThemeY,50%))}}
.motionHidden119 #r24Ambient,.motionHidden119 #page .bookRed113,.r24Quiet #r24Ambient,.r24Quiet #page .bookRed113{animation-play-state:paused!important}.r24Quiet .r24Booking *,.r24Quiet .r24Wizard label,.r24Quiet .r24Wizard .r24Review{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){#r24Ambient,#page .bookRed113,.r24Booking *,.r24Wizard label,.r24Wizard .r24Review{animation:none!important;transition:none!important}#r24Halo{display:none!important}.home134-hotel .home134-city,img[data-verified-hotel-image=true]{transition:none!important;transform:none!important}.r24SidebarLayout,.r24SidebarLayout *{transition:none!important}html.r24ThemeSwitch::view-transition-new(root){animation:none!important;clip-path:none!important}}
`;const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!=null)x.textContent=text;return x};function enhanceBooking(){const box=document.querySelector("#bookingOverlay112 .bookingSheet112");if(!box||box.dataset.r24Booking)return;box.dataset.r24Booking="true";box.classList.add("r24Booking");box.querySelectorAll(".bookingNumber112").forEach((card,i)=>{const x=el("span","r24RoleBadge",i===0?"أ":"م");x.setAttribute("aria-hidden","true");card.querySelector("input")?.after(x)})}function wizard(){if(typeof active==="undefined"||active!=="custom")return;const fields=["when","count","stay","budget","notes"].map(x=>document.getElementById(x));if(fields.some(x=>!x))return;const card=fields[0].closest(".card"),labels=fields.map(x=>x.parentElement);if(!card||card.dataset.r24Wizard||labels.some(x=>x.tagName!=="LABEL"))return;const submit=[...card.querySelectorAll("button")].find(x=>x.getAttribute("onclick")==="sendRequest()");if(!submit)return;card.dataset.r24Wizard="true";card.classList.add("r24Wizard");let step=0;const names=labels.map(x=>x.firstChild.textContent.trim());const row=el("div","r24ProgressRow"),title=el("b"),count=el("span");count.setAttribute("aria-live","polite");row.append(title,count);const progress=el("progress");progress.max=6;progress.setAttribute("aria-label","تقدّم إعداد مسودة طلب البرنامج");card.prepend(row,progress);const review=el("section","r24Review");review.hidden=true;const actions=el("div","r24WizardActions"),back=el("button","minor","السابق"),next=el("button","primary","التالي");back.type=next.type="button";actions.append(back,next);submit.before(review,actions);function show(focus){const final=step===5;title.textContent=final?"راجع مسودة طلبك":names[step];count.textContent=step+1+" من 6";progress.value=step+1;labels.forEach((x,i)=>x.hidden=i!==step);review.hidden=!final;submit.hidden=!final;back.hidden=step===0;next.hidden=final;next.textContent=step===4?"مراجعة الطلب":"التالي";if(final){const list=el("dl");fields.forEach((x,i)=>{if(x.value.trim())list.append(el("dt",null,names[i]),el("dd",null,x.value))});review.replaceChildren(el("p",null,"راجع البيانات. فتح واتساب يجهز الرسالة فقط؛ إرسالها واختيار الحجز من عندك."),list);submit.textContent="اختار طريقة التواصل"}if(focus)requestAnimationFrame(()=>{if(final){review.setAttribute("tabindex","-1");review.focus({preventScroll:true})}else fields[step].focus({preventScroll:true})})}next.addEventListener("click",()=>{if(step<5){step++;show(true)}});back.addEventListener("click",()=>{if(step>0){step--;show(true)}});show(false)}function sidebar(){const layout=document.querySelector(".webLayoutR2"),side=layout?.querySelector(".webSidebarR2");if(!side)return;layout.classList.remove("r24SidebarLayout","r24SidebarClosed");side.querySelector(".r24SideToggle")?.remove();const chips=side.querySelector(".shopChips110");if(chips){chips.inert=false;chips.removeAttribute("aria-hidden")}}function scrollCta(){if(!bookJump)return;const c=typeof active!=="undefined"&&active==="details"?document.querySelector("#page .bookRed113"):null;if(!c||!c.isConnected){ctaSeen=null;bookJump.hidden=true;return}if(ctaSeen!==c)ctaSeen=c;const rect=c.getBoundingClientRect();const modal=document.querySelector("[aria-modal=true]");bookJump.hidden=!!modal||rect.bottom>=Math.max(55,document.querySelector(".webHeaderR2")?.getBoundingClientRect().bottom||0)}function sync(){queued=false;document.documentElement.classList.toggle("r24Quiet",typeof heroPausedR4!=="undefined"&&!!heroPausedR4);wizard();sidebar();enhanceBooking();scrollCta()}function queue(){if(!queued){queued=true;requestAnimationFrame(sync)}}function install(){if(document.documentElement.dataset.r24ContactDesk)return;document.documentElement.dataset.r24ContactDesk="true";const s=el("style");s.textContent=css;document.head.append(s);const ambient=el("div");ambient.id="r24Ambient";ambient.setAttribute("aria-hidden","true");document.body.append(ambient);bookJump=el("button",null,"↑ زر الحجز");bookJump.type="button";bookJump.id="r24BookJump";bookJump.hidden=true;bookJump.setAttribute("aria-label","الرجوع لزر الحجز الموجود تحت التفاصيل");document.body.append(bookJump);bookJump.onclick=()=>{const c=typeof active!=="undefined"&&active==="details"&&document.querySelector("#page .bookRed113");if(c){c.scrollIntoView({block:"center",behavior:mq.matches?"auto":"smooth"});c.focus({preventScroll:true})}};halo=el("span");halo.id="r24Halo";halo.setAttribute("aria-hidden","true");document.body.append(halo);
/* R110: retain the system pointer; only the existing non-interactive desktop follower changes icon. */
const cursorIcons110=Object.freeze({kaaba:'<path d="M3 7.5 12 3l9 4.5V21H3z" fill="#493820" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9M3 12l9 4.5 9-4.5" stroke="#e2c078" stroke-width="1.5" fill="none" stroke-linejoin="round"/>',wave:'<path d="M2 9c3-4 5-4 8 0s5 4 8 0l4-3M2 15c3-4 5-4 8 0s5 4 8 0l4-3M2 21c3-4 5-4 8 0s5 4 8 0l4-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',hotel:'<path d="M4 18V5h16v13M3 20h18M8 9h2m4 0h2m-8 4h2m4 0h2m-6 7v-4h4v4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',flight:'<path d="m3 13 7-2 2-8 2 1 1 7 6 2v2l-7-1-1 5 3 2H8l3-2-1-5-7 1z" fill="currentColor"/>',bus:'<rect x="4" y="5" width="16" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 12h16M8 19v2m8-2v2M7 15h2m6 0h2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',passport:'<rect x="6" y="3" width="13" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12.5" cy="10" r="3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M9 16h7" stroke="currentColor" stroke-width="1.5"/>',bag:'<path d="M5 8h14l2 13H3zM9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',neutral:'<path d="M12 3 21 12 12 21 3 12zM12 7l5 5-5 5-5-5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'});
const cursorUmrah110=new Set(['home','umrah','hajj','companies','national46','nationalCompany46','firm','details','compare','summary','fav','catalog100','sharedCatalog79','liveResults82','advisor117Page','market117Page','explorer118Page','borg102','leavePage102','doorPage102','paymentPage102','season108','archive108','recent09','guides','packing','ritualCounter','trip09','matcher','travel103','phase2Travel','hotel103','meeting103','bus103','steps103','bags103','report103','majlis106Main','majlis106Questions']);
function cursorKind110(target){const link=target?.closest?.('a[href]');if(link)try{const u=new URL(link.getAttribute('href'),location.href);if(u.origin===location.origin){const path=u.pathname;if(/\/services\/(?:travel\.html|trip-(?:legacy|fb)-[^/]+\.html)$/.test(path))return 'wave';if(/\/services\/(?:hajj|umrah(?:-enquiry)?)\.html$/.test(path))return 'kaaba';if(/\/services\/hotels\.html$/.test(path))return 'hotel';if(/\/services\/flights\.html$/.test(path))return 'flight';if(/\/services\/transport\.html$/.test(path))return 'bus';if(/\/services\/visa\.html$/.test(path))return 'passport';if(/\/services\/store\.html$/.test(path))return 'bag'}}catch(_){}const route=typeof active==='string'?active:'';if(route==='draft47'){const choice=document.getElementById('p47Kind')?.value;if(choice==='رحلة داخلية')return 'wave';if(choice==='حجز عمرة أو حج')return 'kaaba'}if(route==='supplies47')return 'bag';return cursorUmrah110.has(route)?'kaaba':'neutral'}
function cursor(e){if(e.pointerType!=='mouse'||SAFIR_LIVE42||mq.matches||!desk.matches||document.hidden){halo.classList.remove('on');return}cursorPoint={x:e.clientX,y:e.clientY,kind:cursorKind110(e.target),interact:!!e.target.closest?.("button,a,input,select,textarea,[role=button]")};if(!cursorRAF)cursorRAF=requestAnimationFrame(()=>{cursorRAF=0;if(!cursorPoint||SAFIR_LIVE42||mq.matches||!desk.matches||document.hidden){halo.classList.remove('on');return}const p=cursorPoint;if(halo.dataset.kind!==p.kind){halo.dataset.kind=p.kind;halo.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+cursorIcons110[p.kind]+'</svg>'}halo.classList.add("on");halo.classList.toggle("interact",p.interact);const x=p.x+30>innerWidth?p.x-28:p.x+9,y=p.y+30>innerHeight?p.y-28:p.y+9;halo.style.transform="translate("+x+"px,"+y+"px)"})}document.addEventListener("pointermove",cursor,{passive:true});document.documentElement.addEventListener("pointerleave",()=>halo.classList.remove("on"));document.addEventListener("visibilitychange",()=>{halo.classList.remove("on");if(!document.hidden)queue()});mq.addEventListener?.("change",()=>halo.classList.remove("on"));desk.addEventListener?.("change",()=>halo.classList.remove("on"));window.addEventListener("resize",queue,{passive:true});window.addEventListener("scroll",queue,{passive:true});document.getElementById("viewport")?.addEventListener("scroll",queue,{passive:true});const prevPause=window.pauseHeroR4;if(typeof prevPause==="function")window.pauseHeroR4=function(){const r=prevPause.apply(this,arguments);queue();return r};const prevDraw=window.drawBooking112;if(typeof prevDraw==="function")window.drawBooking112=function(){const r=prevDraw.apply(this,arguments);enhanceBooking();scrollCta();return r};const prevClose=window.closeBooking112;if(typeof prevClose==="function")window.closeBooking112=function(){const r=prevClose.apply(this,arguments);queue();return r};const prevSetting=window.setting;if(typeof prevSetting==="function")window.setting=function(key,value){if(window.SafirTheme218||key!=="dark"||mq.matches||document.documentElement.classList.contains("r24Quiet")||themeBusy||typeof document.startViewTransition!=="function"||document.hidden||!["home","settings09","more","contact","companies","details","compare","fav"].includes(active))return prevSetting.apply(this,arguments);const ctx=this,args=arguments,root=document.documentElement,b=document.activeElement?.getBoundingClientRect(),x=b?.width?b.left+b.width/2:innerWidth/2,y=b?.height?b.top+b.height/2:innerHeight/2;root.style.setProperty("--r24ThemeX",x+"px");root.style.setProperty("--r24ThemeY",y+"px");root.style.setProperty("--r24ThemeR",Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)))+"px");root.classList.add("r24ThemeSwitch");themeBusy=true;let changed=false;const apply=()=>{if(!changed){changed=true;return prevSetting.apply(ctx,args)}};const cleanup=()=>{themeBusy=false;root.classList.remove("r24ThemeSwitch")};try{const v=document.startViewTransition(apply);v.finished.catch(()=>{}).finally(cleanup);v.updateCallbackDone.catch(()=>{apply();cleanup()})}catch(_){apply();cleanup()}};const page=document.getElementById("page");if(page&&typeof MutationObserver==="function")new MutationObserver(queue).observe(page,{childList:true,subtree:true});queue()}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install,{once:true});else install()})();
const SafirArtwork232=(()=>{const index=Object.freeze({"bavly-5-compact.webp":["a",39720],"bavly-6-compact.webp":["a",38390],"bavly-1-compact.webp":["a",38374],"firstmas-jan27-compact.webp":["a",22106],"firstmas-jan25-compact.webp":["a",21310],"firstmas-jan14-compact.webp":["a",17454],"bavly-3-compact.webp":["b",39564],"bavly-4-compact.webp":["b",39114],"bavly-2-compact.webp":["b",37502],"bavly-7-compact.webp":["b",33848],"firstmas-jan15-compact.webp":["b",18822],"firstmas-jan24-compact.webp":["b",15768],"bavly-jan26ac":["c",62636],"bavly-feb17":["c",57330],"bavly-feb23":["c",55998],"bavly-feb25":["c",56046],"kadmar-shaban-compact.webp":["d",7720],"silver_0-r28.webp":["d",3654]}),groups=new Map(),images=new Map();const base=new URL('.',document.currentScript.src);async function group(g){if(groups.has(g))return groups.get(g);const task=(async()=>{const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),12000);try{const resp=await fetch(new URL('artwork232-'+g+'.json',base),{credentials:'same-origin',redirect:'error',signal:ctl.signal});if(!resp.ok)throw Error('artwork');const body=await resp.text();if(body.length>310000)throw Error('artwork');const data=JSON.parse(body);for(const [key,[group,n]] of Object.entries(index)){if(group!==g)continue;const row=data[key];if(!Array.isArray(row)||typeof row[0]!=='string'||row[1]!==n)throw Error('artwork');}return data}finally{clearTimeout(timer)}})();groups.set(g,task);try{return await task}catch(e){groups.delete(g);throw e}}async function source(key){if(!Object.hasOwn(index,key))throw Error('artwork');if(images.has(key))return images.get(key);const [g,n]=index[key],data=await group(g),src=safirAsset85R27(data[key][0],n);if(!src.startsWith('data:image/webp;base64,'))throw Error('artwork');images.set(key,src);return src}function warm(){const run=async()=>{const connection=navigator.connection;if(navigator.onLine===false||connection?.saveData||['slow-2g','2g'].includes(connection?.effectiveType))return;for(const g of ['a','b','c','d']){if(navigator.onLine===false||navigator.connection?.saveData)return;try{await group(g)}catch(_){return}await new Promise(resolve=>setTimeout(resolve,250))}};const deadline=Date.now()+180000;const afterReady=()=>{if(!window.safirReady83){if(Date.now()<deadline)setTimeout(afterReady,1000);return}setTimeout(()=>{if(typeof requestIdleCallback==='function')requestIdleCallback(run,{timeout:6000});else run()},2000)};if(document.readyState==='complete')afterReady();else addEventListener('load',afterReady,{once:true})}warm();return Object.freeze({source})})();
/* R25 search and hotel records. */
;(()=>{'use strict';
const normalize=s=>String(s??"").normalize("NFKC").replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[أإآٱ]/g,"ا").replace(/[ى]/g,"ي").replace(/ة/g,"ه").replace(/[\u0640\u064b-\u065f\u0670]/g,"").replace(/(\p{L})(\d)/gu,"$1 $2").replace(/(\d)(\p{L})/gu,"$1 $2").replace(/[^\p{L}\p{N}]+/gu," ").trim().replace(/\s+/g," ").toLowerCase();
const key=s=>normalize(s).replace(/^(?:فندق|فنادق)\s+/,'');
// Reviewed English search terms from the existing hotel-list95.json source
// entries. Nawazi English spelling is already sourced in hotel-profile95.js.
// Search aliases only: never alter property identity or merge records/facts.
const latinHotelTerms305=Object.freeze({"madina:موفنبيك انوار المدينه":["Anwar Al Madinah Mövenpick"],"hotel:الشهداء":["Al Shohada Hotel by Palm Rich"],"madina:اركان المنار":["Arkan Al Manar Hotel"],"hotel:موفنبيك هاجر مكه":["Mövenpick Hotel & Residences Hajar Tower Makkah"],"hotel:الماسه جراند":["Al Massa Grand Hotel"],"hotel:اعمار جراند":["Emaar Grand Hotel"],"madina:اعمار رويال":["Emaar Royal Hotel"],"madina:جوار الاندلس":["Gewar Al Andalus Hotel"],"madina:وفاده الزهراء":["Wafadah Al Zahra"],"hotel:سجي مكه":["Saja by Warwick Makkah"],"madina:المني كريم":["Al Muna Kareem Hotel"],"madina:جراند ميلينيوم الحرم":["Grand Millennium Al Haram"],"madina:ميسان رحاب المسك":["Maysan Rehab Al Mysk Hotel"],"hotel:الماسه دار الفائزين":["Al Massa Dar Al Faizeen"],"hotel:بتول اجياد":["Batoul Ajyad Hotel"],"hotel:سنود الريان":["Snood Al Rayyan Hotel","Snood Al Rayan"],"madina:جوهره الرشيد":["Jawharat Al Rasheed Hotel"],"hotel:سويس اوتيل المقام":["Swissôtel Al Maqam Makkah"],"hotel:ابراج نوازي":["Nawazi Towers Hotel","Nawazi Tower Hotel"],"hotel:ابراج النوازي":["Nawazi Towers Hotel","Nawazi Tower Hotel"]});
const latinKey305=s=>normalize(String(s).normalize('NFD').replace(/\p{M}/gu,'')).replace(/^hotel\s+|\s+hotel$/g,'').trim();
const latinGeneric305=new Set(['hotel','hotels','makkah','mecca','madina','madinah','medina','saudi arabia','tower','towers']);

const aliasGroups={hotel:[["أبراج القصواء","أبراج القصوا"],["موفنبيك هاجر مكة","موفنبيك هاجر","موفنبيك برج هاجر مكة","موفنبيك برج هاجر"],["الصفوة رويال أوركيد","الصفوة أوركيد","صفوة أوركيد"],["سجى مكة","سجى مكة (سجى مريديان)","سجى مريديان"],["فوكو إنتركونتننتال","فوكو انتركونتيننتال","فوكو إنتركونتيننتال"],["الماسة جراند","جراند الماسة"],["سدرة العالمي","سدرة العالمي (تارا أجياد سابقًا)","تارا أجياد"]],madina:[["شذا ريجنسي بلازا المدينة","شذا ريجنسي بلازا"],["جراند بلازا المدينة","جراند بلازا المدينة المنورة"]]};
const aliasMaps={hotel:new Map,madina:new Map};for(const city of Object.keys(aliasGroups))for(const names of aliasGroups[city])for(const name of names)aliasMaps[city].set(key(name),{canonical:key(names[0]),label:names[0],aliases:names});
// Verified distinct licensed Ansar identities: retain old umbrella key for legacy chooser only.
for(const [label,canonical,names] of [["قصر الأنصار جولدن توليب","قصر الانصار جولدن توليب 10002435",["قصر الأنصار جولدن توليب"]],["الأنصار جولدن توليب","الانصار جولدن توليب 10002526",["أنصار جولدن توليب","الأنصار جولدن توليب"]]])for(const name of names)aliasMaps.madina.set(key(name),{canonical,label,aliases:names});
const generic=new Set('فندق|فنادق|مكة|مكة المكرمة|المدينة|المدينة المنورة|الحرم|شركة|عمرة|رمضان|شعبان|رجب|شوال|برج العرب|القاهرة|الإسكندرية|تقسيط|برج|الكل'.split('|').map(key));
const unknown=/^(?:غير (?:معلن|محدد|معروف)|الفندق لم يعلن|لم يعلن|بدون مبيت|المنطقه المركزيه|المنطقه الغربيه|المنطقه الشماليه|فندق غير محدد)$/u;
function hotelRecords(o){const out=[],seen=new Set;for(const city of["hotel","madina"]){const original=String(o?.[city]??"").trim();if(!original)continue;const flagged=/أو ما يماثله|او ما يماثله|راجع التسكين/u.test(original);const reduced=original.replace(/\(\s*راجع التسكين\s*\)/g,"").replace(/\s+(?:أو|او)\s+ما يماثله\s*$/,"").trim();const bits=reduced.split(/\s*\/\s*|\s+(?:أو|او)\s+/u).map(s=>s.trim()).filter(Boolean);for(const name of bits){const own=key(name);if(!own||unknown.test(own))continue;const verifiedAnjum220=city==='hotel'&&own==='انجم'&&['manasek1894_20270204_anjum','manasek1894_20270228_anjum'].includes(o?.id)&&String(o?.license)==='1894'&&o?.company==='مناسك تورز'&&o?.sourceUrl==='https://manasektours.com/offers/';const alias=verifiedAnjum220?{canonical:'انجم مكه',label:'أنجم مكة',aliases:['أنجم','أنجم مكة']}:aliasMaps[city].get(own),identity=city+":"+(alias?.canonical||own);if(seen.has(identity))continue;seen.add(identity);const group=/^مجموعه\s/u.test(own);out.push({identity,city,label:alias?.label||name.replace(/^(?:فندق|فنادق)\s+/,"").trim(),terms:[own,...(alias?.aliases||[]).map(key),...(latinHotelTerms305[identity]||[]).map(latinKey305)],conditional:flagged||bits.length>1,group,original})}}return out}
/* R152: city/country phrases qualify the hotel name, not its identity.
   Keep literal names and existing aliases unchanged; never fuzzy-match a real result. */
const broadHotelWords=new Set(['ابراج','برج','قصر','فندق','فنادق','مجموعه','نزل','مكه','المدينه','الحرم','السعوديه','ال','من','في']);
function hotelQueryParts(s){
 const latin=/[A-Za-z]/.test(String(s))&&!/[\u0600-\u06ff]/.test(String(s));
 const literal=latin?latinKey305(s):key(s);
 let needle=literal,city='',conflict=false,qualified=false;
 const names=latin?[['hotel','(?:makkah|mecca)'],['madina','(?:madinah|medina|madina|al madinah)']]:[['hotel','(?:مكه(?: المكرمه)?)'],['madina','(?:المدينه(?: المنوره)?)']];
 const country=latin?'(?:saudi arabia)':'(?:المملكه العربيه السعوديه|السعوديه)';
 const describe=(next)=>{if(next&&city&&next!==city)conflict=true;if(next)city=next;qualified=true};
 // Allow only boundary qualifiers. Never drop arbitrary words, such as room,
 // date, company, or a hotel number, or implicitly match another city.
 for(let i=0;i<6&&needle;i++){
  const before=needle;
  needle=needle.replace(latin?/^(?:hotel|hotels)\s+|\s+(?:hotel|hotels)$/g:/^(?:فندق|فنادق)\s+|\s+(?:فندق|فنادق)$/g,'').trim();
  for(const [c,p] of [...names,['',country]]){
   const prefixes=new RegExp('^(?:(?:في|ب) )?(?:ب)?'+p+'(?: |$)');
   const suffixes=new RegExp('(?:^| )(?:(?:في|ب) )?(?:ب)?'+p+'$');
   if(prefixes.test(needle)){needle=needle.replace(prefixes,'').trim();describe(c)}
   if(suffixes.test(needle)){needle=needle.replace(suffixes,'').trim();describe(c)}
  }
  if(before===needle)break
 }
 return {literal,needle,city,qualified,conflict,latin}
}
function hotelRecordMatch(h,p,anyCity=false){
 if(!p.literal||p.literal.length<3||generic.has(p.literal)||latinGeneric305.has(p.literal)||p.conflict||!anyCity&&p.city&&h.city!==p.city)return false;
 if(h.terms.some(v=>v.includes(p.literal)))return true;
 if(!p.qualified||!p.needle||p.needle.length<3||generic.has(p.needle)||latinGeneric305.has(p.needle)||broadHotelWords.has(p.needle))return false;
 return h.terms.some(v=>v.includes(p.needle))
}
function hotelMatches(o,s,p=hotelQueryParts(s)){if(p.literal.length<3||generic.has(p.literal)||p.conflict)return[];return hotelRecords(o).filter(h=>hotelRecordMatch(h,p))}
function hotelAwareMatch(o,s,p){
 if(!p.qualified||!p.city||p.literal.length<3||generic.has(p.literal))return plainMatches(o,s)||hotelMatches(o,s,p).length>0;
 const records=hotelRecords(o);
 if(records.some(h=>hotelRecordMatch(h,p)))return true;
 if(records.some(h=>hotelRecordMatch(h,p,true)))return false;
 return plainMatches(o,s)
}
function hotelSuggestionDistance(a,b){
 // Optimal string alignment: substitutions, insert/delete, adjacent transposition.
 const x=[...a],y=[...b],d=Array.from({length:x.length+1},()=>new Array(y.length+1).fill(0));
 for(let i=0;i<=x.length;i++)d[i][0]=i;for(let j=0;j<=y.length;j++)d[0][j]=j;
 for(let i=1;i<=x.length;i++)for(let j=1;j<=y.length;j++){
  d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(x[i-1]===y[j-1]?0:1));
  if(i>1&&j>1&&x[i-1]===y[j-2]&&x[i-2]===y[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)
 }
 return d[x.length][y.length]
}
function hotelSuggestions(rows,s,max=6){
 const p=hotelQueryParts(s),want=p.qualified?p.needle:p.literal;
 if(!want||want.length<3||generic.has(want)||broadHotelWords.has(want)||p.conflict)return[];
 const seen=new Map,exact=[],near=[];
 for(const o of rows)for(const h of hotelRecords(o))if(!seen.has(h.identity)&&(!p.city||p.city===h.city))seen.set(h.identity,h);
 const numeric=v=>(v.match(/\d+/g)||[]).join(',');
 const compact=v=>v.replace(/\s+/g,'');
 const target=compact(want);
 for(const h of seen.values()){
  const city=h.city==='hotel'?'مكة المكرمة':'المدينة المنورة';
  const label=h.label;
  if(!label||label.length>60||/[<>@]|https?:|www\.|(?:[0-9٠-٩۰-۹][\s().-]*){7,}/i.test(label))continue;
  // Keep the geographic choice when a qualified suggestion is selected.
  const labelHasCity=hotelQueryParts(label).city===h.city;
  const name=p.city&&!labelHasCity?label+' '+city:label;
  if(name.length>60)continue;
  if(hotelRecordMatch(h,p)){const match=h.terms.some(v=>v===p.literal||v===want);exact.push({name,score:match?0:1});continue}
  if(target.length<5)continue;
  let score=Infinity;
  for(const t of h.terms){
   if(numeric(t)!==numeric(want))continue;
   const term=compact(t),limit=target.length>=9?2:1;
   if(Math.abs(term.length-target.length)>limit)continue;
   const v=hotelSuggestionDistance(target,term);
   if(v<=limit&&v/Math.max(target.length,term.length)<=.22)score=Math.min(score,v)
  }
  if(Number.isFinite(score))near.push({name,score})
 }
 // Close spelling guesses are explicit suggestions, never applied as results.
 const choices=(exact.length?exact:near).sort((a,b)=>a.score-b.score||a.name.localeCompare(b.name,'ar'));
 return [...new Set(choices.map(x=>x.name))].slice(0,max)
}
function plainMatches(o,s){const preset=normalize(s);if(['عمره','العمره','umrah'].includes(preset))return true;if(preset===normalize('المدينة أولًا'))return /^(?:المدينه|المدينه اولا|المدينه مباشره)$/.test(normalize(o.first));if(preset===normalize('مكة أولًا'))return /^(?:مكه|مكه اولا)$/.test(normalize(o.first));if(preset===normalize('طيران مباشر'))return /(?:^| )مباشر(?:ه|ا)?(?: |$)/.test(normalize(o.flight))&&!/غير مباشر|ليس مباشر/.test(normalize(o.flight));if(preset===normalize('أسبوع قصير')){const days=Number(o.days);return Number.isInteger(days)&&days>=6&&days<=8}const values=[areaFor(o),o.title,o.hotel,o.area,o.period,o.madina,o.company,o.airport].join(" ");return norm(values).includes(norm(s))||normalize(values).includes(normalize(s))||!!window.SafirMarketingName338?.matches(o,s)}
const make=(t,c,txt)=>{const x=document.createElement(t);if(c)x.className=c;if(txt!==undefined)x.textContent=txt;return x};
function publicText(v){try{return safePublicText100(v)||''}catch(_){return String(v??'')}}
function field(label,value){const v=publicText(value);if(!v)return null;const item=make('span','r25HotelField');item.append(make('small','',label),make('b','',v));return item}
function action(txt,fn,cls){const b=make('button',cls,txt);b.type='button';b.addEventListener('click',fn);return b}
function trip(o,h){
 if(typeof window.SafirCompactCard235==='function'){
  const t=document.createElement('template');t.innerHTML=window.SafirCompactCard235(o,room);const unified=t.content.firstElementChild;
  if(unified?.classList.contains('safirCard235')){unified.dataset.r25TripId=o.id;
   if(partialCost106(o))unified.querySelector('[data-action-icon220="compare"]')?.remove();
   if(h.conditional){const note=make('small','r25HotelCondition','فندق من البدائل المعلنة');unified.querySelector('.v1CardBody')?.append(note)}
   return unified;
  }
 }
 const card=make("article","r25HotelTrip");card.dataset.r25TripId=o.id;const heading=make("div","cardHotelHead180"),title=make("h4","",durationCopy122(publicText(o.title))||"برنامج عمرة"),controls=make("div","cardTools180");controls.setAttribute("role","group");controls.setAttribute("aria-label","إجراءات البرنامج");const saved=fav.includes(o.id),chosen=pair.includes(o.id),icon=(label,kind,caption,pressed,fn)=>{const b=action("",fn,"minor cardIcon180 safirCardAction220");b.dataset.actionIcon220=kind;b.setAttribute("aria-label",label);b.title=label;if(typeof pressed==="boolean")b.setAttribute("aria-pressed",String(pressed));b.innerHTML=safirActionIcon220(kind)+safirActionLabel220(caption);return b};controls.append(icon(saved?"إزالة من المفضلة":"حفظ في المفضلة","favorite","احفظ",saved,()=>toggle(o.id,true)));if(!partialCost106(o))controls.append(icon(chosen?"إزالة من المقارنة":"أضف إلى المقارنة","compare","قارن",chosen,()=>toggle(o.id)));controls.append(icon("مشاركة الرحلة","share","ابعته",null,()=>{if(typeof share69Open==='function')share69Open(o.id)}));const company=make('div','cardHotelCompany202');window.SafirHotelPhoto115?.appendMarkup(company,cardCompanyIdentity202(o));heading.append(company,controls);card.append(heading,title);const ref=(window.SafirProgramReference173?.display?.(o)||window.SafirProgramReference173?.label(o));if(ref){const p=make("small","sub","رقم البرنامج: "),b=make("bdi","",ref);b.dir="ltr";p.append(b);card.append(p)}window.SafirHotelPhoto115?.appendMarkup(card,window.SafirHotelPhoto115.offerLodgingTiles120(o,room,publicText(o.hotel),publicText(o.madina)));if(h.conditional)card.append(make("small","r25HotelCondition","فندق من البدائل المعلنة · التسكين حسب التأكيد"));const fields=make("div","r25HotelFields");const date=v=>/^\d{4}-\d{2}-\d{2}$/.test(v||"")?new Date(v+"T12:00Z").toLocaleDateString("ar-EG",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}):v;for(const x of[field("السفر",[date(o.start)||o.period,o.days?daysLabel122(o.days):""].filter(Boolean).join(" · ")),field("العودة",date(o.returnDate)),field("المطار والطيران",[o.airport,o.flight].filter(Boolean).join(" · ")),field("ترتيب الرحلة",o.first),field("الإقامة",[o.makkahNights?"مكة "+nightsLabel175(o.makkahNights):"",o.medinaNights?"المدينة "+nightsLabel175(o.medinaNights):""].filter(Boolean).join(" · "))])if(x)fields.append(x);card.append(fields);const p=make("div","r25HotelPrices");for(let i=0;i<3;i++){const value=priceDisplay106(o,i);const el=make("div","r25HotelPrice"+(i===room?" selected":""));el.append(make("small","",roomPriceLabel114(i)),make("b","",value));p.append(el)}card.append(p);if(partialCost106(o))card.append(make("small","r25HotelCondition","سعر غير مكتمل؛ خارج مقارنة التكلفة الكاملة."));if(o.installments===true)card.append(make("small","r25HotelCondition","تقسيط حسب شروط العرض."));const service=make("details","r25HotelExtra"),header=make("summary","","الخدمات والتفاصيل المعلنة");service.append(header);const extra=make("div","r25HotelFields");for(const x of[field("يشمل",o.included),field("لا يشمل",o.excluded),field("منطقة الفندق",o.area),field("المسافة",h.city==="hotel"&&!h.conditional&&/^\s*\d+(?:\.\d+)?\s*(?:متر|م|كم|كيلومتر|m|km)\s*$/i.test(String(o.distance||""))?o.distance+" (معلنة؛ طريق المشي غير مؤكد)":"المسافة وطريق المشي غير مؤكدين"),field("باص الفندق للحرم",o.haramTransport||"غير مؤكد"),field("الأطفال",o.kid?fmt(o.kid):""),field("الرضيع",o.baby?fmt(o.baby):""),field("آخر مراجعة",o.verified),field("ملاحظات",o.notes)])if(x)extra.append(x);if(extra.children.length){service.append(extra);card.append(service)}const tools=make("div","r25HotelActions safirFallbackActions316");tools.append(action("باقي التفاصيل",()=>go("details",o.id),"primary"),action("استفسر",()=>openBooking112(o.id),"r25HotelBook"));card.append(tools);return card}
function groupResults(root,rows,query){const map=new Map,matched=new Set;for(const o of rows)for(const h of hotelMatches(o,query)){matched.add(o.id);let m=map.get(h.identity);if(!m){m={...h,offers:new Map};map.set(h.identity,m)}m.offers.set(o.id,{o,h})}if(!map.size)return false;const grouped=make("div","r25HotelRecords");grouped.id="r25HotelRecords";const title=make("div","r25HotelIntro");title.append(make("h3","","نتائج الفنادق · "+recordsLabel175(map.size)),make("p","",programStateLabel175(matched.size,"matched")+" · السعر والتوفر حسب التأكيد."));grouped.append(title);for(const m of map.values()){const panel=make("section","r25HotelRecord");panel.dataset.hotelId=m.identity;const independent=new Map;for(const item of m.offers.values()){const name=publicText(companyName(item.o))||publicText(item.o.company)||"شركة غير محددة",companyID=String(item.o.license||"")||normalize(name);if(!independent.has(companyID))independent.set(companyID,{name,offers:[]});independent.get(companyID).offers.push(item)}const hd=make("div","r25HotelHeader");const hotelTitle=make("h3","",m.label),hotelLink=window.SafirHotelPhoto115?.hotelUrl(m.identity,room);if(hotelLink){const a=make("a","hotelNameLink116",m.label);a.href=hotelLink;a.dataset.hotelInternal116='1';hotelTitle.replaceChildren(a)}hd.append(hotelTitle,make("small","",(m.city==="hotel"?"مكة المكرمة":"المدينة المنورة")+" · "+companiesLabel175(independent.size)+" · "+programsLabel122(m.offers.size)+(m.group?" · مجموعة فنادق":"")));panel.append(hd);for(const company of independent.values()){const block=make("section","r25HotelCompany");const h4=make("h4","",company.name+" · "+programsLabel122(company.offers.length));block.append(h4);const list=make("div","r25HotelTripGrid");for(const item of company.offers)list.append(trip(item.o,item.h));block.append(list);panel.append(block)}grouped.append(panel)}const grid=root.querySelector(".shopGrid110");if(grid)grid.replaceWith(grouped);else root.append(grouped);root.querySelector("#showMore127")?.remove();const rest=rows.filter(o=>!matched.has(o.id));if(rest.length){const section=make("section","r25OtherResults");section.append(make("h3","","نتائج أخرى ("+rest.length+")"));let list=make("div","shopGrid110");list.innerHTML=rest.map(card).join("");section.append(list);grouped.after(section)}return true}
let state=null;
function restore(){if(!state)return;const{root,mark,host}=state;if(root?.isConnected&&mark?.isConnected){const shelf=host.querySelector("#home134Shelf");if(shelf)mark.before(shelf);mark.before(root);const stats=host.querySelector(".statsR4");if(stats)root.after(stats);mark.remove();host.remove()}state=null}
function position(){const page=document.getElementById("page"),root=document.getElementById("results"),input=document.querySelector(".shopSearch110 input"),search=input?.closest(".webSearchWrapR2")||input?.closest(".shopSearch110");if(!page)return;const on=typeof active!=="undefined"&&active==="home"&&String(q||"").trim()&&root&&search;if(!on){restore();page.classList.remove("r25SearchActive");return}page.classList.add("r25SearchActive");if(state?.root===root&&state.host.isConnected)return;if(state)restore();const mark=document.createComment("r25 search result home position"),host=make("section","r25SearchHost");host.id="r25SearchHost";root.before(mark);search.after(host);host.append(root);state={root,mark,host}}
function addStyle(){const s=make('style');s.id='r25HotelCSS';s.textContent=`
#page.r25SearchActive #home134Shelf,#page.r25SearchActive .logoBandR4,#page.r25SearchActive .quickR4,#page.r25SearchActive .statsR4,#page.r25SearchActive .webLayoutR2,#page.r25SearchActive .appTools124,#page.r25SearchActive .stories121Band,#page.r25SearchActive .shopChips110,#page.r25SearchActive #shopDiscovery110{display:none!important}
#page.r25SearchActive #r25SearchHost{width:100%;max-width:100%;min-width:0;margin:8px 0 16px;display:block}
#r25SearchHost #results{width:100%;min-width:0;margin:0}
.r25HotelRecords{display:grid;gap:10px;min-width:0;max-width:100%}
.r25HotelIntro,.r25HotelRecord{padding:10px;border:1px solid #d7c39c;border-radius:10px;background:var(--card,#fff);min-width:0}
.r25HotelRecords h3,.r25HotelRecords h4{margin:0 0 5px!important;font-size:1em}
.r25HotelIntro p{margin:0;line-height:1.6}
.r25HotelHeader{background:#f4e7cb;color:#503614;border-radius:10px;padding:10px}
.r25HotelCompany{border-top:1px solid #decba6;margin-top:9px;padding-top:9px;min-width:0}
.r25HotelTripGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));gap:8px}
.r25HotelTrip{border:1px solid #dccaaa;border-radius:10px;padding:10px;min-width:0;display:grid;gap:8px;align-content:start;background:var(--card,#fff)}
.r25HotelFields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
.r25HotelField{display:grid;min-width:0;align-content:start}
.r25HotelField small{font-size:.79em;opacity:.8}
.r25HotelField b{font-size:.83em;overflow-wrap:anywhere}
.r25HotelPrices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;min-width:0}
.r25HotelPrice{padding:6px 4px;border:1px solid #dccaaa;border-radius:8px;text-align:center;display:grid;gap:3px;min-width:0}
.r25HotelPrice small,.r25HotelCondition{font-size:.76em}
.r25HotelPrice b{font-size:.78em;overflow-wrap:anywhere;color:#805416}
.r25HotelPrice.selected{background:#f7e9cd;color:#4f3916}
.r25HotelExtra .r25HotelFields{grid-template-columns:1fr}
.r25HotelActions{display:grid;grid-template-columns:2fr 1fr 1fr;gap:5px;min-width:0}
.r25HotelActions button,.r25HotelBook{min-height:42px;white-space:normal!important;padding:5px!important;font-size:.87em!important}
.r25HotelBook{background:#b3223a!important;color:#fff!important;border:0!important}
.darkType .r25HotelIntro,.darkType .r25HotelRecord,.darkType .r25HotelTrip{background:#252e3a!important;color:#f6f1e7!important;border-color:#58657a}
.darkType .r25HotelPrice:not(.selected) b{color:#d4b273}
@media(max-width:360px){.r25HotelIntro,.r25HotelRecord{padding:8px}.r25HotelTrip{padding:7px}.r25HotelActions{grid-template-columns:1fr 1fr}.r25HotelActions .primary{grid-column:1/-1}}
`;document.head.append(s)}
window.HotelSearch135=Object.freeze({normalize:key,records:hotelRecords,matches:hotelMatches,suggest:hotelSuggestions});
function install(){if(typeof filteredOffers100!=="function"||typeof showResults!=="function")return;addStyle();const previousFilter=window.filteredOffers100;window.filteredOffers100=function(){const query=String(q||"");if(!query.trim()||window.SafirProgramReference173?.isQuery(query)||window.SafirProgramNumber206?.license(query)||/^\d+$/.test(normalize091(query)))return previousFilter.apply(this,arguments);const oldQ=q,oldSort=sortMode,duration=oldSort==="price"||oldSort==="dayPrice";let rows;try{q="";if(duration)sortMode="default";rows=previousFilter.apply(this,arguments)}finally{q=oldQ;sortMode=oldSort}const parts=hotelQueryParts(query);rows=rows.filter(o=>hotelAwareMatch(o,query,parts));return duration?(["all","complete"].includes(resultCostFilter82)?durationRows119(rows):(syncExactDuration153(),resultCostFilter82==='request'?rows.filter(o=>priceDurationMatch153(o)):sortedAnnounced153(rows.filter(o=>priceDurationMatch153(o)&&announcedPrice153(o))))):rows};const previousResults=window.showResults;window.showResults=function(){const result=previousResults.apply(this,arguments);if(active==="home"&&window.safirStatus60?.().mode!=="closed"&&String(q||"").trim()&&!window.SafirProgramReference173?.isQuery(q)&&!window.SafirProgramNumber206?.license(q)){const root=document.getElementById("results");if(root){const rows=window.filteredOffers100();groupResults(root,rows,q);position()}}else position();return result};let pending=false;const queue=()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;position()})}};const page=document.getElementById("page");if(page)new MutationObserver(queue).observe(page,{childList:true,subtree:true});const metrics=document.querySelector(".statsR4");if(metrics&&active==="home"&&typeof homeMetricsMarkup135==="function"&&metrics.outerHTML!==homeMetricsMarkup135())metrics.outerHTML=homeMetricsMarkup135();if(active==="home"&&String(q||"").trim())window.showResults()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install()
})();

;(()=>{const css=document.createElement('style');css.id='featuredCompactR31';css.textContent=`
.webCatalogueR2 .shopCurated110 .discoverCard101.shopMini110{flex:0 0 222px!important;grid-template-columns:42px minmax(0,1fr);gap:7px;padding:7px 8px;min-height:92px}
.webCatalogueR2 .shopCurated110 .discoverCard101.shopMini110 img{width:42px!important;height:42px!important}
.webCatalogueR2 .shopMini110 .featuredInfoR3{gap:3px}
.webCatalogueR2 .shopMini110 .featuredInfoR3 strong{font-size:14px;line-height:1.35}
.webCatalogueR2 .shopMini110 .featuredBottomR3{display:grid!important;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:5px;min-width:0}
.webCatalogueR2 .shopMini110 .featuredBottomR3 b{font-size:16px;line-height:1.25;display:grid;gap:2px;white-space:nowrap;min-width:0}.webCatalogueR2 .shopMini110 .featuredPriceR31 span{font-size:15px;display:block;white-space:nowrap}.webCatalogueR2 .shopMini110 .featuredPriceR31 span:first-child{font-size:11px;font-weight:normal}
.webCatalogueR2 .shopMini110 .featuredScheduleR31{display:grid;grid-template-columns:1fr;gap:2px;justify-items:center;min-width:0;text-align:center}
.webCatalogueR2 .shopMini110 .featuredDateR3{padding:2px 4px;font-size:11px;justify-content:center}
.webCatalogueR2 .shopMini110 .featuredDateR3:empty{display:none!important}
.webCatalogueR2 .shopMini110 .featuredDurationR31{font-size:11px;line-height:1.3;white-space:normal;text-align:center}
@media(max-width:540px){.webCatalogueR2 .shopCurated110 .discoverCard101.shopMini110{flex-basis:206px!important;padding:6px;grid-template-columns:39px minmax(0,1fr);gap:5px}.webCatalogueR2 .shopCurated110 .discoverCard101.shopMini110 img{width:39px!important;height:39px!important}}
.largeType .webCatalogueR2 .shopCurated110 .discoverCard101.shopMini110{flex-basis:245px!important}
`;document.head.appendChild(css)})();

// R66 compact entry points using existing grouped search, advisor and group planner.
;(()=>{'use strict';
const D=document;
let pending=false;
function make(tag,text,cls){const node=D.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node}
function init(){
 const style=make('style');style.textContent=`
 .r66Needs{margin:5px 0 8px;padding:8px 10px;border:1px solid #dccaaa;border-radius:12px;background:var(--card,#fff)}
 .r66Needs summary{font-weight:bold;cursor:pointer;padding:3px 2px}
 .r66NeedsGrid{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}.r66NeedsGrid button{font-size:13px!important;line-height:1.5;padding:7px 10px!important;min-height:42px;width:auto!important}
 .r66NeedsHint{font-size:12px;opacity:.86;display:block;margin:8px 0 3px;line-height:1.6}.ex118-hotel-group66{margin:10px 0;border-top:1px solid #dccaab;padding-top:8px}
 .ex118-hotel-prices66{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:6px 0}
 .ex118-hotel-prices66>div{display:grid;gap:4px;text-align:center;padding:5px;border:1px solid #dccaab;border-radius:8px;min-width:0;overflow-wrap:anywhere}
 .ex118-hotel-prices66 strong{font-size:13px}.ex118-hotel-prices66 small{font-size:11px}
 .ex118-hotel-group66 .ex118-card>small{display:block;font-size:12px;margin:4px 0}
 `;D.head.append(style);
 const mount=()=>{pending=false;if(typeof active==='undefined'||active!=='home'||D.getElementById('portalBootR27'))return;const search=D.querySelector('.shopSearch110'),wrap=search?.closest('.webSearchWrapR2');if(!wrap||wrap.querySelector('.r66Needs'))return;
 const box=make('details',undefined,'r66Needs');box.append(make('summary','اختيار سريع حسب احتياجك'));
 const row=make('div',undefined,'r66NeedsGrid');box.append(row);
 const quick=(label,value)=>{const b=make('button',label,'minor');b.type='button';b.onclick=()=>{const input=search.querySelector('input');if(!input)return;q=value;input.value=value;shopPage110=1;showResults();requestAnimationFrame(()=>D.getElementById('results')?.scrollIntoView({block:'start',behavior:'auto'}))};row.append(b)};
 quick('عاوز المدينة الأول','المدينة أولًا');quick('عاوز مكة الأول','مكة أولًا');quick('طيران مباشر','طيران مباشر');quick('أيام من شعبان وأيام من رمضان','استقبال رمضان');quick('أسبوع (من ٦ لـ٨ أيام)','أسبوع قصير');
 const route=(label,fn)=>{let b=make('button',label,'minor');b.type='button';b.onclick=fn;row.append(b)};
 route('على حسب الفلوس اللي معايا',()=>go('matcher'));route('طلّعني عمرة في إجازتي',()=>go('leavePage102'));route('رحلات برج العرب',()=>go('borg102'));route('مسافر مع عيلتي أو مع مجموعة',()=>{window.safirExplorerTab66='group';go('explorer118Page')});route('مسافر مع أبوي أو أمي',()=>advisor117.start());
 box.append(make('small','لو مسافر مع أبويك، اسألنا عن مسافة المشي والمواصلات وسهولة الحركة قبل الحجز.','r66NeedsHint'));wrap.append(box);
 };
 window.safirMountNeeds119=mount;
 const queue=()=>{if(!pending){pending=true;requestAnimationFrame(mount)}};
 new MutationObserver(queue).observe(D.getElementById('page'),{childList:true,subtree:true});queue();
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
