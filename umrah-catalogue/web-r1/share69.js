/* Customer share only. Booking drafts and Safir's contact flow are unchanged. */
'use strict';
const share69Base='https://safiralharamain.com/umrah-catalogue/web-r1/';
const share69Months=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function share69Date(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(s||'')))return '';const a=s.split('-').map(Number);return a[2]+' '+(share69Months[a[1]-1]||'')+' '+a[0]}
function share69URL(o){return trip72Share(o)}
function share69Image(o){return share69IDS.has(o.id)?'trip/'+encodeURIComponent(o.id)+'/program.jpg?v='+(o.id==='asl1448_13_jan21'?'r74':'r73'):''}
function share69Caption(o){
 if(!o||!activeBooking112(o.id))return '';
 const safe=s=>safePublicText100(String(s||'')),t=safe(o.title),hotel=safe(o.hotel),madina=safe(o.madina),title=isAslBrand105(o.company)&&o.installments===true?'عمرة بالتقسيط'+(hotel?' | '+hotel:''):/\d|[٠-٩]/.test(t)?'عمرة'+(hotel?' | '+hotel:''):t||'عمرة';
 const start=share69Date(o.start),end=share69Date(o.returnDate||o.end),period=start?start+(end?' إلى '+end:'')+(o.days?' | '+o.days+' يوم':''):safe(o.period);
 const selected=trip72State(o),n=trip72Price(o,selected.r),price=['• التسكين: '+rooms[selected.r]+' · '+selected.a+' بالغ',n!==null?'• سعر الفرد '+fmt(n):'• سعر التسكين غير معلن',n!==null?'• '+(partialCost106(o)?'إجمالي البنود المعلنة فقط: ':'إجمالي البالغين المعلن: ')+fmt(n*selected.a):''].filter(Boolean);if(selected.pay!=='ask')price.push('• السداد المطلوب: '+trip72Pays[selected.pay]);
 let result=['🕋 '+title,(isAslBrand105(o.company)?'✨ مع سفير الحرمين (التسويق والمتابعة)':'✨ مع '+safe(companyName(o))),''];
 if(period)result.push('📅 السفر: '+period);
 if(o.airport||o.flight)result.push('✈️ '+[o.airport==='غير مذكور بالإعلان'?'مطار السفر غير مذكور بالإعلان':o.airport?'من '+safe(o.airport):'',o.flight?safe(o.flight):''].filter(Boolean).join(' | '));
 result.push('');
 if(hotel)result.push('🏨 مكة: '+hotel);
 if(madina)result.push('🕌 المدينة: '+madina);
 result.push('','💰 '+(o.estimateOnly106?'سعر الفرد المعلن يبدأ من:':'أسعار الفرد المعلنة:'),...price);
 if(Number.isFinite(o.airfareBasisEGP)&&o.airfareBasisEGP>0)result.push('✈️ تذكرة الطيران محسوبة على '+fmt(o.airfareBasisEGP)+'؛ فرق السعر حسب التأكيد.');
 else if(partialFlight105(o))result.push('⚠️ السعر لا يشمل تذكرة الطيران.');
 else if(airfareUnclear106(o)||o.estimateOnly106)result.push('⚠️ شمول تذكرة الطيران غير مؤكد.');
 else if(/(?:تذاكر?\s+الطيران|تذكرة\s+الطيران)/.test(String(o.included||'')))result.push('✈️ الطيران مشمول حسب الإعلان.');
 if(o.installments===true)result.push('💳 التقسيط متاح حسب الإعلان'+(o.plan?' · '+safe(o.plan):''));
 result.push('',(isAslBrand105(o.company)?'الشركة المنفذة تُؤكد قبل الحجز. ':'')+'السعر والتوفر النهائي حسب وقت الحجز.','');
 const link=share69URL(o);if(link)result.push('📲 شوف تفاصيل الرحلة وقارن واحجز من سفير الحرمين:',link);
 return result.join('\n').replace(/\n{3,}/g,'\n\n');
}
let share69File=null,share69FileID='',share69Pending='',share69Failed='';
function share69Native(){return typeof SAFIR_LIVE42!=='undefined'&&SAFIR_LIVE42}
function share69Capable(){return !share69Native()&&typeof navigator.share==='function'&&typeof navigator.canShare==='function'&&typeof File==='function'}
function share69Status(id,status){
 document.querySelectorAll('[data-share-photo69]').forEach(b=>{if(b.dataset.sharePhoto69!==id)return;b.disabled=status==='loading';const label=status==='loading'?'بنجهز الصورة…':status==='ready'?'شارك الصورة والكابشن':'الصورة والكابشن (حفظ ونسخ)';if(b.textContent!==label)b.textContent=label;});
 document.querySelectorAll('[data-share-status69]').forEach(n=>{if(n.dataset.shareStatus69!==id)return;const label=status==='loading'?'استنى لحظة لحد ما الصورة تجهز.':status==='ready'?'هيفتح اختيار التطبيقات بالصورة والكابشن.':status==='native'?'التطبيق الحالي يشارك النص فقط. احفظ الصورة وافتح واتساب وألصق الكابشن.':'لو مشاركة الصور مش مدعومة، احفظ الصورة وانسخ الكابشن.';if(n.textContent!==label)n.textContent=label;});
}
function share69Prepare(){
 if(typeof active==='undefined'||active!=='details')return;
 const o=activeBooking112(detail),src=o&&share69Image(o);if(!o||!src)return;
 if(!share69Capable()){share69Status(o.id,share69Native()?'native':'unsupported');return}
 if(share69FileID===o.id&&share69File){share69Status(o.id,'ready');return}
 if(share69Pending===o.id){share69Status(o.id,'loading');return}
 if(share69Failed===o.id){share69Status(o.id,'unsupported');return}
 share69Pending=o.id;share69Status(o.id,'loading');
 fetch(src,{credentials:'same-origin',redirect:'error'}).then(r=>{if(!r.ok||!/^image\/jpeg(?:;|$)/i.test(r.headers.get('content-type')||''))throw Error('image');return r.blob()}).then(b=>{
  if(b.size<=0||b.size>300000)throw Error('size');const f=new File([b],'برنامج-العمرة.jpg',{type:'image/jpeg'});
  if(!navigator.canShare({files:[f]}))throw Error('unsupported');
  if(share69Pending===o.id){share69File=f;share69FileID=o.id;share69Status(o.id,'ready')}
 }).catch(()=>{if(share69Pending===o.id){share69Failed=o.id;share69Status(o.id,'unsupported')}}).finally(()=>{if(share69Pending===o.id)share69Pending=''});
}
function share69PhotoFallback(id){share69Status(id,share69Native()?'native':'unsupported');notice('مشاركة الصورة مباشرة مش متاحة دلوقتي. احفظ الصورة وانسخ الكابشن، وبعدها اختار الصورة في واتساب وألصق الكابشن.')}
async function share69Photo(id,reviewedCaption=null){
 const o=activeBooking112(id);if(!o)return notice('العرض غير متاح حاليًا للمشاركة');
 const base=share69Caption(o),msg=reviewedCaption===null?base:String(reviewedCaption);if(!base||!msg||!msg.endsWith(base)||msg.length>base.length+250)return false;
 if(!share69Capable()||share69FileID!==id||!share69File||!navigator.canShare({files:[share69File]})){share69PhotoFallback(id);return false}
 try{await navigator.share({text:msg,files:[share69File]});return true}catch(e){if(e.name!=='AbortError')share69PhotoFallback(id);return false}
}
async function share69Copy(id){
 const o=activeBooking112(id);if(!o)return notice('العرض غير متاح حاليًا للمشاركة');const msg=share69Caption(o);if(!msg)return;
 try{await navigator.clipboard.writeText(msg);notice('تم نسخ الكابشن والرابط')}catch(e){const c=document.querySelector('.share69Actions');if(!c)return;let t=c.querySelector('textarea');if(!t){t=document.createElement('textarea');t.readOnly=true;t.setAttribute('aria-label','الكابشن والرابط');c.append(t)}t.value=msg;t.focus();t.select();notice('حدد الكابشن وانسخه يدويًا.')}
}
function share69Trip(id){const o=activeBooking112(id);if(!o)return notice('العرض غير متاح حاليًا للمشاركة');const msg=share69Caption(o);if(msg)return Device.share(msg)}
function share69Open(id){if(!activeBooking112(id))return notice('العرض غير متاح حاليًا للمشاركة');go('details',id);requestAnimationFrame(()=>{const area=document.querySelector('.share69Actions');if(active==='details'&&detail===id&&area){area.scrollIntoView({block:'center',behavior:'auto'});share69Prepare()}})}
function share69Actions(o){
 const src=share69Image(o),id=esc(o.id),native=share69Native(),ready=share69FileID===o.id&&share69File,capable=share69Capable(),photoLabel=ready?'شارك الصورة والكابشن':capable&&share69Failed!==o.id?'بنجهز الصورة…':'الصورة والكابشن (حفظ ونسخ)';
 const picture=src?'<button class="full primary share69Btn" type="button" data-share-photo69="'+id+'" onclick="share69Photo(&quot;'+id+'&quot;)" '+(capable&&!ready&&share69Failed!==o.id?'disabled':'')+'>'+photoLabel+'</button><small data-share-status69="'+id+'" role="status" aria-live="polite">'+(native?'التطبيق الحالي يشارك النص فقط. احفظ الصورة وانسخ الكابشن.':ready?'هيفتح اختيار التطبيقات بالصورة والكابشن.':capable?'بنجهز الصورة…':'احفظ الصورة وانسخ الكابشن لو المشاركة المباشرة مش متاحة.')+'</small>':'';
 return '<div class="share69Actions">'+picture+'<button class="minor" type="button" onclick="share69Trip(&quot;'+id+'&quot;)">مشاركة النص والرابط فقط</button><button class="minor" type="button" onclick="share69Copy(&quot;'+id+'&quot;)">نسخ الكابشن والرابط</button><button class="minor" type="button" onclick="shareOffers([&quot;'+id+'&quot;])">شاركها مع حد بتحبه بالصورة</button>'+(src?'<a class="share69Download" href="'+esc(src)+'" '+(native?'':'download="برنامج-العمرة.jpg"')+'>'+(native?'فتح صورة الرحلة':'حفظ صورة الرحلة')+'</a>':'')+'</div>';
}
document.addEventListener('DOMContentLoaded',()=>{let p=document.getElementById('page');if(p){let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;share69Prepare()})}).observe(p,{childList:true});share69Prepare()}},{once:true});
