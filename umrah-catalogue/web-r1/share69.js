/* Customer share only. Booking drafts and Safir's contact flow are unchanged. */
'use strict';
const share69Base='https://safiralharamain.com/umrah-catalogue/web-r1/';
const share69Months=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function share69Date(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(s||'')))return '';const a=s.split('-').map(Number);return a[2]+' '+(share69Months[a[1]-1]||'')+' '+a[0]}
function travelDate116(o){const start=share69Date(o?.start),end=share69Date(o?.returnDate||o?.end),period=safePublicText100(String(o?.period||'')).trim();return start?'موعد السفر: '+start+(end?' · العودة: '+end:''):period&&!/^(?:غير (?:مذكور|محدد|معلن)|الموعد غير|[-—]+$)/.test(period)?'موعد السفر حسب الإعلان: '+period:'موعد السفر غير معلن'}
function share69URL(o){return trip72Share(o)}
function share69Image(o){return share69IDS.has(o.id)&&(!window.SafirControl81||window.SafirControl81.allowImage(o))?'trip/'+encodeURIComponent(o.id)+'/program.jpg?v=r95':''}
function share69PhotoAvailable(o){return !!o&&!!activeBooking112(o.id)&&trip81CanAct(o.id)}
function share69Caption(o){if(window.safirRevisionPending50?.())return '';
 if(!o||!activeBooking112(o.id)||!trip81CanAct(o.id))return '';
 const safe=s=>safePublicText100(String(s||'')),t=safe(o.title),hotel=safe(o.hotel),madina=safe(o.madina),title=isAslBrand105(o.company)&&o.installments===true?'عمرة بالتقسيط'+(hotel?' | '+hotel:''):/\d|[٠-٩]/.test(t)?'عمرة'+(hotel?' | '+hotel:''):t||'عمرة';
 const start=share69Date(o.start),end=share69Date(o.returnDate||o.end),period=start?start+(end?' إلى '+end:'')+(o.days?' | '+o.days+' يوم':''):safe(o.period);
 const selected=trip72State(o),n=trip72Price(o,selected.r),price=['• التسكين: '+rooms[selected.r]+' · '+trip81CountText(selected),n!==null?'• '+roomPriceLabel114(selected.r)+': '+priceDisplay106(o,selected.r):'• سعر التسكين غير معلن',...trip81CostLines(o,selected).map(v=>'• '+v)].filter(Boolean);if(selected.c||selected.i)price.push('• '+trip81AgeText(selected));if(selected.pay!=='ask')price.push('• السداد المطلوب: '+trip72Pays[selected.pay]);
 let result=['📅 '+travelDate116(o)+(o.days?' · '+o.days+' يوم':''),'🕋 '+title,(isAslBrand105(o.company)?'✨ مع سفير الحرمين (التسويق والمتابعة)':'✨ مع '+safe(companyName(o))),''];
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
 const o=activeBooking112(id);document.querySelectorAll('[data-share-photo69]').forEach(b=>{if(b.dataset.sharePhoto69!==id)return;b.disabled=!trip81CanAct(id);b.textContent='شارك الصورة والكابشن'});document.querySelectorAll('[data-share-status69]').forEach(n=>{if(n.dataset.shareStatus69===id)n.textContent=!trip81CanAct(id)?'راجع بيانات المسافرين أولًا.':status==='unsupported'?'تعذر تجهيز الصورة، اضغط مشاركة للمحاولة من جديد.':status==='loading'?'بنجهز الصورة حسب اختيارك.':'الصورة والكابشن حسب اختيارك الحالي.'})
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
 line(travelDate116(o)+(o.days?' · '+o.days+' يوم':''),205,30,true);line(brand?'التسويق والمتابعة: سفير الحرمين':safe(companyName(o)),253,30,true);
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
 const encode=canvas=>new Promise((resolve,reject)=>canvas.toBlob(b=>b&&b.size>0&&b.size<=300000?resolve(b):reject(Error('encode')),'image/jpeg',0.90));
 const original=await encode(c),ref=window.SafirHotelPhoto115?.shareCover(o,selection.r);
 if(!ref)return original; // Keep original generated artwork, all prices/cautions and source flyer unchanged.
 try{
  const p=ref.p,img=new Image;img.src='/umrah-catalogue/web-r1/'+p.thumb;
  await Promise.race([img.decode(),new Promise((_,reject)=>setTimeout(()=>reject(Error('photo timeout')),2500))]);
  if(img.naturalWidth!==p.thumbWidth||img.naturalHeight!==p.thumbHeight)return original;
  const out=document.createElement('canvas');out.width=1200;out.height=c.height+258;const y=out.getContext('2d');if(!y)return original;
  y.fillStyle='#fcfaf5';y.fillRect(0,0,out.width,out.height);y.drawImage(c,0,0);
  y.strokeStyle='#ba9959';y.lineWidth=2;y.strokeRect(25,c.height+5,1150,235);
  const k=Math.min(218/img.naturalWidth,205/img.naturalHeight);y.drawImage(img,45+(218-img.naturalWidth*k)/2,c.height+19+(205-img.naturalHeight*k)/2,img.naturalWidth*k,img.naturalHeight*k);
  function credit(t,dy,rtl=true,size=20,bold=false){t=String(t||'');y.direction=rtl?'rtl':'ltr';y.textAlign=rtl?'right':'left';y.textBaseline='middle';y.fillStyle='#292e33';let n=size;do{y.font=(bold?'bold ':'')+n+'px Shamel, Arial, sans-serif';if(y.measureText(t).width<=850||n<=12)break;n--}while(true);if(y.measureText(t).width>850)throw Error('attribution');y.fillText(t,rtl?1130:280,c.height+dy)}
  credit(ref.entry.name+' · '+window.SafirHotelPhoto115.role(p),37,true,25,true);credit(p.coverCaption||p.caption,70,true,20);
  credit(p.author+' · '+p.license,103,true,17,true);credit(p.shareCredit||p.modifications||'',132,true,17);
  // Complete visible attribution and licence URLs. Split long source on a path boundary without truncation.
  const source=String(p.source||''),chunks=source.match(/.{1,95}/g)||[];
  if(chunks.length>2)return original;chunks.forEach((t,i)=>credit(t,162+i*21,false,14));
  credit(p.licenseUrl||'',209,false,14);return await encode(out)
 }catch(_){return original}
}
function share69Prepare(){
 if(typeof active==='undefined'||active!=='details')return;
 const o=activeBooking112(detail),src=o&&share69Image(o);if(!o||!share69PhotoAvailable(o)||!trip81CanAct(o.id))return;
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
 const selection=trip81Norm(trip72State(o)),key=share69Key(o),still=()=>{const now=activeBooking112(id);return active==='details'&&detail===id&&!!now&&share69Key(now)===key&&share69StillCurrent(o,msg,scope)};
 const cached=share69Ready(o)&&!share69AllRooms?share69File:null;
 photoShare116.open('شارك الرحلة بالصورة',msg,async()=>[cached||new File([await share69SelectedImage(o,selection)],'برنامج-العمرة-اختيارك.jpg',{type:'image/jpeg'})],still);return false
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
 function can(files){try{return !share69Native()&&typeof navigator.share==='function'&&typeof navigator.canShare==='function'&&navigator.canShare({files})}catch(_){return false}}
 function startDownloads(files){let requests=0;for(const f of files){const a=make('a');a.href=URL.createObjectURL(f);a.download=f.name||'Safir.jpg';a.style.display='none';document.body.append(a);try{a.click();requests++}catch(_){}finally{setTimeout(()=>URL.revokeObjectURL(a.href),120000);a.remove()}}return requests}
 function manualText(text,scope){let t=scope.querySelector('textarea[data-photo-copy116]');if(!t){t=make('textarea');t.dataset.photoCopy116='1';t.readOnly=true;t.rows=4;t.setAttribute('aria-label','الكابشن والرابط');scope.append(t)}t.value=text;t.focus();t.select()}
 async function fallback(files,text,still,scope,status){if(!files.length||!still())return false;const copy=(()=>{try{return navigator.clipboard?.writeText?Promise.resolve(navigator.clipboard.writeText(text)).then(()=>true,()=>false):Promise.resolve(false)}catch(_){return Promise.resolve(false)}})();const n=startDownloads(files),copied=await copy;if(!still()){status.textContent='الاختيار اتغير أثناء الحفظ. تجاهل النسخة القديمة وشارك الاختيار الحالي.';return false}if(!copied)manualText(text,scope);status.textContent=(n?'بدأ طلب حفظ '+(n===1?'الصورة':'الصور')+'. ':'تعذر بدء حفظ الصورة. اضغط على الصورة المعروضة لحفظها. ')+(copied?'تم نسخ الكابشن والرابط. ':'حدد الكابشن وانسخه يدويًا. ')+'أرفق الصورة بنفسك مع الكابشن؛ لم يُرسل شيء تلقائيًا.'+(share69Native()?' لو الحفظ لم يعمل في التطبيق، افتح الرابط في Chrome أو احفظ الصورة المعروضة.':'');return false}
 async function deliver(files,text,still,scope,status,encoded=[]){if(!files.length||!still()||window.safirRevisionPending50?.()){status.textContent='الاختيار اتغير أو الصورة مش جاهزة. راجع الاختيار الحالي.';return false}if(share69PhotoNative44()&&encoded.length===files.length&&window.SafirNativePhoto44.launch(encoded,text,still))return true;if(can(files)){try{await navigator.share({title:'سفير الحرمين',text,files});return true}catch(e){if(e.name==='AbortError'){status.textContent='المشاركة اتلغت. لم يتم الإرسال.';return false}status.textContent='المشاركة المباشرة للصور لم تكتمل. احفظ الصورة والكابشن من الزر أدناه.';return fallback(files,text,still,scope,status)}}return fallback(files,text,still,scope,status)}
 async function card(title,lines){
  const c=document.createElement('canvas');c.width=1200;const x=c.getContext('2d');if(!x||!c.toBlob)throw Error('canvas');
  try{await document.fonts?.load('bold 34px Shamel')}catch(_){}
  const body=lines.map(v=>String(v||'').replace(/[\u202a-\u202e\u2066-\u2069]/g,'').trim()).filter(Boolean).slice(0,10),wrap=(v,max=1040)=>{x.font='30px Shamel, Arial, sans-serif';const out=[];let line='';for(const w of v.split(/\s+/)){const n=line?line+' '+w:w;if(line&&x.measureText(n).width>max){out.push(line);line=w}else line=n}if(line)out.push(line);return out.slice(0,3)};
  const text=body.flatMap(v=>wrap(v)).slice(0,18);c.height=Math.max(510,238+text.length*46);x.fillStyle='#fcfaf5';x.fillRect(0,0,c.width,c.height);x.strokeStyle='#ba9959';x.lineWidth=4;x.strokeRect(24,24,c.width-48,c.height-48);x.fillStyle='#292e33';x.fillRect(48,48,1104,120);x.direction='rtl';x.textAlign='right';x.textBaseline='middle';
  function line(v,y,size,bold,color){x.fillStyle=color;x.font=(bold?'bold ':'')+size+'px Shamel, Arial, sans-serif';x.fillText(String(v),1105,y,1010)}
  line('سفير الحرمين',84,37,true,'#f2e4cb');line(title,137,29,true,'#fff');
  text.forEach((v,j)=>line(v,205+j*46,30,j===0,'#292e33'));line('رحلة تليق بمقامك · التفاصيل في الرابط أو النص المرفق',c.height-42,23,false,'#795a2c');
  return new Promise((res,rej)=>c.toBlob(b=>b&&b.size>0&&b.size<=450000?res(new File([b],'Safir-Share.jpg',{type:'image/jpeg'})):rej(Error('image')),'image/jpeg',.88))
 }
 function open(title,text,makeFiles,valid=()=>true,auto=true){
  close();const pageView=typeof active==='string'?active:null,pageTrip=typeof detail==='string'?detail:null,token=++serial,d=make('dialog',null,'compare71Dialog');dialog=d;d.dir='rtl';d.setAttribute('aria-label','مشاركة الصورة والكابشن');const top=make('div',null,'compare71Top'),exit=make('button','إغلاق ×','minor');exit.type='button';exit.onclick=close;top.append(make('h2',title),exit);
  const status=make('p','بنجهز الصورة حسب اختيارك…','compare71Status');status.setAttribute('role','status');const action=make('button','شارك الصورة والكابشن','primary full');action.type='button';action.disabled=true;const preview=make('div',null,'compare71Images');d.append(top,status,action,preview);document.body.append(d);try{d.showModal()}catch(_){d.setAttribute('open','')}d.addEventListener('cancel',e=>{e.preventDefault();close()});const still=()=>dialog===d&&serial===token&&(pageView===null||active===pageView&&(pageView!=='details'||detail===pageTrip))&&valid()&&!window.safirRevisionPending50?.();let files=[],encoded=[];
  const run=async()=>{if(!still())return status.textContent='الاختيار اتغير. افتح المشاركة الحالية من جديد.';const yes=await deliver(files,text,still,d,status,encoded);if(yes&&still())close()};action.onclick=run;
  Promise.resolve().then(makeFiles).then(async items=>{if(!still()||!items?.length)throw Error('current');files=items;for(const f of files){const fig=make('figure'),img=make('img');img.style.maxWidth='100%';img.alt='صورة المشاركة';img.src=URL.createObjectURL(f);urls.push(img.src);fig.append(img);preview.append(fig)}if(share69PhotoNative44()&&files.length<=3)try{encoded=await Promise.all(files.map(f=>window.SafirNativePhoto44.encode(f)))}catch(_){encoded=[]}if(!still())return;action.disabled=false;status.textContent='الصورة والكابشن الحالي جاهزين.';if(auto&&navigator.userActivation?.isActive)run()}).catch(()=>{if(dialog===d&&serial===token){action.disabled=true;status.textContent='تعذر تجهيز صورة الاختيار الحالي. لم تتم مشاركة النص وحده. اقفل وجرّب من جديد.'}});
 }
 function text(title,text,lines=null,valid=()=>true){text=String(text||'');if(!text)return notice('لا توجد بيانات للمشاركة');const cover=lines||text.split('\n').filter(x=>x.trim()&&!/^https?:\/\//i.test(x.trim())).slice(0,8);open(title,text,()=>card(title,cover).then(f=>[f]),valid)}
 return {open,text,card,deliver,fallback,can}
})();
