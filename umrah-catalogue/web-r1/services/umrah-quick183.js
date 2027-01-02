'use strict';
/* Four required fields, plus any optional choices already supplied. Detailed photo flow stays unchanged.
   No storage, requests, bookings, or automatic contact. Only the reviewed link opens WhatsApp. */
(()=>{
 const D=document,form=D.querySelector('form[data-umrah-quick183]');
 if(!form)return;
 const by=id=>D.getElementById(id),get=name=>form.elements.namedItem(name);
 const panel=by('quick-review183'),preview=by('quick-text183'),contact=by('quick-contact183'),link=by('quick-wa183'),copy=by('quick-copy183'),status=by('quick-status183'),refNote=by('quick-reference183'),copyFallback=by('quick-copy-fallback183');
 const program=get('البرنامج المطلوب'),adults=get('عدد الكبار'),name=get('الاسم'),phone=get('رقم الموبايل');
 const mark=(v)=>String(v??'').replace(/[٠-٩۰-۹]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.includes(c)?'٠١٢٣٤٥٦٧٨٩'.indexOf(c):'۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).trim();
 const safeText=v=>String(v??'').replace(/[\u0000-\u001f\u007f-\u009f]/g,' ').trim();
 const validCount=(v,min,max)=>/^\d{1,4}$/.test(v)&&Number(v)>=min&&Number(v)<=max;
 const safePhone=v=>window.SafirPhone237?.normalize(v)||'';
 const q=new URLSearchParams(location.search.length<=4000?location.search:''),one=k=>q.getAll(k).length===1?q.get(k):'';
 const id=one('trip'),ref=/^[A-Za-z0-9_-]{1,120}$/.test(id)&&!/^\d{7,}$/.test(id)?id:'';
 const prefill=(key,field,min,max)=>{const val=one(key);const el=get(field);if(el&&validCount(val,min,max)&&!el.value)el.value=val};
 const linkedProgram=ref?(('رقم البرنامج: '+ref).length<=120?'رقم البرنامج: '+ref:ref):'';
  if(ref&&!program.value)program.value=linkedProgram;
  function currentRef(){return ref&&safeText(program.value)===linkedProgram?ref:''}
  function updateRefNote(){const r=currentRef();refNote.hidden=!r;refNote.textContent=r?'مرجع البرنامج من الرابط: '+r+' · اسم العرض والتوفر والسعر يحتاجون تأكيدًا.':''}
  updateRefNote();
 prefill('adults','عدد الكبار',1,100);prefill('children','عدد الأطفال',0,20);prefill('infants','عدد الرضع',0,20);
 const room=one('room');if(/^[012]$/.test(room)&&!get('نوع الغرفة').value)get('نوع الغرفة').value=['رباعي','ثلاثي','ثنائي'][Number(room)];
 const pay=one('pay');if(['cash','installment'].includes(pay)&&!get('طريقة الدفع').value)get('طريقة الدفع').value=pay==='cash'?'كاش':'تقسيط حسب العرض';
 form.dispatchEvent(new Event('change',{bubbles:true}));
 const contacts=window.SafirBusinessContacts168;
 const list=Array.isArray(contacts?.list)?contacts.list.filter(c=>typeof c.id==='string'&&typeof c.label==='string'&&/^201[0125]\d{8}$/.test(c.wa)):[];
 for(const c of list)contact.add(new Option(c.label+' · '+c.phone,c.id));
 if(list.some(c=>c.id==='ahmed'))contact.value='ahmed';
 const native=(navigator.userAgent||'').split(/\s+/).includes('SafirLiveApp/40');
 // Keep the four required fields. Optional values that were explicitly selected
 // or carried in a programme link are included, never converted into a quote.
 const optionalNames=['المحافظة / المدينة (اختياري)','الشهر','عدد الأطفال','عدد الرضع','نوع الغرفة','طلب الإقامة معًا','الوجبات','طريقة الدفع','ملاحظات / استفسار'];
 function optionalSelections(){
  const rows=[];for(const key of optionalNames){const el=get(key);if(!el||el.disabled||!String(el.value).trim())continue;
   if(!el.validity.valid)return null;const value=key==='عدد الأطفال'||key==='عدد الرضع'?mark(el.value):safeText(el.value);
   if(value)rows.push([key,value]);
  }return rows
 }
 function snapshot(){
  const fullName=safeText(name.value),mobile=safePhone(phone.value),want=safeText(program.value),people=mark(adults.value),optional=optionalSelections();
  if(!fullName||fullName.length>120||!mobile||!want||want.length>120||!validCount(people,1,100)||!optional)return null;
  return {fullName,mobile,want,people:Number(people),ref:currentRef(),optional}
 }
 function text(s){
  const url=s.ref?new URL('/umrah-catalogue/web-r1/',location.origin):null;
  if(url)url.searchParams.set('trip',s.ref);
  return ['📩 الرسالة دي جاية من '+(native?'تطبيق':'موقع')+' سفير','السلام عليكم، عندي استفسار مبدئي عن حجز عمرة.','الاسم بالكامل: '+s.fullName,'رقم واتساب: '+s.mobile,'البرنامج المطلوب: '+s.want,'عدد البالغين: '+s.people,...s.optional.map(([k,v])=>k+': '+v),s.people>50?'طلب مجموعة كبيرة يحتاج مراجعة وتأكيدًا خاصًا.':'',s.ref?'مرجع عرض من الرابط: '+s.ref+' (يحتاج تأكيدًا)':'',url?url.href:'','برجاء تأكيد السعر والتوفر؛ ده استفسار مش حجزًا نهائيًا.'].filter(Boolean).join('\n')
 }
 let reviewed=null;
 function clear(){
  reviewed=null;panel.hidden=true;preview.textContent='';link.hidden=true;link.removeAttribute('href');link.setAttribute('aria-disabled','true');status.textContent='';copyFallback.replaceChildren();
 }
 function valid(){const s=snapshot();return !!s&&!!reviewed&&!panel.hidden&&JSON.stringify(s)===reviewed.token&&preview.textContent===reviewed.message}
 function update(){
  if(!valid()){link.hidden=true;link.removeAttribute('href');link.setAttribute('aria-disabled','true');return}
  const target=list.find(c=>c.id===contact.value);
  if(!target){link.hidden=true;link.removeAttribute('href');link.setAttribute('aria-disabled','true');status.textContent='جهة التواصل غير متاحة حاليًا. تقدر تنسخ الرسالة.';return}
  link.href='https://wa.me/'+target.wa+'?text='+encodeURIComponent(reviewed.message);
  link.hidden=false;link.removeAttribute('aria-disabled');status.textContent='الرسالة جاهزة للمراجعة. لم تُرسل أي رسالة.';
 }
 function requiredTrim(){
  name.setCustomValidity(safeText(name.value)?'':'اكتب اسمك بالكامل.');
  program.setCustomValidity(safeText(program.value)?'':'اكتب البرنامج المطلوب أو رقم العرض.');
 }
 form.addEventListener('input',()=>{requiredTrim();updateRefNote();clear()});
 form.addEventListener('change',()=>{updateRefNote();clear()});form.addEventListener('reset',()=>{clear();name.setCustomValidity('');program.setCustomValidity('');queueMicrotask(updateRefNote)});
 form.addEventListener('invalid',clear,true);
 form.addEventListener('submit',event=>{
  if(event.submitter===by('quick-detailed183')){clear();return} // existing detailed photo flow unchanged
  event.preventDefault();event.stopImmediatePropagation();
  requiredTrim();for(const field of [name,phone,program,adults])if(!field.reportValidity())return;
  for(const k of optionalNames){const el=get(k);if(el&&!el.disabled&&String(el.value).trim()&&!el.validity.valid){by('quick-advanced183').open=true;el.reportValidity();return}}
  const s=snapshot();if(!s){clear();status.textContent='راجع البيانات الأربعة المطلوبة.';return}
  // Invalidate any preceding detailed photo draft without resetting customer choices.
  form.dispatchEvent(new Event('input',{bubbles:true}));
  reviewed={token:JSON.stringify(s),message:text(s)};
  preview.textContent=reviewed.message;panel.hidden=false;update();
  panel.scrollIntoView({block:'nearest',behavior:'auto'});
 },true);
 contact.addEventListener('change',update);
 link.addEventListener('click',event=>{
  const target=list.find(c=>c.id===contact.value);
  const expected=valid()&&target?'https://wa.me/'+target.wa+'?text='+encodeURIComponent(reviewed.message):'';
  if(!expected||link.getAttribute('href')!==expected){event.preventDefault();clear()}
 });
 copy.addEventListener('click',async()=>{
  if(!valid()){clear();return}
  const exact=reviewed;
  try{if(!navigator.clipboard?.writeText)throw Error('clipboard');await navigator.clipboard.writeText(exact.message);if(valid()&&reviewed===exact)status.textContent='تم نسخ الرسالة. لم تُرسل.'}
  catch(_){if(valid()&&reviewed===exact){const ta=D.createElement('textarea');ta.value=exact.message;ta.readOnly=true;ta.rows=6;ta.setAttribute('aria-label','نص الرسالة للنسخ اليدوي');copyFallback.replaceChildren(ta);ta.focus();ta.select();status.textContent='انسخ النص المحدد بنفسك.'}}
 });
})();

