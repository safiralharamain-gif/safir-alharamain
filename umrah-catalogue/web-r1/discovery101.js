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

;

// R24 contact flow + restrained desktop motion. Existing real actions remain the only delivery route.
;(function(){
'use strict';
const mq=matchMedia('(prefers-reduced-motion: reduce)'),desk=matchMedia('(hover:hover) and (pointer:fine) and (min-width:768px)');
let queued=false,sidebarClosed=false,ctaSeen=null,themeBusy=false,bookJump=null,halo=null,cursorRAF=0,cursorPoint=null;
const css=`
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
#r24Halo{position:fixed;z-index:90;left:0;top:0;width:17px;height:17px;pointer-events:none;border:1.5px solid #b89248;border-radius:50%;opacity:0;transform:translate(-100px,-100px);transition:width .15s,height .15s,opacity .15s}
#r24Halo.on{opacity:.68}#r24Halo.interact{width:25px;height:25px}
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
`;
const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!=null)x.textContent=text;return x};
function enhanceBooking(){
 const box=document.querySelector('#bookingOverlay112 .bookingSheet112');if(!box||box.dataset.r24Booking)return;
 box.dataset.r24Booking='true';box.classList.add('r24Booking');
 const row=box.querySelector('.bookingChannels112');if(row){
  const steps=el('div','r24Steps');steps.setAttribute('aria-label','خطوات اختيار التواصل');
  const current=booking112?.number?3:booking112?.channel?2:1;['طريقة التواصل','اختيار الرقم','فتح الرسالة'].forEach((text,i)=>{const x=el('span','r24StepDot',text);if(i+1===current)x.setAttribute('aria-current','step');steps.append(x)});row.before(steps)
 }
 box.querySelectorAll('.bookingNumber112').forEach((card,i)=>{const x=el('span','r24RoleBadge',i===0?'أ':'م');x.setAttribute('aria-hidden','true');card.querySelector('input')?.after(x)})
}
function wizard(){
 if(typeof active==='undefined'||active!=='custom')return;
 const fields=['when','count','stay','budget','notes'].map(x=>document.getElementById(x));if(fields.some(x=>!x))return;
 const card=fields[0].closest('.card'),labels=fields.map(x=>x.parentElement);if(!card||card.dataset.r24Wizard||labels.some(x=>x.tagName!=='LABEL'))return;
 const submit=[...card.querySelectorAll('button')].find(x=>x.getAttribute('onclick')==='sendRequest()');if(!submit)return;
 card.dataset.r24Wizard='true';card.classList.add('r24Wizard');let step=0;
 const names=labels.map(x=>x.firstChild.textContent.trim());const row=el('div','r24ProgressRow'),title=el('b'),count=el('span');count.setAttribute('aria-live','polite');row.append(title,count);
 const progress=el('progress');progress.max=6;progress.setAttribute('aria-label','تقدّم إعداد مسودة طلب البرنامج');card.prepend(row,progress);
 const review=el('section','r24Review');review.hidden=true;const actions=el('div','r24WizardActions'),back=el('button','minor','السابق'),next=el('button','primary','التالي');back.type=next.type='button';actions.append(back,next);submit.before(review,actions);
 function show(focus){const final=step===5;title.textContent=final?'راجع مسودة طلبك':names[step];count.textContent=(step+1)+' من 6';progress.value=step+1;labels.forEach((x,i)=>x.hidden=i!==step);review.hidden=!final;submit.hidden=!final;back.hidden=step===0;next.hidden=final;next.textContent=step===4?'مراجعة الطلب':'التالي';
  if(final){const list=el('dl');fields.forEach((x,i)=>{if(x.value.trim())list.append(el('dt',null,names[i]),el('dd',null,x.value))});review.replaceChildren(el('p',null,'راجع البيانات. فتح واتساب يجهز الرسالة فقط؛ إرسالها واختيار الحجز من عندك.'),list);submit.textContent='اختار طريقة التواصل'}
  if(focus)requestAnimationFrame(()=>{if(final){review.setAttribute('tabindex','-1');review.focus({preventScroll:true})}else fields[step].focus({preventScroll:true})})
 }
 next.addEventListener('click',()=>{if(step<5){step++;show(true)}});back.addEventListener('click',()=>{if(step>0){step--;show(true)}});show(false)
}
function sidebar(){
 const layout=document.querySelector('.webLayoutR2'),side=layout?.querySelector('.webSidebarR2');if(!side)return;layout.classList.add('r24SidebarLayout');
 let toggle=side.querySelector('.r24SideToggle');if(!toggle){toggle=el('button','r24SideToggle');toggle.type='button';side.prepend(toggle);toggle.addEventListener('click',()=>{sidebarClosed=!sidebarClosed;sidebar()})}
 const closed=sidebarClosed&&innerWidth>=768;layout.classList.toggle('r24SidebarClosed',closed);toggle.textContent=closed?'☰':'طيّ القائمة';toggle.setAttribute('aria-expanded',String(!closed));toggle.setAttribute('aria-label',closed?'فتح قائمة تصنيف البرامج':'طي قائمة تصنيف البرامج');const chips=side.querySelector('.shopChips110');if(chips){chips.inert=closed;chips.setAttribute('aria-hidden',String(closed))}
}
function scrollCta(){if(!bookJump)return;const c=typeof active!=='undefined'&&active==='details'?document.querySelector('#page .bookRed113'):null;
 if(!c||!c.isConnected){ctaSeen=null;bookJump.hidden=true;return}
 if(ctaSeen!==c)ctaSeen=c;
 const rect=c.getBoundingClientRect();const modal=document.querySelector('[aria-modal=true]');bookJump.hidden=!!modal||rect.bottom>=Math.max(55,document.querySelector('.webHeaderR2')?.getBoundingClientRect().bottom||0)
}
function sync(){queued=false;document.documentElement.classList.toggle('r24Quiet',typeof heroPausedR4!=='undefined'&&!!heroPausedR4);wizard();sidebar();enhanceBooking();scrollCta()}
function queue(){if(!queued){queued=true;requestAnimationFrame(sync)}}
function install(){
 if(document.documentElement.dataset.r24ContactDesk)return;document.documentElement.dataset.r24ContactDesk='true';
 const s=el('style');s.textContent=css;document.head.append(s);
 const ambient=el('div');ambient.id='r24Ambient';ambient.setAttribute('aria-hidden','true');document.body.append(ambient);
 bookJump=el('button',null,'↑ زر الحجز');bookJump.type='button';bookJump.id='r24BookJump';bookJump.hidden=true;bookJump.setAttribute('aria-label','الرجوع لزر الحجز الموجود تحت التفاصيل');document.body.append(bookJump);
 bookJump.onclick=()=>{const c=typeof active!=='undefined'&&active==='details'&&document.querySelector('#page .bookRed113');if(c){c.scrollIntoView({block:'center',behavior:mq.matches?'auto':'smooth'});c.focus({preventScroll:true})}};
 halo=el('span');halo.id='r24Halo';halo.setAttribute('aria-hidden','true');document.body.append(halo);
 function cursor(e){if(mq.matches||!desk.matches||document.hidden)return;cursorPoint={x:e.clientX,y:e.clientY,interact:!!e.target.closest?.('button,a,input,select,textarea,[role=button]')};if(!cursorRAF)cursorRAF=requestAnimationFrame(()=>{cursorRAF=0;if(!cursorPoint)return;const p=cursorPoint;halo.classList.add('on');halo.classList.toggle('interact',p.interact);const offset=p.interact?12.5:8.5;halo.style.transform='translate('+(p.x-offset)+'px,'+(p.y-offset)+'px)'})}
 document.addEventListener('pointermove',cursor,{passive:true});document.documentElement.addEventListener('pointerleave',()=>halo.classList.remove('on'));document.addEventListener('visibilitychange',()=>{halo.classList.remove('on');if(!document.hidden)queue()});mq.addEventListener?.('change',()=>halo.classList.remove('on'));desk.addEventListener?.('change',()=>halo.classList.remove('on'));
 window.addEventListener('resize',queue,{passive:true});window.addEventListener('scroll',queue,{passive:true});document.getElementById('viewport')?.addEventListener('scroll',queue,{passive:true});
 const prevPause=window.pauseHeroR4;if(typeof prevPause==='function')window.pauseHeroR4=function(){const r=prevPause.apply(this,arguments);queue();return r};
 const prevDraw=window.drawBooking112;if(typeof prevDraw==='function')window.drawBooking112=function(){const r=prevDraw.apply(this,arguments);enhanceBooking();scrollCta();return r};
 const prevClose=window.closeBooking112;if(typeof prevClose==='function')window.closeBooking112=function(){const r=prevClose.apply(this,arguments);queue();return r};
 const prevSetting=window.setting;if(typeof prevSetting==='function')window.setting=function(key,value){
  if(key!=='dark'||mq.matches||document.documentElement.classList.contains('r24Quiet')||themeBusy||typeof document.startViewTransition!=='function'||document.hidden||!['home','settings09','more','contact','companies','details','compare','fav'].includes(active))return prevSetting.apply(this,arguments);
  const ctx=this,args=arguments,root=document.documentElement,b=document.activeElement?.getBoundingClientRect(),x=b?.width?b.left+b.width/2:innerWidth/2,y=b?.height?b.top+b.height/2:innerHeight/2;
  root.style.setProperty('--r24ThemeX',x+'px');root.style.setProperty('--r24ThemeY',y+'px');root.style.setProperty('--r24ThemeR',Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)))+'px');root.classList.add('r24ThemeSwitch');themeBusy=true;let changed=false;
  const apply=()=>{if(!changed){changed=true;return prevSetting.apply(ctx,args)}};const cleanup=()=>{themeBusy=false;root.classList.remove('r24ThemeSwitch')};
  try{const v=document.startViewTransition(apply);v.finished.catch(()=>{}).finally(cleanup);v.updateCallbackDone.catch(()=>{apply();cleanup()})}catch(_){apply();cleanup()}
 };
 const page=document.getElementById('page');if(page&&typeof MutationObserver==='function')new MutationObserver(queue).observe(page,{childList:true,subtree:true});
 queue()
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install()
})();
