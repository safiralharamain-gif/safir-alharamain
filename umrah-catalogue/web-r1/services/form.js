'use strict';
async function ownerPortrait220(brand,items=[]){const slug=location.pathname.split('/').pop(),haramPages=new Set(['hajj.html','umrah-enquiry.html','gift.html','barcode.html','haramain-guide.html','guides.html']),haramHotel=slug==='hotels.html'&&items.some(([k,v])=>k==='مكان الإقامة'&&['مكة المكرمة','المدينة المنورة'].includes(v));const i=new Image;i.src='/umrah-catalogue/web-r1/media/'+(haramPages.has(slug)||haramHotel?'ahmed-ihram-original.webp':'ahmed-suit-share289.webp');await Promise.race([i.decode(),new Promise((_,r)=>setTimeout(()=>r(Error('portrait')),3500))]);if(i.naturalWidth!==272||i.naturalHeight!==270)throw Error('portrait');return i}
function paintPortrait220(ctx,img,x,y,size,frame='#c2a46c'){ctx.save();ctx.fillStyle=frame;ctx.fillRect(x-4,y-4,size+8,size+8);ctx.fillStyle='#fffdfa';ctx.fillRect(x,y,size,size);const k=Math.min(size/img.naturalWidth,size/img.naturalHeight);ctx.drawImage(img,x+(size-img.naturalWidth*k)/2,y+(size-img.naturalHeight*k)/2,img.naturalWidth*k,img.naturalHeight*k);ctx.restore()}


/* Existing one-page inquiry steps. No wizard, no cloned fields or extra required data. */
const serviceGuide222=(()=>{
 const D=document,questions=Object.freeze({
  'flights.html':['أكد السعر النهائي والأمتعة','أكد موعد الرحلة أو أقرب بديل','أكد شروط التعديل والإلغاء'],
  'hajj.html':['أكد تفاصيل السكن والانتقالات','أكد السعر والتوفر والمستندات','أكد شروط التعديل أو الإلغاء'],
  'hotels.html':['أكد سعر الإقامة والتوفر','أكد اسم وموقع الإقامة ومواصفات الغرفة','أكد الخدمات والوجبات وشروط التعديل'],
  'transport.html':['أكد المركبة وأماكن الانتقال','أكد سعر الرحلة والتوفر','أكد مواعيد المقابلة والانتظار'],
  'visa.html':['أكد المستندات المطلوبة لحالتي','أكد تكلفة ومدة الإجراءات المتوقعة'],
  'barcode.html':['أكد المطلوب لحالتي','أكد الرسوم وموعد المتابعة'],
  'gift.html':['أكد خيارات البرنامج والموعد','أكد قيمة الهدية وطريقة السداد'],
  'advertise.html':['أكد طريقة عرض الإعلان وتحديثه','أكد المساحات المتاحة والتكلفة'],
  'affiliate.html':['أكد طريقة التعاون وشروطها','أكد متابعة الاستفسارات والطلبات']
 });
 const personal=new Set(['الاسم','الاسم بالكامل','رقم الموبايل','المحافظة / المدينة (اختياري)','رقم الهاتف','البريد الإلكتروني']);
 function heading(text){const h=D.createElement('h3');h.className='serviceGuideStep222';h.textContent=text;return h}
 function decorate(form){
  const list=questions[location.pathname.split('/').pop()];
  if(!list||form.hasAttribute('data-umrah-quick183')||form.dataset.guidedInquiry222)return;
  const fields=form.querySelector('.fields');if(!fields)return;
  const contacts=[...fields.children].filter(e=>e.tagName==='LABEL'&&personal.has(e.querySelector('input,select,textarea')?.name));
  if(!contacts.length)return;
  form.dataset.guidedInquiry222='1';
  fields.prepend(heading('١. تفاصيل الاستفسار'));
  const label=D.createElement('label');label.className='wide';label.textContent='سؤال تحب نأكد لك إجابته؟ (اختياري)';
  const select=D.createElement('select');select.name='سؤال محتاج تأكيد';select.append(new Option('بدون سؤال إضافي',''));
  for(const q of list)select.append(new Option(q,q));label.append(select);
  fields.append(label,heading('٢. نكلمك إزاي؟'),...contacts);
  function optionalChoice(name,caption,options){
   const l=D.createElement('label');l.textContent=caption;const s=D.createElement('select');s.name=name;s.append(new Option('بدون تفضيل',''));for(const value of options)s.append(new Option(value,value));l.append(s);return l;
  }
  fields.append(optionalChoice('طريقة الرد المفضلة','تفضّل نرد عليك إزاي؟ (اختياري)',['واتساب','مكالمة هاتفية']),optionalChoice('الوقت المناسب للتواصل','وقت مناسب للتواصل؟ (اختياري)',['صباحًا','ظهرًا','مساءً','أي وقت']));
  const hint=D.createElement('p');hint.className='note';hint.textContent='بنضيف تفضيلك للرسالة اللي هتراجعها، مش موعد اتصال مؤكد. افتح واتساب وأرسل استفسارك بنفسك.';fields.after(hint);
 }
 function editContext(host){
  const form=host.previousElementSibling;
  if(!form?.matches('form[data-guided-inquiry222]'))return null;
  const preview=form.querySelector('#preview');if(!preview)return null;
  const title=heading('٣. راجع الاستفسار قبل الإرسال');title.classList.add('serviceReviewTitle222');preview.before(title);
  const edit=()=>{const first=[...form.querySelectorAll('.fields input,.fields select,.fields textarea')].find(e=>!e.disabled&&e.getClientRects().length>0);if(first){first.scrollIntoView({block:'center',behavior:'auto'});first.focus({preventScroll:true})}};
  return {title,edit};
 }
 return Object.freeze({decorate,editContext});
})();

/* Photo-first service draft: only fixed choices and typed numeric/date fields enter the factual artwork. */
window.SafirServicePhoto127=(()=>{
 const allowed=new Set(['نوع التعاون الإعلاني','طريقة التعاون','نوع الخدمة','أهتم بعروض','الدرجة','نوع التذكرة','الهدية','عدد المعتمرين','الشهر المفضل','الميزانية الإجمالية بالجنيه','طريقة السداد','مطار السفر','نوع الحج','الوجبات المفضلة','عدد المسافرين','نوع الإقامة','مكان الإقامة','تاريخ الوصول','تاريخ المغادرة','عدد الليالي','عدد الأفراد','مستوى الفندق','المسافة من الحرم','الموقع المفضل','نظام الوجبات','نوع الغرفة','طلب الإقامة معًا','عدد غرف النوم','العملة','أساس ميزانية الإقامة','ميزانية الليلة من','ميزانية الليلة إلى','إجمالي ميزانية الإقامة من','إجمالي ميزانية الإقامة إلى','عدد الركاب','عدد الحقائب','نوع الرحلة','تاريخ الذهاب','وقت الذهاب','تاريخ العودة (إن وجد)','وقت العودة','الوجهة','تاريخ السفر','مدة الرحلة','ميزانية الفرد','عدد الكبار','عدد الأطفال','عدد الرضع','نوع الحجز','حجز مقعد إضافي في الباص','طريقة الدفع المفضلة','الشهر','الوجبات','طريقة الدفع','الدولة','نوع التأشيرة','المدة المطلوبة','تاريخ السفر المتوقع','الصوتيات أثناء الرحلة','مواعيد الصلاة','خصوصية الرحلة','الأنشطة المفضلة','الشاطئ وحمام السباحة','تخصيص الرحلة']);
 const safeBrand=new Set(['سفير الحرمين','سفير الحج','سفير الرحلات','سفير الفنادق','سفير الطيران','سفير النقل','سفير التأشيرات','متجر سفير']);
 function rows(form){return [...form.elements].flatMap(e=>{
  if(e.disabled||!allowed.has(e.name)||!e.value.trim())return [];
  const v=e.value.trim();
  if(e.tagName==='SELECT'&&e.selectedOptions.length===1&&e.selectedOptions[0].value===v)return [[e.name,v]];
  if(e.type==='number'&&/^\d{1,8}$/.test(v)&&e.validity.valid)return [[e.name,Number(v).toLocaleString('ar-EG')]];
  if(e.type==='date'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&e.validity.valid)return [[e.name,v]];
  if(e.type==='time'&&/^\d{2}:\d{2}$/.test(v)&&e.validity.valid)return [[e.name,v]];
  return [];
 })}
 const fingerprint=form=>JSON.stringify([...new FormData(form)].map(([k,v])=>[k,String(v)]));
 const state=new WeakMap(),contactChoice197=new WeakMap();
 function clear(host){const old=state.get(host);if(old){old.panel.remove();old.reviewHeading?.remove();state.delete(host)}}
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
 const button=(text)=>{const b=el('button',text,'btn light');b.type='button';return b};
 async function artwork(brand,title,items){
  const portrait=await ownerPortrait220(brand,items);
  const domesticFont=brand==='سفير الرحلات';if(domesticFont){await document.fonts.load('400 28px Shamel');await document.fonts.load('700 32px Shamel')}
  const c=document.createElement('canvas');c.width=1000;c.height=460+Math.max(1,items.length)*49;
  const x=c.getContext('2d');if(!x)throw Error('canvas');
  x.fillStyle='#faf8f3';x.fillRect(0,0,c.width,c.height);x.fillStyle='#22272b';x.fillRect(0,0,1000,145);x.fillStyle='#c6a15b';x.fillRect(0,145,1000,7);
  x.direction='rtl';x.textAlign='right';x.textBaseline='middle';
  function line(t,y,color='#22272b',size=34,weight=600){x.fillStyle=color;x.font=weight+' '+size+'px '+(domesticFont&&/[\u0600-\u06ff]/.test(t)?'Shamel':'Arial, sans-serif');x.fillText(domesticFont?t.replace(/·/g,'-'):t,930,y,860)}
  paintPortrait220(x,portrait,43,12,118);x.fillStyle='#fff';x.font='700 48px '+(domesticFont?'Shamel':'Arial, sans-serif');x.fillText((domesticFont?'أصل المقام - ':'أصل المقام · ')+brand,930,66,730);x.fillStyle='#f0d39a';x.font='600 26px '+(domesticFont?'Shamel':'Arial, sans-serif');x.fillText('رحلة تليق بمقامك',930,115,730);
  line(title,205,'#896326',42,700);line('بطاقة بيانات الاستفسار · ليست عرض سعر أو حجزًا مؤكدًا',265,'#22272b',28);
  items.forEach(([k,v],i)=>{const y=300+i*49;x.fillStyle=i%2?'#f6f0e5':'#fff';x.fillRect(65,y,870,47);line(k+' : '+v,y+24,'#22272b',31,600)});
  if(!items.length)line('تفاصيل الطلب موجودة في الرسالة المراجَعة',325);
  line('السعر والتوفر حسب التأكيد · لا تظهر البيانات الشخصية هنا',c.height-82,'#896326',27);
  line('safiralharamain.com',c.height-39,'#22272b',25);
  const data=c.toDataURL('image/jpeg',.9);if(!data.startsWith('data:image/jpeg;base64,'))throw Error('image');
  const blob=await new Promise((resolve,reject)=>c.toBlob(b=>b&&b.size>0?resolve(b):reject(Error('image')),'image/jpeg',.9));
  return {data,file:new File([blob],'Safir-Service-Request.jpg',{type:'image/jpeg'}),width:c.width,height:c.height};
 }
 function render(host,{brand,title,items,message,phone,valid,web=false,selectContact=false}){
  clear(host);host.hidden=false;const panel=el('section','','servicePhoto127'),st={panel,ready:false};state.set(host,st);host.append(panel);
  const current=()=>state.get(host)===st&&panel.isConnected&&!host.hidden&&valid();
  const guided=serviceGuide222.editContext(host);if(guided){st.reviewHeading=guided.title;const edit=button('عدّل بيانات الاستفسار');edit.classList.add('serviceEdit222');edit.onclick=guided.edit;panel.append(edit)}
  const h=el('h3','إرسال الاستفسار بعد المراجعة');panel.append(h,el('p','راجع الرسالة بالأعلى واختار جهة التواصل. فتح المحادثة لا يرسل الاستفسار تلقائيًا.'));
  const contactLabel=el('label','اختار مين تحب تتواصل معاه');const target=el('select');target.setAttribute('aria-label','اختار جهة التواصل');const book=window.SafirBusinessContacts168;for(const c of book?.list||[]){const opt=el('option',c.label+' · '+c.phone);opt.value=c.id;target.append(opt)}const prior=contactChoice197.get(host)||'ahmed';target.value=Array.from(target.options).some(o=>o.value===prior)?prior:'ahmed';target.disabled=!target.value;target.addEventListener('change',()=>{if(target.value)contactChoice197.set(host,target.value)});contactLabel.append(target);if(selectContact)panel.append(contactLabel);const chosenPhone=()=>{const current=window.SafirBusinessContacts168;return selectContact?(current?.list?.find(c=>c.id===target.value)?.wa||''):phone()};
  const status=el('p','','note');status.setAttribute('role','status');panel.append(status);
  const go=()=>{if(current())return true;status.textContent='الطلب اتغير. جهّزه من جديد قبل المشاركة.';return false};
  const textActions=el('div','','actions'),openText=button('افتح واتساب بالرسالة'),openWebText=button('افتح واتساب ويب بالرسالة'),copy=button('انسخ الرسالة'),copyNumber=button('انسخ الرقم');
  const manual=el('div');panel.append(textActions,manual);
  let localHistory230=null;const attachHistory230=()=>{if(current()&&!localHistory230)localHistory230=window.SafirTripFile230?.mountServiceReview(panel,host,current)};attachHistory230();if(!window.SafirTripFile230)document.addEventListener('safir-tripfile-ready230',attachHistory230,{once:true});
  function chat(asWeb,withImage=false){
   if(!go())return;const number=String(chosenPhone());if(!/^20\d{10}$/.test(number)){status.textContent='رقم التواصل محمّلش. حدّث الصفحة وجرّب تاني.';return}
   const url=(asWeb?'https://web.whatsapp.com/send?phone='+number+'&text=':'https://wa.me/'+number+'?text=')+encodeURIComponent(message);
   const link=el('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';document.body.append(link);link.click();link.remove();localHistory230?.opened();
   status.textContent=withImage?'راجع النص في المحادثة وأرفق الصورة اللي حفظتها قبل الإرسال.':'راجع النص في المحادثة واضغط إرسال بنفسك لو مناسب.';
  }
  openText.onclick=()=>chat(false);openWebText.onclick=()=>chat(true);openWebText.hidden=!web;
  copy.addEventListener('click',async()=>{if(!go())return;manual.replaceChildren();try{if(!navigator.clipboard?.writeText)throw Error();await navigator.clipboard.writeText(message);if(current())status.textContent='تم نسخ نص الرسالة الحالية.'}catch{if(!current())return;const ta=el('textarea');ta.value=message;ta.readOnly=true;ta.rows=5;ta.setAttribute('aria-label','نص الرسالة للنسخ اليدوي');manual.append(ta);ta.focus();ta.select();status.textContent='انسخ النص المحدد بنفسك لو محتاجه.'}});
  copyNumber.addEventListener('click',async()=>{if(!go())return;manual.replaceChildren();const c=window.SafirBusinessContacts168?.list?.find(x=>x.wa===String(chosenPhone()));if(!c){status.textContent='جهة التواصل غير متاحة؛ راجع الاختيار.';return}try{if(!navigator.clipboard?.writeText)throw Error();await navigator.clipboard.writeText(c.phone);if(current())status.textContent='تم نسخ رقم '+c.label+'، لم تُرسل رسالة.'}catch{if(!current())return;const field=el('input');field.value=c.phone;field.readOnly=true;field.dir='ltr';field.setAttribute('aria-label','رقم التواصل للنسخ اليدوي');manual.append(field);field.focus();field.select()}});
  textActions.append(openText,openWebText,copy,copyNumber);
  const print=button('معاينة ملخص للطباعة');
  print.addEventListener('click',async()=>{
   if(!go())return;
   if(/SafirLiveApp\/|; wv\)|\bwv\b/i.test(navigator.userAgent||'')){status.textContent='الطباعة مش متاحة في التطبيق الحالي. افتح الموقع في متصفح أو استخدم الصورة الاختيارية.';return}
   const win=window.open('/umrah-catalogue/web-r1/print-summary224.html','_blank');if(!win){status.textContent='المتصفح منع نافذة المعاينة. اسمح بفتحها أو استخدم الصورة الاختيارية.';return}
   try{const mod=await import('/umrah-catalogue/web-r1/print-summary224.mjs?v=1');if(!current()){win.close();return}
    await mod.fillPrintWindow224(win,{title,lines:items.map(([key,value])=>key+': '+value),url:location.origin+location.pathname,valid:current});
   }catch(_){try{win.close()}catch(_){}if(current())status.textContent='ملخص الطباعة مافتحش. تقدر تستخدم الصورة لو حابب.'}
  });
  textActions.append(print);
  const imagePanel=el('div');panel.append(imagePanel);
  imagePanel.append(el('h3','صورة بيانات الاستفسار (اختيارية)'),el('p','الصورة بطاقة بيانات وليست صورة فندق أو منتج. البيانات الشخصية تظل في نص الرسالة الذي راجعته فقط.'));
  const imageStatus=el('p','','note');imageStatus.setAttribute('role','status');imagePanel.append(imageStatus);
  const output=el('div');imagePanel.append(output);
  let busy=false;
  function loadImage(){
   if(busy||!go())return;busy=true;output.replaceChildren();imageStatus.textContent='جاري تجهيز الصورة…';
   artwork(safeBrand.has(brand)?brand:'سفير الحرمين',title,items).then(a=>{
    if(!current())return;st.ready=true;const img=el('img');img.src=a.data;img.alt='بطاقة بيانات الاستفسار من سفير';img.width=a.width;img.height=a.height;
    const actions=el('div','','actions');const share=button('شارك الصورة والرسالة معًا'),save=button('احفظ الصورة'),open=button('افتح واتساب لإرفاق الصورة'),openWeb=button('افتح واتساب ويب لإرفاق الصورة');
    open.disabled=openWeb.disabled=true;let saved=false;
    const payload={files:[a.file],text:message};let supported=false;try{supported=!!navigator.share&&!!navigator.canShare?.(payload)}catch{}
    share.hidden=!supported;share.addEventListener('click',async()=>{if(!go())return;try{await navigator.share(payload);if(current())imageStatus.textContent='تم فتح خيارات مشاركة الصورة والرسالة؛ لا نؤكد إرسالها.'}catch(e){if(current())imageStatus.textContent=e?.name==='AbortError'?'تم إلغاء المشاركة؛ لم نرسل شيئًا.':'المشاركة المباشرة لم تكتمل. احفظ الصورة وافتح المحادثة لإرفاقها بنفسك.'}});
    save.addEventListener('click',()=>{if(!go())return;try{const ael=el('a');ael.href=a.data;ael.download=a.file.name;document.body.append(ael);ael.click();ael.remove();saved=true;open.disabled=openWeb.disabled=false;imageStatus.textContent='طلبنا تنزيل الصورة. افتح المحادثة بالنص الجاهز، وأرفق الصورة بعد التأكد من حفظها.'}catch{imageStatus.textContent='الصورة منزلتش؛ جرّب تحفظها تاني، أو استخدم الرسالة اللي راجعتها فوق.'}});
    open.onclick=()=>{if(saved)chat(false,true)};openWeb.onclick=()=>{if(saved)chat(true,true)};openWeb.hidden=!web;
    actions.append(share,save,open,openWeb);output.append(img,actions);
    imageStatus.textContent=supported?'تقدر تشارك الصورة والرسالة معًا، أو تحفظ الصورة وتفتح المحادثة للرقم المحدد وترفقها يدويًا.':'احفظ الصورة ثم افتح المحادثة؛ النص جاهز فيها. أرفق الصورة بنفسك قبل الإرسال.';
   }).catch(()=>{if(current()){imageStatus.textContent='الصورة متجهزتش. تقدر تفتح واتساب بالرسالة اللي راجعتها بالأعلى، أو تحاول تجهيز الصورة مرة ثانية.';const retry=button('حاول تجهيز الصورة مرة ثانية');retry.onclick=loadImage;output.replaceChildren(retry)}}).finally(()=>{busy=false});
  }
  loadImage();
 }
 return Object.freeze({rows,fingerprint,clear,render});
})();

if(!window.SafirBusinessContacts168){const contacts=document.createElement('script');contacts.src='/umrah-catalogue/web-r1/business-contacts168.js?site=release238';document.head.append(contacts)}
document.querySelectorAll('form[data-service],#hotel-request72').forEach(serviceGuide222.decorate);
document.querySelectorAll('form[data-service]').forEach(form=>{
 const preview=form.querySelector('#preview'),send=form.querySelector('#send-wa');const host=document.createElement('div');form.after(host);host.hidden=true;const clear=()=>{SafirServicePhoto127.clear(host);host.hidden=true;preview.hidden=true;send.hidden=true;send.removeAttribute('href')};
 const activityBrand111=['سفير الحج','سفير الرحلات','سفير الطيران','سفير النقل','سفير التأشيرات'].includes(form.dataset.serviceBrand)?form.dataset.serviceBrand:null;
 form.addEventListener('input',clear);form.addEventListener('change',clear);
 form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;let entries=[...new FormData(form)].filter(([k,v])=>String(v).trim());let lines=['📩 الرسالة دي جاية من '+((navigator.userAgent||'').split(/\s+/).includes('SafirLiveApp/40')?'تطبيق':'موقع')+' سفير','',(activityBrand111?'السلام عليكم، عندي استفسار من خلال '+activityBrand111:'السلام عليكم، استفسار من سفير الحرمين'),form.dataset.service,...entries.map(([k,v])=>k+': '+String(v).trim())];if(form.hasAttribute('data-umrah-quick183')){const a=Number(form.elements.namedItem('عدد الكبار')?.value),r=form.elements.namedItem('نوع الغرفة')?.value;if(r==='رباعي')lines.push('الرباعي بالمشاركة حسب التوافر؛ لا تُحتسب الأسرّة غير المشغولة.');if(a===5&&r==='رباعي')lines.push('إذا تعذر الإقامة معًا: 4 + فرد بالمشاركة، بنفس أساس سعر الفرد الرباعي.');if(a>50)lines.push('طلب مجموعة كبيرة يحتاج مراجعة وتأكيدًا خاصًا.')}const servicePath=location.pathname,servicePrefix='/umrah-catalogue/web-r1/services/';if(servicePath.startsWith(servicePrefix)&&/^(?:hajj|travel|hotels|transport|flights|visa|store|stay-preview|gift|barcode|advertise|affiliate)\.html$/.test(servicePath.slice(servicePrefix.length)))lines.push('رابط الخدمة: https://safiralharamain.com'+servicePath);let message=lines.join('\n');preview.textContent=message;preview.hidden=false;send.hidden=true;send.removeAttribute('href');const token=SafirServicePhoto127.fingerprint(form);SafirServicePhoto127.render(host,{brand:activityBrand111||'سفير الحرمين',title:form.dataset.service,items:SafirServicePhoto127.rows(form),message,phone:()=>{const book=window.SafirBusinessContacts168;return book?.owner?.wa||''},selectContact:true,web:!form.hasAttribute('data-umrah-quick183'),valid:()=>!preview.hidden&&form.checkValidity()&&SafirServicePhoto127.fingerprint(form)===token});preview.scrollIntoView({block:'nearest',behavior:'auto'});});
 form.addEventListener('reset',clear);
});
const search=document.getElementById('archive-search');
if(search){let cards=[...document.querySelectorAll('[data-archive-card]')],count=document.getElementById('archive-count');const norm=s=>String(s).normalize('NFKC').replace(/[\u064b-\u065f\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').toLowerCase();search.addEventListener('input',()=>{let q=norm(search.value.trim());let n=0;for(const c of cards){c.hidden=q&&!norm(c.textContent+" "+(c.dataset.search||"")).includes(q);if(!c.hidden)n++}count.textContent=n+' رحلة سابقة';})}

/* Same revision watcher, also on individual service pages. */
(()=>{if([...document.scripts].some(s=>s.src.includes("/live-update-r41.js")))return;const script=document.createElement("script");script.src="/umrah-catalogue/web-r1/live-update-r41.js?site=r121";script.defer=true;document.head.appendChild(script)})();

/* R43: app-only chrome shared by all public service pages. */
(()=>{if(!(navigator.userAgent||'').split(/\s+/).includes('SafirLiveApp/40'))return;
document.documentElement.classList.add('safirService43');

const n=document.createElement('nav');n.className='safirServiceNav43';n.setAttribute('aria-label','التنقل في سفير');
const base='/umrah-catalogue/web-r1/',tabs=[['الرئيسية','','M3 10L12 3L21 10V21H15V14H9V21H3Z'],['الشركات','?section=companies','M3 21H21M5 21V3H15V21M15 10H20V21M8 7H12M8 11H12'],['المقارنة','?section=compare','M2 4H5L8 16H19L22 7H6M11 20A1 1 0 1 1 9 20A1 1 0 1 1 11 20M19 20A1 1 0 1 1 17 20A1 1 0 1 1 19 20'],['المفضلة','?section=favorites','M12 21L3 12C-3 4 8 0 12 7C16 0 27 4 21 12Z'],['خدماتك','?section=tools','M4 6H20M4 12H20M4 18H20']];
for(const [label,path,d]of tabs){const a=document.createElement('a');a.href=base+path;a.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg><span>'+label+'</span>';if(label==='خدماتك')a.className='sel';n.append(a)}
document.body.append(n)
})();


/* Public sharing is optional and scoped by the module's exact route allowlist. */
(()=>{const base='/umrah-catalogue/web-r1/services/';if(!location.pathname.startsWith(base)||document.getElementById('safirServiceShare218')||[...document.scripts].some(s=>{try{return new URL(s.src,location.href).pathname===base+'service-share218.js'}catch(_){return false}}))return;const script=document.createElement('script');script.id='safirServiceShare218';script.src=base+'service-share218.js?site=click331-362f99f64426';document.head.append(script)})();

