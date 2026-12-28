/* Customer share only. Booking drafts and Safir's contact flow are unchanged. */
'use strict';
const share69Base='https://safiralharamain.com/umrah-catalogue/web-r1/';
const share69Months=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function share69Date(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(s||'')))return '';const a=s.split('-').map(Number);return a[2]+' '+(share69Months[a[1]-1]||'')+' '+a[0]}
function share69URL(o){return trip72Share(o)}
function share69Image(o){return share69IDS.has(o.id)?'trip/'+encodeURIComponent(o.id)+'/program.jpg?v=r71':''}
function share69Caption(o){
 if(!o||!activeBooking112(o.id))return '';
 const safe=s=>safePublicText100(String(s||'')),t=safe(o.title),hotel=safe(o.hotel),madina=safe(o.madina),title=/\d|[٠-٩]/.test(t)?'عمرة'+(hotel?' | '+hotel:''):t||'عمرة';
 const start=share69Date(o.start),end=share69Date(o.returnDate||o.end),period=start?start+(end?' إلى '+end:'')+(o.days?' | '+o.days+' يوم':''):safe(o.period);
 const selected=trip72State(o),n=trip72Price(o,selected.r),price=['• التسكين: '+rooms[selected.r]+' · '+selected.a+' بالغ',n!==null?'• سعر الفرد '+fmt(n):'• سعر التسكين غير معلن',n!==null?'• '+(partialCost106(o)?'إجمالي البنود المعلنة فقط: ':'إجمالي البالغين المعلن: ')+fmt(n*selected.a):''].filter(Boolean);if(selected.pay!=='ask')price.push('• السداد المطلوب: '+trip72Pays[selected.pay]);
 let result=['🕋 '+title,(isAslBrand105(o.company)?'✨ التسويق والمتابعة: أصل المقام – سفير الحرمين · الشركة السياحية المنفذة لم يُذكر اسمها':'✨ مع '+safe(companyName(o))),''];
 if(period)result.push('📅 السفر: '+period);
 if(o.airport||o.flight)result.push('✈️ '+[o.airport==='غير مذكور بالإعلان'?'مطار السفر غير مذكور بالإعلان':o.airport?'من '+safe(o.airport):'',o.flight?safe(o.flight):''].filter(Boolean).join(' | '));
 result.push('');
 if(hotel)result.push('🏨 مكة: '+hotel);
 if(madina)result.push('🕌 المدينة: '+madina);
 result.push('','💰 '+(o.estimateOnly106?'سعر الفرد المعلن يبدأ من:':'أسعار الفرد المعلنة:'),...price);
 if(Number.isFinite(o.airfareBasisEGP)&&o.airfareBasisEGP>0)result.push('✈️ تذكرة الطيران محسوبة على '+fmt(o.airfareBasisEGP)+'؛ فرق السعر حسب التأكيد.');
 else if(partialFlight105(o))result.push('⚠️ السعر لا يشمل تذكرة الطيران.');
 else if(o.airfareUnknown108||o.estimateOnly106)result.push('⚠️ شمول تذكرة الطيران غير مؤكد.');
 else if(/(?:تذاكر?\s+الطيران|تذكرة\s+الطيران)/.test(String(o.included||'')))result.push('✈️ الطيران مشمول حسب الإعلان.');
 if(o.installments===true)result.push('💳 التقسيط متاح حسب الإعلان'+(o.plan?' · '+safe(o.plan):''));
 result.push('','السعر والتوفر النهائي حسب وقت الحجز.','');
 const link=share69URL(o);if(link)result.push('📲 شوف تفاصيل الرحلة وقارن واحجز من سفير الحرمين:',link);
 return result.join('\n').replace(/\n{3,}/g,'\n\n');
}
let share69File=null,share69FileID='',share69Pending='';
function share69Prepare(){
 if(typeof active==='undefined'||active!=='details')return;
 const o=activeBooking112(detail),src=o&&share69Image(o);
 if(!o||!src||share69Pending===o.id||share69FileID===o.id||typeof navigator.canShare!=='function'||typeof File!=='function'||(typeof SAFIR_LIVE42!=='undefined'&&SAFIR_LIVE42))return;
 share69Pending=o.id;
 fetch(src,{credentials:'same-origin',redirect:'error'}).then(r=>{if(!r.ok||!/^image\/jpeg(?:;|$)/i.test(r.headers.get('content-type')||''))throw Error('image');return r.blob()}).then(b=>{if(b.size<=0||b.size>300000)throw Error('size');share69File=new File([b],'برنامج-العمرة.jpg',{type:'image/jpeg'});share69FileID=o.id}).catch(()=>{}).finally(()=>{if(share69Pending===o.id)share69Pending=''});
}
async function share69Trip(id){
 const o=activeBooking112(id);if(!o)return notice('العرض غير متاح حاليًا للمشاركة');
 const msg=share69Caption(o);if(!msg)return;
 if(!(typeof SAFIR_LIVE42!=='undefined'&&SAFIR_LIVE42)&&share69FileID===id&&share69File&&navigator.share&&navigator.canShare?.({files:[share69File]})){
  try{await navigator.share({title:'برنامج العمرة | سفير الحرمين',text:msg,files:[share69File]});return}catch(e){if(e.name==='AbortError')return}
 }
 return Device.share(msg);
}
function share69Actions(o){
 const src=share69Image(o);
 return '<div class="share69Actions"><button class="full minor share69Btn" type="button" onclick="share69Trip(&quot;'+esc(o.id)+'&quot;)">↗ مشاركة الرحلة</button><button class="minor" type="button" onclick="shareOffers([&quot;'+esc(o.id)+'&quot;])">شاركها مع حد بتحبه</button>'+(src?'<a class="share69Download" href="'+esc(src)+'" download="برنامج-العمرة.jpg">حفظ صورة الرحلة</a>':'')+'</div>';
}
document.addEventListener('DOMContentLoaded',()=>{let p=document.getElementById('page');if(p){let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;share69Prepare()})}).observe(p,{childList:true});share69Prepare()}},{once:true});
