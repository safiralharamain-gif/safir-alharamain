'use strict';
async function ownerPortrait220(){const i=new Image;i.src='/umrah-catalogue/web-r1/media/ahmed-suit-share289.webp';await Promise.race([i.decode(),new Promise((_,r)=>setTimeout(()=>r(Error('portrait')),3500))]);if(i.naturalWidth!==272||i.naturalHeight!==270)throw Error('portrait');return i}
function paintPortrait220(ctx,img,x,y,size,frame='#c2a46c'){ctx.save();ctx.fillStyle=frame;ctx.fillRect(x-4,y-4,size+8,size+8);ctx.fillStyle='#fffdfa';ctx.fillRect(x,y,size,size);const k=Math.min(size/img.naturalWidth,size/img.naturalHeight);ctx.drawImage(img,x+(size-img.naturalWidth*k)/2,y+(size-img.naturalHeight*k)/2,img.naturalWidth*k,img.naturalHeight*k);ctx.restore()}
(()=>{
 const cards=[...document.querySelectorAll('[data-dx-card]')], $=id=>document.getElementById(id);
 const controls=[['destination',$('dx-dest')],['origin',$('dx-origin')],['month',$('dx-month')],['variable',$('dx-basis')]];
 for(const [key,el] of controls.slice(0,3))for(const v of [...new Set(cards.map(c=>c.dataset[key]))].sort()){const o=document.createElement('option');o.value=v;o.textContent=key==='month'?(v==='2027-01'?'يناير 2027':v):v;el.append(o)}
 function filter(){let n=0;for(const c of cards){const ok=controls.every(([k,el])=>!el.value||el.value===c.dataset[k]);c.hidden=!(ok&&(!window.dxRegionalPass||window.dxRegionalPass(c)));n+=Number(!c.hidden)}$('dx-count').textContent=n+' عروض منشورة للمراجعة';$('dx-none').hidden=n!==0}
 window.dxRenderFilters=filter;for(const [,el] of controls)el.addEventListener('change',filter);
 $('dx-reset').addEventListener('click',()=>{for(const [,el] of controls)el.value='';filter()});filter();
 const form=document.querySelector('#request form'),get=n=>form.elements.namedItem(n),notes=get('ملاحظات / استفسار'),dest=get('الوجهة'),date=get('تاريخ السفر'),duration=get('مدة الرحلة');
 let priorDraft='', priorDate='', priorDuration='', priorDest='', priorOffer='', applying=false,familyDraft='',familyFields=[];
 function resetFamily(restore=true){const fields=familyFields;familyFields=[];familyDraft='';for(const item of fields)if(restore&&item.el.value===item.generated){item.el.value=item.old;item.el.dispatchEvent(new Event('input',{bubbles:true}))}}
 function invalidateFamily(restore=true){if(!familyDraft)return;const base=priorDraft.slice(0,-familyDraft.length);if(notes.value.startsWith(priorDraft)){notes.value=base+notes.value.slice(priorDraft.length);notes.dispatchEvent(new Event('input',{bubbles:true}));priorDraft=base}resetFamily(restore);$('dx-family-request-status').textContent='تم تغيير اختيارات الأسرة؛ راجع البيانات وانقلها من جديد.'}

 const clearDraft=()=>{if(priorDraft&&notes.value.startsWith(priorDraft)){notes.value=notes.value.slice(priorDraft.length).replace(/^\n+/,'')}resetFamily();priorDraft='';priorOffer=''};
 for(const control of [dest,date,duration])control.addEventListener('input',()=>{if(!applying&&priorDraft){if(control!==date&&date.value===priorDate)date.value='';if(control!==duration&&duration.value===priorDuration)duration.value='';clearDraft();priorDate=priorDuration=priorDest=''}});
 function applyRequest(b,selection=null,context=''){
   applying=true;clearDraft();
   if(![...dest.options].some(o=>o.value===b.dataset.dest)){const o=document.createElement('option');o.value=o.textContent=b.dataset.dest;dest.append(o);}
   dest.value=b.dataset.dest;date.value=b.dataset.date;duration.value=b.dataset.duration;
   priorDate=date.value;priorDuration=duration.value;priorDest=dest.value;priorOffer=b.closest('[data-dx-card]').dataset.id;
   const link=b.closest('[data-dx-card]').querySelector('[data-dx-link]')?.href||'',url=link?new URL(link):null;
   const tierLabel=selection?selection.tierLabel:$('dx-budget-tier').selectedOptions[0].textContent;
   if(selection&&url)url.searchParams.set('room',selection.tier);
   priorDraft=b.dataset.draft+'\nالتسكين المختار للاستفسار: '+tierLabel+'؛ السعر النهائي حسب تأكيد الشركة.\nرابط البرنامج: '+(url?.href||'')+context;
   if(selection){
     const set=(name,value)=>{const el=get(name);if(!el)return;familyFields.push({el,old:el.value,generated:String(value)});el.value=String(value);el.dispatchEvent(new Event('input',{bubbles:true}))};
     set('عدد الكبار',selection.adults);set('عدد الأطفال',selection.ages.length);
     familyDraft='\nاختيارات الأسرة التي أدخلها العميل: '+selection.summary+'؛ تصنيف الرضع منفصل ولا نحسبه أو نغيره تلقائيًا.';
     priorDraft+=familyDraft;
   }
   notes.value=priorDraft+(notes.value?'\n\n'+notes.value:'');
   for(const el of [dest,date,duration,notes])el.dispatchEvent(new Event('input',{bubbles:true}));applying=false;
   $('request').scrollIntoView({block:'start'});notes.focus({preventScroll:true});
 }
 for(const b of document.querySelectorAll('[data-dx-request]'))b.addEventListener('click',()=>applyRequest(b));
 function applyInquiryContext224(b,id,context){
   if(priorDraft&&priorOffer===id&&notes.value.startsWith(priorDraft)){
     // Keep an already transferred family, room, prior explicit questions
     // and customer-authored notes; preserve the managed family suffix.
     if(!priorDraft.includes(context)){
       const old=priorDraft,base=familyDraft?priorDraft.slice(0,-familyDraft.length):priorDraft;
       priorDraft=base+context+familyDraft;notes.value=priorDraft+notes.value.slice(old.length);
       notes.dispatchEvent(new Event('input',{bubbles:true}));
     }
     $('request').scrollIntoView({block:'start'});notes.focus({preventScroll:true});return;
   }
   applyRequest(b,null,context);
 }
 document.addEventListener('dx:departure-request223',e=>{
   const d=e.detail,card=cards.find(c=>c.dataset.id===d?.id),b=card?.querySelector('[data-dx-request]');
   const published=window.SafirDomesticStory222?.forCard(d?.id)?.meetingPoint;
   if(!b||!published||published!==d?.published)return;
   const context='\nالانطلاق كما هو منشور للبرنامج: '+published+'\nاستفساري: من فضلكم أكدوا نقطة التجمع الدقيقة والموعد ووقت الوصول.';
   applyInquiryContext224(b,d.id,context);
 });
 document.addEventListener('dx:policy-request224',e=>{
   const id=e.detail?.id,card=cards.find(c=>c.dataset.id===id),b=card?.querySelector('[data-dx-request]');
   const published=card?[...card.querySelectorAll('.dxPolicy224 [data-dx-policy-published]')].map(el=>el.textContent.trim()).filter(Boolean):[];
   if(!b||!published.length)return;
   const context='\nشروط السداد والإلغاء المنشورة للبرنامج:\n'+published.join('\n')+'\nاستفساري: من فضلكم أكدوا شروط السداد والتعديل والإلغاء وأي رسوم أو استرداد غير مذكور.';
   applyInquiryContext224(b,id,context);
 });
 document.addEventListener('dx:family-request',e=>{
   const d=e.detail,b=cards.find(c=>c.dataset.id===d?.id)?.querySelector('[data-dx-request]');
   if(!b||!Number.isInteger(d.adults)||d.adults<1||d.adults>1000||!['single','double','triple'].includes(d.tier)||!Array.isArray(d.ages)||d.ages.length>2||!d.ages.every(a=>Number.isInteger(a)&&a>=0&&a<=17))return;
   applyRequest(b,d);$('dx-family-request-status').textContent='تم نقل اختيارات الأسرة إلى نموذج الاستفسار؛ راجعها قبل التواصل.';
 });
 document.addEventListener('dx:family-changed',()=>{if(applying||!familyDraft)return;applying=true;invalidateFamily(true);applying=false});
 for(const name of ['عدد الكبار','عدد الأطفال','عدد الرضع'])get(name)?.addEventListener('input',()=>{if(applying||!familyDraft)return;applying=true;invalidateFamily(true);applying=false});

 form.addEventListener('reset',()=>{priorDraft=priorDate=priorDuration=priorDest=priorOffer=familyDraft='';familyFields=[]});
 document.addEventListener('dx:select-offer',e=>{
   if(!priorDraft||!priorOffer||e.detail===priorOffer)return;
   applying=true;if(dest.value===priorDest)dest.value='';if(date.value===priorDate)date.value='';if(duration.value===priorDuration)duration.value='';
   clearDraft();priorDate=priorDuration=priorDest='';
   for(const el of [dest,date,duration,notes])el.dispatchEvent(new Event('input',{bubbles:true}));applying=false;
 });

})();

(()=>{
 const records=[{"companyId":"lic-1247","companyName":"كادمار للسياحة","registeredLicense":"1247","licensedIdentitySource":"https://www.etaa-egypt.org/SitePages/CompanyDetails.aspx?licc=1247","verifiedDate":"2026-12-28","activity":"domestic","availability":"unknown","status":"source_published_candidate","currency":"EGP","unit":"person-trip","validUntil":null,"priceFinal":false,"images":[],"distributionPermission":"no images copied; use neutral Safir asset until exact permission","bookingStatus":"inquiry_only_after_review","id":"dom-kadmar1247-siwa-shali-20270125","sourceUrl":"https://kadmartravelegy.com/ar/tour/%D8%B1%D8%AD%D9%84%D8%A9-%D8%B3%D9%8A%D9%88%D8%A9-%D8%A3%D8%AC%D8%A7%D8%B2%D8%A9-%D9%86%D8%B5-%D8%A7%D9%84%D8%B3%D9%86%D8%A9-2027/","title":"سيوة – إجازة منتصف العام","destination":"سيوة","property":"سيوة شالي ريزورت","start":"2027-01-25","end":"2027-01-27","departureDate":"2027-01-25","days":3,"nights":2,"origin":"الإسكندرية","transport":"coach_return","board":"half_board","roomPricesEGP":{"single":9100,"double":7750,"triple":7750},"childRulesPublished":[{"minAge":2,"maxAgeExclusive":6,"amountEGP":2650},{"minAge":6,"maxAgeExclusive":12,"amountEGP":6250}],"childUnknown":"under2, occupancy/capacity and transport-seat specifics not stated","included":["إقامة ليلتين وإفطار وعشاء","انتقالات إسكندرية وسيوة ذهابًا وعودة","زيارة شالي والبحيرات والمعابد والمزارات المعلنة"],"excluded":["سفاري 4×4 والتزحلق على الرمال اختياري برسوم"],"depositPct":50,"notes":["إلغاء/استرداد قبل السفر بـ15 يوم وفق مصدر الشركة؛ لا إعادة تفسير","سعر الفرد في المزدوجة أو الثلاثية لا يعني سعر الغرفة أو الليلة","لا claim التوفر"],"evidenceLines":"120-140, 146-174"},{"companyId":"lic-1247","companyName":"كادمار للسياحة","registeredLicense":"1247","licensedIdentitySource":"https://www.etaa-egypt.org/SitePages/CompanyDetails.aspx?licc=1247","verifiedDate":"2026-12-28","activity":"domestic","availability":"unknown","status":"source_published_candidate","currency":"EGP","unit":"person-trip","validUntil":null,"priceFinal":false,"images":[],"distributionPermission":"no images copied; use neutral Safir asset until exact permission","bookingStatus":"inquiry_only_after_review","id":"dom-kadmar1247-luxor-jolievill-20270122","sourceUrl":"https://kadmartravelegy.com/ar/tour/%D8%B1%D8%AD%D9%84%D8%A9-%D8%A7%D9%84%D8%A3%D9%82%D8%B5%D8%B1-%D8%A3%D8%AC%D8%A7%D8%B2%D8%A9-%D9%86%D8%B5-%D8%A7%D9%84%D8%B3%D9%86%D8%A9-2027/","title":"الأقصر – إجازة منتصف العام","destination":"الأقصر","property":"جولي فيل كنج فالي الأقصر","start":"2027-01-22","end":"2027-01-25","departureDate":"2027-01-21","days":4,"nights":3,"origin":"الإسكندرية عبر القاهرة","transport":"sleep_train_out_flight_return_borg_el_arab","board":"half_board","roomPricesEGP":{"single":24500,"double":19250,"triple_family":20300},"childRulesPublished":[{"minAge":3,"maxAgeExclusive":6,"amountEGP":6800},{"minAge":6,"maxAgeExclusive":12,"amountEGP":12950}],"childUnknown":"under3/occupancy/bed/transport specifics not stated","included":["3 ليالٍ نصف إقامة","قطار النوم من القاهرة 21 يناير","طيران العودة إلى برج العرب 25 يناير","توصيل الإسكندرية/القاهرة وبرج العرب/الإسكندرية","المزارات المعلنة بالأقصر"],"excluded":["المنطاد برسوم اختيارية"],"depositPct":50,"notes":["21 يناير انطلاق القطار؛ 22 يناير بدء إقامة الفندق، لا حساب أربع ليالي بالفندق","عرض الثلاثية غرفة عائلية لا سعر الليلة","الإلغاء 15 يوم وفق المصدر"],"evidenceLines":"120-178"},{"companyId":"lic-1247","companyName":"كادمار للسياحة","registeredLicense":"1247","licensedIdentitySource":"https://www.etaa-egypt.org/SitePages/CompanyDetails.aspx?licc=1247","verifiedDate":"2026-12-28","activity":"domestic","availability":"unknown","status":"source_published_candidate","currency":"EGP","unit":"person-trip","validUntil":null,"priceFinal":false,"images":[],"distributionPermission":"no images copied; use neutral Safir asset until exact permission","bookingStatus":"inquiry_only_after_review","id":"dom-kadmar1247-nilestyle-20270129","sourceUrl":"https://kadmartravelegy.com/ar/tour/%D8%B1%D8%AD%D9%84%D8%A9-%D8%A7%D9%84%D8%A3%D9%82%D8%B5%D8%B1-%D9%88%D8%A3%D8%B3%D9%88%D8%A7%D9%86-%D8%B7%D9%8A%D8%B1%D8%A7%D9%86-%D9%86%D8%A7%D9%8A%D9%84-%D8%B3%D8%AA%D8%A7%D9%8A%D9%84-2027/","title":"الأقصر وأسوان بالطيران","destination":"الأقصر وأسوان","property":"مركب نايل ستايل","start":"2027-01-29","end":"2027-02-01","departureDate":"2027-01-29","days":4,"nights":3,"origin":"برج العرب","transport":"roundtrip_flight_borg_el_arab","board":"full_board","roomPricesEGP":{"single":45950,"double":34950,"triple":34950},"childRulesPublished":[{"sourceAge":"3 إلى 6","amountEGP":14950,"transportIncluded":true},{"sourceAge":"6 إلى 12","amountEGP":25500,"transportIncluded":true,"extraBed":true}],"childUnknown":"age6/12 exact boundary overlaps/not stated explicitly; under3 not stated; avoid family total until clarified","included":["3 ليالٍ بالمركب، وجبات كاملة","طيران برج العرب ذهابًا وعودة","انتقالات ومرشد والمزارات المعلنة"],"excluded":["البر الغربي غير مشمول","القرية النوبية وجزيرة النباتات اختياري برسوم"],"depositPct":50,"notes":["الثلاثية مزدوجة + سرير إضافي","لا افتراض تكلفة طفل 6/12 أو رضيع"],"evidenceLines":"120-172"},{"companyId":"lic-1247","companyName":"كادمار للسياحة","registeredLicense":"1247","licensedIdentitySource":"https://www.etaa-egypt.org/SitePages/CompanyDetails.aspx?licc=1247","verifiedDate":"2026-12-28","activity":"domestic","availability":"unknown","status":"source_published_candidate","currency":"EGP","unit":"person-trip","validUntil":null,"priceFinal":false,"images":[],"distributionPermission":"no images copied; use neutral Safir asset until exact permission","bookingStatus":"inquiry_only_after_review","id":"dom-kadmar1247-magic2-20270130","sourceUrl":"https://kadmartravelegy.com/ar/tour/%D8%B1%D8%AD%D9%84%D8%A9-%D8%A7%D9%84%D8%A3%D9%82%D8%B5%D8%B1-%D9%88%D8%A3%D8%B3%D9%88%D8%A7%D9%86-%D9%82%D8%B7%D8%A7%D8%B1-%D8%A7%D9%84%D9%86%D9%88%D9%85-%D9%85%D8%A7%D8%AC%D9%8A%D9%83-2-2027/","title":"الأقصر وأسوان بالقطار","destination":"الأقصر وأسوان","property":"مركب ماجيك 2","start":"2027-01-30","end":"2027-02-03","departureDate":"2027-01-30","days":5,"nights":4,"origin":"القاهرة","transport":"talgo_out_sleeper_return","board":"full_board","roomPricesEGP":{"single":38350,"double":25600,"triple":25600},"childRulesPublished":[{"sourceAge":"3 إلى 6","amountEGP":4150,"transportIncluded":true},{"sourceAge":"6 إلى 12","amountEGP":15450,"transportIncluded":true,"extraBed":true}],"childUnknown":"age 6 or12 boundary ambiguous; under3 undefined","included":["4 ليالٍ إقامة كاملة بالمركب","قطار تالجو وقطار نوم","الانتقالات والمرشد والمزارات المعلنة"],"excluded":["القرية النوبية وجزيرة النباتات والمنطاد رسوم اختيارية"],"depositPct":50,"priceBasis":"variable rail assumption EGP2360/person; different train fare difference; sleeper single cabin +1500 stated","notes":["الثلاثية مزدوجة مع سرير إضافي","لا يدخل في ترتيب أسعار نهائي أو عروض القاهرة+الاسكندرية مخلوطة"],"evidenceLines":"120-176"},{"companyId":"lic-1247","companyName":"كادمار للسياحة","registeredLicense":"1247","licensedIdentitySource":"https://www.etaa-egypt.org/SitePages/CompanyDetails.aspx?licc=1247","verifiedDate":"2026-12-29","activity":"domestic","availability":"unknown","status":"source_published_candidate","currency":"EGP","unit":"person-trip","validUntil":null,"priceFinal":false,"images":[],"distributionPermission":"no hotel images copied","bookingStatus":"inquiry_only_after_review","id":"dom-kadmar1247-kandaka-20270124","sourceUrl":"https://kadmartravelegy.com/ar/tour/%D8%B1%D8%AD%D9%84%D8%A9-%D8%A7%D9%84%D9%86%D9%88%D8%A8%D8%A9-%D8%A7%D9%84%D8%A8%D9%8A%D8%AA-%D8%A7%D9%84%D9%86%D9%88%D8%A8%D9%8A-%D9%83%D9%86%D8%AF%D8%A7%D9%83%D9%87-%D8%B9%D9%84%D9%89/","sourcePdf":"https://kadmartravelegy.com/wp-content/uploads/2026/12/kadmar-nubia-aswan-mid-year-kandaka-nubian-house-elite-train-2027.pdf","sourcePublishedDate":"2026-12-09","title":"النوبة – إجازة منتصف العام","destination":"أسوان","property":"البيت النوبي كنداكه","start":"2027-01-25","end":"2027-01-28","departureDate":"2027-01-24","days":4,"nights":3,"origin":"الإسكندرية","transport":"coach_to_cairo_elite_sleeper_return","board":"half_board","roomPricesEGP":{"single":16700,"double":14880,"triple":14880},"childRulesPublished":[{"sourceAge":"0 إلى 3","amountEGP":0},{"sourceAge":"3 إلى 6","amountEGP":5950,"transportIncluded":true,"extraBed":false},{"sourceAge":"6 إلى 12","amountEGP":9950,"transportIncluded":true,"extraBed":true}],"childUnknown":"overlapping boundary ages 3/6/12; PDF adds 11:99, maximum two children in double and none in triple; no automated pricing","included":["الإقامة 4 أيام / 3 ليالٍ بالإفطار والعشاء","قطار النوم الإيليت القاهرة–أسوان–القاهرة","أتوبيس من الإسكندرية إلى محطة القطار بالقاهرة والعكس","مرشد للمزارات المعلنة"],"excluded":["التكلفة النهائية للقطار تحتاج تأكيدًا؛ كابينة سنجل +2,000 عند اختيارها"],"depositPct":50,"priceBasis":"variable rail: conflicting 2900 and 4200 EGP roundtrip assumptions; confirm before booking, single sleeper cabin supplement +2000 if chosen","priceBasisConflict":true,"notes":["موعد القطار 24 يناير؛ الإقامة 25–28 يناير، توقيت الأتوبيس/محطة التجمع غير محدد","لا يدخل ميزانية مقارنة السعر المكتمل","سداد النصف عند التعاقد والباقي قبل السفر 15 يومًا، الحجز قبل 10 أيام كامل، لا إلغاء في العطلات"],"evidenceLines":"HTML 114–170; PDF pp1–2"}];
 const cairoParts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(p=>[p.type,p.value]));const dayNow=cairoParts.year+'-'+cairoParts.month+'-'+cairoParts.day;const activeRecords=records.filter(r=>r.departureDate>=dayNow);
 const $=x=>document.getElementById(x), money=v=>new Intl.NumberFormat('en-US').format(v)+' ج.م', tiers={single:'فردي',double:'ثنائي',triple:'ثلاثي',triple_family:'ثلاثي عائلي'};
 const rate=(r,t)=>t==='triple'&&r.roomPricesEGP.triple_family?['triple_family',r.roomPricesEGP.triple_family]:[t,r.roomPricesEGP[t]];
 function table(){let t=$('dx-tier').value,box=$('dx-compare');box.replaceChildren();for(const r of activeRecords){const [k,v]=rate(r,t);const row=document.createElement('div');row.className='dx-compare-row';row.textContent=r.title+' | '+tiers[k]+' | '+money(v)+' للفرد للرحلة | '+r.origin+' | '+r.nights+' ليالٍ | '+(r.priceBasisConflict?'أساس القطار متعارض (2,900/4,200) ويحتاج تأكيدًا':r.priceBasis?'نقل بسعر قابل للتغيير':'السعر المعلن يحتاج تأكيدًا');box.append(row)}}
 const sel=$('dx-family-trip');for(const r of activeRecords){const o=document.createElement('option');o.value=r.id;o.textContent=r.title;sel.append(o)}
 let selectedFamily=null;
 function family(){selectedFamily=null;$('dx-family-request').disabled=true;
 const r=activeRecords.find(x=>x.id===sel.value);if(!r){$('dx-family-result').textContent=activeRecords.length?'اختار رحلة عشان تحسب سعرها.':'لا توجد رحلات حالية لحساب الأسعار.';return}
 const t=$('dx-family-tier').value,[k,v]=rate(r,t),adultInput=$('dx-family-adults'),explicit=adultInput.value!==''&&adultInput.validity.valid&&Number.isInteger(Number(adultInput.value))&&Number(adultInput.value)>0, count=explicit?Number(adultInput.value):({single:1,double:2,triple:3}[t]),ages=[];let invalid=false;
 const a=[(explicit?'':'مثال فقط: ')+count+' '+(count===1?'بالغ':'بالغين')+' × '+money(v)+' = '+money(count*v)+' للبالغين فقط، '+tiers[k]];
 if(adultInput.value!==''&&!explicit){a.push('عدد البالغين الفعلي غير صالح.');invalid=true}
 if(explicit&&count!==({single:1,double:2,triple:3}[t]))a.push('توزيع الغرف للعدد المختار يحتاج تأكيدًا.');
 for(let i=1;i<=2;i++){const el=$('dx-child'+i);if(el.value==='')continue;const age=Number(el.value);if(!Number.isInteger(age)||age<0||age>17){a.push('الطفل '+i+': عمر غير صالح.');invalid=true;continue}ages.push(age);
  const exact=r.childRulesPublished.find(c=>Number.isInteger(c.minAge)&&Number.isInteger(c.maxAgeExclusive)&&age>=c.minAge&&age<c.maxAgeExclusive);
  a.push('الطفل '+i+' ('+age+' سنة): '+(exact?money(exact.amountEGP)+' سعر منشور حسب العمر فقط؛ الإشغال يحتاج تأكيدًا':'السعر غير قابل للحساب من العمر المعلن؛ يحتاج مراجعة الشركة.'))}
 if(r.priceBasis)a.push(r.priceBasisConflict?'أساس القطار متعارض (2,900/4,200 جنيه ذهابًا وعودة)؛ لا نعتمد أيهما قبل التأكيد.':'أساس القطار قابل للتغيير، غير مشمول في أي إجمالي نهائي.');
 a.push('إجمالي الأسرة غير مؤكد ولا نحسبه قبل تأكيد الإشغال والتكاليف.');
 if(!explicit)a.push('اكتب عدد البالغين الفعلي لتجهيز الاستفسار.');
 $('dx-family-result').textContent=a.join(' | ');
 if(explicit&&!invalid){selectedFamily={id:r.id,tier:t,tierLabel:tiers[k],adults:count,ages,summary:a.join(' | ')};$('dx-family-request').disabled=false}
 }
 $('dx-tier').addEventListener('change',table);for(const id of ['dx-family-trip','dx-family-tier','dx-family-adults','dx-child1','dx-child2'])$(id).addEventListener('input',()=>{document.dispatchEvent(new Event('dx:family-changed'));family()});$('dx-family-request').addEventListener('click',()=>{if(selectedFamily)document.dispatchEvent(new CustomEvent('dx:family-request',{detail:selectedFamily}))});table();family();
})();
(()=>{
 const cfg={"schema":2,"activity":"domestic","governorates":{"alexandria":"الإسكندرية","aswan":"أسوان","asyut":"أسيوط","beheira":"البحيرة","bani-suwayf":"بني سويف","cairo":"القاهرة","dakahlia":"الدقهلية","damietta":"دمياط","fayoum":"الفيوم","gharbia":"الغربية","giza":"الجيزة","ismailia":"الإسماعيلية","kafr-el-sheikh":"كفر الشيخ","luxor":"الأقصر","matrouh":"مطروح","minya":"المنيا","monufia":"المنوفية","new-valley":"الوادي الجديد","north-sinai":"شمال سيناء","port-said":"بورسعيد","qalyubia":"القليوبية","qena":"قنا","red-sea":"البحر الأحمر","sharqia":"الشرقية","sohag":"سوهاج","south-sinai":"جنوب سيناء","suez":"السويس"},"policy":{"availability":"unknown; never create cards just for configured governorates","sharedCompanyId":"lic-1247 unchanged","hotelIdentity":"existing canonical shared hotel IDs only after match, leave null rather than guessing","scope":"preview only, same pricing policy; favorites staged scoped separately; no public database mutation"},"records":[{"companyId":"lic-1247","companyName":"كادمار للسياحة","registeredLicense":"1247","licensedIdentitySource":"https://www.etaa-egypt.org/SitePages/CompanyDetails.aspx?licc=1247","verifiedDate":"2026-12-28","activity":"domestic","availability":"unknown","status":"source_published_candidate","currency":"EGP","unit":"person-trip","validUntil":null,"priceFinal":false,"images":[],"distributionPermission":"no images copied; use neutral Safir asset until exact permission","bookingStatus":"inquiry_only_after_review","id":"dom-kadmar1247-siwa-shali-20270125","sourceUrl":"https://kadmartravelegy.com/ar/tour/%D8%B1%D8%AD%D9%84%D8%A9-%D8%B3%D9%8A%D9%88%D8%A9-%D8%A3%D8%AC%D8%A7%D8%B2%D8%A9-%D9%86%D8%B5-%D8%A7%D9%84%D8%B3%D9%86%D8%A9-2027/","title":"سيوة – إجازة منتصف العام","destination":"سيوة","property":"سيوة شالي ريزورت","start":"2027-01-25","end":"2027-01-27","departureDate":"2027-01-25","days":3,"nights":2,"origin":"الإسكندرية","transport":"coach_return","board":"half_board","roomPricesEGP":{"single":9100,"double":7750,"triple":7750},"childRulesPublished":[{"minAge":2,"maxAgeExclusive":6,"amountEGP":2650},{"minAge":6,"maxAgeExclusive":12,"amountEGP":6250}],"childUnknown":"under2, occupancy/capacity and transport-seat specifics not stated","included":["إقامة ليلتين وإفطار وعشاء","انتقالات إسكندرية وسيوة ذهابًا وعودة","زيارة شالي والبحيرات والمعابد والمزارات المعلنة"],"excluded":["سفاري 4×4 والتزحلق على الرمال اختياري برسوم"],"depositPct":50,"notes":["إلغاء/استرداد قبل السفر بـ15 يوم وفق مصدر الشركة؛ لا إعادة تفسير","سعر الفرد في المزدوجة أو الثلاثية لا يعني سعر الغرفة أو الليلة","لا claim التوفر"],"evidenceLines":"120-140, 146-174","originGovernorateId":"alexandria","destinationGovernorateIds":["matrouh"],"boardingGovernorateId":"alexandria","originType":"departure","originLocationPublished":"الإسكندرية؛ نقطة الركوب الدقيقة غير منشورة","operatorHeadquartersGovernorateId":"cairo","operatorHQEvidence":"official footer: 12 Bilal Ibn Rabah, Heliopolis Cairo","hotelId":null,"hotelIdentityStatus":"requires shared hotel identity match; no duplicate or invented ID","seasonId":"winter-midyear-2027"},{"companyId":"lic-1247","companyName":"كادمار للسياحة","registeredLicense":"1247","licensedIdentitySource":"https://www.etaa-egypt.org/SitePages/CompanyDetails.aspx?licc=1247","verifiedDate":"2026-12-28","activity":"domestic","availability":"unknown","status":"source_published_candidate","currency":"EGP","unit":"person-trip","validUntil":null,"priceFinal":false,"images":[],"distributionPermission":"no images copied; use neutral Safir asset until exact permission","bookingStatus":"inquiry_only_after_review","id":"dom-kadmar1247-luxor-jolievill-20270122","sourceUrl":"https://kadmartravelegy.com/ar/tour/%D8%B1%D8%AD%D9%84%D8%A9-%D8%A7%D9%84%D8%A3%D9%82%D8%B5%D8%B1-%D8%A3%D8%AC%D8%A7%D8%B2%D8%A9-%D9%86%D8%B5-%D8%A7%D9%84%D8%B3%D9%86%D8%A9-2027/","title":"الأقصر – إجازة منتصف العام","destination":"الأقصر","property":"جولي فيل كنج فالي الأقصر","start":"2027-01-22","end":"2027-01-25","departureDate":"2027-01-21","days":4,"nights":3,"origin":"الإسكندرية عبر القاهرة","transport":"sleep_train_out_flight_return_borg_el_arab","board":"half_board","roomPricesEGP":{"single":24500,"double":19250,"triple_family":20300},"childRulesPublished":[{"minAge":3,"maxAgeExclusive":6,"amountEGP":6800},{"minAge":6,"maxAgeExclusive":12,"amountEGP":12950}],"childUnknown":"under3/occupancy/bed/transport specifics not stated","included":["3 ليالٍ نصف إقامة","قطار النوم من القاهرة 21 يناير","طيران العودة إلى برج العرب 25 يناير","توصيل الإسكندرية/القاهرة وبرج العرب/الإسكندرية","المزارات المعلنة بالأقصر"],"excluded":["المنطاد برسوم اختيارية"],"depositPct":50,"notes":["21 يناير انطلاق القطار؛ 22 يناير بدء إقامة الفندق، لا حساب أربع ليالي بالفندق","عرض الثلاثية غرفة عائلية لا سعر الليلة","الإلغاء 15 يوم وفق المصدر"],"evidenceLines":"120-178","originGovernorateId":"alexandria","destinationGovernorateIds":["luxor"],"boardingGovernorateId":"cairo","originType":"transfer_to_boarding","originLocationPublished":"توصيل من الإسكندرية إلى قطار النوم بالقاهرة؛ لا نقطة تجمع منشورة","operatorHeadquartersGovernorateId":"cairo","operatorHQEvidence":"official footer: 12 Bilal Ibn Rabah, Heliopolis Cairo","hotelId":null,"hotelIdentityStatus":"requires shared hotel identity match; no duplicate or invented ID","seasonId":"winter-midyear-2027"},{"companyId":"lic-1247","companyName":"كادمار للسياحة","registeredLicense":"1247","licensedIdentitySource":"https://www.etaa-egypt.org/SitePages/CompanyDetails.aspx?licc=1247","verifiedDate":"2026-12-28","activity":"domestic","availability":"unknown","status":"source_published_candidate","currency":"EGP","unit":"person-trip","validUntil":null,"priceFinal":false,"images":[],"distributionPermission":"no images copied; use neutral Safir asset until exact permission","bookingStatus":"inquiry_only_after_review","id":"dom-kadmar1247-nilestyle-20270129","sourceUrl":"https://kadmartravelegy.com/ar/tour/%D8%B1%D8%AD%D9%84%D8%A9-%D8%A7%D9%84%D8%A3%D9%82%D8%B5%D8%B1-%D9%88%D8%A3%D8%B3%D9%88%D8%A7%D9%86-%D8%B7%D9%8A%D8%B1%D8%A7%D9%86-%D9%86%D8%A7%D9%8A%D9%84-%D8%B3%D8%AA%D8%A7%D9%8A%D9%84-2027/","title":"الأقصر وأسوان بالطيران","destination":"الأقصر وأسوان","property":"مركب نايل ستايل","start":"2027-01-29","end":"2027-02-01","departureDate":"2027-01-29","days":4,"nights":3,"origin":"برج العرب","transport":"roundtrip_flight_borg_el_arab","board":"full_board","roomPricesEGP":{"single":45950,"double":34950,"triple":34950},"childRulesPublished":[{"sourceAge":"3 إلى 6","amountEGP":14950,"transportIncluded":true},{"sourceAge":"6 إلى 12","amountEGP":25500,"transportIncluded":true,"extraBed":true}],"childUnknown":"age6/12 exact boundary overlaps/not stated explicitly; under3 not stated; avoid family total until clarified","included":["3 ليالٍ بالمركب، وجبات كاملة","طيران برج العرب ذهابًا وعودة","انتقالات ومرشد والمزارات المعلنة"],"excluded":["البر الغربي غير مشمول","القرية النوبية وجزيرة النباتات اختياري برسوم"],"depositPct":50,"notes":["الثلاثية مزدوجة + سرير إضافي","لا افتراض تكلفة طفل 6/12 أو رضيع"],"evidenceLines":"120-172","originGovernorateId":"alexandria","destinationGovernorateIds":["luxor","aswan"],"boardingGovernorateId":"alexandria","originType":"departure","originLocationPublished":"مطار برج العرب؛ موعد التجمع غير منشور","operatorHeadquartersGovernorateId":"cairo","operatorHQEvidence":"official footer: 12 Bilal Ibn Rabah, Heliopolis Cairo","hotelId":null,"hotelIdentityStatus":"requires shared hotel identity match; no duplicate or invented ID","seasonId":"winter-midyear-2027"},{"companyId":"lic-1247","companyName":"كادمار للسياحة","registeredLicense":"1247","licensedIdentitySource":"https://www.etaa-egypt.org/SitePages/CompanyDetails.aspx?licc=1247","verifiedDate":"2026-12-28","activity":"domestic","availability":"unknown","status":"source_published_candidate","currency":"EGP","unit":"person-trip","validUntil":null,"priceFinal":false,"images":[],"distributionPermission":"no images copied; use neutral Safir asset until exact permission","bookingStatus":"inquiry_only_after_review","id":"dom-kadmar1247-magic2-20270130","sourceUrl":"https://kadmartravelegy.com/ar/tour/%D8%B1%D8%AD%D9%84%D8%A9-%D8%A7%D9%84%D8%A3%D9%82%D8%B5%D8%B1-%D9%88%D8%A3%D8%B3%D9%88%D8%A7%D9%86-%D9%82%D8%B7%D8%A7%D8%B1-%D8%A7%D9%84%D9%86%D9%88%D9%85-%D9%85%D8%A7%D8%AC%D9%8A%D9%83-2-2027/","title":"الأقصر وأسوان بالقطار","destination":"الأقصر وأسوان","property":"مركب ماجيك 2","start":"2027-01-30","end":"2027-02-03","departureDate":"2027-01-30","days":5,"nights":4,"origin":"القاهرة","transport":"talgo_out_sleeper_return","board":"full_board","roomPricesEGP":{"single":38350,"double":25600,"triple":25600},"childRulesPublished":[{"sourceAge":"3 إلى 6","amountEGP":4150,"transportIncluded":true},{"sourceAge":"6 إلى 12","amountEGP":15450,"transportIncluded":true,"extraBed":true}],"childUnknown":"age 6 or12 boundary ambiguous; under3 undefined","included":["4 ليالٍ إقامة كاملة بالمركب","قطار تالجو وقطار نوم","الانتقالات والمرشد والمزارات المعلنة"],"excluded":["القرية النوبية وجزيرة النباتات والمنطاد رسوم اختيارية"],"depositPct":50,"priceBasis":"variable rail assumption EGP2360/person; different train fare difference; sleeper single cabin +1500 stated","notes":["الثلاثية مزدوجة مع سرير إضافي","لا يدخل في ترتيب أسعار نهائي أو عروض القاهرة+الاسكندرية مخلوطة"],"evidenceLines":"120-176","originGovernorateId":"cairo","destinationGovernorateIds":["luxor","aswan"],"boardingGovernorateId":"cairo","originType":"departure","originLocationPublished":"القاهرة؛ محطة القطار الدقيقة غير منشورة","operatorHeadquartersGovernorateId":"cairo","operatorHQEvidence":"official footer: 12 Bilal Ibn Rabah, Heliopolis Cairo","hotelId":null,"hotelIdentityStatus":"requires shared hotel identity match; no duplicate or invented ID","seasonId":"winter-midyear-2027"},{"companyId":"lic-1247","companyName":"كادمار للسياحة","registeredLicense":"1247","licensedIdentitySource":"https://www.etaa-egypt.org/SitePages/CompanyDetails.aspx?licc=1247","verifiedDate":"2026-12-29","activity":"domestic","availability":"unknown","status":"source_published_candidate","currency":"EGP","unit":"person-trip","validUntil":null,"priceFinal":false,"images":[],"distributionPermission":"no hotel images copied","bookingStatus":"inquiry_only_after_review","id":"dom-kadmar1247-kandaka-20270124","sourceUrl":"https://kadmartravelegy.com/ar/tour/%D8%B1%D8%AD%D9%84%D8%A9-%D8%A7%D9%84%D9%86%D9%88%D8%A8%D8%A9-%D8%A7%D9%84%D8%A8%D9%8A%D8%AA-%D8%A7%D9%84%D9%86%D9%88%D8%A8%D9%8A-%D9%83%D9%86%D8%AF%D8%A7%D9%83%D9%87-%D8%B9%D9%84%D9%89/","sourcePdf":"https://kadmartravelegy.com/wp-content/uploads/2026/12/kadmar-nubia-aswan-mid-year-kandaka-nubian-house-elite-train-2027.pdf","sourcePublishedDate":"2026-12-09","title":"النوبة – إجازة منتصف العام","destination":"أسوان","property":"البيت النوبي كنداكه","start":"2027-01-25","end":"2027-01-28","departureDate":"2027-01-24","days":4,"nights":3,"origin":"الإسكندرية","transport":"coach_to_cairo_elite_sleeper_return","board":"half_board","roomPricesEGP":{"single":16700,"double":14880,"triple":14880},"childRulesPublished":[{"sourceAge":"0 إلى 3","amountEGP":0},{"sourceAge":"3 إلى 6","amountEGP":5950,"transportIncluded":true,"extraBed":false},{"sourceAge":"6 إلى 12","amountEGP":9950,"transportIncluded":true,"extraBed":true}],"childUnknown":"overlapping boundary ages 3/6/12; PDF adds 11:99, maximum two children in double and none in triple; no automated pricing","included":["الإقامة 4 أيام / 3 ليالٍ بالإفطار والعشاء","قطار النوم الإيليت القاهرة–أسوان–القاهرة","أتوبيس من الإسكندرية إلى محطة القطار بالقاهرة والعكس","مرشد للمزارات المعلنة"],"excluded":["التكلفة النهائية للقطار تحتاج تأكيدًا؛ كابينة سنجل +2,000 عند اختيارها"],"depositPct":50,"priceBasis":"variable rail: conflicting 2900 and 4200 EGP roundtrip assumptions; confirm before booking, single sleeper cabin supplement +2000 if chosen","priceBasisConflict":true,"notes":["موعد القطار 24 يناير؛ الإقامة 25–28 يناير، توقيت الأتوبيس/محطة التجمع غير محدد","لا يدخل ميزانية مقارنة السعر المكتمل","سداد النصف عند التعاقد والباقي قبل السفر 15 يومًا، الحجز قبل 10 أيام كامل، لا إلغاء في العطلات"],"evidenceLines":"HTML 114–170; PDF pp1–2","originGovernorateId":"alexandria","destinationGovernorateIds":["aswan"],"boardingGovernorateId":"cairo","originType":"coach_transfer_to_rail","originLocationPublished":"الإسكندرية بأتوبيس إلى محطة قطار القاهرة؛ القطار 24 يناير؛ تفاصيل التجمع تحتاج تأكيدًا","operatorHeadquartersGovernorateId":null,"operatorHQEvidence":"ETAA #1247 lists Alexandria registered address; original PDF labels Alexandria main office and Cairo office, but existing records contain Cairo HQ; canonical HQ needs review","hotelId":null,"hotelIdentityStatus":"operator published property; no independent official classification","seasonId":"winter-midyear-2027"}]}, records=cfg.records, $=id=>document.getElementById(id), ids=new Set(records.map(r=>r.id)), cards=[...document.querySelectorAll('[data-dx-card]')], byId=new Map(records.map(r=>[r.id,r])), govs=cfg.governorates;
 const region=$('dx-gov'), destgov=$('dx-destgov'), search=$('dx-search'), budget=$('dx-budget'), tier=$('dx-budget-tier'), show=$('dx-show');
 const fmt=x=>new Intl.NumberFormat('en-US').format(x)+' ج.م';
 for(const sel of [region,destgov]){sel.append(new Option('كل المحافظات',''));for(const k of Object.keys(govs))sel.append(new Option(govs[k],k))}
 const normalize=s=>String(s).normalize('NFKC').replace(/[\u064b-\u065f\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase().trim();
 const canonical='https://safiralharamain.com/umrah-catalogue/web-r1/services/travel.html';
 const dateCairo=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(p=>[p.type,p.value]));return p.year+'-'+p.month+'-'+p.day};
 const current=r=>r.departureDate>=dateCairo();
 const offerLink=(r,t)=>{const u=new URL(canonical);u.searchParams.set('offer',r.id);u.searchParams.set('room',t);u.searchParams.set('basis',r.priceBasis?'variable':'published');return u.href};
 const publicOfferLink=(r,t)=>{const item=window.SafirDomesticShare283?.[r.id];return item&&JSON.stringify(item.record)===JSON.stringify(r)&&item.approved===approved282(r)&&item.links?.[t]?item.links[t]:offerLink(r,t)};
 const price=(r,t)=>r.roomPricesEGP[t]??(t==='triple'?r.roomPricesEGP.triple_family:undefined);
 const key='safir-domestic-programs-v1';let saved=[],compared=[];
 try{const state=JSON.parse(localStorage.getItem(key)||'{}');saved=(state.favorites||[]).filter(x=>ids.has(x));compared=(state.compared||[]).filter(x=>ids.has(x)&&current(byId.get(x))).slice(0,4)}catch(e){}
 window.safirDomesticSelections190=()=>({favorite:saved.length,compare:compared.length});
 function persist(){try{localStorage.setItem(key,JSON.stringify({favorites:saved,compared:compared}))}catch(e){}}
 // Manually reviewed experience tags: each assignment is tied to the exact
 // published inclusion or optional/excluded text in that particular offer.
 // A new or edited offer does not inherit a tag without matching evidence.
 const sx='dom-kadmar1247-siwa-shali-20270125',lx='dom-kadmar1247-luxor-jolievill-20270122',ns='dom-kadmar1247-nilestyle-20270129',mg='dom-kadmar1247-magic2-20270130',nb='dom-kadmar1247-kandaka-20270124';
 const experienceTags=Object.freeze({
   heritage:{label:'مزارات وثقافة',short:'مزارات وثقافة',evidence:{[sx]:['included','زيارة شالي والبحيرات والمعابد والمزارات المعلنة'],[lx]:['included','المزارات المعلنة بالأقصر'],[ns]:['included','انتقالات ومرشد والمزارات المعلنة'],[mg]:['included','الانتقالات والمرشد والمزارات المعلنة'],[nb]:['included','مرشد للمزارات المعلنة']}},
   nile:{label:'إقامة على مركب نيلي',short:'مركب نيلي',evidence:{[ns]:['included','3 ليالٍ بالمركب، وجبات كاملة'],[mg]:['included','4 ليالٍ إقامة كاملة بالمركب']}},
   lakes:{label:'بحيرات ومزارات طبيعية',short:'بحيرات',evidence:{[sx]:['included','زيارة شالي والبحيرات والمعابد والمزارات المعلنة']}},
   safari:{label:'سفاري (اختياري برسوم)',short:'سفاري اختياري',evidence:{[sx]:['excluded','سفاري 4×4 والتزحلق على الرمال اختياري برسوم']}},
   balloon:{label:'منطاد (اختياري برسوم)',short:'منطاد اختياري',evidence:{[lx]:['excluded','المنطاد برسوم اختيارية'],[mg]:['excluded','القرية النوبية وجزيرة النباتات والمنطاد رسوم اختيارية']}},
   nubian:{label:'القرية النوبية / جزيرة النباتات (اختياري برسوم)',short:'زيارات اختيارية',evidence:{[ns]:['excluded','القرية النوبية وجزيرة النباتات اختياري برسوم'],[mg]:['excluded','القرية النوبية وجزيرة النباتات والمنطاد رسوم اختيارية']}},
   beach:{label:'شواطئ وبحر',short:'',evidence:{}},
   family:{label:'ملاءمة موثقة للعائلات',short:'',evidence:{}},
   day:{label:'رحلات اليوم الواحد',short:'',evidence:{}},
   rating:{label:'تقييمات عملاء موثقة',short:'',evidence:{}}
 });
 function verifiedExperiences(r){
   if(!r)return [];
   return Object.entries(experienceTags).flatMap(([key,tag])=>{const ev=tag.evidence[r.id];return ev&&Array.isArray(r[ev[0]])&&r[ev[0]].includes(ev[1])?[{key,label:tag.label,short:tag.short,optional:ev[0]==='excluded',evidence:ev[1]}]:[]});
 }
 window.SafirDomesticExperience225=Object.freeze({forCard(id){return verifiedExperiences(byId.get(id))}});
 const advanced=['dx-company','dx-from','dx-to','dx-days','dx-board','dx-transport','dx-experience','dx-date-preferred','dx-date-flex'].map($);
 const [company,from,to,days,board,transport,experience,preferredDate,dateFlex]=advanced;
 const islamic=$('dx-islamic282'),policy282=window.SafirDomesticIslamic282;const approved282=r=>!!policy282?.get(r);
 for(const [key,tag] of Object.entries(experienceTags))experience.append(new Option(tag.label,key));
 const displayBoard={half_board:'إفطار وعشاء',full_board:'إقامة كاملة'};
 const displayTransport={coach_return:'أتوبيس ذهاب وعودة',sleep_train_out_flight_return_borg_el_arab:'قطار نوم ذهاب وطيران عودة برج العرب',roundtrip_flight_borg_el_arab:'طيران ذهاب وعودة برج العرب',talgo_out_sleeper_return:'تالجو ذهاب وقطار نوم عودة',coach_to_cairo_elite_sleeper_return:'أتوبيس من الإسكندرية وقطار نوم إيليت من القاهرة'};
 for(const [el,field,labels] of [[company,'companyName',{}],[days,'days',{}],[board,'board',displayBoard],[transport,'transport',displayTransport]])for(const v of [...new Set(cfg.records.map(r=>r[field]))])el.append(new Option(labels[v]||String(v),String(v)));
 // Calendar-day matching against the actual published departure date only.
 // UTC calendar arithmetic prevents DST or local clock/time-zone drift.
 function shiftDeparture226(iso,days){
   if(!/^\d{4}-\d{2}-\d{2}$/.test(iso))return null;
   try{const d=new Date(iso+'T12:00:00Z');if(d.toISOString().slice(0,10)!==iso)return null;d.setUTCDate(d.getUTCDate()+days);const v=d.toISOString().slice(0,10);return /^\d{4}-\d{2}-\d{2}$/.test(v)?v:null}catch{return null}
 }
 function departureWindow226(){
   let lower=from.value,upper=to.value;
   if(preferredDate.value){
     const margin=dateFlex.value==='3'?3:dateFlex.value==='7'?7:0,lo=shiftDeparture226(preferredDate.value,-margin),hi=shiftDeparture226(preferredDate.value,margin);
     if(!lo||!hi)return {lower:'',upper:'',invalid:true};
     if(!lower||lo>lower)lower=lo;if(!upper||hi<upper)upper=hi;
   }
   return {lower,upper,invalid:!!(lower&&upper&&lower>upper)};
 }
 function syncDepartureWindow226(){
   dateFlex.disabled=!preferredDate.value;if(dateFlex.disabled)dateFlex.value='';
   const range=departureWindow226(),note=$('dx-date-window226');
   if(range.invalid){note.textContent='نطاق التواريخ غير صالح أو مش متقاطع؛ راجع التاريخ أو الفلاتر اليدوية.';return}
   if(preferredDate.value){note.textContent='بنبحث عن تاريخ الانطلاق المنشور'+(range.lower&&range.upper?' من '+range.lower+' إلى '+range.upper:'')+'؛ الفلاتر اليدوية للتاريخ بتتطبق مع المرونة. التوافر يحتاج تأكيدًا.';return}
   note.textContent='اختار تاريخ الانطلاق اللي يناسبك: نفس اليوم أو ٣ / ٧ أيام قبله وبعده. ده بحث بالمواعيد المنشورة، مش تأكيد حجز.';
 }
 function departurePass226(r){const range=departureWindow226();return !range.invalid&&(!range.lower||r.departureDate>=range.lower)&&(!range.upper||r.departureDate<=range.upper)}
 function advancedPass(r){return (!islamic.value||approved282(r))&&(!company.value||r.companyName===company.value)&&departurePass226(r)&&(!days.value||String(r.days)===days.value)&&(!board.value||r.board===board.value)&&(!transport.value||r.transport===transport.value)&&(!experience.value||verifiedExperiences(r).some(t=>t.key===experience.value));}
const matches=(r)=>{const q=normalize(search.value),b=budget.value===''?null:Number(budget.value);
  return current(r)&&advancedPass(r)&&(!region.value||r.originGovernorateId===region.value)&&(!destgov.value||r.destinationGovernorateIds.includes(destgov.value))&&(!q||normalize([r.title,r.destination,r.property,r.companyName,r.origin,r.originLocationPublished,govs[r.originGovernorateId],...r.destinationGovernorateIds.map(k=>govs[k]),...verifiedExperiences(r).flatMap(t=>[t.label,t.evidence])].join(' ')).includes(q))&&(!show.value||saved.includes(r.id))&&(b===null||(Number.isInteger(b)&&b>0&&b<=1000000&&!r.priceBasis&&Number.isFinite(price(r,tier.value))&&price(r,tier.value)<=b))};
 window.dxRegionalPass=c=>matches(byId.get(c.dataset.id));
 function refresh(){syncDepartureWindow226();clearImage();window.dxRenderFilters();let n=cards.filter(c=>!c.hidden).length;$('dx-region-result').textContent=(n===0?'مفيش برامج منشورة مطابقة':n===1?'برنامج واحد منشور مطابق':n===2?'برنامجان منشوران مطابقان':n<=10?n+' برامج منشورة مطابقة':n+' برنامجًا منشورًا مطابقًا')+'؛ التوافر غير مؤكد. '+(region.value?'محافظة الانطلاق: '+govs[region.value]:'كل محافظات الانطلاق');if(!n&&islamic.value){$('dx-region-result').textContent=records.some(r=>current(r)&&approved282(r))?'مفيش رحلات معتمدة بالضوابط الإسلامية تناسب باقي اختياراتك. جرّب تغيّر البحث.':'لسه مفيش رحلات معتمدة بالضوابط الإسلامية في العروض الحالية. قولنا طلبك وهنساعدك تدور.';return}if(!n){const tag=experienceTags[experience.value],available=tag&&records.some(r=>current(r)&&verifiedExperiences(r).some(t=>t.key===experience.value));$('dx-region-result').textContent+=tag&&!available?' لا يوجد حاليًا برنامج منشور بتصنيف موثق «'+tag.label+'» في عروضنا؛ تقدر تجهز استفسارًا، من غير وعد بالتوافر.':tag?' فيه برامج منشورة بالتجربة المختارة لكنها مش مطابقة لباقي الفلاتر؛ جرّب تعديل الاختيارات.':' مفيش عروض مؤكدة أو منشورة بالشروط دي في العروض الحالية؛ جرّب شروط تانية أو جهّز طلبًا.'}}
 const publicNumbers=()=>{const phones=(window.SafirBusinessContacts168?.list||[]).map(c=>c.phone);return [phones.slice(0,4).join('   |   '),phones.slice(4).join('   |   ')]};
 function publicPhoneFooter(ctx,w,y){ctx.fillStyle='#efe4cb';ctx.fillRect(40,y-30,w-80,105);ctx.font='bold 34px Shamel';ctx.direction='ltr';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#26392e';publicNumbers().forEach((v,i)=>ctx.fillText(v.replace(/\|/g,'-'),w/2,y+42*i,w-140))}
 let previewSequence206=0;
 function clearImage(){previewSequence206++;const cmp=$('dx-compare-image');if(cmp)cmp.remove();const panel=$('dx-image-preview');panel.hidden=true;panel.replaceChildren()}
 async function imagePreview(r){
   const panel=$('dx-image-preview'),seq=++previewSequence206;panel.replaceChildren();panel.hidden=false;
   if(!current(r)){clearImage();return}const selected=tier.value,v=price(r,selected),title=document.createElement('h4');title.textContent='معاينة صورة البرنامج · لم تُرسل';
   const loading=document.createElement('p'),cancel=document.createElement('button');loading.textContent='بنجهز صورة الوجهة…';cancel.type='button';cancel.className='btn light';cancel.textContent='إغلاق المعاينة';cancel.addEventListener('click',clearImage);panel.append(title,loading,cancel);
   const visual=window.SafirDomesticVisual190,style285=window.SafirDomesticShareStyle285,sourceSpec=visual?.spec(r.destination,r.property)||{};let source=sourceSpec,exact285=null;
   const c=document.createElement('canvas');c.setAttribute('aria-label','بطاقة معلومات الرحلة');c.style.maxWidth='100%';c.style.height='auto';
   const stale=()=>seq!==previewSequence206||panel.hidden||tier.value!==selected||!current(r);
   try{exact285=await style285.exact(r,selected,approved282(r),c);if(stale())return;
    if(!exact285){const [loaded,portrait]=await Promise.all([visual?.load?visual.load(r.destination,r.property):null,ownerPortrait220()]);source=loaded||sourceSpec;if(stale())return;await style285.draw(c,r,selected,v,approved282(r),source,portrait)}
   }catch(_){if(!stale())loading.textContent='الصورة أو خط سفير محملوش. جرّب تاني.';return}
   if(stale())return;panel.replaceChildren();const photoLabel=source.label||'صورة توضيحية للوجهة';
   const cap=document.createElement('textarea');cap.readOnly=true;cap.setAttribute('aria-label','نص معاينة المشاركة');cap.value=['رحلة '+r.title,'سفير الرحلات',approved282(r)?policy282.label:'',r.property,r.companyName,(r.priceBasisConflict?'قطار القاهرة: 24 يناير 2027؛ الإقامة 25–28 يناير':'موعد الانطلاق: '+r.departureDate),'محافظة الانطلاق: '+govs[r.originGovernorateId],'السعر المعلن للفرد: '+fmt(v),photoLabel+' · ليست صورة مكان الإقامة',source?.credit?'الصورة: '+source.credit+' · تم تصغيرها وتنعيم حوافها؛ المصدر: '+location.origin+location.pathname+'#dx-photo-credits':'',r.priceBasisConflict?'القطار: أساسان معلنان 2,900 / 4,200 جنيه؛ كابينة سنجل +2,000.':r.priceBasis?'النقل متغير':'','',...publicNumbers(),'','تفاصيل الرحلة:','',publicOfferLink(r,selected)].join('\n');
   const note=document.createElement('p');note.textContent=photoLabel+' · ليست صورة مكان الإقامة. يمكنك مشاركة الصورة والنص، أو حفظ الصورة ونسخ التفاصيل لإرفاقها بنفسك.';
   const close=document.createElement('button');close.type='button';close.className='btn light';close.textContent='إغلاق المعاينة';close.addEventListener('click',clearImage);const actions=document.createElement('div');actions.className='dx-share-actions';
   const make=(label)=>{const b=document.createElement('button');b.type='button';b.className='btn light';b.textContent=label;return b};
   const save=make('احفظ الصورة'),copy=make('انسخ التفاصيل'),share=make('شارك الصورة والرسالة معًا');share.hidden=true;
   const status=document.createElement('p');status.setAttribute('role','status');let file=null,data='';const fresh=()=>panel.contains(c)&&!panel.hidden&&tier.value===selected;
   save.disabled=true;copy.onclick=async()=>{if(!fresh())return;try{if(!navigator.clipboard?.writeText)throw Error('clipboard');await navigator.clipboard.writeText(cap.value);if(fresh())status.textContent='تم نسخ التفاصيل.'}catch{if(!fresh())return;cap.focus();cap.select();status.textContent='لم يتأكد النسخ التلقائي؛ حددنا النص لتنسخه بنفسك.'}};
   save.onclick=()=>{if(!fresh()||!data)return;const a=document.createElement('a');a.href=data;a.download='Safir-Trip-'+r.id+'.jpg';document.body.append(a);a.click();a.remove();status.textContent='طلبنا تنزيل الصورة؛ تأكد من حفظها قبل الإرفاق.'};
   share.onclick=async()=>{if(!fresh()||!file)return;try{await navigator.share({title:'رحلة '+r.title+' | '+r.departureDate,files:[file],text:cap.value});if(fresh())status.textContent='تم فتح خيارات المشاركة؛ لا نؤكد إرسال الرسالة.'}catch(e){if(fresh())status.textContent='لم تكتمل المشاركة. احفظ الصورة وانسخ التفاصيل لإرفاقها يدويًا.'}};
   const prepared=blob=>{if(!fresh()||!blob)return;file=new File([blob],'Safir-Trip-'+r.id+'.jpg',{type:'image/jpeg'});const reader=new FileReader();reader.onload=()=>{if(!fresh())return;data=String(reader.result);save.disabled=false;try{share.hidden=!(navigator.share&&navigator.canShare?.({files:[file],text:cap.value}))}catch{}};reader.onerror=()=>{if(fresh())status.textContent='تعذر تجهيز الصورة؛ أعد فتح البطاقة.'};reader.readAsDataURL(blob)};
   try{if(exact285)queueMicrotask(()=>prepared(exact285));else c.toBlob(prepared,'image/jpeg',.94)}catch{status.textContent='تعذر إنشاء الصورة؛ أعد فتح البطاقة.'}
   actions.append(share,save,copy,close);panel.append(title,c,cap,note,actions,status);panel.scrollIntoView({block:'nearest'});
 }
 const actionPaths220=Object.freeze({"favorite":"<path d=\"M20.8 8.4c0 4.1-4.7 7.6-8.8 11.1C7.9 16 3.2 12.5 3.2 8.4a4.9 4.9 0 0 1 8.8-3 4.9 4.9 0 0 1 8.8 3Z\"/>","compare":"<rect x=\"3\" y=\"4\" width=\"7\" height=\"16\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"16\" rx=\"1.5\"/><path d=\"M5.5 8h2m-2 4h2m-2 4h2m9-8h2m-2 4h2m-2 4h2\"/>","share":"<circle cx=\"18\" cy=\"5\" r=\"2.5\"/><circle cx=\"6\" cy=\"12\" r=\"2.5\"/><circle cx=\"18\" cy=\"19\" r=\"2.5\"/><path d=\"m8.2 10.7 7.6-4.4m-7.6 7 7.6 4.4\"/>"});
 const markAction220=(button,kind,caption)=>{button.classList.add('safirCardAction220');button.dataset.actionIcon220=kind;button.innerHTML='<svg class="safirActionIcon220" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+actionPaths220[kind]+'</svg>';const label=document.createElement('span');label.className='safirActionLabel220';label.setAttribute('aria-hidden','true');label.textContent=caption;button.append(label)};
 const selectionLabel220=(button,pressed,on,off)=>{button.setAttribute('aria-pressed',String(pressed));button.setAttribute('aria-label',pressed?on:off);button.title=pressed?on:off};
 function selectionTradeoffs221(chosen,t){
   if(chosen.length<2)return null;
   const block=document.createElement('section');block.className='card dxTrade221';
   const h=document.createElement('h3');h.textContent='الفرق بين الرحلات المختارة';block.append(h);
   const line=text=>{const p=document.createElement('p');p.textContent=text;block.append(p)};
   const groups=new Map;
   for(const r of chosen){const actualTier=t==='triple'&&r.roomPricesEGP.triple_family?'triple_family':t,v=price(r,t);
    if(r.currency!=='EGP'||r.unit!=='person-trip'||r.priceBasis||r.priceBasisConflict||!Number.isInteger(r.days)||!Number.isInteger(r.nights)||!Number.isFinite(v)||v<=0)continue;
    const key=[r.currency,r.unit,r.days,r.nights,actualTier].join('|');if(!groups.has(key))groups.set(key,[]);groups.get(key).push({r,v});
   }
   let comparedCount=0;
   for(const a of groups.values()){if(a.length<2)continue;comparedCount+=a.length;const ordered=a.slice().sort((x,y)=>x.v-y.v),low=ordered[0],high=ordered.at(-1);line('فرق سعر الفرد المعلن: '+fmt(high.v-low.v)+' بين '+low.r.title+' و'+high.r.title+'، نفس المدة والتسكين وأساس السعر. السعر والتوفر يحتاجوا تأكيدًا.')}
   if(comparedCount<chosen.length)line('لا نحسب فرقًا مباشرًا لرحلات تختلف مدتها أو أساس سعرها أو نوع إشغالها، أو النقل المتغير والمتعارض.');
   for(const r of chosen)line(r.title+': '+r.days+' أيام · '+r.nights+' ليالٍ · '+r.property+' · '+(displayBoard[r.board]||'الوجبات تحتاج تأكيدًا')+' · '+(displayTransport[r.transport]||'النقل يحتاج تأكيدًا'));
   line('اختلاف الخدمات لا يعني إن خدمة معينة هي سبب فرق السعر.');
   return block;
 }
 function updateSelection(){clearImage();for(const c of cards){const a=c.querySelector('[data-dx-link]');if(a)a.href=offerLink(byId.get(c.dataset.id),tier.value)}const box=$('dx-selection-rows');box.replaceChildren();const trade=selectionTradeoffs221(compared.map(id=>byId.get(id)).filter(Boolean),tier.value);if(trade)box.append(trade);$('dx-selection-count').textContent=saved.length+' محفوظة · '+compared.length+' للمقارنة (حد أقصى 4)';for(const id of compared){const r=byId.get(id),v=price(r,tier.value),row=document.createElement('div');row.className='dx-compare-row';row.textContent=r.title+' | '+fmt(v)+' للفرد | '+r.originLocationPublished+' | '+(r.priceBasisConflict?'أساس القطار متعارض (2,900/4,200) ويحتاج تأكيدًا':r.priceBasis?'نقل متغير':'سعر معلن غير مؤكد');if(approved282(r))row.prepend(policy282.badge());box.append(row)}
 for(const c of cards){const id=c.dataset.id;selectionLabel220(c.querySelector('[data-fav]'),saved.includes(id),'إزالة من المفضلة','حفظ في المفضلة');selectionLabel220(c.querySelector('[data-cmp]'),compared.includes(id),'إزالة من المقارنة','أضف إلى المقارنة')}
 $('dx-share-text').hidden=true;$('dx-share-text').value='';$('dx-share-status').textContent='';persist();window.dispatchEvent(new Event('safir-domestic-selection190'));refresh()}
 for(const c of cards){const r=byId.get(c.dataset.id);const meta=document.createElement('p');meta.className='dx-region-meta';meta.textContent='الانطلاق من '+govs[r.originGovernorateId]+' · '+r.originLocationPublished+' | الوجهة: '+r.destinationGovernorateIds.map(k=>govs[k]).join(' و')+(r.id==='dom-kadmar1247-kandaka-20270124'?' | مكتب الإسكندرية معلن؛ المقر الرئيسي يحتاج مراجعة السجل (ليس نقطة الانطلاق)':' | مقر الشركة: القاهرة (ليس نقطة الانطلاق)');c.querySelector('dl').before(meta);
 if(policy282){if(approved282(r))c.dataset.islamic282='approved';c.append(policy282.details(r));}
 const bar=document.createElement('div');bar.className='dx-actions';const f=document.createElement('button');f.className='btn light';f.type='button';f.dataset.fav='';markAction220(f,'favorite','المفضلة');f.addEventListener('click',()=>{saved=saved.includes(r.id)?saved.filter(id=>id!==r.id):[...saved,r.id];updateSelection()});
 const cmp=document.createElement('button');cmp.className='btn light';cmp.type='button';cmp.dataset.cmp='';markAction220(cmp,'compare','قارن');cmp.addEventListener('click',()=>{if(!compared.includes(r.id)&&compared.length>=4){$('dx-share-status').textContent='اختار 4 برامج بحد أقصى';return}compared=compared.includes(r.id)?compared.filter(id=>id!==r.id):[...compared,r.id];updateSelection()});const imgButton=document.createElement('button');imgButton.type='button';imgButton.className='btn light';imgButton.dataset.dxImage='';markAction220(imgButton,'share','معاينة المشاركة');imgButton.setAttribute('aria-label','معاينة بطاقة المشاركة');imgButton.title='معاينة بطاقة المشاركة';imgButton.addEventListener('click',()=>imagePreview(r));const link=document.createElement('a');link.className='btn light';link.dataset.dxLink='';link.textContent='تفاصيل الرحلة';link.href=offerLink(r,tier.value);link.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();if(!current(r))return;saveCurrent(r.id);history.pushState({dxDetailInPage:true,dxNavSnapshot:navSnapshot()},'',offerLink(r,tier.value));applyLink(true)});bar.append(link,f,cmp,imgButton);c.querySelector('[data-dx-request]').before(bar)}
 // The filter's explicit room choice is the initial calculator room; manual
// calculator changes remain possible without silently changing search criteria.
function syncFamilyRoom265(){
 const room=$('dx-family-tier'), comparison=$('dx-tier'), v=tier.value;
 if(!['single','double','triple'].includes(v))return;
 if(room.value!==v){room.value=v;room.dispatchEvent(new Event('input',{bubbles:true}))}
 if(comparison.value!==v){comparison.value=v;comparison.dispatchEvent(new Event('change',{bubbles:true}))}
}
function syncReviewedFamily265(){
 syncFamilyRoom265();const trip=$('dx-family-trip'),visible=cards.filter(c=>!c.hidden&&current(byId.get(c.dataset.id))).map(c=>c.dataset.id);
 if(!visible.includes(trip.value))trip.value=visible[0]||'';
 // Programmatically setting a value doesn't fire input; recompute once after
 // the trip, room and explicitly entered adult count are all final.
 $('dx-family-adults').dispatchEvent(new Event('input',{bubbles:true}));
}
for(const el of [region,destgov,search,budget,show,islamic,...advanced])el.addEventListener('input',refresh);
tier.addEventListener('input',()=>{updateSelection();syncFamilyRoom265()});
document.addEventListener('dx:sentence-applied265',syncReviewedFamily265);
 for(const id of ['dx-dest','dx-origin','dx-month','dx-basis','dx-reset'])$(id).addEventListener(id==='dx-reset'?'click':'change',()=>{if(id==='dx-reset')islamic.value=experience.value=preferredDate.value=dateFlex.value=from.value=to.value='';refresh()});
 $('dx-region-reset').addEventListener('click',()=>{region.value=destgov.value=search.value=budget.value=show.value=islamic.value='';for(const el of advanced)el.value='';tier.value='double';updateSelection();syncFamilyRoom265()});
 $('dx-region-request').addEventListener('click',()=>{const f=document.querySelector('#request form'),el=f.elements.namedItem('المحافظة / المدينة (اختياري)');if(el&&region.value){el.value=govs[region.value];el.dispatchEvent(new Event('input',{bubbles:true}))}document.querySelector('#request').scrollIntoView({block:'start'})});
 $('dx-share').addEventListener('click',async()=>{if(!compared.length){$('dx-share-status').textContent='اختار رحلات للمقارنة أولًا';return}const text=$('dx-share-text');text.value='سفير الرحلات — مقارنة الأسعار المعلنة\nالصور توضيحية للوجهات وليست صور أماكن الإقامة.\n'+compared.map(id=>{const r=byId.get(id);const credit=window.SafirDomesticVisual190?.spec(r.destination,r.property)?.credit;return r.title+(approved282(r)?' | '+policy282.label:'')+' | '+r.property+' | '+(r.priceBasisConflict?'قطار القاهرة 24 يناير 2027، الإقامة 25–28 يناير':r.departureDate+' → '+r.end)+' | '+r.originLocationPublished+' | '+fmt(price(r,tier.value))+' للفرد للرحلة، التسكين '+tier.selectedOptions[0].textContent+(r.priceBasisConflict?' | القطار: أساسان معلنان 2,900 / 4,200؛ سنجل +2,000':r.priceBasis?' | النقل متغير':'')+(credit?'\nالصورة: '+credit+' · تم تصغيرها وقصها؛ المصدر: '+location.origin+location.pathname+'#dx-photo-credits':'')+'\nتفاصيل الرحلة: '+publicOfferLink(r,tier.value)}).join('\n\n')+'\n\n'+publicNumbers().join('\n');text.hidden=false;$('dx-share-status').textContent='النص جاهز للنسخ، ولن تُرسل رسالة تلقائيًا.';
 const old=$('dx-compare-image');if(old)old.remove();const box=document.createElement('div');box.id='dx-compare-image';text.after(box);
 const c=document.createElement('canvas');c.width=1600;c.height=190+compared.length*260+225;c.style.maxWidth='100%';c.style.height='auto';c.setAttribute('aria-label','بطاقة مقارنة العروض المعلنة بصور وجهات توضيحية');c.hidden=true;const wait=document.createElement('p');wait.textContent='بنجهز صور الوجهات…';box.append(wait,c);
 const ctx=c.getContext('2d');ctx.fillStyle='#faf8f2';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#322b23';ctx.fillRect(0,0,1600,150);
 const line=(t,y,size,color='#322b23',width=1000)=>{ctx.direction='rtl';ctx.textAlign='right';ctx.font='bold '+size+'px Shamel';ctx.fillStyle=color;ctx.fillText(t,1500,y,width)};
 let portrait;try{await window.SafirDomesticShareStyle285.ready();portrait=await ownerPortrait220()}catch(_){wait.textContent='تعذر تحميل صورة سفير؛ جرّب مرة أخرى.';return}if(!box.isConnected)return;line('أصل المقام - سفير الرحلات - مقارنة البرامج',100,50,'#fff',1250);paintPortrait220(ctx,portrait,42,10,126);
 const selected=tier.value, idsSnapshot=compared.join(','),caption=text.value,visual=window.SafirDomesticVisual190,rows=compared.map(id=>byId.get(id)),sources=await Promise.all(rows.map(r=>visual?.load?visual.load(r.destination,r.property):null));if(!box.isConnected||tier.value!==selected||compared.join(',')!==idsSnapshot||text.hidden)return;rows.forEach((r,i)=>{const y=235+i*260;let lbl='رسم توضيحي لنوع الرحلة';if(visual){lbl=visual.draw?visual.draw(ctx,sources[i],50,y-45,410,172):(visual.paint(ctx,visual.kind(r.destination,r.property),50,y-45,410,172),lbl);ctx.direction='rtl';ctx.textAlign='center';ctx.font='bold 23px Shamel';ctx.fillStyle='#322b23';ctx.fillText(lbl,255,y+153,410);ctx.font='20px Shamel';ctx.fillText('ليست صورة مكان الإقامة',255,y+179,410);if(sources[i]?.credit){ctx.direction='ltr';ctx.font='17px Arial';ctx.fillText(sources[i].credit+' · cropped',255,y+201,410)}}if(approved282(r))policy282.paint(ctx,50,y-45,410,45);line(r.title,y,44);line(r.property+' - '+(r.priceBasisConflict?'قطار القاهرة 24 يناير · الإقامة 25–28 يناير':r.departureDate),y+64,37);line('سعر معلن: '+fmt(price(r,selected))+' للفرد - '+tier.selectedOptions[0].textContent,y+134,45);if(r.priceBasisConflict||r.priceBasis)line(r.priceBasisConflict?'القطار: أساسان معلنان 2,900 / 4,200 جنيه':'النقل متغير',y+196,33,'#aa3b2e')});
 publicPhoneFooter(ctx,1600,c.height-150);line('باقي التفاصيل على سفير',c.height-35,35,'#322b23',1400);wait.remove();c.hidden=false;
 const valid=()=>box.isConnected&&tier.value===selected&&compared.join(',')===idsSnapshot&&!text.hidden;
 const make=t=>{const b=document.createElement('button');b.type='button';b.className='btn light';b.textContent=t;return b};const save=make('احفظ صورة المقارنة'),copy=make('انسخ تفاصيل المقارنة'),share=make('شارك صورة المقارنة والتفاصيل');save.disabled=true;share.hidden=true;box.append(save,copy,share);
 let data='',file=null;try{data=c.toDataURL('image/jpeg',.94);c.toBlob(blob=>{if(!valid()||!blob)return;file=new File([blob],'Safir-Domestic-Compare.jpg',{type:'image/jpeg'});save.disabled=false;try{share.hidden=!(navigator.share&&navigator.canShare?.({files:[file],text:caption}))}catch{}},'image/jpeg',.94)}catch{}
 save.onclick=()=>{if(!valid()||!data)return;const a=document.createElement('a');a.href=data;a.download='Safir-Domestic-Compare.jpg';document.body.append(a);a.click();a.remove();$('dx-share-status').textContent='طلبنا تنزيل الصورة؛ تأكد من حفظها.'};
 copy.onclick=async()=>{if(!valid())return;try{if(!navigator.clipboard?.writeText)throw Error('clipboard');await navigator.clipboard.writeText(caption);if(valid())$('dx-share-status').textContent='تم نسخ التفاصيل.'}catch{if(!valid())return;text.focus();text.select();$('dx-share-status').textContent='لم يتأكد النسخ التلقائي؛ انسخ النص المحدد يدويًا.'}};
 share.onclick=async()=>{if(!valid()||!file)return;try{await navigator.share({title:'مقارنة رحلات سفير',files:[file],text:caption});if(valid())$('dx-share-status').textContent='انتهت خيارات المشاركة؛ لا نؤكد إرسالها.'}catch{if(valid())$('dx-share-status').textContent='لم تكتمل المشاركة، احفظ الصورة وانسخ التفاصيل.'}}});
 function applyLink(preserveSearch=false){const params=new URLSearchParams(location.search),id=params.get('offer'),status=$('dx-link-status');for(const c of cards)c.classList.remove('dx-linked');status.hidden=true;if(!id)return;
   const r=byId.get(id);if(!r||!current(r)){status.hidden=false;status.textContent='الرحلة المطلوبة غير متاحة في القائمة الحالية. تصفح العروض الأخرى.';return}
   document.dispatchEvent(new CustomEvent('dx:select-offer',{detail:id}));const t=params.get('room'),b=params.get('basis');if(['single','double','triple'].includes(t)&&Number.isFinite(price(r,t)))tier.value=t;
   if(b&&b!==(r.priceBasis?'variable':'published')){status.hidden=false;status.textContent='تم تحديث وصف أساس السعر طبقًا للإعلان الحالي.'}
   if(!preserveSearch){region.value=destgov.value=search.value=budget.value=show.value=islamic.value='';for(const el of advanced)el.value='';for(const k of ['dx-dest','dx-origin','dx-month','dx-basis'])$(k).value=''}
   updateSelection();const c=cards.find(c=>c.dataset.id===id);c.classList.add('dx-linked');
   // A details action expands the offer data, never unrelated comments or conditions.
   const more=c.querySelector('.dxMore221');if(more)more.open=true;
   c.scrollIntoView({block:'start'});$('dx-family-trip').value=id;$('dx-family-tier').value=tier.value;$('dx-family-tier').dispatchEvent(new Event('input'));
 }
 // Domestic header and native-service nav stay inside this activity.
 const go207=$('dx-search-go207');if(go207)go207.addEventListener('click',()=>{refresh();$('dx-region-result').scrollIntoView({block:'center'})});const localTargets={compare:'dx-selection',favorites:'dx-region'};
 const navFields=['dx-gov','dx-destgov','dx-search','dx-budget','dx-show','dx-islamic282','dx-budget-tier','dx-dest','dx-origin','dx-month','dx-basis','dx-company','dx-from','dx-to','dx-days','dx-board','dx-transport','dx-experience','dx-date-preferred','dx-date-flex','dx-family-trip','dx-family-tier','dx-family-adults','dx-child1','dx-child2','dx-tier'];
 const navSnapshot=()=>Object.fromEntries(navFields.map(k=>[k,$(k).value]));
 function saveCurrent(focusId=null){history.replaceState({...history.state,dxNavSnapshot:navSnapshot(),dxNavScroll:window.scrollY,dxNavFocus:focusId,dxMoreOpen:cards.filter(c=>c.querySelector('.dxMore221')?.open).map(c=>c.dataset.id)},'')}
 function restoreNav(obj){if(!obj||typeof obj!=='object')return;for(const k of navFields)if(typeof obj[k]==='string')$(k).value=obj[k];updateSelection();$('dx-family-tier').dispatchEvent(new Event('input'));$('dx-tier').dispatchEvent(new Event('change'))}
 function restoreScroll(state){if(!state||!Number.isFinite(state.dxNavScroll))return;
   if(Array.isArray(state.dxMoreOpen))for(const c of cards){const more=c.querySelector('.dxMore221');if(more)more.open=state.dxMoreOpen.includes(c.dataset.id)}
   requestAnimationFrame(()=>requestAnimationFrame(()=>{window.scrollTo({top:state.dxNavScroll,behavior:'instant'});const card=cards.find(c=>c.dataset.id===state.dxNavFocus);if(card&&!card.hidden)card.querySelector('[data-dx-link]')?.focus({preventScroll:true})}))
 }
 for(const a of document.querySelectorAll('.safirServiceNav43 a')){
   const label=a.textContent.trim(),mode=label==='المقارنة'?'compare':label==='المفضلة'?'favorites':null;
   if(mode){a.dataset.dxNav=mode;a.href='#'+localTargets[mode]}
 }
 function localNav(mode){
   if(!localTargets[mode])return;
   if(mode==='favorites'){
     region.value=destgov.value=search.value=budget.value=islamic.value='';
     for(const el of advanced)el.value='';
     for(const k of ['dx-dest','dx-origin','dx-month','dx-basis'])$(k).value='';
     show.value='favorites';updateSelection();
   }
   $(localTargets[mode]).scrollIntoView({block:'start'});
 }
 for(const a of document.querySelectorAll('a[data-dx-nav]'))a.addEventListener('click',e=>{
   const mode=a.dataset.dxNav;if(!localTargets[mode])return;
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
   e.preventDefault();const hash='#'+localTargets[mode];
   if(location.hash!==hash||history.state?.dxNavMode!==mode){saveCurrent();history.pushState({dxNavMode:mode},'',location.pathname+hash)}
   applyLink(true);localNav(mode);
 });
 for(const a of document.querySelectorAll('a[href="#dx-region"]:not([data-dx-nav])'))a.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();saveCurrent();
   history.pushState({dxNavSnapshot:navSnapshot()},'',location.pathname+'#dx-region');applyLink(true);$('dx-region').scrollIntoView({block:'start'});
 });
 // #dx-region alone is always the ordinary search shortcut. Only an
 // explicitly chosen favorites action can change the filter to favorites.
 function localHash(){if(location.hash==='#dx-selection')localNav('compare');if(location.hash==='#dx-region'&&history.state?.dxNavMode==='favorites')localNav('favorites')}
 // Story and timeline read the same validated offer records, never a second
 // travel schedule, private source-ad link, derived price, or inferred time.
 function storyRecord222(r){
   const card=cards.find(c=>c.dataset.id===r.id);if(!card)return null;
   const field=name=>{const row=[...card.querySelectorAll('dl div')].find(x=>x.querySelector('dt')?.textContent.trim().startsWith(name));return row?.querySelector('dd')?.textContent.trim()||''};
   const included=Array.isArray(r.included)?r.included.map(String):[],excluded=Array.isArray(r.excluded)?r.excluded.map(String):[];
   return Object.freeze({id:r.id,title:r.title,destination:r.destination,property:r.property,departureDate:r.departureDate,start:r.start,end:r.end,days:r.days,nights:r.nights,origin:r.originLocationPublished||r.origin,baseOrigin:r.origin,meetingPoint:typeof r.originLocationPublished==='string'?r.originLocationPublished:'',transport:field('النقل'),board:field('الوجبات'),included:Object.freeze(included),excluded:Object.freeze(excluded),
     explicitReturn:included.find(x=>/العودة/.test(x)&&/[0-9٠-٩]/.test(x)&&/طيران|قطار|أتوبيس/.test(x))||'',variableTransport:!!r.priceBasis});
 }
 window.SafirDomesticStory222=Object.freeze({
   forCard(id){const r=byId.get(id);return r?storyRecord222(r):null},
   offersFor(destination){
     const matches=records.filter(r=>current(r)&&(r.destination===destination||(r.destination==='الأقصر وأسوان'&&['الأقصر','أسوان'].includes(destination))));
     return matches.sort((a,b)=>Number(b.destination===destination)-Number(a.destination===destination)).map(storyRecord222).filter(Boolean);
   },
   askDeparture(id){
     const r=byId.get(id);if(!r||!current(r)||typeof r.originLocationPublished!=='string'||!r.originLocationPublished)return false;
     document.dispatchEvent(new CustomEvent('dx:departure-request223',{detail:{id:r.id,published:r.originLocationPublished}}));return true;
   },
   askPolicy(id){
     const r=byId.get(id),card=cards.find(c=>c.dataset.id===id);
     if(!r||!current(r)||!card?.querySelector('.dxPolicy224 [data-dx-policy-published]'))return false;
     document.dispatchEvent(new CustomEvent('dx:policy-request224',{detail:{id:r.id}}));return true;
   },
   openOffer(id){
     const r=byId.get(id),card=cards.find(c=>c.dataset.id===id);if(!r||!card||!current(r))return false;
     const hidden=card.hidden;
     if(!hidden){card.querySelector('[data-dx-link]')?.click();return true}
     // Opening a different offer is intentional. Preserve the previous search
     // in history, and expose only through the existing direct-link path.
     saveCurrent();history.pushState({dxDetailInPage:true,dxStoryExpose:true,dxNavSnapshot:navSnapshot()},'',offerLink(r,tier.value));applyLink(false);return true;
   }
 });
 // Advisor reads the same live public records and invokes the existing card handlers.
 const advisorRooms299={single:'فردي',double:'ثنائي',triple:'ثلاثي'};
 function advisorCard299(id,room='double'){
   const r=byId.get(id),card=cards.find(c=>c.dataset.id===id);
   if(!r||!card||!current(r)||!/^\d{4}-\d{2}-\d{2}$/.test(r.departureDate)||!Number.isFinite(Date.parse(r.departureDate+'T00:00:00Z'))||r.hidden===true||r.published===false||['draft','hidden','archived','expired','rejected'].includes(r.status)||!Object.hasOwn(advisorRooms299,room))return null;
   const v=price(r,room);if(!Number.isFinite(v)||v<=0)return null;
   const visual=window.SafirDomesticVisual190?.spec(r.destination,r.property)||{};
   let image='';try{const u=new URL(visual.wide||visual.src||'',location.href);if(u.origin===location.origin&&u.pathname.startsWith('/umrah-catalogue/web-r1/services/assets/img/')&&/\.(?:jpe?g|webp|png)$/i.test(u.pathname))image=u.href}catch(_){}
   return {id:r.id,title:r.title,company:r.companyName,license:r.registeredLicense,property:r.property,origin:govs[r.originGovernorateId]||r.origin,departure:r.departureDate,days:r.days,room,per:v,price:fmt(v),basis:'سعر الفرد في غرفة '+({single:'فردية',double:'ثنائية',triple:'ثلاثية'}[room]),image,imageLabel:visual.label||'صورة توضيحية للوجهة',islamic:approved282(r),variable:!!r.priceBasis,url:offerLink(r,room),saved:saved.includes(id),compared:compared.includes(id)}
 }
 function advisorSearch299(c={}){
   if(c.budget!==undefined&&c.basis!=='person')return {error:c.basis==='total'?'ميزانية الأسرة محتاجة حاسبة الرحلة. اختار السعر للفرد أو افتح الحاسبة قبل ما نحدد إجمالي الأسرة.':'ميزانيتك دي للفرد ولا إجمالي الأسرة؟'};
   if(c.room===0)return {error:'الرحلات الداخلية هنا فيها فردي وثنائي وثلاثي، مش رباعي. تحب أنهي تسكين؟'};
   let room=c.room===1?'triple':c.room===2?'double':c.kind==='فردي'?'single':'double';
   if(c.budget!==undefined&&c.room===undefined&&c.kind!=='فردي')return {error:'اختار التسكين اللي يناسبك: فردي، ثنائي، ولا ثلاثي؟ عشان نقارن السعر على نفس الأساس.'};
   const validDate=s=>!s||(/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s+'T00:00:00Z')));
   if(!validDate(c.from)||!validDate(c.to)||c.from&&c.to&&c.from>c.to)return {error:'راجع تاريخ السفر اللي يناسبك.'};
   const destination=normalize(c.destination||''),origin=normalize(c.origin||'');
   const rows=records.filter(r=>current(r)&&(!c.islamic||approved282(r))&&(!destination||normalize(r.destination).includes(destination)||r.destinationGovernorateIds.some(k=>normalize(govs[k])===destination))&&(!origin||normalize(govs[r.originGovernorateId]||'')===origin||normalize(r.originLocationPublished||'').includes(origin))&&(!c.from||r.departureDate>=c.from)&&(!c.to||r.departureDate<=c.to)&&(!c.duration||r.days===c.duration)&&(!c.company||normalize(r.companyName)===normalize(c.company)))
    .map(r=>advisorCard299(r.id,room)).filter(r=>r&&(!c.budget||r.per<=c.budget));
   rows.sort((a,b)=>a.per-b.per||a.departure.localeCompare(b.departure)||a.id.localeCompare(b.id));return {ids:rows.map(x=>x.id),room}
 }
 function advisorAction299(action,id,room='double',adults){
   const r=byId.get(id),card=cards.find(c=>c.dataset.id===id);if(!advisorCard299(id,room)||!card)return null;
   if(action==='favorite'){card.querySelector('[data-fav]')?.click();return saved.includes(id)}
   if(action==='compare'){if(!compared.includes(id))card.querySelector('[data-cmp]')?.click();return compared.includes(id)}
   if(['details','inquiry','image'].includes(action)){tier.value=room;tier.dispatchEvent(new Event('input',{bubbles:true}));if(Number.isInteger(adults)&&adults>=1&&adults<=50){const input=$('dx-family-adults');input.value=String(adults);input.dispatchEvent(new Event('input',{bubbles:true}))}
    if(action==='details')return window.SafirDomesticStory222.openOffer(id);
    if(action==='inquiry'){card.querySelector('[data-dx-request]')?.click();return true}
    card.querySelector('[data-dx-image]')?.click();return true}
   return null
 }
 window.SafirDomesticAdvisor299=Object.freeze({search:advisorSearch299,card:advisorCard299,action:advisorAction299});
 addEventListener('popstate',()=>{const st=history.state;if(st?.dxNavSnapshot)restoreNav(st.dxNavSnapshot);applyLink(!!st?.dxDetailInPage&&!st?.dxStoryExpose);if(!st?.dxNavSnapshot)localHash();restoreScroll(st)});
 updateSelection();if(history.state?.dxDetailInPage&&history.state?.dxNavSnapshot)restoreNav(history.state.dxNavSnapshot);applyLink(!!history.state?.dxDetailInPage&&!history.state?.dxStoryExpose);localHash();
})();

