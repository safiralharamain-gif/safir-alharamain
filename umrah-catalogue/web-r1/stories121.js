/* Stories from currently eligible catalogue rows; manual by default, no new records, contacts or network. */
function stories121Groups(){
 return publicFirms105().filter(g=>g.offers.length).sort((a,b)=>a.name.localeCompare(b.name,'ar')).map(g=>({
  key:g.key,name:g.name,logo:verifiedLogo105(g.name,g.offers[0]?.license||companyLicense(g.name)),
  ids:g.offers.slice().sort((a,b)=>(b.verified||'').localeCompare(a.verified||'')||(a.start||'9999').localeCompare(b.start||'9999')||a.title.localeCompare(b.title,'ar')).map(o=>o.id)
 }))
}
let stories121=null,storyFocus121=null,storyTimer121=null,storyValidity121=null,storySwipe121=null,storySuppress121=false,storyBodyOverflow121='';
function stories121Mark(name,logo){
 return /^(?:firm\d+\.(?:png|webp)|logowide\.png)$/.test(logo||'')?'<img loading="lazy" alt="" src="'+esc(logo)+'" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span hidden>الشعار<br>قيد التحقق</span>':'<span>الشعار<br>قيد التحقق</span>'
}
function stories121Rail(){
 const g=stories121Groups();if(!g.length)return '';
 return '<section class="stories121Band" aria-label="عروض الشركات"><div class="stories121Title"><h2>عروض الشركات</h2><span>البرامج المنشورة حاليًا</span></div><div class="stories121Row"><button class="stories121RailArrow" type="button" aria-label="الشركات السابقة" onclick="stories121Scroll(-1)">›</button><div class="stories121Rail" id="stories121Rail" tabindex="0" aria-label="اسحب لاستعراض الشركات">'+g.map(x=>'<button type="button" class="stories121Tile" data-key="'+esc(x.key)+'" onclick="openStories121(this.dataset.key)" aria-label="'+esc(x.name)+'، '+x.ids.length+' برنامج"><span class="stories121Circle">'+stories121Mark(x.name,x.logo)+'</span><b>'+esc(x.name)+'</b><small>'+x.ids.length+' برنامج</small></button>').join('')+'</div><button class="stories121RailArrow" type="button" aria-label="الشركات التالية" onclick="stories121Scroll(1)">‹</button></div></section>'
}
function stories121Scroll(d){const x=$('stories121Rail');if(typeof calmRail129==='function'&&x)calmRail129(x,-d*Math.max(150,x.clientWidth*.78));else x?.scrollBy({left:-d*Math.max(150,x.clientWidth*.78),behavior:motionReduced119()?'auto':'smooth'})}
function stories121Offer(){if(!stories121)return null;return data().find(o=>o.id===stories121.ids[stories121.pos])||null}
function stories121Stop(){clearTimeout(storyTimer121);storyTimer121=null;if(stories121)stories121.play=false}
function closeStories121(restore=true){
 const el=$('stories121Overlay');if(!el)return false;stories121Stop();clearInterval(storyValidity121);storyValidity121=null;stories121=null;storySwipe121=null;storySuppress121=false;el.remove();document.body.style.overflow=storyBodyOverflow121;document.body.classList.remove('stories121Open');
 if(restore){if(storyFocus121?.isConnected)storyFocus121.focus({preventScroll:true});else $('stories121Rail')?.focus({preventScroll:true})}storyFocus121=null;return true
}
function openStories121(key){
 const gs=stories121Groups(),ids=gs.flatMap(g=>g.ids),pos=ids.indexOf(gs.find(g=>g.key===key)?.ids[0]);if(pos<0)return notice('لا يوجد عرض منشور متاح لهذه الشركة حاليًا.');
 if($('stories121Overlay'))closeStories121(false);
 storyFocus121=document.activeElement;storyBodyOverflow121=document.body.style.overflow;document.body.style.overflow='hidden';document.body.classList.add('stories121Open');stories121={ids,pos,play:false,zoom:false};
 const el=document.createElement('div');el.id='stories121Overlay';el.className='stories121Overlay';el.dir='rtl';document.body.append(el);
 storyValidity121=setInterval(()=>{if(stories121&&!stories121Offer()){closeStories121();notice('العرض لم يعد متاحًا؛ راجع البرامج.')}},5000);
 el.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||stories121?.zoom||!e.target.closest('.stories121Stage'))return;storySwipe121={id:e.pointerId,x:e.clientX,y:e.clientY};if(stories121.play){stories121Stop();el.querySelector('#stories121Play')?.setAttribute('aria-pressed','false');const b=el.querySelector('#stories121Play');if(b)b.textContent='تشغيل تلقائي'}} ,{passive:true});
 el.addEventListener('pointerup',e=>{const a=storySwipe121;storySwipe121=null;if(!a||e.pointerId!==a.id)return;const dx=e.clientX-a.x,dy=e.clientY-a.y;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5){storySuppress121=true;stories121Step(dx>0?1:-1);setTimeout(()=>storySuppress121=false,180)}},{passive:true});
 el.addEventListener('pointercancel',()=>storySwipe121=null,{passive:true});
 el.addEventListener('click',e=>{if(storySuppress121){e.preventDefault();e.stopImmediatePropagation();storySuppress121=false}},true);
 renderStories121();$('stories121Close')?.focus({preventScroll:true})
}
function stories121Schedule(){
 clearTimeout(storyTimer121);storyTimer121=null;if(stories121?.play&&!stories121.zoom&&!document.hidden&&!motionReduced119())storyTimer121=setTimeout(()=>stories121Step(1,true),15000)
}
function stories121Step(d,auto=false){
 if(!stories121)return;if(!auto)stories121Stop();let i=stories121.pos+d;const alive=new Set(data().map(o=>o.id));while(i>=0&&i<stories121.ids.length&&!alive.has(stories121.ids[i]))i+=d;
 if(i<0||i>=stories121.ids.length){stories121Stop();renderStories121();return}
 stories121.pos=i;stories121.zoom=false;renderStories121();if(!auto)$('stories121Close')?.focus({preventScroll:true})
}
function stories121Play(){
 if(!stories121||motionReduced119()||stories121.zoom)return;if(stories121.play){stories121Stop();renderStories121()}else{stories121.play=true;renderStories121()}$('stories121Play')?.focus({preventScroll:true})
}
function stories121Zoom(){
 if(!stories121||!artworkAllowed119(stories121Offer()))return;stories121Stop();stories121.zoom=!stories121.zoom;renderStories121();$('stories121Zoom')?.focus({preventScroll:true})
}
function stories121Details(){
 const o=stories121Offer();if(!o){closeStories121();return notice('العرض لم يعد متاحًا؛ ارجع للبرامج.')}closeStories121(false);go('details',o.id)
}
function stories121Act(heart){
 const o=stories121Offer();if(!o)return notice('العرض لم يعد متاحًا.');if(!heart&&partialCost106(o))return notice('لا يمكن مقارنة التكلفة الكاملة لهذا العرض.');stories121Stop();toggle(o.id,heart);renderStories121();$(heart?'stories121Fav':'stories121Compare')?.focus({preventScroll:true})
}
function renderStories121(){
 const el=$('stories121Overlay');if(!el||!stories121)return;
 let o=stories121Offer();if(!o){const current=stories121.ids.findIndex((id,i)=>i>stories121.pos&&data().some(x=>x.id===id));if(current<0){closeStories121();return notice('العرض لم يعد متاحًا.')}stories121.pos=current;o=stories121Offer()}
 if(!o)return closeStories121();
 const gs=stories121Groups(),g=gs.find(x=>x.ids.includes(o.id));if(!g)return closeStories121();
 const i=g.ids.indexOf(o.id),n=g.ids.length,art=artworkAllowed119(o),zoom=art&&stories121.zoom,play=stories121.play&&!motionReduced119(),canCompare=!partialCost106(o),live=new Set(data().map(x=>x.id)),previous=stories121.ids.slice(0,stories121.pos).some(x=>live.has(x)),next=stories121.ids.slice(stories121.pos+1).some(x=>live.has(x));
 const source=o.sourceLabel?'<small class="stories121Source">'+esc(o.sourceLabel)+(o.verified?' · '+esc(o.verified):'')+'</small>':'';
 // Original artwork is limited to existing reviewed/phone-redacted image with exact signature match.
 el.innerHTML='<section class="stories121Dialog" role="dialog" aria-modal="true" aria-labelledby="stories121Name"><header class="stories121Head"><div class="stories121Circle">'+stories121Mark(g.name,g.logo)+'</div><div><h2 id="stories121Name">'+esc(g.name)+'</h2><small>برنامج '+(i+1)+' من '+n+' · '+(art?'إعلان أصلي':'ملخص من العرض المنشور')+'</small></div><button id="stories121Close" type="button" onclick="closeStories121()" aria-label="إغلاق عرض الشركة">×</button></header><div class="stories121Progress" role="progressbar" aria-label="عدد البرامج المعروضة لهذه الشركة" aria-valuemin="0" aria-valuemax="'+n+'" aria-valuenow="'+(i+1)+'"><span style="width:'+((i+1)/n*100)+'%"></span></div><div class="stories121Control"><button type="button" onclick="stories121Step(-1)" '+(!previous?'disabled':'')+' aria-label="البرنامج السابق">› السابق</button><button id="stories121Play" type="button" aria-pressed="'+play+'" onclick="stories121Play()" '+(motionReduced119()||zoom?'disabled':'')+'>'+ (play?'إيقاف مؤقت':'تشغيل تلقائي')+'</button><button type="button" onclick="stories121Step(1)" '+(!next?'disabled':'')+' aria-label="البرنامج التالي">التالي ‹</button></div><div class="stories121Stage '+(zoom?'stories121StageZoom':'')+'" id="stories121Stage">'+(art?'<div class="stories121Poster '+(zoom?'stories121Zoomed':'')+'"><img src="aslJan21Flyer.webp" alt="إعلان أصل المقام الأصلي بعد حجب أرقام الاتصال"><button id="stories121Zoom" type="button" aria-pressed="'+zoom+'" onclick="stories121Zoom()">'+(zoom?'تصغير الصورة':'تكبير الصورة')+'</button></div><small>الإعلان الأصلي بعد حجب أرقام الاتصال.</small>':'<p class="stories121Tag">'+(String(o.id).startsWith('royalty651_117_')?'ملخص من الجدول الرسمي':'تصميم ملخص من بيانات العرض المنشور، وليس صورة الإعلان الأصلية')+'</p>')+'<button type="button" class="stories121Summary" onclick="stories121Details()" aria-label="عرض تفاصيل البرنامج">'+thumbMarkup(o,true)+'</button><section class="stories121Prices"><h3>سعر الفرد حسب الغرفة</h3>'+rooms.map((r,k)=>line(esc(r),priceDisplay106(o,k))).join('')+source+'<small>الأسعار والتوفر النهائي حسب وقت الحجز.</small></section><button type="button" class="primary stories121Details" onclick="stories121Details()">عرض كل التفاصيل والحجز ←</button><div class="stories121Actions"><button id="stories121Fav" type="button" aria-pressed="'+fav.includes(o.id)+'" onclick="stories121Act(true)">'+(fav.includes(o.id)?'♥ في المفضلة':'♡ حفظ في المفضلة')+'</button>'+(canCompare?'<button id="stories121Compare" type="button" aria-pressed="'+pair.includes(o.id)+'" onclick="stories121Act(false)">'+(pair.includes(o.id)?'✓ في المقارنة':'+ قارن')+'</button>':'<small>السعر الكامل غير متاح للمقارنة</small>')+'</div><small>عرض يدوي افتراضيًا. اسحب أفقيًا أو استخدم الأسهم.</small></div></section>';
 stories121Schedule()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&stories121){stories121Stop();const b=$('stories121Play');if(b){b.textContent='تشغيل تلقائي';b.setAttribute('aria-pressed','false')}}});
document.addEventListener('keydown',e=>{
 const el=$('stories121Overlay');if(!el)return;
 if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeStories121();return}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){if(stories121.zoom)return;e.preventDefault();stories121Step(e.key==='ArrowLeft'?1:-1);return}
 if(e.key==='Tab'){const list=[...el.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled)')].filter(x=>!x.hidden);if(!list.length)return;const first=list[0],last=list[list.length-1];if(e.shiftKey&&(document.activeElement===first||!el.contains(document.activeElement))){e.preventDefault();last.focus()}else if(!e.shiftKey&&(document.activeElement===last||!el.contains(document.activeElement))){e.preventDefault();first.focus()} }
},true);

function storyRow121(){const w=innerWidth,web=!!document.querySelector('.webHeaderR2');return web?(w>1280?4:w>880?3:w>540?2:1):(w>=570&&!document.body.classList.contains('largeType')?2:1)}
