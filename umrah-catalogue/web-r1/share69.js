async function safirOwnerPortrait220(){const i=new Image;i.src='/umrah-catalogue/web-r1/media/ahmed-ihram-original.webp';await Promise.race([i.decode(),new Promise((_,r)=>setTimeout(()=>r(Error('portrait')),3500))]);if(i.naturalWidth!==272||i.naturalHeight!==270)throw Error('portrait');return i}
function safirPaintPortrait220(ctx,img,x,y,size,frame='#c2a46c'){ctx.save();ctx.fillStyle=frame;ctx.fillRect(x-4,y-4,size+8,size+8);ctx.fillStyle='#fffdfa';ctx.fillRect(x,y,size,size);const k=Math.min(size/img.naturalWidth,size/img.naturalHeight);ctx.drawImage(img,x+(size-img.naturalWidth*k)/2,y+(size-img.naturalHeight*k)/2,img.naturalWidth*k,img.naturalHeight*k);ctx.restore()}
/* Customer share only. Booking drafts and Safir's contact flow are unchanged. */
'use strict';
const share69Base='https://safiralharamain.com/umrah-catalogue/web-r1/';
const share69Months=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
// Public export formatting only; never changes the offer, calculation, or detailed warning.
function publicShareKnown203(v){const t=safePublicText100(String(v||'')).trim();return t&&!/^(?:[-—–]+|غير\s|غيرمعلن|لم\s|يحتاج\s|تحتاج\s|مطلوب تأكيد|السعر عند الطلب|حسب التأكيد|الشركة والمطار غير)/.test(t)&&!/(?:غير (?:مؤكد|مذكور|محدد|معلن)|يحتاج(?:ان)? تأكيد|تحتاج تأكيد|لم يُعلن|لم يعلن|لم يُذكر|لم يذكر)/.test(t)?t:''}
function publicSharePriceHint203(o){const r=fareRisk95(o),out=[];if(partialFlight105(o))out.push('الطيران غير مشمول');else if(r.air)out.push(r.basis?'التذكرة تقديرية '+fmt(r.basis):'التذكرة تقديرية');if(r.fx)out.push('سعر الصرف متغير');if(r.fees)out.push('رسوم محتملة');if(r.air||r.fx||r.fees)out.push('السعر متغير');if(!fixedPublishedFare119(o)&&!out.length)out.push('السعر للخدمات المعلنة');return out.join(' · ')}
function share69Date(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(s||'')))return '';const dt=Date.parse(s+'T00:00:00Z');if(!Number.isFinite(dt)||new Date(dt).toISOString().slice(0,10)!==s)return '';const a=s.split('-').map(Number);return a[2]+' '+share69Months[a[1]-1]+' '+a[0]}
function share69Return276(o){const d=DurationPrice119.dates(o);return d.end?(d.source==='period'?'العودة حسب الإعلان: ':'العودة: ')+share69Date(d.end):''}
function travelDate116(o){const d=DurationPrice119.dates(o),start=share69Date(d.start),end=share69Return276(o),period=safePublicText100(String(o?.period||'')).trim();return start?'موعد السفر: '+start+(end?' · '+end:''):period&&!/^(?:غير (?:مذكور|محدد|معلن)|الموعد غير|[-—]+$)/.test(period)?'موعد السفر حسب الإعلان: '+period:'موعد السفر غير معلن'}
function share69URL(o){return trip72Share(o)}
function share69Image(o){return share69IDS.has(o.id)&&(!window.SafirControl81||window.SafirControl81.allowImage(o))?'trip/'+encodeURIComponent(o.id)+'/program.jpg?v=r95':''}
function share69PhotoAvailable(o){return !!o&&!!activeBooking112(o.id)&&trip81CanAct(o.id)}
function share69Caption(o){if(window.safirRevisionPending50?.())return '';
 if(window.SafirProgramShare129){try{if(!o||!activeBooking112(o.id)||!trip81CanAct(o.id))return '';return window.SafirProgramShare129.model(o,trip72State(o),'selection').caption}catch(_){return ''}}
 if(!o||!activeBooking112(o.id)||!trip81CanAct(o.id))return '';
 const safe=s=>safePublicText100(String(s||'')),t=safe(o.title),hotel=safe(o.hotel),madina=safe(o.madina),title=isAslBrand105(o.company)&&o.installments===true?'عمرة بالتقسيط'+(hotel?' | '+hotel:''):/\d|[٠-٩]/.test(t)?'عمرة'+(hotel?' | '+hotel:''):t||'عمرة';
 const start=share69Date(o.start),end=share69Date(o.returnDate||o.end),period=start?start+(end?' إلى '+end:'')+(o.days?' | '+daysLabel122(o.days):''):safe(o.period);
 const selected=trip72State(o),n=trip72Price(o,selected.r),price=['• التسكين: '+rooms[selected.r]+' · '+trip81CountText(selected),n!==null?'• '+roomPriceLabel114(selected.r)+': '+priceDisplay106(o,selected.r):'• سعر التسكين غير معلن',...trip81CostLines(o,selected).map(v=>'• '+v)].filter(Boolean);if(selected.c||selected.i)price.push('• '+trip81AgeText(selected));if(selected.pay!=='ask')price.push('• السداد المطلوب: '+trip72Pays[selected.pay]);
 let result=['📅 '+travelDate116(o)+(o.days?' · '+daysLabel122(o.days):''),'🕋 '+(window.SafirMarketingName338?.label(o,title)||title),(isAslBrand105(o.company)?'✨ مع سفير الحرمين (التسويق والمتابعة)':'✨ مع '+safe(companyName(o))),''];
 if(companyVerified115(o.company,o.license))result.push('• تم التحقق من بيانات الترخيص رقم '+String(o.license)+'؛ لا يعني اعتماد الرحلة.','');

 if(o.airport||o.flight)result.push('✈️ '+[o.airport==='غير مذكور بالإعلان'?'مطار السفر غير مذكور بالإعلان':o.airport?'من '+safe(o.airport):'',o.flight?safe(o.flight):''].filter(Boolean).join(' | '));
 result.push('');
 if(hotel)result.push('🏨 مكة: '+hotel);
 if(madina)result.push('🕌 المدينة: '+madina);
 result.push('','💰 '+(startPrice95(o)?'سعر الفرد المعلن يبدأ من:':'أسعار الفرد المعلنة:'),...price);
 const caution=priceCaution95(o);if(caution)result.push('⚠️ '+caution);
 else if(/(?:تذاكر?\s+الطيران|تذكرة\s+الطيران)/.test(String(o.included||'')))result.push('✈️ الطيران مشمول حسب الإعلان.');
 if(o.installments===true)result.push('💳 التقسيط متاح حسب الإعلان'+(o.plan?' · '+safe(o.plan):''));
 result.push('',(isAslBrand105(o.company)?'الشركة المنفذة تُؤكد قبل الحجز. ':'')+'السعر والتوفر النهائي حسب وقت الحجز.','');
 const link=share69URL(o);if(link)result.push((window.SafirBusinessContacts168?.list||[]).map(c=>c.phone).reduce((a,n,i)=>(a+(i===0?'':i===4?'\n':'  |  ')+n),''),'','📲 شوف تفاصيل الرحلة وقارن واحجز من سفير الحرمين:',link);
 return result.join('\n').replace(/\n{3,}/g,'\n\n');
}
let share69File=null,share69FileID='',share69FileKey='',share69Pending='',share69Failed='',share69Blocked='',share69BlobURL='',share69AllRooms=false,share69Logo=null;
let share69NativeEncoded="";
function share69PhotoNative44(){return !!window.SafirNativePhoto44?.enabled;}
function share69Native(){return typeof SAFIR_LIVE42!=='undefined'&&SAFIR_LIVE42}
// Windows/macOS/Linux browser Web Share can expose only the OS picker, without WhatsApp or caption.
// Keep mobile Web Share and the audited native bridge; desktop deliberately uses an explicit image-first flow.
function share69Desktop(){const ua=String(navigator.userAgent||'');return !share69Native()&&navigator.userAgentData?.mobile!==true&&!/(Android|iPhone|iPad|iPod|IEMobile|Windows Phone|Mobile)/i.test(ua)&&!(/Macintosh/i.test(ua)&&navigator.maxTouchPoints>1)}
function share69Capable(){return !share69Native()&&!share69Desktop()&&typeof navigator.share==='function'&&typeof navigator.canShare==='function'&&typeof File==='function'}
function share69Key(o){return JSON.stringify([o.id,share69Caption(o)])}
function share69Ready(o){return !!(o&&share69File&&share69FileID===o.id&&share69FileKey===share69Key(o))}
function share69CanFile(o){try{return share69Capable()&&share69Ready(o)&&share69Blocked!==share69Key(o)&&navigator.canShare({files:[share69File]})}catch(_){return false}}
let share69LoadJob251=null,share69Intent251=0;
function share69LoadModule251(){
 const ready=()=>window.SafirProgramShare129&&typeof window.SafirProgramShare129.open==='function'&&typeof window.SafirProgramShare129.render==='function';
 if(ready())return Promise.resolve(window.SafirProgramShare129);
 if(share69LoadJob251)return share69LoadJob251;
 share69LoadJob251=new Promise((resolve,reject)=>{
  const script=document.createElement('script');let done=false;
  const finish=(ok)=>{if(done)return;done=true;clearTimeout(timer);script.onload=script.onerror=null;if(ok&&ready())resolve(window.SafirProgramShare129);else{script.remove();reject(Error('share module unavailable'))}};
  const timer=setTimeout(()=>finish(false),8000);
  script.src='/umrah-catalogue/web-r1/program-share129.js?site=phrase361-53b4c3f4b0dd';script.async=true;script.onload=()=>finish(true);script.onerror=()=>finish(false);document.head.append(script)
 }).finally(()=>{share69LoadJob251=null});
 return share69LoadJob251
}
function share69Status(id,status){
 const ok=trip81CanAct(id),text=!ok?'راجع بيانات المسافرين الأول.':status==='unsupported'?'الصورة متجهزتش، اضغط مشاركة وجرّب تاني.':status==='loading'?'بنجهّز الصورة حسب اختيارك.':'الصورة والكابشن حسب اختيارك الحالي.';
 document.querySelectorAll('[data-share-photo69]').forEach(b=>{if(b.dataset.sharePhoto69!==id)return;if(b.disabled===ok)b.disabled=!ok;if(b.textContent!=='شارك الصورة والكابشن')b.textContent='شارك الصورة والكابشن'});
 document.querySelectorAll('[data-share-status69]').forEach(n=>{if(n.dataset.shareStatus69===id&&n.textContent!==text)n.textContent=text})
}
function share69Fetch(src){return fetch(src,{credentials:'same-origin',redirect:'error'}).then(r=>{if(!r.ok||!/^image\/jpeg(?:;|$)/i.test(r.headers.get('content-type')||''))throw Error('image');return r.blob()}).then(b=>{if(b.size<=0||b.size>300000)throw Error('size');return b})}
async function share69SelectedImage(o,selection){if(!window.SafirProgramShare129)throw Error('QR generator unavailable');return window.SafirProgramShare129.render(o,selection,'selection','info')}
function share69Prepare(explicit=false){
 if(typeof active==='undefined'||active!=='details')return;
 const o=activeBooking112(detail),src=o&&share69Image(o);if(!o||!share69PhotoAvailable(o)||!trip81CanAct(o.id))return;
 // Price changes and DOM updates may refresh the label, never load or render artwork.
 if(!explicit||!window.SafirProgramShare129)return;
 const key=share69Key(o);if(share69Ready(o)){share69Status(o.id,'ready');return}
 if(share69Pending===key){share69Status(o.id,'loading');return}
 if(share69Failed===key){share69Status(o.id,'unsupported');return}
 share69Pending=key;share69Status(o.id,'loading');const sel={...trip72State(o)};
 Promise.resolve().then(()=>share69SelectedImage(o,sel)).then(b=>({b,all:false})).then(async({b,all})=>{
  let encoded='';if(share69PhotoNative44())try{encoded=await window.SafirNativePhoto44.encode(b)}catch(_){}
  if(share69Pending!==key)return;const current=activeBooking112(o.id);if(!current||share69Key(current)!==key)return;
  if(share69BlobURL)URL.revokeObjectURL(share69BlobURL);share69File=new File([b],'برنامج-العمرة.jpg',{type:'image/jpeg'});share69BlobURL=URL.createObjectURL(share69File);share69FileID=o.id;share69FileKey=key;share69AllRooms=all;share69NativeEncoded=encoded;share69Status(o.id,'ready')
 }).catch(()=>{if(share69Pending===key){share69Failed=key;share69Status(o.id,'unsupported')}}).finally(()=>{if(share69Pending===key)share69Pending=''});
}
function share69Verified(o,reviewedCaption=null){const base=share69Caption(o),msg=reviewedCaption===null?base:String(reviewedCaption);return base&&msg&&msg.endsWith(base)&&msg.length<=base.length+250?msg:''}
function share69Report(id,msg,scope){const nodes=scope?[scope.querySelector('[data-share-status69]')]:[...document.querySelectorAll('[data-share-status69]')];nodes.filter(n=>n&&n.dataset.shareStatus69===id).forEach(n=>n.textContent=msg);notice(msg)}
function share69Download(id,scope=null){if(window.safirRevisionPending50?.())return false;
 const o=activeBooking112(id);if(!o||!trip81CanAct(id))return false;if(!share69Native()&&share69Pending===share69Key(o))return false;const src=share69Ready(o)&&share69BlobURL?share69BlobURL:'';if(!src)return false;
 const all=!share69Ready(o)||share69AllRooms;if(share69Native()){share69Report(id,'افتح صورة الرحلة من زر فتح الصورة. التطبيق الحالي لا يضمن الحفظ المباشر.',scope);return false}
 const a=document.createElement('a');a.href=src;a.download=all?'برنامج-العمرة-كل-الغرف.jpg':'برنامج-العمرة-اختيارك.jpg';a.style.display='none';document.body.append(a);try{a.click();return {all}}catch(_){return false}finally{a.remove()}
}
function share69Save(id,scope=null){return share69Photo(id,null,scope)}
function share69StillCurrent(o,msg,scope){const now=activeBooking112(o.id);return !!(now&&share69Verified(now,msg)&&(!scope||!scope.querySelector('pre')||scope.querySelector('pre').textContent===msg))}
function share69CopyStart(o,msg,scope){const key=share69Key(o);try{if(!navigator.clipboard?.writeText)throw Error('clipboard');return Promise.resolve(navigator.clipboard.writeText(msg)).then(()=>{const now=activeBooking112(o.id);return !!(now&&share69Key(now)===key&&(!scope||!scope.querySelector('pre')||scope.querySelector('pre').textContent===msg))},()=>false)}catch(_){return Promise.resolve(false)}}
function share69ManualText(msg,scope){const c=scope||document.querySelector('.share69Actions');if(!c)return;let t=c.querySelector('textarea[data-share-copy77]');if(!t){t=document.createElement('textarea');t.dataset.shareCopy77='1';t.readOnly=true;t.setAttribute('aria-label','الكابشن والرابط');c.append(t)}t.value=msg;t.focus();t.select()}
async function share69Manual(id,reviewedCaption=null,scope=null){return share69Photo(id,reviewedCaption,scope)}
async function share69Photo(id,reviewedCaption=null,scope=null){
 if(window.safirRevisionPending50?.())return false;const o=activeBooking112(id);if(!o||!trip81CanAct(id))return notice('العرض مش متاح دلوقتي للمشاركة.');
 const intent=++share69Intent251,selection=trip81Norm(trip72State(o)),before=JSON.stringify([snapshot115(o),selection]);share69Status(id,'loading');
 let module;try{module=await share69LoadModule251()}catch(_){if(intent===share69Intent251){share69Status(id,'unsupported');notice('معرفناش نجهّز المشاركة. جرّب تاني.');}return false}
 if(intent!==share69Intent251)return false;const now=activeBooking112(id);
 if(active!=='details'||detail!==id||!now||!trip81CanAct(id)||window.safirRevisionPending50?.()||JSON.stringify([snapshot115(now),trip81Norm(trip72State(now))])!==before){share69Status(id,'idle');return notice('اختياراتك اتغيّرت. افتح المشاركة للرحلة الحالية تاني.')}
 share69Status(id,'idle');module.open(now,selection);return false
}
async function share69Copy(id,reviewedCaption=null,scope=null){if(window.safirRevisionPending50?.())return false;
 const o=activeBooking112(id),msg=o&&share69Verified(o,reviewedCaption);if(!msg)return notice('العرض غير متاح حاليًا للمشاركة');
 const ok=await share69CopyStart(o,msg,scope);if(!share69StillCurrent(o,msg,scope)){share69Report(id,'الاختيار اتغير أثناء النسخ؛ انسخ الكابشن الحالي من جديد.',scope);return false}if(ok)share69Report(id,'تم نسخ الكابشن الحالي والرابط',scope);else{share69ManualText(msg,scope);share69Report(id,'النسخ الآلي لم يتأكد؛ حدد النص وانسخه يدويًا.',scope)}return ok
}
function share69Trip(id){if(!activeBooking112(id))return notice('العرض غير متاح حاليًا للمشاركة');if(active!=='details'||detail!==id)go('details',id);return share69Photo(id)}
function share69Open(id){return share69Trip(id)}
function share69Actions(o){
 if(window.SafirControl81&&!window.SafirControl81.fresh())return '<p class="notice">'+esc(window.SafirControl81.staleNote())+'</p>';
 const id=esc(o.id);return '<div class="share69Actions" data-share-menu69><button class="full primary share69Btn" type="button" data-share-photo69="'+id+'" onclick="share69Photo(&quot;'+id+'&quot;)">شارك الصورة والكابشن</button><small data-share-status69="'+id+'" role="status" aria-live="polite">الصورة والكابشن حسب اختيارك الحالي.</small></div>'
}
document.addEventListener('DOMContentLoaded',()=>{let p=document.getElementById('page');if(p){let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;share69Prepare()})}).observe(p,{childList:true});share69Prepare()}},{once:true});

/* Protect stale direct static-image links during preserved share dialogue. */
document.addEventListener('click',e=>{const c=window.SafirControl81,a=e.target?.closest?.('a[href]');if(!c||!a)return;try{const u=new URL(a.getAttribute('href'),location.href),parts=u.pathname.split('/'),card=parts.at(-1)==='program.jpg',ref=u.pathname.includes('/umrah-reference/');if(!card&&!ref)return;const id=card?decodeURIComponent(parts.at(-2)):u.searchParams.get('id'),o=id?activeBooking112(id):null;if(!c.fresh()||id&&(!o||!trip81CanAct(id)||!c.allowImage(o))){e.preventDefault();e.stopImmediatePropagation();notice(c.staleNote()||'راجع السعر الحالي قبل مشاركة الصورة.')}}catch(_){}},true);

/* R116: image-first sharing. No Device.share(text) fallback, no external upload. */
const photoShare116=(()=>{
 let dialog=null,serial=0,urls=[];
 const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
 function close(){serial++;urls.forEach(x=>URL.revokeObjectURL(x));urls=[];if(dialog){const d=dialog;dialog=null;try{d.close()}catch(_){}d.remove()}}
 function can(files){try{return !share69Native()&&!share69Desktop()&&typeof navigator.share==='function'&&typeof navigator.canShare==='function'&&navigator.canShare({files})}catch(_){return false}}
 function startDownloads(files){let requests=0;for(const f of files){const a=make('a');a.href=URL.createObjectURL(f);a.download=f.name||'Safir.jpg';a.style.display='none';document.body.append(a);try{a.click();requests++}catch(_){}finally{setTimeout(()=>URL.revokeObjectURL(a.href),120000);a.remove()}}return requests}
 function manualText(text,scope){let t=scope.querySelector('textarea[data-photo-copy116]');if(!t){t=make('textarea');t.dataset.photoCopy116='1';t.readOnly=true;t.rows=4;t.setAttribute('aria-label','الكابشن والرابط');scope.append(t)}t.value=text;t.focus();t.select()}
 // Desktop has no API to check which OS share targets are installed. Never invoke its generic picker.
 // Image clipboard is separate from text clipboard: paste the image into WhatsApp, then copy/paste the caption.
 function clearDesktop(scope){scope.querySelector('[data-photo-desktop150]')?.remove()}
 function desktopOptions(files,text,still,scope,status,openWA=true){
  if(!share69Desktop()||!files.length||!still())return;
  clearDesktop(scope);const panel=make('section',null,'compare71Actions');panel.dataset.photoDesktop150='1';panel.setAttribute('aria-label','إرسال الصورة والكابشن من الكمبيوتر');
  const instructions=make('p','من واتساب ويب: اختار المحادثة، أرفق الصورة المحفوظة (أو الصقها بـ Ctrl+V)، والصق الكابشن في خانة الوصف قبل الإرسال. الصورة لا تُرفق تلقائيًا.');panel.append(instructions);
  const current=()=>panel.isConnected&&still()&&!window.safirRevisionPending50?.();
  const check=()=>{if(current())return true;status.textContent='الاختيار اتغير؛ افتح المشاركة من جديد.';return false};
  const makeButton=(label,fn)=>{const el=make('button',label,'minor full');el.type='button';el.onclick=fn;panel.append(el);return el};
  makeButton('انسخ الكابشن والرابط كاملًا',async()=>{if(!check())return;try{if(!navigator.clipboard?.writeText)throw Error('clipboard');await navigator.clipboard.writeText(text);if(current())status.textContent='الكابشن والرابط في الحافظة. الصقهما في وصف الصورة قبل الإرسال.'}catch(_){if(current()){manualText(text,panel);status.textContent='انسخ النص المحدد يدويًا ثم الصقه في وصف الصورة.'}}});
  const imageClipboard=typeof ClipboardItem==='function'&&typeof createImageBitmap==='function'&&typeof navigator.clipboard?.write==='function'&&(typeof ClipboardItem.supports!=='function'||ClipboardItem.supports('image/png'));
  if(imageClipboard)files.forEach((file,i)=>makeButton(files.length===1?'انسخ الصورة للصقها في واتساب':'انسخ الصورة '+(i+1)+' للصقها في واتساب',async()=>{if(!check())return;try{
   const png=(async()=>{if(file.type==='image/png')return file;const bm=await createImageBitmap(file);try{if(!current())throw Error('stale');const c=document.createElement('canvas');c.width=bm.width;c.height=bm.height;const g=c.getContext('2d');if(!g)throw Error('canvas');g.drawImage(bm,0,0);return await new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error('png')),'image/png'))}finally{bm.close()}})();png.catch(()=>{});
   await navigator.clipboard.write([new ClipboardItem({'image/png':png})]);if(current())status.textContent='الصورة في الحافظة. الصقها في واتساب أولًا، وبعدها استخدم زر نسخ الكابشن والرابط. لم تُرسل رسالة.';
  }catch(_){if(current())status.textContent='المتصفح لم يسمح بنسخ الصورة. استخدم الصورة المحفوظة وأرفقها في واتساب.'}}));
  if(openWA){const wa=make('a','افتح واتساب ويب لإرفاق الصورة','primary full');wa.href='https://web.whatsapp.com/';wa.target='_blank';wa.rel='noopener noreferrer';wa.addEventListener('click',e=>{if(!check())e.preventDefault()});panel.append(wa)}
  scope.append(panel);return panel;
 }
 async function fallback(files,text,still,scope,status){if(!files.length||!still())return false;const copy=(()=>{try{return navigator.clipboard?.writeText?Promise.resolve(navigator.clipboard.writeText(text)).then(()=>true,()=>false):Promise.resolve(false)}catch(_){return Promise.resolve(false)}})();const n=startDownloads(files),copied=await copy;if(!still()){status.textContent='الاختيار اتغير أثناء الحفظ. تجاهل النسخة القديمة وشارك الاختيار الحالي.';return false}if(!copied)manualText(text,scope);if(share69Desktop())desktopOptions(files,text,still,scope,status);status.textContent=(n?'بدأ طلب حفظ '+(n===1?'الصورة':'الصور')+'. ':'تعذر بدء حفظ الصورة. اضغط على الصورة المعروضة لحفظها. ')+(copied?'تم نسخ الكابشن والرابط. ':'حدد الكابشن وانسخه يدويًا. ')+'أرفق الصورة بنفسك مع الكابشن؛ لم يُرسل شيء تلقائيًا.'+(share69Native()?' لو الحفظ لم يعمل في التطبيق، افتح الرابط في Chrome أو احفظ الصورة المعروضة.':'');return false}
 async function deliver(files,text,still,scope,status,encoded=[],shareTitle=''){if(!files.length||!still()||window.safirRevisionPending50?.()){status.textContent='الاختيار اتغير أو الصورة مش جاهزة. راجع الاختيار الحالي.';return false}if(share69PhotoNative44()){const bridge=window.SafirNativePhoto44;if(bridge.pending?.()){status.textContent='لحظة… بنجهز نافذة مشاركة أندرويد.';return false}if(encoded.length===files.length&&bridge.launch(encoded,text,still,ok=>{if(still())status.textContent=ok?'تم تجهيز الصورة والكابشن لنافذة المشاركة؛ اختار التطبيق. لم يُرسل شيء تلقائيًا.':'تعذر تجهيز نافذة المشاركة. جرّب تاني أو احفظ الصورة وانسخ النص.'})){status.textContent='بنجهز نافذة مشاركة أندرويد…';return false}}if(can(files)){try{await navigator.share({title:shareTitle||String(scope?.querySelector('h2')?.textContent||'سفير الحرمين').trim(),text,files});return true}catch(e){if(e.name==='AbortError'){status.textContent='المشاركة اتلغت. لم يتم الإرسال.';return false}status.textContent='المشاركة المباشرة للصور لم تكتمل. احفظ الصورة والكابشن من الزر أدناه.';return fallback(files,text,still,scope,status)}}return fallback(files,text,still,scope,status)}
 function balancedWords(ctx,text,max){const units=String(text||'').trim().replace(/(\d[\d,٬.]*)(?=\s+(?:جنيه|ج(?:\s|$)|يومًا|أيام|ليالٍ|ليلة))/g,'$1').split(/\s+/).filter(Boolean),out=[];let line='';for(let i=0;i<units.length;i++){let w=units[i];if(/^\d[\d,٬.]*$/.test(w)&&/^(?:جنيه|ج|يومًا|أيام|ليالٍ|ليلة)$/.test(units[i+1]||''))w+=' '+units[++i];const next=line?line+' '+w:w;if(ctx.measureText(next).width<=max){line=next;continue}if(line){out.push(line);line=''}if(ctx.measureText(w).width<=max){line=w;continue}for(const c of Array.from(w)){if(line&&ctx.measureText(line+c).width>max){out.push(line);line=''}line+=c}}if(line)out.push(line);if(out.length>1&&out.at(-1).split(' ').length===1){const p=out.at(-2).split(' '),last=out.at(-1);const take=/^(?:جنيه|ج|يومًا|أيام|ليالٍ|ليلة)$/.test(p.at(-1))&&/^\d[\d,٬.]*$/.test(p.at(-2)||'')?2:1,tail=p.slice(-take).join(' ');if(p.length>take+1&&ctx.measureText(tail+' '+last).width<=max){out[out.length-2]=p.slice(0,-take).join(' ');out[out.length-1]=tail+' '+last}}return out}
 async function card(title,lines){
  const portrait=await safirOwnerPortrait220();
  const c=document.createElement('canvas');c.width=1200;const x=c.getContext('2d');if(!x||!c.toBlob)throw Error('canvas');
  try{await document.fonts?.load('bold 34px Shamel')}catch(_){}
  const body=lines.map(v=>String(v||'').replace(/[\u202a-\u202e\u2066-\u2069]/g,'').trim()).filter(Boolean).slice(0,10),wrap=(v,max=1040)=>{x.font='30px Shamel, Arial, sans-serif';return balancedWords(x,v,max).slice(0,3)};
  const text=body.flatMap(v=>wrap(v)).slice(0,18);const registry=window.SafirBusinessContacts168;const contacts=registry?.list||[],primary=contacts.slice(0,4),other=contacts.slice(4),contactText=a=>a.map(c=>c.phone).join('  |  ');c.height=Math.max(470,350+text.length*46);x.fillStyle='#fcfaf5';x.fillRect(0,0,c.width,c.height);x.strokeStyle='#ba9959';x.lineWidth=4;x.strokeRect(24,24,c.width-48,c.height-48);x.fillStyle='#292e33';x.fillRect(48,48,1104,120);x.direction='rtl';x.textAlign='right';x.textBaseline='middle';
  function line(v,y,size,bold,color){x.fillStyle=color;x.font=(bold?'bold ':'')+size+'px Shamel, Arial, sans-serif';x.textAlign='center';x.fillText(String(v),600,y,1050)}
  safirPaintPortrait220(x,portrait,64,59,99);x.textAlign='center';x.font='bold 37px Shamel, Arial, sans-serif';x.fillStyle='#f2e4cb';x.fillText('سفير الحرمين',665,84,875);x.font='bold 29px Shamel, Arial, sans-serif';x.fillStyle='#fff';x.fillText(title,665,137,875);
  text.forEach((v,j)=>line(v,205+j*46,30,j===0,'#292e33'));x.fillStyle='#f1e6cc';x.fillRect(48,c.height-146,1104,85);x.direction='ltr';line(contactText(primary),c.height-124,26,true,'#26392e');line(contactText(other),c.height-88,26,true,'#26392e');x.direction='rtl';line('رحلة تليق بمقامك · التفاصيل في الرابط أو النص المرفق',c.height-43,20,false,'#795a2c');
  const blob=await window.SafirImageQuality140.encode(c);return new File([blob],'Safir-Share.jpg',{type:'image/jpeg'})
 }
 function open(title,text,makeFiles,valid=()=>true,auto=true){
  close();const pageView=typeof active==='string'?active:null,pageTrip=typeof detail==='string'?detail:null,token=++serial,d=make('dialog',null,'compare71Dialog');dialog=d;d.dir='rtl';d.setAttribute('aria-label','مشاركة الصورة والكابشن');const top=make('div',null,'compare71Top'),exit=make('button','إغلاق ×','minor');exit.type='button';exit.onclick=close;top.append(make('h2',title),exit);
  const status=make('p','بنجهز الصورة حسب اختيارك…','compare71Status');status.setAttribute('role','status');const action=make('button',share69Desktop()?'احفظ الصورة وانسخ الكابشن لواتساب':'شارك الصورة والكابشن','primary full');action.type='button';action.disabled=true;const preview=make('div',null,'compare71Images');d.append(top,status,action,preview);document.body.append(d);try{d.showModal()}catch(_){d.setAttribute('open','')}d.addEventListener('cancel',e=>{e.preventDefault();close()});const still=()=>dialog===d&&serial===token&&(pageView===null||active===pageView&&(pageView!=='details'||detail===pageTrip))&&valid()&&!window.safirRevisionPending50?.();let files=[],encoded=[],busy329=false;
  const run=async()=>{if(busy329)return;if(!still())return status.textContent='الاختيار اتغير. افتح المشاركة الحالية من جديد.';busy329=true;action.disabled=true;try{const yes=await deliver(files,text,still,d,status,encoded);if(yes&&still())close()}finally{busy329=false;if(still())action.disabled=false}};action.onclick=run;
  Promise.resolve().then(makeFiles).then(async items=>{if(!still()||!items?.length)throw Error('current');files=items;for(const f of files){const fig=make('figure'),img=make('img');img.style.maxWidth='100%';img.alt='صورة المشاركة';img.src=URL.createObjectURL(f);urls.push(img.src);fig.append(img);preview.append(fig)}if(share69PhotoNative44()&&files.length<=3)try{encoded=await Promise.all(files.map(f=>window.SafirNativePhoto44.encode(f)))}catch(_){encoded=[]}if(!still())return;action.disabled=false;status.textContent='الصورة والكابشن الحالي جاهزين.';if(auto&&!share69Desktop()&&navigator.userActivation?.isActive)run()}).catch(()=>{if(dialog===d&&serial===token){action.disabled=true;status.textContent='تعذر تجهيز صورة الاختيار الحالي. لم تتم مشاركة النص وحده. اقفل وجرّب من جديد.'}});
 }
 function text(title,text,lines=null,valid=()=>true){text=String(text||'');if(!text)return notice('لا توجد بيانات للمشاركة');const cover=lines||text.split('\n').filter(x=>x.trim()&&!/^https?:\/\//i.test(x.trim())).slice(0,8);open(title,text,()=>card(title,cover).then(f=>[f]),valid)}
 return {open,text,card,deliver,fallback,can,desktopOptions,clearDesktop}
})();

