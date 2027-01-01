(()=>{'use strict';
const d=document,root=d.documentElement,base=new URL('.',d.currentScript.src),asset=k=>new URL(k,base).href;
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
const art={
 makkah:{src:'hero31/makkah-city-384.webp',wide:'hero31/makkah-city-768.webp',caption:'صورة عامة للحرم المكي',alt:'المسجد الحرام في مكة المكرمة'},
 madina:{src:'hero31/madina-city-384.webp',wide:'hero31/madina-city-768.webp',caption:'صورة عامة للمسجد النبوي',alt:'المسجد النبوي في المدينة المنورة'},
 sharm:{src:'services/assets/img/dest207/sharm-384.webp',wide:'services/assets/img/dest207/sharm-768.webp',caption:'شرم الشيخ · صورة الوجهة',alt:'ساحل شرم الشيخ',credit:true},
 siwa:{src:'services/assets/img/dest207/siwa-384.webp',wide:'services/assets/img/dest207/siwa-768.webp',caption:'سيوة · صورة الوجهة',alt:'بحيرات الملح في سيوة',credit:true},
 luxor:{src:'services/assets/img/dest207/luxor-384.webp',wide:'services/assets/img/dest207/luxor-768.webp',caption:'الأقصر · صورة الوجهة',alt:'معبد الكرنك في الأقصر',credit:true},
 aswan:{src:'services/assets/img/dest207/aswan-384.webp',wide:'services/assets/img/dest207/aswan-768.webp',caption:'أسوان · صورة الوجهة',alt:'نهر النيل في أسوان',credit:true},
 hajj:{src:'services/assets/img/perf207/hajj-trips-480.webp',wide:'services/assets/img/perf207/hajj-trips-960.webp',caption:'صورة عامة لمناسك الحج',alt:'الحجاج في المشاعر المقدسة'},
 hotel:{src:'services/assets/img/perf207/hotel-480.webp',wide:'services/assets/img/perf207/hotel-960.webp',caption:'صورة توضيحية للإقامة',alt:'صورة توضيحية لفندق'},
 flights:{src:'services/assets/img/perf207/flight-booking-3-480.webp',wide:'services/assets/img/perf207/flight-booking-3-960.webp',caption:'صورة توضيحية للطيران',alt:'الطيران والسفر',contain:true},
 transport:{src:'services/assets/img/perf207/transport-480.webp',wide:'services/assets/img/perf207/transport-960.webp',caption:'صورة توضيحية لوسائل النقل',alt:'سيارات وأتوبيس للسفر',contain:true},
 visa:{src:'services/assets/img/perf207/visa-booking-480.webp',wide:'services/assets/img/perf207/visa-booking-960.webp',caption:'صورة توضيحية للتأشيرات',alt:'وثائق سفر وتأشيرات',contain:true},
 barcode:{src:'services/assets/img/perf207/barcode-airport-480.webp',wide:'services/assets/img/perf207/barcode-airport-960.webp',caption:'صورة توضيحية لخدمة السفر',alt:'توضيح لخدمة الباركود',contain:true},
 store:{src:'services/assets/img/icons/store55.svg',caption:'مستلزمات السفر',alt:'رسم لحقيبة المستلزمات',contain:true,iconOnly:true},
 stay:{src:'hero31/coast-205-384.webp',wide:'hero31/coast-205-768.webp',caption:'صورة عامة لوجهة ساحلية',alt:'صورة عامة للساحل'}
};
// Original code-native vector icons, expressive and legible at any density.
// The photo is a general visual; these icons describe the actual action.
const icons={
 compare:'<rect x="2" y="5" width="8" height="14" rx="2"/><rect x="14" y="5" width="8" height="14" rx="2"/><path d="M6 9h1m-1 4h1m13-4h-2m2 4h-2M10 11l4 2m0-4-4 2"/>',
 search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M10 7v6M7 10h6"/>',
 hotels:'<path d="M3 20V6h10v14m0-9h8v9M1 20h22M6 9h4m-4 4h4m-4 4h4m6-3h2m-2 3h2"/>',
 family:'<circle cx="8" cy="7" r="3"/><circle cx="17" cy="8" r="2.5"/><path d="M2 20v-3a6 6 0 0 1 12 0v3m0-4a5 5 0 0 1 8 4"/>',
 custom:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="#fffdf8"/><circle cx="16" cy="12" r="2" fill="#fffdf8"/><circle cx="7" cy="18" r="2" fill="#fffdf8"/>',
 saved:'<path d="M20.8 5.8a5 5 0 0 0-8.8 3.1 5 5 0 0 0-8.8-3.1c-4 4.5 2.5 11.1 8.8 15 6.3-3.9 12.8-10.5 8.8-15Z"/>',
 map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/>',
 hajj:'<path d="M3 7 12 3l9 4v13H3zM3 9h18m-8 3v8m4-8v8"/>',
 flights:'<path d="m3 13 18-9-7 17-3-8-8 0zm8 0 10-9"/>',
 transport:'<rect x="3" y="4" width="18" height="14" rx="3"/><path d="M3 11h18m-15 7v3m12-3v3M7 14h2m6 0h2"/>',
 visa:'<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="11" r="3"/><path d="M9 16h6"/>',
 store:'<rect x="4" y="7" width="16" height="14" rx="2"/><path d="M8 7V6a4 4 0 0 1 8 0v1m-8 6 3 3 5-5"/>',
 gift:'<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M12 9v12M2 9h20M12 9c-7-1-6-7-2-6 2 1 2 4 2 6 0-2 0-5 2-6 4-1 5 5-2 6Z"/>',
 barcode:'<path d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h3v3h-3zm3 3h3v3h-3zM20 13v3"/>'
};
const visuals={compare:['makkah','compare'],search:['madina','search'],hotels:['makkah','hotels'],family:['madina','family'],custom:['makkah','custom'],saved:['madina','saved'],'travel-story':['sharm','map'],'travel-search':['siwa','search'],'travel-compare':['luxor','compare'],'travel-budget':['aswan','custom'],hajj:['hajj','hajj'],hotel:['hotel','hotels'],flights:['flights','flights'],transport:['transport','transport'],visa:['visa','visa'],store:['store','store'],'store-cart':['store','store'],gift:['makkah','gift'],barcode:['barcode','barcode'],stay:['stay','hotels']};
const rootSlides=[
 sf('قارن بين ٤ برامج من شركات مختلفة','قارن البرامج','compare',goView('compare')),
 sf('اختار موعد سفرك ومطارك والفلوس اللي معاك','دوّر على برنامج','search',()=>focus('#searchToggle235-gov234')||focus('#gov234:not([hidden])')||focus('#v1HomeQuery,.webSearchWrapR2 input,.webSearchWrapR2 select:not([hidden])')),
 sf('اعرف الفنادق ومكانها من الحرم','شوف الفنادق','hotels',route('services/hotels.html')),
 sf('احسب عمرتك على حسب الفلوس اللي معاك','احسب عمرتك','family',goView('matcher')),
 sf('محتار؟ خلّينا نساعدك تختار','ساعدني أختار','family',goView('advisor117Page')),
 sf('فصّل عمرتك بنفسك','صمّم عمرتك','custom',route('services/umrah-enquiry.html')),
 sf('احفظ البرامج اللي عجباك وارجع لها','المفضلة','saved',goView('fav'))
];
const form=(t,l,img)=>sf(t,l,img,()=>focus('#request'));
const svc={
 travel:['سفير الرحلات',[
 sf('اكتشف وجهات جديدة في مصر','اكتشف الوجهات','travel-story',()=>focus('.destinationChoice223')||focus('.d66current')),
 sf('اختار رحلتك على حسب السعر والموعد والانطلاق','دوّر على رحلة','travel-search',()=>focus('#dx-search')),
 sf('قارن الرحلات اللي عجبتك','قارن الرحلات','travel-compare',()=>focus('#dx-compare-shortcut-152')&&(query('#dx-compare-shortcut-152').click(),true)),
 sf('اختار رحلتك على حسب الفلوس اللي معاك','حدد ميزانيتك','travel-budget',()=>focus('#dx-budget'))]],
 hajj:['سفير الحج',[form('اختار نوع الحج اللي يناسبك','اسأل عن الحج','hajj'),form('قولنا عدد المسافرين والتفاصيل','جهّز طلبك','hajj')]],
 hotels:['سفير الفنادق',[form('اختار الفندق والوجهة اللي عايزها','دوّر على إقامة','hotel'),form('قولنا موعد إقامتك وعدد المسافرين','جهّز طلبك','hotel')]],
 flights:['سفير الطيران',[form('حدد هتسافر منين ورايح فين','اسأل عن الطيران','flights'),form('ذهاب بس ولا ذهاب ورجوع؟','جهّز طلبك','flights')]],
 transport:['سفير النقل',[form('حدد مشوارك وعدد المسافرين','اسأل عن سعر المشوار','transport'),form('عايز عربية ولا أتوبيس لمجموعتك؟','جهّز طلبك','transport')]],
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
 const [visual,icon]=visuals[s.img]||['makkah','custom'],baseArt=art[visual],homeArt=!service&&['makkah','madina'].includes(visual),a=homeArt?{...baseArt,src:'hero31/'+visual+'-255-480.webp',wide:'hero31/'+visual+'-255-960.webp',contain:true,hd:visual==='makkah'?'hero31/makkah-255-1440.webp':''}:baseArt,pic=frame.querySelector('.sf238Photo'),media=frame.querySelector('.sf238Media'),cap=frame.querySelector('.sf238Caption'),credit=frame.querySelector('.sf238Credit'),badge=frame.querySelector('.sf238Icon');
 frame.dataset.visual238=visual;media.classList.toggle('sf238Contain',!!a.contain);media.classList.toggle('sf238IconOnly',!!a.iconOnly);badge.hidden=!!a.iconOnly;badge.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+icons[icon]+'</svg>';
 cap.textContent=a.caption;credit.hidden=!a.credit;pic.hidden=false;pic.alt=a.alt;pic.removeAttribute('srcset');pic.removeAttribute('sizes');
 if(a.wide){pic.srcset=asset(a.src)+' '+(a.src.includes('-480')?'480':'384')+'w, '+asset(a.wide)+' '+(a.wide.includes('-960')?'960':'768')+'w'+(a.hd?', '+asset(a.hd)+' 1440w':'');pic.sizes=homeArt?'(max-width:767px) 94vw, 52vw':'(max-width:767px) 92vw, 46vw'}media.classList.toggle('sf255HomePhoto',homeArt)
 pic.onerror=()=>{pic.hidden=true;badge.hidden=false;media.classList.add('sf238IconOnly')};pic.src=asset(a.src);
 media.classList.remove('sf238Enter');void media.offsetWidth;media.classList.add('sf238Enter');
 frame.dataset.paused=String(motion()||keyboardFocus());const cue=frame.querySelector('.sf234Go');cue.classList.remove('sf255ActionCue');void cue.offsetWidth;cue.classList.add('sf255ActionCue');frame.querySelector('.sf234Next').hidden=slides().length<2;
}
function setup(){
 globalPause();
 const host=service?(svc[service]?query('main section.hero, main section.storeHero'):null):query('#v1Opening:not(.bootHome117)');
 if(host===mounted){if(host&&lastMode!==name()){lastMode=name();draw()}if(host&&lastMotion!==motion()){refreshMotion()}return}stop();observer?.disconnect();mounted=host;frame=null;if(!host)return;
 frame=d.createElement('div');frame.className='sf234Frame'+(service==='travel'?' sf235Travel':'');frame.setAttribute('role','region');frame.setAttribute('aria-label','مميزات سفير');frame.innerHTML='<div class="sf234Copy"><div class="sf234Brand"><b class="sf234Name"></b><span>رحلة تليق بمقامك</span></div><div class="sf234Phrase"></div><div class="sf234Actions"><button type="button" class="sf234Go"></button><button type="button" class="sf234Next" aria-label="الميزة اللي بعدها">الميزة اللي بعدها</button></div></div><figure class="sf234Art"><div class="sf238Media"><img class="sf238Photo" alt="" decoding="async"><span class="sf238Icon" aria-hidden="true"></span></div><figcaption><span class="sf238Caption"></span> <a class="sf238Credit" href="#dx-photo-credits" hidden>مصدر الصورة</a></figcaption></figure>';
 if(service){
  // Preserve original service hero, its links/share controls, photo attribution, and destination stories.
  if(service==='travel'&&query('.destinationPreview223[data-compact238="1"]')){
   // Story actions and original photo-credit data remain in the original DOM.
   // There is only one visible hero; the compact list owns destination access.
   host.before(frame);host.hidden=true;host.classList.add('sf238OldTravel');host.setAttribute('aria-hidden','true');
   const title=frame.querySelector('.sf234Name'),h=d.createElement('h1');h.className=title.className;title.replaceWith(h);
  }else{const old=d.createElement('details');old.className='sf234Original';const summ=d.createElement('summary');summ.textContent='عن الخدمة';old.append(summ);host.before(frame);frame.after(old);old.append(host)}

 }else{host.classList.add('sf234Host');host.append(frame)}
 frame.querySelector('.sf238Credit').addEventListener('click',e=>{const c=d.getElementById('dx-photo-credits');if(!c)return;e.preventDefault();c.open=true;c.scrollIntoView({block:'start',behavior:motion()?'auto':'smooth'});c.querySelector('summary')?.focus({preventScroll:true})});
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
d.addEventListener('safir-first-layout257',setup,{once:true});
let queued=false;const reconcile=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;setup()})};
new MutationObserver(reconcile).observe(d.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-brand234','class']});setup();
})();
