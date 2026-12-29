/* Phase 7A: fast text enquiry is explicit and independent of detailed photo booking. */
function installmentTerms137(o,s){
 s=trip81Norm(s);const strict=paymentTerms102(o,s.r,s.a);
 if(strict)return {...strict,advertised:false};
 if(!['asl1448_02','asl1448_07','asl1448_13_jan21'].includes(o.id)||!fullMatch115(o)||o.installments!==true||o.deposit!==60||o.months!==5||o.plan!=='60% قبل السفر + 40% بعد العودة على 5 أشهر'||fareRisk95(o).air||fareRisk95(o).fx||startPrice95(o))return null;
 const f=trip81Family(o,s);if(f.adult===null||f.adult<=0)return null;
 const t=paymentSchedule127(f.adult,o.deposit,o.months);return t?{...t,advertised:true}:null
}
function installmentLines137(o,s){
 const t=installmentTerms137(o,s);
 if(!t)return [o.installments===true?'التقسيط معلن لكن المقدم أو القسط يحتاج تأكيدًا.':'التقسيط غير معلن لهذا البرنامج؛ استفسار فقط.'];
 return ['حساب التقسيط للبالغين فقط '+(t.advertised?'حسب الشرط المعلن للمراجعة':'حسب شروط السداد المراجعة')+': المقدم '+(t.advertised?'قبل السفر ':'')+fmt(t.down)+'، المتبقي '+(t.advertised?'بعد العودة ':'')+fmt(t.left)+'، '+t.months+' أقساط شهرية × '+fmt(t.regular)+(t.last!==t.regular?' (الأخير '+fmt(t.last)+')':'')+'.','الحساب لا يشمل أقساط الأطفال أو الرضّع أو أي رسوم غير معلنة، ولا يعني الموافقة على التقسيط.']
}
function installmentMarkup137(o,s){if(s.pay!=='installment')return '';return '<section class="notice" aria-label="حساب التقسيط للبرنامج">'+installmentLines137(o,s).map(x=>'<p>'+esc(x)+'</p>').join('')+'</section>'}
function fastInquiry137(o,s){
 s=trip81Norm(s);const f=trip81Family(o,s),safe=x=>safePublicText100(String(x||'')),raw=trip72Direct(o,s),at=window.SafirAttribution130?.inquiry(raw,o.id)||{url:raw,code:''},owner=isAslBrand105(o.company)&&!o.license;
 const cost=trip81CostLines(o,s),pay=s.pay==='installment'?['السداد المطلوب: تقسيط',...installmentLines137(o,s)]:[s.pay==='cash'?'السداد المطلوب: كاش':'السداد: استفسار عن المتاح'];
 return ['السلام عليكم، عايز أستفسر عن العمرة دي.',safe(o.title)+' · '+travelDate116(o),owner?'التسويق: أصل المقام – سفير الحرمين؛ الشركة المنفذة تحتاج تأكيدًا.':'الشركة المعلنة: '+safe(companyName(o)),'التسكين: '+roomPriceLabel114(s.r).replace('سعر الفرد في ','')+' · '+trip81CountText(s),trip81AgeText(s),f.n!==null?roomPriceLabel114(s.r)+': '+priceDisplay106(o,s.r):'سعر التسكين المطلوب غير معلن.',...cost,...pay,o.excluded?'غير مشمول: '+safe(o.excluded):'',priceCaution95(o),'كود الرحلة: '+safe(o.id),'ممكن تأكيد السعر والتوفر والشروط؟',at.code,at.url].filter(Boolean).join('\n')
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
 const contacts=businessContacts112.map((c,i)=>'<label class="bookingNumber112"><input type="radio" name="contact112" value="'+i+'" '+(b.number===c.international?'checked':'')+' onchange="selectBooking112('+i+')"><span><b>'+esc(c.label)+'</b><bdi dir="ltr">'+esc(c.phone)+'</bdi></span></label>').join('');
 panel.innerHTML='<section role="dialog" aria-modal="true" aria-labelledby="bookingTitle112" class="bookingSheet112 fastWA137" tabindex="-1"><div class="bookingTop112"><h2 id="bookingTitle112">واتساب سريع</h2><button aria-label="إغلاق" onclick="closeBooking112()">×</button></div><div class="bookingBody126"><p class="bookingProgram112"><strong data-travel-date116>'+esc(travelDate116(o))+'</strong><br>'+esc(o.title)+'</p><fieldset><legend>اختار رقم واتساب من فريق سفير</legend>'+contacts+'</fieldset><p class="sub">راجع الرسالة، وبعدها افتح واتساب وابعتها بنفسك. المسار السريع نص فقط، من غير صورة أو حجز مؤكد.</p><textarea readonly aria-label="معاينة رسالة واتساب" rows="7" style="width:100%;box-sizing:border-box">'+esc(text)+'</textarea><p role="status" data-fast-status137>'+(href?'':'راجع تحديث العرض أو بيانات المسافرين قبل المتابعة.')+'</p><button type="button" class="minor" data-fast-detail137>عدّل الأسرة أو جهّز الحجز بالتفاصيل والصورة</button></div><footer class="bookingFooter126"><div class="bookingActions112">'+(href?'<a class="primary bookingWa126" data-fast-open137 href="'+esc(href)+'">افتح واتساب مع '+esc(contact.label)+'</a>':'<button class="primary bookingWa126" disabled>راجع الاختيار</button>')+'</div><div class="bookingFooterSecondary126"><button class="minor" onclick="closeBooking112()">رجوع</button></div></footer></section>';
 const a=panel.querySelector('[data-fast-open137]'),status=panel.querySelector('[data-fast-status137]');a?.addEventListener('click',e=>{if(fastBookingURL137(b,text)!==a.getAttribute('href')){e.preventDefault();status.textContent='العرض أو البيانات اتغيرت، افتح الرحلة من جديد.'}});
 panel.querySelector('[data-fast-detail137]').addEventListener('click',()=>{if(booking112===b)openBooking112(b.id)});
 panel.querySelector('section').focus({preventScroll:true});bookingViewport126()
}
