/* R48: fixed, verified public YouTube IDs, click-to-load one privacy-enhanced player.
   No arbitrary embed URLs, no iframe in current native WebView (which blocks its external resources). */
'use strict';
const v48Videos=Object.freeze([
 {key:'makkah',group:'live',title:'البث من المسجد الحرام',source:'قناة القرآن الكريم السعودية',id:'IsJTAdC3-Jw',cover:'../hero31/makkah-original.jpg',official:'https://aloula.sba.sa/live/quran',channel:'https://www.youtube.com/channel/UCos52azQNBgW63_9uDJoPDA/live',live:true},
 {key:'madina',group:'live',title:'البث من المسجد النبوي',source:'قناة السنة النبوية السعودية',id:'lsOqkXH9reI',cover:'../hero31/madina-original.jpg',official:'https://aloula.sba.sa/live/sunna',channel:'https://www.youtube.com/channel/UCROKYPep-UuODNwyipe6JMw/live',live:true},
 {key:'own',group:'own',title:'كل فيديوهات قناة سفير الحرمين',source:'قائمة التحميلات العامة لقناة أحمد شريف',id:'HJAMabwuq6I',playlist:'UUHRvheVvv-hCppAmU7jQNOQ',cover:'../hero-ahmed-r4.webp',official:'https://www.youtube.com/playlist?list=UUHRvheVvv-hCppAmU7jQNOQ'},
 {key:'zekr',group:'own',title:'فضل الذكر',source:'قناة سفير الحرمين · ٣ نوفمبر ٢٠٢٦',id:'HJAMabwuq6I',cover:'../logowide.png',duration:'٢٩:٤٠'},
 {key:'doaa',group:'own',title:'فضل الدعاء',source:'قناة سفير الحرمين · ٣ نوفمبر ٢٠٢٦',id:'xRoyvadhEzw',cover:'../logowide.png',duration:'٢٣:٤٦'},
 {key:'nov',group:'own',title:'٣ نوفمبر ٢٠٢٦',source:'قناة سفير الحرمين · من الأرشيف',id:'HF431fGM3Bo',cover:'../logowide.png',duration:'٥:٣٥'},
 {key:'fadl',group:'own',title:'فضل',source:'قناة سفير الحرمين · ٢ نوفمبر ٢٠٢٦',id:'nYqtRXc5GlQ',cover:'../logowide.png',duration:'١٠:٢٦'},
 {key:'umrah',group:'guide',title:'صفة العمرة من النية إلى تمامها',source:'الهيئة العامة للعناية بشؤون الحرمين',id:'IUjFKJGa9Jw',cover:'../hero31/makkah-original.jpg',duration:'١٠:٠٥',start:10},
 {key:'hajj',group:'hajj',title:'مناسك الحج خطوة بخطوة',source:'قناة اقرأ',id:'hb2KwtxJpj8',cover:'../hero31/makkah-original.jpg',duration:'٣:٢٥',start:63},
{"key":"azab","group":"guide","title":"شرح العمرة من داخل الحرم","source":"أحمد العزب","id":"Hq9iO61beTQ","cover":"../hero31/makkah-original.jpg","duration":"19:00"},
{"key":"animated","group":"guide","title":"تعلم العمرة بالرسوم المتحركة","source":"ATA Animation Studio","id":"eH3TRkPWCSk","cover":"../hero31/makkah-original.jpg","duration":"24:13"},
{"key":"nusuk","group":"prep","title":"طريقة حجز العمرة والروضة عبر نسك","source":"مناسك لتوعية الحجاج و المعتمرين","id":"Zv7svqutkbg","cover":"../hero31/madina-original.jpg","duration":"13:03"},
{"key":"detailed","group":"guide","title":"شرح خطوات العمرة بالتفصيل","source":"Tunisie Promo","id":"9fd1E1buhfE","cover":"../hero31/makkah-original.jpg","duration":"12:04"},
{"key":"quick","group":"guide","title":"العمرة من الإحرام إلى التحلل","source":"Issa Twawa","id":"t45Dbkvo6f8","cover":"../hero31/makkah-original.jpg","duration":"5:15"},
{"key":"women","group":"women","title":"إحرام المرأة · الشيخ صالح الفوزان","source":"قناة الشيخ محمد بن ابراهيم السبر","id":"yn3R8AYn94w","cover":"../hero31/makkah-original.jpg","duration":"0:51"},
{"key":"hajjfull","group":"hajj","title":"مناسك الحج بالترتيب","source":"بالترتيب","id":"kw3UHpoJzuQ","cover":"../hero31/makkah-original.jpg","duration":"14:45"},
{"key":"ihram","group":"guide","title":"الإحرام للعمرة والأخطاء الشائعة","source":"Heba Omar","id":"srdyLDTALqw","cover":"../hero31/makkah-original.jpg","duration":"11:48"}
]);
const v48=n=>document.getElementById(n);
const v48UA=(navigator.userAgent||'').split(/\s+/);
const v48Native=v48UA.includes('SafirLiveApp/40');
const v48Native2=v48Native&&v48UA.includes('SafirVideo/2');
const v48Categories={live:'البث الرسمي',own:'قناة سفير الحرمين',guide:'مناسك العمرة',hajj:'مناسك الحج',women:'للمعتمرات',prep:'الاستعداد للرحلة'};
let v48Selected=v48Videos.find(x=>x.key===new URLSearchParams(location.search).get('v'))||v48Videos[0],v48Group='all',v48Frame=null,v48Timer=0;
function v48Node(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function v48ExternalUrl(o){return 'https://www.youtube.com/watch?v='+o.id+(o.start?'&t='+o.start+'s':'')+(o.playlist?'&list='+o.playlist:'')}
function v48Stop(){clearTimeout(v48Timer);v48Timer=0;if(v48Frame){v48Frame.remove();v48Frame=null}v48('v48Preview').hidden=false;v48('v48Stop').hidden=true}
function v48Draw(){
 const o=v48Selected;v48Stop();v48('v48Title').textContent=o.title;v48('v48Category').textContent=v48Categories[o.group];v48('v48Source').textContent=o.source;
 v48('v48Cover').src=o.cover;v48('v48Cover').alt='صورة توضيحية: '+o.title;
 v48('v48Preview').classList.toggle('v48LogoCover',o.cover.endsWith('logowide.png'));
 v48('v48External').href=v48ExternalUrl(o);
 v48('v48Official').hidden=!(o.official||o.channel);v48('v48Broadcaster').hidden=!o.live;if(o.live)v48('v48Broadcaster').href=o.official;if(o.official||o.channel){v48('v48Official').href=o.channel||o.official;v48('v48Official').textContent=o.live?'صفحة بث القناة على يوتيوب ↗':'قائمة التحميلات الأصلية ↗'}
 if(v48Native2){v48('v48Play').querySelector('b').textContent='شاهد داخل سفير';v48('v48Play').setAttribute('aria-label','تشغيل الفيديو داخل تطبيق سفير');v48('v48Status').textContent='اضغط تشغيل للمشاهدة داخل سفير من المصدر الرسمي.'}
 else if(v48Native){v48('v48Play').querySelector('b').textContent='اختيارات المشاهدة';v48('v48Play').setAttribute('aria-label','شوف اختيارات المشاهدة من غير ما تخرج من سفير');v48('v48Status').textContent='النسخة دي من التطبيق مش بتدعم المشغّل الداخلي. لو حابب تشوف الفيديو من المصدر، اختار الرابط بنفسك تحت المشغّل.'}
 else{v48('v48Play').querySelector('b').textContent='شاهد الفيديو';v48('v48Play').setAttribute('aria-label','شاهد الفيديو');v48('v48Status').textContent='اختار الفيديو من القائمة واضغط تشغيل.'}
 v48DrawList()
}
function v48DrawList(){
 const list=v48('v48List');list.replaceChildren();
 for(const o of v48Videos.filter(e=>v48Group==='all'||e.group===v48Group)){
  const b=v48Node('button','v48Item');b.type='button';b.dataset.key=o.key;b.setAttribute('aria-pressed',String(v48Selected.key===o.key));
  const thumb=v48Node('span','v48Thumb');const pic=v48Node('img');pic.src=o.cover;pic.alt='';pic.loading='lazy';thumb.append(pic);
  const info=v48Node('span','v48ItemInfo');info.append(v48Node('strong','',o.title),v48Node('small','',o.source));
  if(o.live)info.append(v48Node('span','v48Badge','بث القناة الرسمي'));else if(o.playlist)info.append(v48Node('span','v48Badge','قائمة متجددة'));else if(o.duration)info.append(v48Node('span','v48Duration',o.duration));
  b.append(thumb,info,v48Node('span','v48Arrow','▶'));b.addEventListener('click',()=>{v48Selected=o;const u=new URL(location.href);u.searchParams.set('v',o.key);history.replaceState(null,'',u);v48Draw();if(!v48Native)v48Play();else if(innerWidth<800)v48AlignPlayer()});list.append(b)
 }
 for(const b of document.querySelectorAll('.v48Tabs button'))b.setAttribute('aria-pressed',String(b.dataset.group===v48Group))
}
function v48AlignPlayer(){const stage=document.querySelector('.v48Stage');if(!stage)return;requestAnimationFrame(()=>stage.scrollIntoView({block:'start',behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}))}
function v48FallbackText(o){return o.live?'لو الشاشة سوداء أو الفيديو مش متاح، افتح المصدر الرسمي من الروابط تحت المشغل. حالة البث عند القناة نفسها.':'لو الشاشة سوداء أو الفيديو مش متاح، افتحه من يوتيوب. تحميل مربع المشغل مش تأكيد إن الفيديو بدأ.'}
function v48Play(){
 const o=v48Selected;
 if(v48Native2){location.href='../native-video2?key='+encodeURIComponent(o.key);return}
 if(v48Native){const link=o.live&&o.official?v48('v48Broadcaster'):v48('v48External');v48('v48Status').textContent='المشغّل الداخلي مش متاح في النسخة دي. مش هنطلّعك برّه سفير من غير اختيارك.';link.scrollIntoView({block:'center',behavior:'auto'});link.focus({preventScroll:true});return}
 if(v48Frame)return;
 if(!/^[A-Za-z0-9_-]{11}$/.test(o.id)||o.playlist&&!/^UU[A-Za-z0-9_-]{22}$/.test(o.playlist))return;
 const u=new URL('https://www.youtube-nocookie.com/embed/'+o.id);
 u.searchParams.set('autoplay','1');u.searchParams.set('playsinline','1');u.searchParams.set('rel','0');
 if(o.start)u.searchParams.set('start',String(o.start));if(o.playlist){u.searchParams.set('listType','playlist');u.searchParams.set('list',o.playlist)}
 const frame=document.createElement('iframe');frame.title=o.title+' — مشغل يوتيوب';frame.src=u.href;frame.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';
 frame.addEventListener('load',()=>{if(v48Frame!==frame)return;clearTimeout(v48Timer);v48Timer=0;v48('v48Status').textContent=v48FallbackText(o)},{once:true});
 const unavailable=()=>{if(v48Frame!==frame)return;v48Stop();v48('v48Status').textContent='مشغل يوتيوب لم يفتح حاليًا. جرّب تاني أو استخدم الرابط الأصلي تحت المشغل.'};
 frame.addEventListener('error',unavailable,{once:true});
 v48Frame=frame;v48('v48Preview').hidden=true;v48('v48Screen').append(frame);v48('v48Stop').hidden=false;v48('v48Status').textContent='جارٍ طلب مشغل يوتيوب… '+v48FallbackText(o);v48Timer=setTimeout(unavailable,12000);v48AlignPlayer()
}
v48('v48Play').addEventListener('click',v48Play);v48('v48Stop').addEventListener('click',()=>{v48Stop();v48('v48Status').textContent='تم إغلاق المشغل. تقدر تختار فيديو تاني.'});
for(const b of document.querySelectorAll('.v48Tabs button'))b.addEventListener('click',()=>{if(['all','live','own','guide','hajj','women','prep'].includes(b.dataset.group)){v48Group=b.dataset.group;v48DrawList()}});
window.addEventListener('pagehide',()=>v48Stop());
v48Draw();

