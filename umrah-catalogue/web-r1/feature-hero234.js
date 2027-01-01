(()=>{'use strict';
const d=document,root=d.documentElement,base=new URL('.',d.currentScript.src),asset=k=>new URL('feature-hero234/'+k+'.webp',base).href;
const service=location.pathname.match(/\/services\/([a-z-]+)\.html$/)?.[1]||'';
const query=(s)=>d.querySelector(s);
const focus=s=>{const n=query(s);if(!n)return false;for(let k=n.parentElement;k;k=k.parentElement)if(k.tagName==='DETAILS')k.open=true;n.scrollIntoView({block:'center',behavior:motion()?'auto':'smooth'});if(n.matches('input,select,button,a'))n.focus({preventScroll:true});return true};
const goView=v=>()=>{if(typeof go==='function'){go(v);return true}return false};
const route=p=>()=>{location.href=new URL(p,base).href;return true};
// Use the existing site-wide accessibility setting, not the old hero's transient
// hover/visibility class. Static service pages share the same preference key.
const motionKey='safir-umrah-web-r1:motionPreference108',mq=matchMedia('(prefers-reduced-motion: reduce)');
function storedOff(){try{return localStorage.getItem(motionKey)==='off'}catch(_){return false}}
const motion=()=>mq.matches||root.classList.contains('simple79')||storedOff()||(typeof webMotionReduced32==='function'&&webMotionReduced32());
function globalPause(){
 const footer=d.querySelector('footer.webFooterR2,body > footer,footer');if(!footer)return;
 let control=footer.querySelector('.sf235MotionControl');
 if(!control){control=d.createElement('label');control.className='sf235MotionControl';control.innerHTML='<input type="checkbox"> <span>قلّل حركة المميزات</span>';footer.append(control);
 control.querySelector('input').addEventListener('change',e=>{const v=e.target.checked?'off':'auto';if(typeof webMotionSet108==='function'&&!(typeof webMotionNative108==='function'&&webMotionNative108()))webMotionSet108(v);else try{localStorage.setItem(motionKey,v)}catch(_){};refreshMotion()})}
 const input=control.querySelector('input');input.checked=motion();input.disabled=mq.matches||root.classList.contains('simple79');control.title=input.disabled?'إعداد تقليل الحركة مفعّل على جهازك':'إعداد محفوظ لكل أقسام سفير';
}
const sf=(text,label,img,action)=>({text,label,img,action});
const rootSlides=[
 sf('قارن بين ٤ برامج من شركات مختلفة','قارن البرامج','compare',goView('compare')),
 sf('اختار موعد سفرك ومطارك والفلوس اللي معاك','دوّر على برنامج','search',()=>focus('#gov234')||focus('#v1HomeQuery,.webSearchWrapR2 input,.webSearchWrapR2 select')),
 sf('اعرف الفنادق ومكانها من الحرم','شوف الفنادق','hotels',route('services/hotels.html')),
 sf('احسب عمرتك على حسب الفلوس اللي معاك','احسب عمرتك','family',goView('matcher')),
 sf('محتار؟ خلّينا نساعدك تختار','ساعدني أختار','family',goView('advisor117Page')),
 sf('فصّل عمرتك بنفسك','صمّم عمرتك','custom',route('services/umrah-enquiry.html')),
 sf('احفظ البرامج اللي عجباك وارجع لها','المفضلة','saved',goView('fav'))
];
const form=(t,l,img)=>sf(t,l,img,()=>focus('#request'));
const svc={
 travel:['سفير الرحلات',[
 sf('اكتشف وجهات جديدة في مصر','اكتشف الوجهات','travel-story',()=>{const n=query('.dxStoryThumb222');if(!n)return false;for(let k=n.parentElement;k;k=k.parentElement)if(k.tagName==='DETAILS')k.open=true;n.scrollIntoView({block:'center'});n.focus();n.click();return true}),
 sf('اختار رحلتك على حسب السعر والموعد والانطلاق','دوّر على رحلة','travel-search',()=>focus('#dx-search')),
 sf('قارن الرحلات اللي عجبتك','قارن الرحلات','travel-compare',()=>focus('#dx-compare-shortcut-152')&&(query('#dx-compare-shortcut-152').click(),true)),
 sf('اختار رحلتك على حسب الفلوس اللي معاك','حدد ميزانيتك','travel-search',()=>focus('#dx-budget'))]],
 hajj:['سفير الحج',[form('اختار نوع الحج اللي يناسبك','اسأل عن الحج','hajj'),form('قولنا عدد المسافرين والتفاصيل','جهّز طلبك','hajj')]],
 hotels:['سفير الفنادق',[form('اختار الفندق والوجهة اللي عايزها','دوّر على إقامة','hotel'),form('قولنا موعد إقامتك وعدد المسافرين','جهّز طلبك','hotel')]],
 flights:['سفير الطيران',[form('حدد هتسافر منين ورايح فين','اسأل عن الطيران','flights'),form('ذهاب بس ولا ذهاب ورجوع؟','جهّز طلبك','flights')]],
 transport:['سفير النقل',[form('حدد مشوارك وعدد المسافرين','اطلب تسعير','transport'),form('عايز عربية ولا أتوبيس لمجموعتك؟','جهّز طلبك','transport')]],
 visa:['سفير التأشيرات',[form('اعرف إيه المطلوب لتأشيرتك','اسأل عن التأشيرة','visa'),form('قولنا هتسافر فين وإمتى','جهّز طلبك','visa')]],
 store:['متجر سفير',[sf('جهّز شنطة سفرك من مكان واحد','شوف المستلزمات','store',()=>focus('#products')),sf('جمّع احتياجاتك واسألنا عن السعر','قائمة احتياجاتي','store-cart',()=>{const b=query('#cartOpen');if(!b)return false;b.click();return true})]],
 gift:['سفير الهدايا',[form('فرّح حد بتحبه بهدية عمرة','جهّز هديتك','gift')]],
 barcode:['سفير الباركود',[form('اسأل عن الباركود ومتطلبات السفر','جهّز طلبك','barcode')]],
 'stay-preview':['سفير المصيف',[sf('القسم لسه معاينة، اسألنا عن الإقامة','اسأل عن إقامة','stay',route('services/hotels.html'))]],
 'umrah-enquiry':['سفير الحرمين',[form('فصّل عمرتك على حسب احتياجاتك','جهّز طلبك','custom')]]
};
let mounted=null,frame=null,timer=0,index=0,keyboard=false,holding=false,inView=true,observer=null,lastMode='',lastMotion=false;
const stop=()=>{clearTimeout(timer);timer=0};
const keyboardFocus=()=>keyboard&&frame?.contains(d.activeElement);
const allowed=()=>frame?.isConnected&&inView&&!d.hidden&&!motion()&&!holding&&!keyboardFocus()&&slides().length>1;
const schedule=()=>{stop();if(!allowed())return;timer=setTimeout(()=>{if(allowed()){index=(index+1)%slides().length;draw()}schedule()},3800)};
function refreshMotion(){lastMotion=motion();globalPause();if(frame)frame.dataset.paused=String(lastMotion||keyboardFocus());schedule()}
const slides=()=>svc[service]?.[1]||rootSlides;
const name=()=>svc[service]?.[0]||(query('.safirBrand234')?.dataset.brand234==='haramain'?'سفير الحرمين':'سفير');
function draw(){
 if(!frame)return;const s=slides()[index%slides().length];frame.querySelector('.sf234Name').textContent=name();frame.querySelector('.sf234Phrase').textContent=s.text;frame.querySelector('.sf234Go').textContent=s.label;
 const pic=frame.querySelector('img');pic.hidden=false;pic.src=asset(s.img);pic.alt='';pic.onerror=()=>{pic.hidden=true};frame.dataset.paused=String(motion()||keyboardFocus());frame.querySelector('.sf234Next').hidden=slides().length<2;
}
function setup(){
 globalPause();
 const host=service?(svc[service]?query('main section.hero, main section.storeHero'):null):query('#v1Opening:not(.bootHome117)');
 if(host===mounted){if(host&&lastMode!==name()){lastMode=name();draw()}if(host&&lastMotion!==motion()){refreshMotion()}return}stop();observer?.disconnect();mounted=host;frame=null;if(!host)return;
 frame=d.createElement('div');frame.className='sf234Frame'+(service==='travel'?' sf235Travel':'');frame.setAttribute('role','region');frame.setAttribute('aria-label','مميزات سفير');frame.innerHTML='<div class="sf234Copy"><div class="sf234Brand"><b class="sf234Name"></b><span>رحلة تليق بمقامك</span></div><div class="sf234Phrase"></div><div class="sf234Actions"><button type="button" class="sf234Go"></button><button type="button" class="sf234Next" aria-label="الميزة اللي بعدها">الميزة اللي بعدها</button></div></div><div class="sf234Art" aria-hidden="true"><img alt="" decoding="async"><span class="sf234Cursor"><svg viewBox="0 0 24 24"><path d="M4 3l15 11-7 1-3 7z" fill="#202b2b" stroke="white" stroke-width="1.4"/></svg></span></div>';
 if(service){
  // Preserve original service hero, its links/share controls, photo attribution, and destination stories.
  const old=d.createElement('details');old.className='sf234Original';const summ=d.createElement('summary');summ.textContent=service==='travel'?'شوف صور الوجهات ومعلومات الخدمة':'عن الخدمة';old.append(summ);host.before(frame);frame.after(old);old.append(host);
 }else{host.classList.add('sf234Host');host.append(frame)}
 frame.querySelector('.sf234Go').addEventListener('click',()=>slides()[index%slides().length].action());
 frame.querySelector('.sf234Next').addEventListener('click',()=>{index=(index+1)%slides().length;draw();schedule()});
 // Mouse/touch hover must not freeze the rotation indefinitely. Pause only
 // during a press or keyboard focus, so a CTA never changes mid-click.
 frame.addEventListener('pointerdown',()=>{holding=true;keyboard=false;stop()});
 frame.addEventListener('focusin',()=>{if(keyboardFocus())stop();frame.dataset.paused=String(motion()||keyboardFocus())});
 frame.addEventListener('focusout',()=>setTimeout(()=>{if(frame)frame.dataset.paused=String(motion()||keyboardFocus());schedule()},0));
 if('IntersectionObserver' in window){observer=new IntersectionObserver(e=>{inView=e[0]?.isIntersecting??true;schedule()});observer.observe(frame)}
 index=0;holding=false;inView=true;lastMode=name();lastMotion=motion();draw();schedule();
}
d.addEventListener('visibilitychange',()=>{holding=false;refreshMotion()});mq.addEventListener?.('change',refreshMotion);
window.addEventListener('safir-motion-pref108',refreshMotion);window.addEventListener('safir-comfort79',refreshMotion);
window.addEventListener('storage',e=>{if(e.key===motionKey)refreshMotion()});
d.addEventListener('keydown',e=>{if(e.key==='Tab'){keyboard=true;setTimeout(refreshMotion,0)}},true);
d.addEventListener('pointerdown',()=>{keyboard=false},true);
function release(){if(holding){holding=false;schedule()}}
d.addEventListener('pointerup',release,true);d.addEventListener('pointercancel',release,true);window.addEventListener('blur',release);
window.addEventListener('pageshow',refreshMotion);
let queued=false;const reconcile=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;setup()})};
new MutationObserver(reconcile).observe(d.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-brand234','class']});setup();
})();
