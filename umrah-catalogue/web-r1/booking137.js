/* Phase 7A: fast text enquiry is explicit and independent of detailed photo booking. */
function installmentTerms137(o,s){
 s=trip81Norm(s,o);if(!quoteRoom139(s))return null;const strict=paymentTerms102(o,s.r,s.a);
 if(strict)return {...strict,advertised:false};
 // An explicitly reviewed and unchanged advertised schedule can be calculated,
 // even if it remains an estimate. Numeric inputs must match the advertised text.
 const risk=fareRisk95(o);
 if(!tripReviewedTerms237(o)||!fullMatch115(o)||o.installments!==true||typeof o.deposit!=='number'||!Number.isFinite(o.deposit)||o.deposit<=0||o.deposit>=100||!Number.isInteger(o.months)||o.months<1||o.months>240||o.plan!==o.deposit+'% قبل السفر + '+(100-o.deposit)+'% بعد العودة على '+o.months+' أشهر'||partialFlight105(o)||risk.air||risk.fx||risk.fees||risk.starting||startPrice95(o))return null;
 const f=trip81Family(o,s);if(f.adult===null||f.adult<=0)return null;
 const t=paymentSchedule127(f.adult,o.deposit,o.months);return t?{...t,advertised:true}:null
}
function installmentLines137(o,s){
 const t=installmentTerms137(o,s);
 if(!quoteRoom139(s))return ['تأكيد توزيع الغرف والسعر مطلوب قبل حساب الأقساط.'];if(!t)return [o.installments===true?'التقسيط معلن لكن المقدم أو القسط يحتاج تأكيدًا.':'التقسيط غير معلن لهذا البرنامج؛ استفسار فقط.'];
 return ['حساب التقسيط للبالغين فقط '+(t.advertised?'حسب الشرط المعلن للمراجعة':'حسب شروط السداد المراجعة')+': المقدم '+(t.advertised?'قبل السفر ':'')+fmt(t.down)+'، المتبقي '+(t.advertised?'بعد العودة ':'')+fmt(t.left)+'، '+t.months+' أقساط شهرية × '+fmt(t.regular)+(t.last!==t.regular?' (الأخير '+fmt(t.last)+')':'')+'.','الحساب على أسعار البالغين المعلنة بس؛ لا يشمل أقساط الأطفال أو الرضّع أو أي تكلفة ناقصة، ولا يعني الموافقة على التقسيط.']
}
function installmentMarkup137(o,s){
 if(s.pay!=='installment'||!quoteRoom139(s))return '';
 const t=installmentTerms137(o,s);
 if(!t)return '<p class="notice">'+esc(installmentLines137(o,s)[0])+'</p>';
 const box=(label,n)=>'<div>'+label+'<b>'+esc(fmt(n))+'</b></div>';
 return '<section class="notice" aria-label="حساب التقسيط للبرنامج"><b>تقسيط البالغين فقط · '+t.months+' شهور</b><div class="pay138">'+box(t.advertised?'المقدم قبل السفر':'المقدم',t.down)+box(t.advertised?'المتبقي بعد العودة':'المتبقي',t.left)+box('القسط الشهري',t.regular)+'</div>'+(t.last!==t.regular?'آخر قسط '+esc(fmt(t.last))+'<br>':'')+'<small>تقدير على أسعار البالغين المعلنة بس، يخضع للموافقة ولا يشمل الأطفال والرضّع أو أي تكلفة ناقصة.</small></section>'
}
/* Fast inquiry: concise reviewed text, link for the programme only.
 The user can still explicitly share a link with travellers from the existing sharing dialog. */
const inquiryTopics180=Object.freeze({
 general:['استفسار عام',''],
 missing:['اسأل عن التفاصيل الناقصة',''],
 hotel:['الفنادق والإقامة','برجاء تأكيد الفنادق الفعلية، موقعها، المسافة ووسيلة الوصول للحرم، والخدمات والتسكين.'],
 flight:['الطيران والمطار','برجاء تأكيد مطار الذهاب والعودة، شركة الطيران، المواعيد، الترانزيت والأمتعة.'],
 cost:['السعر والتكاليف','برجاء تأكيد السعر النهائي، المشمول وغير المشمول وأي فروق أو رسوم.'],
 payment:['السداد والتقسيط','برجاء تأكيد طريقة السداد والمقدم والأقساط وشروطها إن كانت متاحة.'],
 children:['الأطفال والرضّع','برجاء تأكيد أسعار الأطفال والرضّع، الأعمار وشروط السرير.'],
 cancel:['التعديل والإلغاء','برجاء تأكيد شروط التعديل والإلغاء والاسترداد قبل الحجز.']
});
function inquiryTopic180(key){return Object.prototype.hasOwnProperty.call(inquiryTopics180,key)?inquiryTopics180[key]:inquiryTopics180.general}
function missingInquiry222(o,s){
 s=trip81Norm(s,o);const f=trip81Family(o,s),questions=[],risk=fareRisk95(o);
 const named=x=>hotelStatus95(x)==='named';
 const hasStay=x=>!/(?:بدون مبيت|لا يوجد مبيت)/.test(String(x||''));
 if((hasStay(o.hotel)&&!named(o.hotel))||(Number(o.medinaNights)>0&&hasStay(o.madina)&&!named(o.madina)))questions.push('أكد اسم الفندق النهائي وموقعه والتسكين حسب البرنامج.');
 if(partialFlight105(o)||airfareUnclear106(o)||risk.air)questions.push('أكد تكلفة تذكرة الطيران وهل هي ضمن السعر النهائي.');
 else if(risk.fx||risk.fees||risk.starting||!fixedPublishedFare119(o)||f.n===null)questions.push('أكد إجمالي التكلفة والبنود المشمولة.');
 const known=v=>{const t=safePublicText100(String(v||'')).trim();return t&&!/^(?:غير (?:معلن|محدد|مذكور|معروف)|لم يُ?علن)$/.test(t)&&!/الشركة والمطار غير مذكورين|الطيران غير معلن|شركة الطيران غير مذكورة/.test(t)};
 if(!known(o.airport)||!known(o.flight))questions.push('أكد مطار السفر وشركة الطيران والمواعيد المتاحة.');
 if(s.c>f.ck||s.i>f.ik)questions.push('أكد تكلفة '+[s.c>f.ck?'الأطفال':'',s.i>f.ik?'الرضّع':''].filter(Boolean).join(' و')+' وشروط التسكين.');
 if(s.pay==='installment'&&!installmentTerms137(o,s))questions.push('أكد إمكانية التقسيط والمقدم والأقساط لهذه الرحلة.');
 return questions;
}
/* Optional callback preference: held in this booking draft only, not a callback
 * request, appointment, customer profile field, or photo/export field. */
const callbackChoices223=Object.freeze({channel:Object.freeze(['واتساب','مكالمة هاتفية']),window:Object.freeze(['صباحًا','ظهرًا','مساءً','أي وقت'])});
function callbackPreference223(input){
 const p=input&&typeof input==='object'?input:{};
 return {channel:callbackChoices223.channel.includes(p.channel)?p.channel:'',window:callbackChoices223.window.includes(p.window)?p.window:''};
}
function callbackLines223(input){
 const p=callbackPreference223(input);return [p.channel?'طريقة الرد المفضلة: '+p.channel:'',p.window?'الوقت المناسب للتواصل: '+p.window:''].filter(Boolean);
}
function callbackTopicContext223(o,s,topic,prefs){
 const selected=inquiryTopic180(topic);
 return [...(topic==='missing'?missingInquiry222(o,s):selected[1]?[selected[1]]:[]),...callbackLines223(prefs)].join('\n');
}
function callbackSelect223(key,title,value){
 return '<label>'+esc(title)+'<select name="callbackPref223'+key+'"><option value="">بدون تفضيل</option>'+callbackChoices223[key].map(x=>'<option '+(value===x?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select></label>';
}
function fastInquiry137(o,s,topic180='general',callbackPref223=null){
 s=trip81Norm(s,o);
 const f=trip81Family(o,s),safe=x=>safePublicText100(String(x||'')),raw=publicTripURL49(o),at=window.SafirAttribution130?.inquiry(raw,o.id)||{url:raw},owner=isAslBrand105(o.company)&&!o.license;
 const title=durationCopy122(safe(o.title)),hotel=safe(o.hotel),madina=safe(o.madina),airport=safe(o.airport),flight=safe(o.flight),t=s.pay==='installment'&&installmentTerms137(o,s);
 const known=v=>v&&!/^(?:غير (?:معلن|محدد|مذكور|معروف)|لم يُ?علن)$/.test(v)&&!/الشركة والمطار غير مذكورين|الطيران غير معلن|شركة الطيران غير مذكورة/.test(v);
 const lines=['السلام عليكم 🌹','البرنامج: '+title,owner?'أصل المقام – سفير الحرمين (تسويق؛ المنفذة تحتاج تأكيدًا)':'الشركة: '+safe(companyName(o)),travelDate116(o)];
 const lodging=[known(hotel)&&!title.includes(hotel)?'مكة: '+hotel:'',known(madina)&&!title.includes(madina)?'المدينة: '+madina:''].filter(Boolean).join(' · ');
 if(lodging)lines.push(lodging);
 const transport=[known(airport)?airport:'',known(flight)?flight:''].filter(Boolean).join(' · ');if(transport)lines.push('السفر من: '+transport);
 lines.push('التسكين: '+rooms[s.r]+' · '+trip81CountText(s));
 const ages=trip81AgeText(s);if(ages)lines.push(ages);
 const starts=startPrice95(o)?'يبدأ من ':'';
 const minor=[f.ck?'الأطفال '+fmt(f.childTotal):'',f.ik?'الرضّع '+fmt(f.infantTotal):''].filter(Boolean).join(' · ');
 if((s.c||s.i)&&f.total!==null)lines.push('إجمالي الأسرة المعلن: '+starts+fmt(f.total)+' (البالغون '+fmt(f.adult)+(minor?' · '+minor:'')+')');
 else{
  if(f.adult!==null)lines.push('إجمالي البالغين المعلن: '+starts+fmt(f.adult));
  else lines.push(f.n!==null?'سعر الفرد المعلن: '+priceDisplay106(o,s.r)+'؛ الإجمالي يحتاج تأكيدًا.':'سعر التسكين يحتاج تأكيدًا.');
  if(minor)lines.push('تكاليف معلنة: '+minor);
  if(s.c>f.ck||s.i>f.ik)lines.push('تكلفة '+[s.c>f.ck?'الأطفال':'',s.i>f.ik?'الرضّع':''].filter(Boolean).join(' و')+' تحتاج تأكيد العمر وشروط السعر؛ الإجمالي غير مكتمل.');
 }
 if(t)lines.push('السداد: تقسيط (للبالغين فقط).',...installmentLines137(o,s));
 else if(s.pay==='installment')lines.push(o.installments===true?'السداد: تقسيط؛ الشروط تحتاج تأكيدًا.':'السداد: طلب تقسيط؛ غير معلن.');
 else lines.push(s.pay==='cash'?'السداد: كاش':'السداد: استفسار.');
 let confirm='برجاء تأكيد السعر والتوفر.';
 if(fifth139(s))confirm=o.fifthBedAvailable===false?'السرير الخامس غير متاح (4 + 1 بالمشاركة). '+confirm:'برجاء تأكيد السعر والتوفر والسرير الخامس بنفس سعر الرباعي.';
 else if(!quoteRoom139(s))confirm='برجاء تأكيد السعر والتوفر وتوزيع الغرف.';
 else if(s.r===0&&s.a===5)lines.push('التوزيع 4 + 1 بالمشاركة حسب التوافر.');
  const warning=cardCaution95(o),excluded=safe(o.excluded),duration=DurationPrice119.duration(o);
 if(excluded)lines.push('غير مشمول: '+excluded);
 if(warning||!duration)lines.push('تنبيه: '+[warning,!duration?'المدة تحتاج تأكيدًا':''].filter(Boolean).join(' · ')+'.');
 const topic=inquiryTopic180(topic180);if(topic180==='missing'){const questions=missingInquiry222(o,s);if(questions.length)lines.push('موضوع الاستفسار: '+topic[0],...questions)}else if(topic[1])lines.push('موضوع الاستفسار: '+topic[0],topic[1]);
 lines.push(...callbackLines223(callbackPref223));
 lines.push(confirm,'رقم البرنامج: '+((window.SafirProgramReference173?.display?.(o)||window.SafirProgramReference173?.label(o))||safe(o.id)),at.url||raw||safe(o.id));
 return lines.filter(Boolean).join('\n')
}

function publicPrintLines224(o,s){
 s=trip81Norm(s,o);const ages=trip81AgeText(s),lines=fastInquiry137(o,s,'general',null).split('\n').map(x=>x.trim()).filter(x=>x&&x!==ages&&!/^السلام عليكم|^https?:\/\//i.test(x));
 const nights=[['ليالي مكة',o.makkahNights],['ليالي المدينة',o.medinaNights]].filter(([,n])=>Number.isInteger(Number(n))&&Number(n)>0).map(([key,n])=>key+': '+Number(n));
 const warning=priceCaution95(o);if(warning)lines.push(warning);return [...lines,...nights];
}
function fastBookingURL137(b,text){
 if(!b?.fast137||booking112!==b||!b.id||b.channel!=='wa'||window.safirRevisionPending50?.()||!trip81CanAct(b.id)||!businessContacts112.some(c=>c.international===b.number))return '';
 const o=activeBooking112(b.id);if(!o||b.snapshot!==snapshot115(o)||!b.selection)return '';
 if(JSON.stringify(trip81Norm(trip72State(o)))!==JSON.stringify(trip81Norm(b.selection)))return '';
 const msg=bookingPrefix69(fastInquiry137(o,b.selection,b.topic180,b.callbackPref223));return msg===text&&msg.length<=3500?bookingLink112(b.number,msg):''
}
function fastSelection273(o,b){
 const s=trip81Norm(b.selection,o),f=trip81Family(o,s),pay=s.pay==='cash'?'كاش':s.pay==='installment'?'تقسيط':'هستفسر عن طريقة الدفع';
 const line=(label,value)=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(value)+'</dd></div>';
 const rows=[line('المسافرين',trip81CountText(s)),line('الغرفة',rooms[s.r]),line('سعر الفرد',priceDisplay106(o,s.r)),line('هتدفع إزاي؟',pay)];
 if((s.c||s.i)&&f.total!==null)rows.push(line('إجمالي الأسرة حسب الأسعار المعلنة',fmt(f.total)));
 else if(f.adult!==null&&quoteRoom139(s)&&(s.a>1||s.c||s.i))rows.push(line('إجمالي البالغين',fmt(f.adult)));
 const caution=!quoteRoom139(s)?'محتاجين نراجع توزيع الغرف.':f.pending?'محتاجين نأكد باقي تكلفة الأسرة.':(cardCaution95(o)||'');
 return '<section class="bookingFamily126" aria-label="ملخص اختيارات الاستفسار"><h3>اختياراتك</h3><dl>'+rows.join('')+'</dl>'+(caution?'<p class="sub">'+esc(caution)+'</p>':'')+'<p class="sub">ده استفسار، مش تأكيد حجز.</p>'+installmentMarkup137(o,s)+'</section>';
}
function drawFastWA137(panel,b,o){
 bookingPhotoClear126(b);
 const contact=businessContacts112.find(c=>c.international===b.number);if(!o||!contact){closeBooking112();return}
 const text=bookingPrefix69(fastInquiry137(o,b.selection,b.topic180,b.callbackPref223)),href=fastBookingURL137(b,text);
 const missing=missingInquiry222(o,b.selection);
 const topics=Object.entries(inquiryTopics180).filter(([k])=>k!=='missing'||missing.length>0).map(([k,v])=>'<option value="'+k+'" '+(inquiryTopic180(b.topic180)===v?'selected':'')+'>'+esc(v[0])+'</option>').join('');
 const prefs=callbackPreference223(b.callbackPref223);
 const callback='<details data-callback-pref223'+(b.callbackOpen223||prefs.channel||prefs.window?' open':'')+'><summary>طريقة ووقت الرد المناسبين (اختياري)</summary><p class="sub">تفضيل في رسالتك فقط؛ مش موعد مؤكد ومش طلب اتصال تلقائي.</p>'+callbackSelect223('channel','تفضّل نرد عليك إزاي؟',prefs.channel)+callbackSelect223('window','وقت مناسب للتواصل؟',prefs.window)+'</details>';
 const contacts=businessContacts112.map((c,i)=>'<option value="'+i+'" '+(b.number===c.international?'selected':'')+'>'+esc(c.label)+' · '+esc(c.phone)+'</option>').join('');
 panel.innerHTML='<section role="dialog" aria-modal="true" aria-labelledby="bookingTitle112" class="bookingSheet112 fastWA137" tabindex="-1"><div class="bookingTop112"><h2 id="bookingTitle112">استفسار سريع</h2><button aria-label="إغلاق" onclick="closeBooking112()">×</button></div><div class="bookingBody126"><p class="bookingProgram112"><strong data-travel-date116>'+esc(travelDate116(o))+'</strong><br>'+esc(o.title)+'</p>'+fastSelection273(o,b)+'<button type="button" class="minor" data-fast-detail137>عدّل المسافرين والغرف وطريقة الدفع</button><label>رقم واتساب<select name="contact112" onchange="selectBooking112(Number(this.value))">'+contacts+'</select></label><label>تحب تستفسر عن إيه؟<select name="topic180" aria-label="موضوع الاستفسار">'+topics+'</select></label>'+callback+'<details'+(b.topic180&&b.topic180!=='general'||prefs.channel||prefs.window?' open':'')+'><summary>راجع الرسالة قبل الإرسال</summary><p class="sub">الرابط للبرنامج نفسه فقط؛ اختيارات المسافرين موجودة في النص للمراجعة.</p><textarea class="msg138" data-fast-preview274 readonly rows="6" aria-label="معاينة رسالة الاستفسار">'+esc(text)+'</textarea></details><p role="status" data-fast-status137>'+(href?'هتفتح محادثة واتساب. راجع الرسالة وابعتها بنفسك.':'راجع تحديث العرض أو بيانات المسافرين قبل المتابعة.')+'</p><details><summary>خيارات تانية للاستفسار</summary><button type="button" class="minor" data-fast-print224>معاينة ملخص للطباعة</button></details><button type="button" class="minor" data-fast-photo274>جهّز صورة الاستفسار والرسالة</button></div><footer class="bookingFooter126"><div class="bookingActions112">'+(href?'<a class="primary bookingWa126 bookingWaReady112" data-fast-photo-ready274 hidden style="display:none!important">افتح واتساب وأرفق الصورة</a><a class="minor bookingText186" data-fast-open137 href="'+esc(href)+'">افتح واتساب بالنص فقط لو لزم</a>':'<button class="primary bookingWa126" disabled>راجع الاختيار</button>')+'</div><div class="bookingFooterSecondary126"><button type="button" onclick="copyBooking112()">نسخ الرقم</button><button class="minor" data-fast-copy168 type="button">نسخ الرسالة</button><button class="minor" onclick="closeBooking112()">رجوع</button></div></footer></section>';
 const topicSelect=panel.querySelector('[name="topic180"]');topicSelect.addEventListener('change',()=>{if(booking112!==b)return;if(!Object.prototype.hasOwnProperty.call(inquiryTopics180,topicSelect.value)||topicSelect.value==='missing'&&!missingInquiry222(o,b.selection).length)return;b.topic180=topicSelect.value;drawBooking112();panel.querySelector('[name="topic180"]')?.focus({preventScroll:true})});
 const callbackDetails=panel.querySelector('[data-callback-pref223]');
 callbackDetails?.addEventListener('toggle',()=>{if(booking112===b)b.callbackOpen223=callbackDetails.open});
 for(const key of ['channel','window']){
  const name='callbackPref223'+key,select=panel.querySelector('[name="'+name+'"]');
  select?.addEventListener('change',()=>{if(booking112!==b)return;if(select.value&&!callbackChoices223[key].includes(select.value))return;b.callbackOpen223=true;b.callbackPref223=callbackPreference223({...b.callbackPref223,[key]:select.value});drawBooking112();panel.querySelector('[name="'+name+'"]')?.focus({preventScroll:true})});
 }
 const a=panel.querySelector('[data-fast-open137]'),status=panel.querySelector('[data-fast-status137]');a?.addEventListener('click',e=>{if(fastBookingURL137(b,text)!==a.getAttribute('href')){e.preventDefault();status.textContent='العرض أو البيانات اتغيرت، افتح الرحلة من جديد.'}});
 panel.querySelector('[data-fast-copy168]').addEventListener('click',async()=>{if(fastBookingURL137(b,text)!==href||!href)return notice('العرض اتغير، راجع الرسالة من جديد.');try{if(!navigator.clipboard?.writeText)throw Error();await navigator.clipboard.writeText(text);status.textContent='تم نسخ رسالة الاستفسار.'}catch(_){const detail=panel.querySelector('.msg138')?.closest('details');if(detail)detail.open=true;const ta=document.createElement('textarea');ta.value=text;ta.readOnly=true;ta.setAttribute('aria-label','رسالة الاستفسار للنسخ اليدوي');panel.querySelector('.bookingBody126').append(ta);ta.focus();ta.select();status.textContent='انسخ الرسالة المحددة بنفسك.'}});
 panel.querySelector('[data-fast-print224]').addEventListener('click',async()=>{
  const current=()=>!!href&&fastBookingURL137(b,text)===href;if(!current()){status.textContent='العرض أو البيانات اتغيرت، راجع الرسالة من جديد.';return}
  if(/SafirLiveApp\/|; wv\)|\bwv\b/i.test(navigator.userAgent||'')){status.textContent='الطباعة مش متاحة في التطبيق الحالي. افتح الموقع في متصفح أو استخدم الصورة.';return}
  const win=window.open('/umrah-catalogue/web-r1/print-summary224.html','_blank');if(!win){status.textContent='المتصفح منع نافذة المعاينة. اسمح بفتحها أو استخدم الصورة.';return}
  try{const mod=await import('/umrah-catalogue/web-r1/print-summary224.mjs?v=1');if(!current()){win.close();return}
   await mod.fillPrintWindow224(win,{title:durationCopy122(safePublicText100(o.title)),lines:publicPrintLines224(o,b.selection),url:publicTripURL49(o),valid:current});
  }catch(_){try{win.close()}catch(_){}if(current())status.textContent='تعذر فتح ملخص الطباعة. تقدر تستخدم الصورة أو الرسالة.'}
 });
 panel.querySelector('[data-fast-detail137]').addEventListener('click',()=>{if(booking112!==b)return;const prefs=callbackPreference223(b.callbackPref223),topic=b.topic180;openBooking112(b.id,'',(offer,selection)=>callbackTopicContext223(offer,selection,topic,prefs));if(booking112&&booking112!==b&&booking112.id===b.id){booking112.channel='wa';booking112.number=b.number;drawBooking112()}});
 const photo=panel.querySelector('[data-fast-photo274]'),ready=panel.querySelector('[data-fast-photo-ready274]'),preview=panel.querySelector('[data-fast-preview274]');
 const prep=()=>{if(!ready||!preview||fastBookingURL137(b,text)!==href||!href)return;bookingMarkReviewed126(b,text);bookingPhoto126(b,text,panel.querySelector('.bookingBody126'),status,ready,null,photo,preview)};
 if(href){photo.addEventListener('click',prep);ready.addEventListener('click',e=>{if(!bookingCustomWA112(ready))e.preventDefault()});prep()}else photo.hidden=true;
 panel.querySelector('section').focus({preventScroll:true});bookingViewport126()
}
