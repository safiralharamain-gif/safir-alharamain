/* Customer share only. Booking drafts and Safir's contact flow are unchanged. */
'use strict';
const share69Base='https://safiralharamain.com/umrah-catalogue/web-r1/';
const share69Months=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function share69Date(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(s||'')))return '';const a=s.split('-').map(Number);return a[2]+' '+(share69Months[a[1]-1]||'')+' '+a[0]}
function share69URL(o){return trip72Share(o)}
function share69Image(o){return share69IDS.has(o.id)&&(!window.SafirControl81||window.SafirControl81.allowImage(o))?'trip/'+encodeURIComponent(o.id)+'/program.jpg?v=r95':''}
function share69PhotoAvailable(o){return !!o&&(!!share69Image(o)||!!(window.SafirControl81?.fresh()&&window.SafirControl81.hasChanged(o)&&(!share69Native()||share69PhotoNative44())&&share69Failed!==share69Key(o)))}
function share69Caption(o){if(window.safirRevisionPending50?.())return '';
 if(!o||!activeBooking112(o.id)||!trip81CanAct(o.id))return '';
 const safe=s=>safePublicText100(String(s||'')),t=safe(o.title),hotel=safe(o.hotel),madina=safe(o.madina),title=isAslBrand105(o.company)&&o.installments===true?'عمرة بالتقسيط'+(hotel?' | '+hotel:''):/\d|[٠-٩]/.test(t)?'عمرة'+(hotel?' | '+hotel:''):t||'عمرة';
 const start=share69Date(o.start),end=share69Date(o.returnDate||o.end),period=start?start+(end?' إلى '+end:'')+(o.days?' | '+o.days+' يوم':''):safe(o.period);
 const selected=trip72State(o),n=trip72Price(o,selected.r),price=['• التسكين: '+rooms[selected.r]+' · '+trip81CountText(selected),n!==null?'• '+roomPriceLabel114(selected.r)+': '+priceDisplay106(o,selected.r):'• سعر التسكين غير معلن',...trip81CostLines(o,selected).map(v=>'• '+v)].filter(Boolean);if(selected.c||selected.i)price.push('• '+trip81AgeText(selected));if(selected.pay!=='ask')price.push('• السداد المطلوب: '+trip72Pays[selected.pay]);
 let result=['🕋 '+title,(isAslBrand105(o.company)?'✨ مع سفير الحرمين (التسويق والمتابعة)':'✨ مع '+safe(companyName(o))),''];
 if(companyVerified115(o.company,o.license))result.push('• تم التحقق من بيانات الترخيص رقم '+String(o.license)+'؛ لا يعني اعتماد الرحلة.','');
 if(period)result.push('📅 السفر: '+period);
 if(o.airport||o.flight)result.push('✈️ '+[o.airport==='غير مذكور بالإعلان'?'مطار السفر غير مذكور بالإعلان':o.airport?'من '+safe(o.airport):'',o.flight?safe(o.flight):''].filter(Boolean).join(' | '));
 result.push('');
 if(hotel)result.push('🏨 مكة: '+hotel);
 if(madina)result.push('🕌 المدينة: '+madina);
 result.push('','💰 '+(startPrice95(o)?'سعر الفرد المعلن يبدأ من:':'أسعار الفرد المعلنة:'),...price);
 const caution=priceCaution95(o);if(caution)result.push('⚠️ '+caution);
 else if(/(?:تذاكر?\s+الطيران|تذكرة\s+الطيران)/.test(String(o.included||'')))result.push('✈️ الطيران مشمول حسب الإعلان.');
 if(o.installments===true)result.push('💳 التقسيط متاح حسب الإعلان'+(o.plan?' · '+safe(o.plan):''));
 result.push('',(isAslBrand105(o.company)?'الشركة المنفذة تُؤكد قبل الحجز. ':'')+'السعر والتوفر النهائي حسب وقت الحجز.','');
 const link=share69URL(o);if(link)result.push('📲 شوف تفاصيل الرحلة وقارن واحجز من سفير الحرمين:',link);
 return result.join('\n').replace(/\n{3,}/g,'\n\n');
}
let share69File=null,share69FileID='',share69FileKey='',share69Pending='',share69Failed='',share69Blocked='',share69BlobURL='',share69AllRooms=false,share69Logo=null;
let share69NativeEncoded="";
function share69PhotoNative44(){return !!window.SafirNativePhoto44?.enabled;}
function share69Native(){return typeof SAFIR_LIVE42!=='undefined'&&SAFIR_LIVE42}
function share69Capable(){return !share69Native()&&typeof navigator.share==='function'&&typeof navigator.canShare==='function'&&typeof File==='function'}
function share69Key(o){return JSON.stringify([o.id,share69Caption(o)])}
function share69Ready(o){return !!(o&&share69File&&share69FileID===o.id&&share69FileKey===share69Key(o))}
function share69CanFile(o){try{return share69Capable()&&share69Ready(o)&&share69Blocked!==share69Key(o)&&navigator.canShare({files:[share69File]})}catch(_){return false}}
function share69Status(id,status){
 const o=activeBooking112(id),ready=share69Ready(o),all=ready&&share69AllRooms,cap=ready&&(share69CanFile(o)||share69PhotoNative44()&&!!share69NativeEncoded);
 if(status==='unsupported'&&window.SafirControl81?.hasChanged(o)&&trip81CanAct(id)&&!share69Image(o)){document.querySelectorAll('[data-share-photo69]').forEach(b=>{if(b.dataset.sharePhoto69===id){b.disabled=true;b.textContent='الصورة المحدثة غير متاحة'}});document.querySelectorAll('[data-share-status69]').forEach(n=>{if(n.dataset.shareStatus69===id)n.textContent='تعذر تجهيز صورة محدثة؛ استخدم مشاركة النص والرابط فقط.'});return}
 document.querySelectorAll('[data-share-photo69]').forEach(b=>{if(b.dataset.sharePhoto69!==id)return;b.disabled=status==='loading'||!trip81CanAct(id);const label=status==='loading'?'بنجهز الصورة…':status==='ready'&&cap?'شارك الصورة والكابشن':'احفظ الصورة وانسخ الكابشن';if(b.textContent!==label)b.textContent=label});
 document.querySelectorAll('[data-share-status69]').forEach(n=>{if(n.dataset.shareStatus69!==id)return;const label=!trip81CanAct(id)?'راجع بيانات المسافرين أولًا.':status==='loading'?'بنجهز صورة حسب اختيارك.':status==='ready'&&cap?(all?'الصورة تعرض كل أنواع الغرف، والكابشن فيه اختيارك.':'الصورة على اختيارك الحالي، والكابشن والرابط جاهزين.'):(share69Native()?'الصورة غير جاهزة للمشاركة؛ استخدم النص والرابط أو افتح العرض في متصفحك.':all?'الصورة تعرض كل الغرف؛ الكابشن فيه اختيارك. احفظها وانسخ الكابشن.':'احفظ الصورة وانسخ الكابشن، ثم أرفقها مع النص في واتساب.');if(n.textContent!==label)n.textContent=label});
 document.querySelectorAll('[data-share-menu69],.r27Share').forEach(d=>{if(status!=='loading'&&(!cap||status!=='ready')){const more=d.querySelector('.share69More');if(more)more.open=true}});
}
function share69Fetch(src){return fetch(src,{credentials:'same-origin',redirect:'error'}).then(r=>{if(!r.ok||!/^image\/jpeg(?:;|$)/i.test(r.headers.get('content-type')||''))throw Error('image');return r.blob()}).then(b=>{if(b.size<=0||b.size>300000)throw Error('size');return b})}
async function share69SelectedImage(o,selection){
 selection=trip81Norm(selection);const family=trip81Family(o,selection);const c=document.createElement('canvas');c.width=1200;const warnings=priceCaution95(o);const cautionLines=warnings?warnings.match(/[^.]+(?:\.|$)/g).map(x=>x.trim()).filter(Boolean):[];const occupancy=trip72Occupancy114(selection);if(occupancy)cautionLines.push(occupancy);c.height=630+Math.max(0,cautionLines.length-1)*34;const x=c.getContext('2d');if(!x||typeof c.toBlob!=='function')throw Error('canvas');
 try{await Promise.all([document.fonts?.load('bold 34px Shamel'),document.fonts?.load('30px Shamel')])}catch(_){}
 x.fillStyle='#fcfaf5';x.fillRect(0,0,1200,c.height);x.strokeStyle='#ba9959';x.lineWidth=4;x.strokeRect(25,25,1150,c.height-50);x.fillStyle='#292e33';x.fillRect(48,48,1104,116);
 function line(t,y,size=30,bold=false,color='#292e33',max=1034){t=String(t||'');x.direction='rtl';x.textAlign='right';x.textBaseline='middle';x.fillStyle=color;let n=size;do{x.font=(bold?'bold ':'')+n+'px Shamel, Arial, sans-serif';if(x.measureText(t).width<=max||n<=18)break;n--}while(true);x.fillText(t,1110,y,max)}
 line('سفير الحرمين | برامج العمرة',87,36,true,'#f2e4cb',830);line('اختيار المسافرين حسب السعر المعلن',135,24,false,'#ffffff',830);
 try{if(!share69Logo){const img=new Image;img.src='logowide.png';await img.decode();share69Logo=img}const img=share69Logo,k=Math.min(190/img.naturalWidth,90/img.naturalHeight);x.fillStyle='#fff';x.fillRect(60,60,212,92);x.drawImage(img,71,60+(92-img.naturalHeight*k)/2,img.naturalWidth*k,img.naturalHeight*k)}catch(_){}
 const safe=v=>safePublicText100(String(v||'')),hotel=safe(o.hotel),madina=safe(o.madina),brand=isAslBrand105(o.company),n=trip72Price(o,selection.r),date=share69Date(o.start)||safe(o.period);
 line(brand?'التسويق والمتابعة: سفير الحرمين':safe(companyName(o)),205,34,true);line([date,o.start&&o.days?o.days+' يوم':''].filter(Boolean).join(' | '),253,28);
 line('مكة: '+(hotel||'الفندق غير معلن'),301,30);line('المدينة: '+(madina||'الفندق غير معلن'),344,28);
 x.fillStyle='#eadcc0';x.fillRect(62,379,1075,111);
 if(selection.c||selection.i){
 line(trip81CountText(selection)+' | '+(n!==null?roomPriceLabel114(selection.r)+': '+priceDisplay106(o,selection.r):'سعر الفرد غير معلن'),401,25,true);
 line(['البالغون: '+(family.adult===null?'غير معلن':fmt(family.adult)),family.ck?'الأطفال: '+fmt(family.childTotal):'',family.ik?'الرضّع: '+fmt(family.infantTotal):''].filter(Boolean).join(' · '),435,24,true);
 line(family.total!==null?'إجمالي الخدمات المعلنة للأسرة: '+fmt(family.total):'إجمالي البالغين فقط؛ تكاليف صغار لم تُحتسب',470,25,true);
 }else{line(trip77Adults(selection.a)+' | '+(n!==null?roomPriceLabel114(selection.r)+': '+priceDisplay106(o,selection.r):'سعر الفرد غير معلن'),413,29,true);
 line(n!==null?(partialCost106(o)||family.variable?'إجمالي الخدمات المعلنة (قد يتغير): ':'إجمالي سعر البالغين المعلن: ')+fmt(n*selection.a):'اطلب سعر التسكين المطلوب',458,30,true)}
 const caution=cautionLines.length?cautionLines:[selection.pay==='installment'?'التقسيط مطلوب للاستفسار حسب المتاح':'السعر النهائي حسب تأكيد الشركة'];
 caution.forEach((t,j)=>line(t,518+j*34,23,true,'#87492f'));line('السعر والتوفر النهائي حسب وقت الحجز · سفير الحرمين',568+Math.max(0,caution.length-1)*34,24);
 return await new Promise((resolve,reject)=>c.toBlob(b=>b&&b.size>0&&b.size<=300000?resolve(b):reject(Error('encode')),'image/jpeg',0.90))
}
function share69Prepare(){
 if(typeof active==='undefined'||active!=='details')return;
 const o=activeBooking112(detail),src=o&&share69Image(o);if(!o||!share69PhotoAvailable(o)||!trip81CanAct(o.id))return;
 if(share69Native()&&!share69PhotoNative44()){share69Status(o.id,'native');return}
 const key=share69Key(o);if(share69Ready(o)){share69Status(o.id,'ready');return}
 if(share69Pending===key){share69Status(o.id,'loading');return}
 if(share69Failed===key){share69Status(o.id,'unsupported');return}
 share69Pending=key;share69Status(o.id,'loading');const sel={...trip72State(o)};
 Promise.resolve().then(()=>share69SelectedImage(o,sel)).then(b=>({b,all:false})).catch(()=>src?share69Fetch(src).then(b=>({b,all:true})):Promise.reject(Error("no verified static card"))).then(async({b,all})=>{
  const encoded=share69PhotoNative44()?await window.SafirNativePhoto44.encode(b):'';
  if(share69Pending!==key)return;const current=activeBooking112(o.id);if(!current||share69Key(current)!==key)return;
  if(share69BlobURL)URL.revokeObjectURL(share69BlobURL);share69File=new File([b],'برنامج-العمرة.jpg',{type:'image/jpeg'});share69BlobURL=URL.createObjectURL(share69File);share69FileID=o.id;share69FileKey=key;share69AllRooms=all;share69NativeEncoded=encoded;share69Status(o.id,'ready')
 }).catch(()=>{if(share69Pending===key){share69Failed=key;share69Status(o.id,'unsupported')}}).finally(()=>{if(share69Pending===key)share69Pending=''});
}
function share69Verified(o,reviewedCaption=null){const base=share69Caption(o),msg=reviewedCaption===null?base:String(reviewedCaption);return base&&msg&&msg.endsWith(base)&&msg.length<=base.length+250?msg:''}
function share69Report(id,msg,scope){const nodes=scope?[scope.querySelector('[data-share-status69]')]:[...document.querySelectorAll('[data-share-status69]')];nodes.filter(n=>n&&n.dataset.shareStatus69===id).forEach(n=>n.textContent=msg);notice(msg)}
function share69Download(id,scope=null){if(window.safirRevisionPending50?.())return false;
 const o=activeBooking112(id);if(!o||!trip81CanAct(id))return false;if(!share69Native()&&share69Pending===share69Key(o))return false;const src=share69Ready(o)&&share69BlobURL?share69BlobURL:share69Image(o);if(!src)return false;
 const all=!share69Ready(o)||share69AllRooms;if(share69Native()){share69Report(id,'افتح صورة الرحلة من زر فتح الصورة. التطبيق الحالي لا يضمن الحفظ المباشر.',scope);return false}
 const a=document.createElement('a');a.href=src;a.download=all?'برنامج-العمرة-كل-الغرف.jpg':'برنامج-العمرة-اختيارك.jpg';a.style.display='none';document.body.append(a);try{a.click();return {all}}catch(_){return false}finally{a.remove()}
}
function share69Save(id,scope=null){if(window.safirRevisionPending50?.())return false;const saved=share69Download(id,scope);if(saved)share69Report(id,saved.all?'بدأ طلب حفظ صورة كل الغرف.':'بدأ طلب حفظ صورة اختيارك.',scope);else if(!share69Native())share69Report(id,'تعذر بدء حفظ الصورة، جرّب مرة تانية.',scope);return !!saved}
function share69StillCurrent(o,msg,scope){const now=activeBooking112(o.id);return !!(now&&share69Verified(now,msg)&&(!scope||!scope.querySelector('pre')||scope.querySelector('pre').textContent===msg))}
function share69CopyStart(o,msg,scope){const key=share69Key(o);try{if(!navigator.clipboard?.writeText)throw Error('clipboard');return Promise.resolve(navigator.clipboard.writeText(msg)).then(()=>{const now=activeBooking112(o.id);return !!(now&&share69Key(now)===key&&(!scope||!scope.querySelector('pre')||scope.querySelector('pre').textContent===msg))},()=>false)}catch(_){return Promise.resolve(false)}}
function share69ManualText(msg,scope){const c=scope||document.querySelector('.share69Actions');if(!c)return;let t=c.querySelector('textarea[data-share-copy77]');if(!t){t=document.createElement('textarea');t.dataset.shareCopy77='1';t.readOnly=true;t.setAttribute('aria-label','الكابشن والرابط');c.append(t)}t.value=msg;t.focus();t.select()}
async function share69Manual(id,reviewedCaption=null,scope=null){if(window.safirRevisionPending50?.())return false;
 const o=activeBooking112(id);const msg=o&&share69Verified(o,reviewedCaption);if(!msg)return notice('العرض غير متاح حاليًا للمشاركة');
 // Both requests are initiated synchronously before any await, on the actual button click.
 const copied=share69CopyStart(o,msg,scope),saved=share69Download(id,scope);const ok=await copied;
 if(!share69StillCurrent(o,msg,scope)){share69Report(id,'الاختيار اتغير أثناء التجهيز؛ راجع الاختيار الحالي واضغط تاني. قد تكون الصورة أو النسخة السابقة اتجهزت.',scope);return false}
 if(!ok)share69ManualText(msg,scope);
 const text=[saved?(saved.all?'بدأ طلب حفظ صورة كل الغرف.':'بدأ طلب حفظ صورة اختيارك.'):window.SafirControl81?.hasChanged(o)&&!share69Image(o)?'الصورة المحدثة لم تتجهز؛ استخدم النص والرابط فقط.':share69Native()?'افتح الصورة من الرابط المخصص.':'تعذر بدء حفظ الصورة، جرّب زر حفظ الصورة منفصلًا.',ok?'تم نسخ الكابشن الحالي والرابط.':'النسخ الآلي لم يتأكد؛ حدد النص وانسخه أو جرّب مرة تانية.'].join(' ');
 share69Report(id,text,scope);return false
}
async function share69Photo(id,reviewedCaption=null,scope=null){if(window.safirRevisionPending50?.())return false;
 const o=activeBooking112(id),msg=o&&share69Verified(o,reviewedCaption);if(!msg)return notice('العرض غير متاح حاليًا للمشاركة');
 if(share69PhotoNative44()){if(share69Ready(o)&&share69NativeEncoded&&window.SafirNativePhoto44.launch([share69NativeEncoded],msg,()=>share69Ready(activeBooking112(id))&&share69StillCurrent(o,msg,scope)))return true;share69Report(id,'الصورة مش جاهزة أو الاختيار اتغير؛ استخدم مشاركة النص والرابط أو جرّب مرة تانية.',scope);return false}
 if(!share69CanFile(o))return share69Manual(id,reviewedCaption,scope);
 try{await navigator.share({text:msg,files:[share69File]});return true}catch(e){if(e.name!=='AbortError'){share69Blocked=share69Key(o);share69Status(id,'unsupported');share69Report(id,'المشاركة المباشرة لم تفتح. استخدم حفظ الصورة ونسخ الكابشن.',scope)}return false}
}
async function share69Copy(id,reviewedCaption=null,scope=null){if(window.safirRevisionPending50?.())return false;
 const o=activeBooking112(id),msg=o&&share69Verified(o,reviewedCaption);if(!msg)return notice('العرض غير متاح حاليًا للمشاركة');
 const ok=await share69CopyStart(o,msg,scope);if(!share69StillCurrent(o,msg,scope)){share69Report(id,'الاختيار اتغير أثناء النسخ؛ انسخ الكابشن الحالي من جديد.',scope);return false}if(ok)share69Report(id,'تم نسخ الكابشن الحالي والرابط',scope);else{share69ManualText(msg,scope);share69Report(id,'النسخ الآلي لم يتأكد؛ حدد النص وانسخه يدويًا.',scope)}return ok
}
function share69Trip(id){if(window.safirRevisionPending50?.())return false;const o=activeBooking112(id);if(!o)return notice('العرض غير متاح حاليًا للمشاركة');const msg=share69Caption(o);if(msg)return Device.share(msg)}
function share69Open(id){if(!activeBooking112(id))return notice('العرض غير متاح حاليًا للمشاركة');go('details',id);requestAnimationFrame(()=>{const area=document.querySelector('.share69Actions');if(active==='details'&&detail===id&&area){area.scrollIntoView({block:'center',behavior:'auto'});share69Prepare()}})}
function share69Actions(o){
 if(window.SafirControl81&&!window.SafirControl81.fresh())return '<p class="notice">'+esc(window.SafirControl81.staleNote())+'</p>';
 const src=share69Image(o),id=esc(o.id),native=share69Native(),ready=share69Ready(o),cap=share69CanFile(o)||share69PhotoNative44()&&ready&&!!share69NativeEncoded,key=share69Key(o),loading=share69PhotoAvailable(o)&&(!native||share69PhotoNative44())&&!ready&&share69Failed!==key,photoLabel=loading?'بنجهز الصورة…':cap?'شارك الصورة والكابشن':'احفظ الصورة وانسخ الكابشن';
 const picture=share69PhotoAvailable(o)?'<button class="full primary share69Btn" type="button" data-share-photo69="'+id+'" onclick="share69Photo(&quot;'+id+'&quot;)" '+(loading?'disabled':'')+'>'+photoLabel+'</button><small data-share-status69="'+id+'" role="status" aria-live="polite">'+(loading?'بنجهز صورة حسب اختيارك.':'الصورة والكابشن حسب اختيارك الحالي.')+'</small>':'';
 return '<div class="share69Actions" data-share-menu69>'+picture+'<button class="minor" type="button" onclick="shareOffers([&quot;'+id+'&quot;])">شاركها مع حد بتحبه بالصورة</button><details class="share69More" '+(!cap&&!loading?'open':'')+'><summary>خيارات المشاركة</summary><div class="actions"><button class="minor" type="button" onclick="share69Trip(&quot;'+id+'&quot;)">مشاركة النص والرابط فقط</button><button class="minor" type="button" onclick="share69Copy(&quot;'+id+'&quot;)">نسخ الكابشن والرابط</button>'+(share69PhotoAvailable(o)?(native?'<a class="share69Download" href="'+esc(src)+'">فتح صورة كل الغرف</a>':'<button class="minor" type="button" onclick="share69Save(&quot;'+id+'&quot;)">حفظ صورة الرحلة</button>'):'')+'</div></details></div>';
}
document.addEventListener('DOMContentLoaded',()=>{let p=document.getElementById('page');if(p){let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;share69Prepare()})}).observe(p,{childList:true});share69Prepare()}},{once:true});

/* Protect stale direct static-image links during preserved share dialogue. */
document.addEventListener('click',e=>{const c=window.SafirControl81,a=e.target?.closest?.('a[href]');if(!c||!a)return;try{const u=new URL(a.getAttribute('href'),location.href),parts=u.pathname.split('/'),card=parts.at(-1)==='program.jpg',ref=u.pathname.includes('/umrah-reference/');if(!card&&!ref)return;const id=card?decodeURIComponent(parts.at(-2)):u.searchParams.get('id'),o=id?activeBooking112(id):null;if(!c.fresh()||id&&(!o||!trip81CanAct(id)||!c.allowImage(o))){e.preventDefault();e.stopImmediatePropagation();notice(c.staleNote()||'راجع السعر الحالي قبل مشاركة الصورة.')}}catch(_){}},true);
