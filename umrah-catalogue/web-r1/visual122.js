// Progressive enhancement; no catalogue mutations or third party requests.
function services122(o){
 const clean=v=>safePublicText100(v),included=clean(o.included),excluded=clean(o.excluded);
 const flight=o.flightExcluded105===true?'تذكرة الطيران غير مشمولة':o.airfareUnknown108===true?'شمول تذكرة الطيران غير مؤكد':'';
 if(!included&&!excluded&&!flight)return '';
 return '<details class="services122"><summary>ملخص الخدمات حسب الإعلان</summary><div>'+ (included?'<p><b>يشمل:</b> '+esc(included)+'</p>':'')+(excluded?'<p><b>لا يشمل:</b> '+esc(excluded)+'</p>':'')+(flight?'<p>'+esc(flight)+'</p>':'')+'<small>المعلومات غير المذكورة مش مؤكدة.</small></div></details>'
}
const approvedAdded122=Object.freeze(Object.create(null)); // no approved publication/addition timestamps in 1.0.21
function publishedLabel122(o,now=Date.now()){
 const stamp=approvedAdded122[o?.id];if(!stamp||!fullMatch115(o))return '';
 const t=Date.parse(stamp+'T00:00:00Z');if(!Number.isFinite(t)||new Date(t).toISOString().slice(0,10)!==stamp||now<t||now-t>=7*86400000)return '';
 return '<span class="pill">أضيف حديثًا · '+esc(stamp)+'</span>'
}
let swipeEnabled122=false;try{swipeEnabled122=read('swipe122',false)===true}catch(e){}
function swipeSetting122(){return '<label class="checkLine"><input type="checkbox" '+(swipeEnabled122?'checked':'')+' onchange="setSwipe122(this.checked)"> اختياري: سحب بطاقة يمين للمقارنة أو شمال للمفضلة، مع تأكيد قبل الحفظ</label>'}
function setSwipe122(on){try{save('swipe122',!!on);if(read('swipe122',false)!==!!on||typeof WEB_PREFIX!=='undefined'&&localStorage.getItem(WEB_PREFIX+'swipe122')!==JSON.stringify(!!on))throw Error();swipeEnabled122=!!on;render()}catch(e){try{save('swipe122',swipeEnabled122)}catch(_){}notice('تعذر حفظ الإعداد؛ جرّب تاني');render()}}
function swipeHandle122(o){if(!swipeEnabled122)return '';return '<div class="swipeHandle122" data-swipe-id="'+esc(o.id)+'"><span>اسحب يمين للمقارنة · شمال للمفضلة</span></div>'}
function requestSwipe122(id,heart){
 if(!swipeEnabled122)return;
 const o=data().find(x=>x.id===id);if(!o)return notice('العرض مش متاح حاليًا');
 const a=heart?fav:pair;if(a.includes(id))return notice(heart?'البرنامج موجود في المفضلة بالفعل':'البرنامج موجود في المقارنة بالفعل');
 if(!heart&&partialCost106(o))return notice('عرض سعره غير مكتمل؛ لا يدخل مقارنة التكلفة الكاملة');
 if(!confirm(heart?'تضيف البرنامج ده للمفضلة؟':'تضيف البرنامج ده للمقارنة؟'))return;
 if(!data().some(x=>x.id===id)||(heart?fav:pair).includes(id))return;
 toggleState121(id,heart)
}
function initSwipe122(){
 let p=null;document.addEventListener('pointerdown',e=>{if(!swipeEnabled122||e.pointerType!=='touch'||!e.isPrimary)return;const h=e.target.closest?.('.swipeHandle122');if(!h)return;p={id:h.dataset.swipeId,x:e.clientX,y:e.clientY,t:performance.now(),pointer:e.pointerId};},{passive:true});
 document.addEventListener('pointermove',e=>{if(p&&e.pointerId===p.pointer&&Math.abs(e.clientY-p.y)>30&&Math.abs(e.clientY-p.y)>Math.abs(e.clientX-p.x))p=null},{passive:true});
 document.addEventListener('pointercancel',()=>{p=null},{passive:true});
 document.addEventListener('pointerup',e=>{if(!p||p.pointer!==e.pointerId)return;const v=p;p=null;const dx=e.clientX-v.x,dy=e.clientY-v.y;if(Math.abs(dx)>=75&&Math.abs(dx)>2*Math.abs(dy)&&Math.abs(dy)<38&&performance.now()-v.t<1200)requestSwipe122(v.id,dx<0)},{passive:true});
 window.addEventListener('blur',()=>{p=null})
}
let syncMark122=null;
function setSync122(on){
 // Invoked only by actual native sync start and receive completion.
 if(!on){syncMark122?.remove();syncMark122=null;return}
 if(syncMark122||!$('status'))return;syncMark122=document.createElement('div');syncMark122.className='loading122';syncMark122.setAttribute('role','status');syncMark122.innerHTML='<img src="logo.png" alt=""> جاري تحديث بيانات البرامج…';$('status').before(syncMark122)
}
function watchArtwork122(){
 const d=$('artworkOverlay119');if(!d||d.dataset.watch122)return;d.dataset.watch122='1';
 const pic=d.querySelector('.artDialog119 img');if(!pic)return;let status=document.createElement('div');status.className='loading122';status.setAttribute('role','status');
 const done=()=>status.remove(),failed=()=>{status.textContent='تعذر فتح صورة الإعلان الأصلية.';pic.hidden=true};
 pic.addEventListener('load',done,{once:true});pic.addEventListener('error',failed,{once:true});if(!pic.complete){status.innerHTML='<img src="logo.png" alt=""> جاري تحميل صورة الإعلان الأصلية…';pic.before(status)}else if(!pic.naturalWidth){pic.before(status);failed()}
}
function initVisual122(){initSwipe122();let m=new MutationObserver(()=>watchArtwork122());m.observe(document.body,{childList:true,subtree:true});watchArtwork122()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initVisual122,{once:true});else initVisual122();
