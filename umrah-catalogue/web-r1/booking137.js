/* Phase 7A: fast text enquiry is explicit and independent of detailed photo booking. */
function installmentTerms137(o,s){
 s=trip81Norm(s);if(!quoteRoom139(s))return null;const strict=paymentTerms102(o,s.r,s.a);
 if(strict)return {...strict,advertised:false};
 if(!['asl1448_02','asl1448_07','asl1448_13_jan21'].includes(o.id)||!fullMatch115(o)||o.installments!==true||o.deposit!==60||o.months!==5||o.plan!=='60% قبل السفر + 40% بعد العودة على 5 أشهر'||fareRisk95(o).air||fareRisk95(o).fx||startPrice95(o))return null;
 const f=trip81Family(o,s);if(f.adult===null||f.adult<=0)return null;
 const t=paymentSchedule127(f.adult,o.deposit,o.months);return t?{...t,advertised:true}:null
}
function installmentLines137(o,s){
 const t=installmentTerms137(o,s);
 if(!quoteRoom139(s))return ['تأكيد توزيع الغرف والسعر مطلوب قبل حساب الأقساط.'];if(!t)return [o.installments===true?'التقسيط معلن لكن المقدم أو القسط يحتاج تأكيدًا.':'التقسيط غير معلن لهذا البرنامج؛ استفسار فقط.'];
 return ['حساب التقسيط للبالغين فقط '+(t.advertised?'حسب الشرط المعلن للمراجعة':'حسب شروط السداد المراجعة')+': المقدم '+(t.advertised?'قبل السفر ':'')+fmt(t.down)+'، المتبقي '+(t.advertised?'بعد العودة ':'')+fmt(t.left)+'، '+t.months+' أقساط شهرية × '+fmt(t.regular)+(t.last!==t.regular?' (الأخير '+fmt(t.last)+')':'')+'.','الحساب لا يشمل أقساط الأطفال أو الرضّع أو أي رسوم غير معلنة، ولا يعني الموافقة على التقسيط.']
}
function installmentMarkup137(o,s){
 if(s.pay!=='installment'||!quoteRoom139(s))return '';
 const t=installmentTerms137(o,s);
 if(!t)return '<p class="notice">'+esc(installmentLines137(o,s)[0])+'</p>';
 const box=(label,n)=>'<div>'+label+'<b>'+esc(fmt(n))+'</b></div>';
 return '<section class="notice" aria-label="حساب التقسيط للبرنامج"><b>تقسيط البالغين فقط · '+t.months+' شهور</b><div class="pay138">'+box(t.advertised?'المقدم قبل السفر':'المقدم',t.down)+box(t.advertised?'المتبقي بعد العودة':'المتبقي',t.left)+box('القسط الشهري',t.regular)+'</div>'+(t.last!==t.regular?'آخر قسط '+esc(fmt(t.last))+'<br>':'')+'<small>تقدير حسب الشروط المعلنة، يخضع للموافقة ولا يشمل الأطفال والرضّع أو أي رسوم غير معلنة.</small></section>'
}
function fastInquiry137(o,s){
 s=trip81Norm(s);const f=trip81Family(o,s),safe=x=>safePublicText100(String(x||'')),raw=trip72Direct(o,s),at=window.SafirAttribution130?.inquiry(raw,o.id)||{url:raw,code:''},owner=isAslBrand105(o.company)&&!o.license;
 const t=s.pay==='installment'&&installmentTerms137(o,s);
 const pay=t?'تقسيط البالغين مبدئيًا: مقدم '+fmt(t.down)+'، باقي '+fmt(t.left)+'، '+t.months+' × '+fmt(t.regular)+(t.last!==t.regular?'، الأخير '+fmt(t.last):'')+((s.c||s.i)?'، بدون أقساط الأطفال والرضّع':''):s.pay==='installment'?'طلب تقسيط · '+installmentLines137(o,s)[0]:s.pay==='cash'?'كاش':'ما طرق السداد؟';
 const costs=trip81CostLines(o,s).map(x=>x===trip72Occupancy114(s)&&s.r===0?(fifth139(s)?'نرغب في الإقامة معًا في غرفة واحدة بإضافة سرير خامس بنفس سعر الفرد الرباعي إن أمكن. برجاء تأكيد التوافر.':s.a===5?'4 في غرفة والخامس بالمشاركة.':'رباعي بالمشاركة حسب التوافر.'):x).filter(x=>!/^تكلفة (الأطفال|الرضّع) بشروط/.test(x)&&!(f.total!==null&&(s.c||s.i)&&x.startsWith('إجمالي البالغين'))).map(x=>x.replace(/^إجمالي (الخدمات المعلنة للأسرة|الأسرة حسب الأسعار المعلنة)/,'إجمالي الأسرة المبدئي'));
 return ['السلام عليكم، ممكن تأكيد السعر والتوفر؟',safe(o.title)+' · '+travelDate116(o),owner?'أصل المقام · مين الشركة المنفذة؟':safe(companyName(o)),roomPriceLabel114(s.r).replace('سعر الفرد في ','')+' · '+trip81CountText(s),trip81AgeText(s),...costs,pay,o.excluded?'غير مشمول: '+safe(o.excluded):'',priceCaution95(o),at.code,at.url||safe(o.id)].filter(Boolean).join('\n')
}
function fastBookingURL137(b,text){
 if(!b?.fast137||booking112!==b||!b.id||b.channel!=='wa'||window.safirRevisionPending50?.()||!trip81CanAct(b.id)||!businessContacts112.some(c=>c.international===b.number))return '';
 const o=activeBooking112(b.id);if(!o||b.snapshot!==snapshot115(o)||!b.selection)return '';
 if(JSON.stringify(trip81Norm(trip72State(o)))!==JSON.stringify(trip81Norm(b.selection)))return '';
 const msg=bookingPrefix69(fastInquiry137(o,b.selection));return msg===text&&msg.length<=3500?bookingLink112(b.number,msg):''
}
function drawFastWA137(panel,b,o){
 const contact=businessContacts112.find(c=>c.international===b.number);if(!o||!contact){closeBooking112();return}
 const text=bookingPrefix69(fastInquiry137(o,b.selection)),href=fastBookingURL137(b,text);
 const contacts=businessContacts112.map((c,i)=>'<option value="'+i+'" '+(b.number===c.international?'selected':'')+'>'+esc(c.label)+' · '+esc(c.phone)+'</option>').join('');
 panel.innerHTML='<section role="dialog" aria-modal="true" aria-labelledby="bookingTitle112" class="bookingSheet112 fastWA137" tabindex="-1"><div class="bookingTop112"><h2 id="bookingTitle112">واتساب سريع</h2><button aria-label="إغلاق" onclick="closeBooking112()">×</button></div><div class="bookingBody126"><p class="bookingProgram112"><strong data-travel-date116>'+esc(travelDate116(o))+'</strong><br>'+esc(o.title)+'</p><label>رقم واتساب<select name="contact112" onchange="selectBooking112(Number(this.value))">'+contacts+'</select></label><details><summary>راجع الرسالة قبل الإرسال</summary><div class="msg138">'+esc(text)+'</div></details><p role="status" data-fast-status137>'+(href?'':'راجع تحديث العرض أو بيانات المسافرين قبل المتابعة.')+'</p><button type="button" class="minor" data-fast-detail137>تعديل المسافرين والحجز التفصيلي</button></div><footer class="bookingFooter126"><div class="bookingActions112">'+(href?'<a class="primary bookingWa126" data-fast-open137 href="'+esc(href)+'">افتح واتساب مع '+esc(contact.label)+'</a>':'<button class="primary bookingWa126" disabled>راجع الاختيار</button>')+'</div><div class="bookingFooterSecondary126"><button type="button" onclick="copyBooking112()">نسخ الرقم</button><button class="minor" data-fast-copy168 type="button">نسخ الرسالة</button><button class="minor" onclick="closeBooking112()">رجوع</button></div></footer></section>';
 const a=panel.querySelector('[data-fast-open137]'),status=panel.querySelector('[data-fast-status137]');a?.addEventListener('click',e=>{if(fastBookingURL137(b,text)!==a.getAttribute('href')){e.preventDefault();status.textContent='العرض أو البيانات اتغيرت، افتح الرحلة من جديد.'}});
 panel.querySelector('[data-fast-copy168]').addEventListener('click',async()=>{if(fastBookingURL137(b,text)!==href||!href)return notice('العرض اتغير، راجع الرسالة من جديد.');try{if(!navigator.clipboard?.writeText)throw Error();await navigator.clipboard.writeText(text);status.textContent='تم نسخ رسالة الاستفسار.'}catch(_){const detail=panel.querySelector('details');if(detail)detail.open=true;const ta=document.createElement('textarea');ta.value=text;ta.readOnly=true;ta.setAttribute('aria-label','رسالة الاستفسار للنسخ اليدوي');panel.querySelector('.bookingBody126').append(ta);ta.focus();ta.select();status.textContent='انسخ الرسالة المحددة بنفسك.'}});
 panel.querySelector('[data-fast-detail137]').addEventListener('click',()=>{if(booking112!==b)return;openBooking112(b.id);if(booking112&&booking112!==b&&booking112.id===b.id){booking112.channel='wa';booking112.number=b.number;drawBooking112()}});
 panel.querySelector('section').focus({preventScroll:true});bookingViewport126()
}
