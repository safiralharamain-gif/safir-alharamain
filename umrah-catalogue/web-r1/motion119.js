// Local visual polish only: no network, no new data or persistent storage.
function motionReduced119(){return typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches}
function motionVisible119(el){if(!el||!el.isConnected||!el.getClientRects().length)return false;const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth}
function motionAuto119(el){return !document.hidden&&!motionReduced119()&&motionVisible119(el)&&!el.classList.contains('motionTouch119')&&!el.contains(document.activeElement)&&!(typeof matchMedia==='function'&&matchMedia('(hover: hover)').matches&&el.matches(':hover'))}
function artworkAllowed119(o){return !!(o&&o.id==='asl1448_13_jan21'&&fullMatch115(o))}
function compactArtwork119(o){
 let terms=o.installments&&o.plan?'<span class="motionTerms119">'+esc(o.plan)+'</span>':'';
 if(!artworkAllowed119(o))return terms?'<div class="compactArtwork119">'+terms+'</div>':'';
 return '<div class="compactArtwork119"><button class="artMini119" type="button" aria-haspopup="dialog" aria-label="تكبير صورة إعلان 21 يناير" onclick="openArtwork119()"><img src="aslJan21Flyer.webp" alt="إعلان أصل المقام لعمرة 21 يناير" loading="lazy"></button><div><b>إعلان الرحلة الأصلي</b><small>اضغط على الصورة للتكبير</small>'+terms+'</div></div>';
}
let artworkFocus119=null;
function openArtwork119(){
 const o=activeBooking112('asl1448_13_jan21');if(!artworkAllowed119(o))return notice('العرض اتغير أو انتهى؛ راجع التفاصيل.');
 if($('artworkOverlay119'))return;artworkFocus119=document.activeElement;const el=document.createElement('div');el.id='artworkOverlay119';el.className='artOverlay119';el.innerHTML='<section role="dialog" aria-modal="true" aria-labelledby="artTitle119" class="artDialog119"><div class="artHead119"><h2 id="artTitle119">إعلان عمرة 21 يناير</h2><button id="artClose119" type="button" aria-label="إغلاق صورة الإعلان" onclick="closeArtwork119()">×</button></div><img src="aslJan21Flyer.webp" alt="الإعلان الأصلي: 21 يناير 2027، 13 يومًا، أسعار الرباعي والثلاثي والثنائي"><small>الصورة المعلنة بعد حجب أرقام الاتصال. الأسعار والتوفر النهائي حسب وقت الحجز.</small></section>';el.addEventListener('click',e=>{if(e.target===el)closeArtwork119()});document.body.append(el);$('artClose119').focus({preventScroll:true});
}
function closeArtwork119(){const el=$('artworkOverlay119');if(!el)return false;el.remove();if(artworkFocus119?.isConnected)artworkFocus119.focus({preventScroll:true});artworkFocus119=null;return true}
function initMotion119(){
 if(window.motionInstalled119)return;window.motionInstalled119=true;
 const back=window.goBack;if(typeof back==='function')window.goBack=function(){return closeArtwork119()||back.apply(this,arguments)};
 const visibility=()=>document.body.classList.toggle('motionHidden119',document.hidden);document.addEventListener('visibilitychange',visibility);visibility();
 const held=new Map();document.addEventListener('pointerdown',e=>{const el=e.target.closest?.('#discoverRail101,#heroR4');if(!el)return;held.set(e.pointerId,el);el.classList.add('motionTouch119');if(el.id==='discoverRail101'&&typeof holdDiscover101==='function')holdDiscover101();if(el.id==='heroR4'&&typeof heroHoldR4!=='undefined')heroHoldR4=Date.now()+20000},{passive:true});
 function release(e){const el=held.get(e.pointerId);if(!el)return;held.delete(e.pointerId);if(![...held.values()].includes(el))el.classList.remove('motionTouch119');if(el.id==='discoverRail101'&&typeof holdDiscover101==='function')holdDiscover101();if(el.id==='heroR4'&&typeof heroHoldR4!=='undefined')heroHoldR4=Date.now()+20000}
 document.addEventListener('pointerup',release,{passive:true});document.addEventListener('pointercancel',release,{passive:true});window.addEventListener('blur',()=>{for(const el of held.values())el.classList.remove('motionTouch119');held.clear()});
 document.addEventListener('keydown',e=>{if(!$('artworkOverlay119'))return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeArtwork119()}else if(e.key==='Tab'){e.preventDefault();$('artClose119')?.focus() }},true);
 let observer=null,scheduled=false;
 if(typeof IntersectionObserver==='function'&&!document.querySelector('script[src^="motion125.js"]')){
  observer=new IntersectionObserver(entries=>{for(const entry of entries){const n=entry.target;if(entry.isIntersecting){if(!motionReduced119()&&!document.hidden)n.classList.add('motionEnter119');observer.unobserve(n)}}},{threshold:.12});
 }
 const scan=()=>{scheduled=false;if($('artworkOverlay119')&&!artworkAllowed119(activeBooking112('asl1448_13_jan21')))closeArtwork119();document.querySelectorAll('#nav button.sel').forEach(el=>el.setAttribute('aria-current','page'));if(!observer||motionReduced119())return;observer.disconnect();document.querySelectorAll('.shopTrip110:not(.motionEnter119),.firmRow:not(.motionEnter119),.logoTileR4:not(.motionEnter119)').forEach(el=>observer.observe(el))};
 const queue=()=>{if(scheduled)return;scheduled=true;(typeof requestAnimationFrame==='function'?requestAnimationFrame:setTimeout)(scan)};
 if(typeof MutationObserver==='function'){const mo=new MutationObserver(queue);if($('page'))mo.observe($('page'),{childList:true,subtree:true});if($('nav'))mo.observe($('nav'),{childList:true})}scan();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initMotion119,{once:true});else setTimeout(initMotion119,0);
