/* Offline pilot: private, device-only practical tools. No automatic location or data transmission. */
const T2_KEY='safirTripCompanion2';
const T2_DEFAULT=()=>({city:'',hotelHint:'',meetingHint:'',check:[],notes:[],people:2,expenses:[]});
const t2Clean=(x,max=120)=>typeof x==='string'?x.trim().slice(0,max):'';
const t2Int=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
function t2Read(){
 const d=T2_DEFAULT();let s;try{s=read(T2_KEY,d)}catch(e){return d}
 if(!s||typeof s!=='object')return d;
 d.city=['مكة المكرمة','المدينة المنورة'].includes(s.city)?s.city:'';
 d.hotelHint=t2Clean(s.hotelHint,120);d.meetingHint=t2Clean(s.meetingHint,120);
 d.check=Array.isArray(s.check)?s.check.slice(0,50).filter(x=>x&&t2Clean(x.title)).map(x=>({title:t2Clean(x.title),done:x.done===true})):[];
 d.notes=Array.isArray(s.notes)?s.notes.slice(0,60).filter(x=>x&&['lost','memory'].includes(x.kind)&&t2Clean(x.text,400)).map(x=>({kind:x.kind,text:t2Clean(x.text,400),date:t2Clean(x.date,10),done:x.done===true})):[];
 d.people=t2Int(s.people,2,20)?s.people:2;
 d.expenses=Array.isArray(s.expenses)?s.expenses.slice(0,100).filter(x=>x&&t2Int(x.cents,1,10000000)&&t2Int(x.payer,1,d.people)).map(x=>({title:t2Clean(x.title,80)||'مصروف مشترك',cents:x.cents,payer:x.payer})):[];
 return d
}
function t2Save(s,msg='تم الحفظ على جهازك فقط'){
 try{
  save(T2_KEY,s);const serial=JSON.stringify(s);let actual=null,temporary=false;
  try{actual=localStorage.getItem((typeof WEB_PREFIX==='undefined'?'':WEB_PREFIX)+T2_KEY)}catch(e){temporary=true}
  if(actual!==serial){
   if(JSON.stringify(t2Read())!==serial){notice('تعذر الحفظ. بياناتك السابقة لم تُمسح.');return false}
   temporary=true
  }
  render();notice(temporary?'حفظ مؤقت في الذاكرة فقط؛ قد يضيع عند إغلاق الصفحة.':msg);return true
 }catch(e){notice('تعذر الحفظ. بياناتك السابقة لم تُمسح.');return false}
}
let t2Tab='haram';
const T2_TABS=[['haram','وضع الحرم'],['lost','أنا تايه'],['card','بطاقتي'],['phrases','ترجمة'],['split','المصروفات'],['journal','يومياتي']];
function t2Choose(k){if(T2_TABS.some(x=>x[0]===k)){t2Tab=k;render();$('viewport').scrollTop=0;window.scrollTo(0,0);const h=$('t2Heading');if(h)h.focus({preventScroll:true})}}
function t2Button(label,action,cls=''){return '<button type="button" class="'+cls+'" onclick="'+action+'">'+esc(label)+'</button>'}
function t2Field(id,label,value='',max=120){return '<label for="'+id+'">'+esc(label)+'</label><input id="'+id+'" maxlength="'+max+'" value="'+esc(value)+'" autocomplete="off">'}
function t2Hotel(){
 let h={},m={},t={};try{const s=travel103Read();h=s.hotel||{};m=s.meeting||{};t=read('myTrip09',{})||{}}catch(e){}
 return {ar:t2Clean(h.ar||t.hotel),en:t2Clean(h.en),building:t2Clean(h.building),landmark:t2Clean(h.landmark),meeting:t2Clean(m.location),meetingDescription:t2Clean(m.description),meetingTime:t2Clean(m.time,40)}
}
function t2RenderCard(s,h){const line2=(label,x)=>x?'<p><b>'+esc(label)+':</b> <span dir="auto">'+esc(x)+'</span></p>':'';
 return '<section class="card t2-card"><small>أعرض البطاقة لموظف رسمي أو للمشرف عند الحاجة، مش للنشر العام</small><h3>أحتاج مساعدة في الرجوع</h3><p lang="en" dir="ltr">Please help me return to my hotel or meeting point.</p>'+line2('المدينة',s.city)+line2('الفندق',h.ar||h.en)+line2('Hotel',h.en&&h.ar?h.en:'')+line2('علامة مميزة أو عنوان عام',s.hotelHint||h.landmark||h.building)+line2('نقطة التجمع',s.meetingHint||h.meeting)+(h.meetingTime?line2('وقت التجمع الذي سجلته',h.meetingTime.replace('T',' · ')):'')+(!h.ar&&!h.en?'<p class="notice">لم تحفظ اسم الفندق بعد.</p>':'')+'</section>'}
function t2MapQuery(s,key,h){
 const q=key==='hotel'?(h.ar||h.en):key==='meeting'?(s.meetingHint||h.meeting):key==='pharmacy'?'صيدلية':key==='shops'?'متاجر قريبة':'';
 if(!q||!s.city)return '';return q+'، '+s.city+'، السعودية'
}
function t2Map(key){const s=t2Read(),q=t2MapQuery(s,key,t2Hotel());if(!q)return notice('اختار المدينة واحفظ الاسم أولًا من البطاقة.');if(!confirm('هتفتح خرائط Google وترسل اسم المكان العام والمدينة فقط. محتاج إنترنت. تابع؟'))return;
 const a=document.createElement('a');a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);a.target=typeof Device==='undefined'?'_blank':'_self';a.rel='noopener noreferrer';document.body.appendChild(a);a.click();a.remove()
}
function t2Emergency(){return '<section class="card t2-emergency"><h3>لو فيه خطر أو حالة طارئة في السعودية</h3><div class="t2-actions"><a href="tel:911">الطوارئ <b dir="ltr">911</b></a><a href="tel:997">الإسعاف <b dir="ltr">997</b></a><a href="tel:999">الشرطة <b dir="ltr">999</b></a></div><small>هتفتح تطبيق الاتصال عند الضغط، ومش هيتم الاتصال تلقائيًا من الصفحة. 911 موحد في مكة والمدينة. المصدر: <a href="https://my.gov.sa/ar/emergency-contact" target="_blank" rel="noopener noreferrer">المنصة الوطنية السعودية</a> · <a href="https://998.gov.sa/en/Page/News/655/" target="_blank" rel="noopener noreferrer">الدفاع المدني</a>. تمت المراجعة 26 ديسمبر 2026.</small></section>'}
function t2Haram(s,h){
 return '<section class="card t2-focus"><h3>وضع الحرم</h3><p>اختصارات كبيرة من غير زحمة. اتبع تعليمات الأمن والمنظمين، ولا تعتمد على التطبيق لتحديد القرب أو الطريق.</p><div class="t2-actions">'+t2Button('أنا تايه','t2Choose(\'lost\')','primary')+t2Button('عرض بطاقتي','t2Choose(\'card\')')+navigate('ritualCounter','عداد الأشواط','')+navigate('meeting103','نقطة التجمع','')+navigate('hotel103','بيانات الفندق','')+navigate('bus103','مكان الباص','')+'</div></section>'+t2RenderCard(s,h)+t2Emergency()+ '<section class="card"><h3>خدمات عامة</h3><p class="sub">البحث في خرائط Google يحتاج الإنترنت ويعرض النتائج من الخرائط، مش قوائم أو توصيات مخزنة. التطبيق لا يطلب موقعك ولا يرسله.</p><div class="t2-actions">'+t2Button('البحث عن صيدليات في المدينة','t2Map(\'pharmacy\')')+t2Button('البحث عن متاجر في المدينة','t2Map(\'shops\')')+'</div></section>'
}
function t2Lost(s,h){return '<section class="card t2-focus"><h3>لو اتوهت أو انفصلت عن المجموعة</h3><ol><li>قف في مكان آمن بعيد عن حركة الزحام. اتبع تعليمات الأمن.</li><li>اطلب المساعدة من موظف رسمي أو نقطة إرشاد، واعرض بطاقتك.</li><li>لو تعرف رقم مشرفك، اتصل بيه بنفسك من هاتفك.</li><li>لو في إصابة أو خطر، اطلب من الأمن الاتصال بالطوارئ.</li></ol></section>'+t2RenderCard(s,h)+'<div class="t2-actions">'+t2Button('تعديل البطاقة','t2Choose(\'card\')')+t2Button('فتح بحث الفندق في الخرائط','t2Map(\'hotel\')')+t2Button('فتح بحث نقطة التجمع','t2Map(\'meeting\')')+navigate('trip09','بيانات مشرفي المحفوظة على جهازي','')+'</div>'+t2Emergency()}
function t2Card(s,h){
 return t2RenderCard(s,h)+'<section class="card"><h3>بيانات البطاقة الاختيارية</h3><form onsubmit="t2SaveCard(event)"><label for="t2City">المدينة</label><select id="t2City"><option value="">اختار المدينة</option>'+['مكة المكرمة','المدينة المنورة'].map(x=>'<option '+(s.city===x?'selected ':'')+'value="'+x+'">'+x+'</option>').join('')+'</select>'+t2Field('t2HotelHint','عنوان عام أو علامة للفندق (بدون موقع شخصي)',s.hotelHint)+t2Field('t2MeetingHint','نقطة تجمع عامة تعرفها بنفسك',s.meetingHint)+'<p class="sub">لا تكتب جواز السفر أو رقم الغرفة أو بيانات صحية أو موقعك اللحظي.</p><button class="primary">حفظ البطاقة</button></form><div class="t2-actions">'+navigate('hotel103','تعديل اسم الفندق','')+navigate('meeting103','تعديل نقطة التجمع والصورة','')+'</div></section><section class="card"><h3>بحث أو مشاركة اختيارية</h3><p class="sub">مشاركة البطاقة لا تشمل موقع GPS أو رقم المشرف أو الصور أو اليوميات. أنت تختار التطبيق والمستلم. لا يوجد إرسال تلقائي.</p><div class="t2-actions">'+t2Button('مشاركة اسم الفندق والمدينة فقط','t2Share()')+t2Button('فتح الفندق على الخرائط','t2Map(\'hotel\')')+'</div></section>'
}
function t2SaveCard(e){e.preventDefault();const s=t2Read();s.city=$('t2City').value;s.hotelHint=t2Clean($('t2HotelHint').value);s.meetingHint=t2Clean($('t2MeetingHint').value);t2Save(s)}
function t2ShareText(s,h){return s.city&&(h.ar||h.en)?'الفندق / Hotel: '+(h.ar||h.en)+'\nالمدينة / City: '+s.city:''}
async function t2Share(){
 const text=t2ShareText(t2Read(),t2Hotel());if(!text)return notice('احفظ الفندق والمدينة الأول.');
 if(!confirm('هيتم فتح قائمة المشاركة لاختيار المستلم بنفسك. البيانات التي ستشاركها:\n'+text+'\nمتابعة؟'))return;
 if(typeof navigator.share!=='function')return notice('المشاركة المباشرة مش متاحة هنا. استخدم عرض البطاقة بنفسك.');
 try{await navigator.share({title:'بطاقة الرجوع للفندق',text})}catch(e){if(e.name!=='AbortError')notice('لم تكتمل المشاركة. استخدم البطاقة على الشاشة.')}
}
const T2_PHRASES=[
['الطريق','أنا تائه وأحتاج مساعدة.','I am lost and need help.'],['الطريق','أين هذا الفندق؟','Where is this hotel?'],['الطريق','أين أقرب نقطة إرشاد رسمية؟','Where is the nearest official information point?'],['الطريق','أين مدخل / مخرج هذا المكان؟','Where is the entrance / exit?'],['الطريق','أين نقطة التجمع؟','Where is the meeting point?'],['النقل','أين موقف الحافلات؟','Where is the bus stop?'],['النقل','هل هذه الحافلة تذهب إلى الفندق؟','Does this bus go to the hotel?'],['النقل','كم تكلفة الرحلة؟','How much does the ride cost?'],['الخدمات','أين دورة المياه؟','Where is the restroom?'],['الخدمات','أين أقرب صيدلية؟','Where is the nearest pharmacy?'],['الخدمات','أين أجد ماء للشرب؟','Where can I get drinking water?'],['الطوارئ','أحتاج طبيبًا أو مساعدة طبية.','I need a doctor or medical help.'],['الطوارئ','اتصل بالإسعاف من فضلك.','Please call an ambulance.'],['الطوارئ','فقدت حقيبتي.','I have lost my bag.'],['الطوارئ','لم أستطع الوصول إلى مجموعتي.','I cannot reach my group.']];
let t2PhraseFilter='الكل';
function t2Phrases(){return '<section class="card"><h3>قاموس سريع عربي / English</h3><small>جُمل ثابتة دون إنترنت. اعرض الجملة للشخص اللي قدامك.</small><label for="t2PhraseFilter">التصنيف</label><select id="t2PhraseFilter" onchange="t2PhraseFilter=this.value;render()">'+['الكل','الطريق','النقل','الخدمات','الطوارئ'].map(x=>'<option '+(x===t2PhraseFilter?'selected ':'')+'>'+x+'</option>').join('')+'</select></section>'+T2_PHRASES.filter(x=>t2PhraseFilter==='الكل'||x[0]===t2PhraseFilter).map(x=>'<section class="card t2-phrase"><b>'+esc(x[1])+'</b><p lang="en" dir="ltr">'+esc(x[2])+'</p></section>').join('')}
function t2Cents(v){let m=String(v).trim().match(/^(\d{1,6})(?:\.(\d{1,2}))?$/);if(!m)return null;let n=Number(m[1])*100+Number((m[2]||'').padEnd(2,'0'));return t2Int(n,1,10000000)?n:null}
function t2Balance(n,items){const paid=Array(n).fill(0);for(const i of items)paid[i.payer-1]+=i.cents;const total=paid.reduce((a,b)=>a+b,0),q=Math.floor(total/n),r=total%n;return {total,rows:paid.map((p,i)=>({person:i+1,paid:p,share:q+(i<r?1:0),diff:p-q-(i<r?1:0)}))}}
function t2Money(c){return (c/100).toFixed(2)+' ر.س'}
function t2Split(s){const b=t2Balance(s.people,s.expenses);
 return '<section class="card"><h3>تقسيم المصروفات بالتساوي</h3><p class="sub">سجل المبلغ الفعلي واللي دفعه؛ الحساب بالريال والهلالات. أفراد بأرقام بدل الأسماء لحماية الخصوصية. لا توجد تحويلات مالية.</p><form onsubmit="t2People(event)"><label for="t2PeopleCount">عدد الأفراد</label><input id="t2PeopleCount" type="number" min="2" max="20" step="1" required value="'+s.people+'"><button class="minor">حفظ العدد</button></form></section><form class="card" onsubmit="t2AddExpense(event)"><h3>مصروف مشترك</h3>'+t2Field('t2Expense','وصف المصروف (اختياري)','',80)+'<label for="t2Amount">المبلغ بالريال</label><input id="t2Amount" type="text" inputmode="decimal" required placeholder="مثلاً 12.50"><label for="t2Payer">مين دفع؟</label><select id="t2Payer">'+Array.from({length:s.people},(_,i)=>'<option value="'+(i+1)+'">فرد '+(i+1)+'</option>').join('')+'</select><button class="primary">أضف المصروف</button></form><section class="card"><h3>الإجمالي '+t2Money(b.total)+'</h3><small>لو فيه باقي جزء من هللة، بيتوزع هللة واحدة للأفراد الأوائل؛ مجموع الحصص يساوي الإجمالي.</small>'+b.rows.map(x=>'<div class="t2-balance"><b>فرد '+x.person+'</b><span>دفع '+t2Money(x.paid)+' · حصته '+t2Money(x.share)+'</span><strong>'+esc(x.diff>0?'له '+t2Money(x.diff):x.diff<0?'عليه '+t2Money(-x.diff):'متساوي')+'</strong></div>').join('')+'</section><section class="card"><h3>المصروفات الفعلية</h3>'+s.expenses.map((x,i)=>'<div class="t2-balance"><span>'+esc(x.title)+' · '+t2Money(x.cents)+' · فرد '+x.payer+'</span>'+t2Button('حذف','t2Delete(\'expenses\','+i+')','minor')+'</div>').join('')+(s.expenses.length?'':'<p class="sub">لم تسجل مصروفًا.</p>')+'</section>'
}
function t2People(e){e.preventDefault();const s=t2Read(),n=Number($('t2PeopleCount').value);if(!t2Int(n,2,20))return notice('اختار من 2 إلى 20.');if(s.expenses.length&&n!==s.people)return notice('امسح المصروفات المسجلة أولًا قبل تغيير عدد الأفراد.');s.people=n;t2Save(s)}
function t2AddExpense(e){e.preventDefault();const s=t2Read(),c=t2Cents($('t2Amount').value.replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace('٫','.')),payer=Number($('t2Payer').value);if(!c||!t2Int(payer,1,s.people))return notice('راجع المبلغ (حتى 100000 ريال، منزلتان عشريتان) والفرد.');if(s.expenses.length>=100)return notice('وصلت للحد 100 مصروف. احذف مصروفًا أولًا.');s.expenses.push({title:t2Clean($('t2Expense').value,80)||'مصروف مشترك',payer,cents:c});t2Save(s)}
function t2Journal(s){return '<section class="card"><h3>قائمة خاصة بالرحلة</h3><small>مش بديل لقائمة تجهيز السفر الأساسية.</small>'+navigate('packing','قائمة التجهيز الأساسية','full')+'<form onsubmit="t2AddCheck(event)">'+t2Field('t2Check','مهمة خاصة بي')+'<button class="primary">أضف المهمة</button></form>'+s.check.map((x,i)=>'<div class="t2-balance"><label class="checkLine"><input type="checkbox" '+(x.done?'checked ':'')+'onchange="t2Tick(\'check\','+i+',this.checked)"><span>'+esc(x.title)+'</span></label>'+t2Button('حذف','t2Delete(\'check\','+i+')','minor')+'</div>').join('')+'</section><section class="card"><h3>مفقوداتي وذكرياتي</h3><form onsubmit="t2AddNote(event)"><label for="t2Kind">النوع</label><select id="t2Kind"><option value="lost">شيء مفقود</option><option value="memory">ذكرى شخصية</option></select><label for="t2Note">وصف مختصر</label><textarea id="t2Note" maxlength="400" required placeholder="من غير بيانات جواز السفر أو الموقع الخاص أو رقم الغرفة"></textarea><button class="primary">حفظ الملاحظة</button></form>'+s.notes.map((x,i)=>'<article class="t2-note"><small>'+esc(x.kind==='lost'?'مفقوداتي':'ذكرياتي')+' · '+esc(x.date)+'</small><p dir="auto">'+esc(x.text)+'</p>'+(x.kind==='lost'?'<label class="checkLine"><input type="checkbox" '+(x.done?'checked ':'')+'onchange="t2Tick(\'notes\','+i+',this.checked)">تم العثور عليه</label>':'')+t2Button('حذف','t2Delete(\'notes\','+i+')','minor')+'</article>').join('')+'</section>'}
function t2AddCheck(e){e.preventDefault();const s=t2Read(),title=t2Clean($('t2Check').value);if(!title)return notice('اكتب المهمة.');if(s.check.length>=50)return notice('الحد 50 مهمة.');s.check.push({title,done:false});t2Save(s)}
function t2AddNote(e){e.preventDefault();const s=t2Read(),text=t2Clean($('t2Note').value,400),kind=$('t2Kind').value;if(!text||!['lost','memory'].includes(kind))return notice('راجع الملاحظة.');if(s.notes.length>=60)return notice('الحد 60 ملاحظة.');s.notes.push({kind,text,date:new Date().toISOString().slice(0,10),done:false});t2Save(s)}
function t2Tick(key,i,done){if(!['check','notes'].includes(key))return;const s=t2Read();if(!t2Int(i,0,s[key].length-1))return;s[key][i].done=!!done;t2Save(s)}
function t2Delete(key,i){if(!['check','notes','expenses'].includes(key))return;const s=t2Read();if(!t2Int(i,0,s[key].length-1)||!confirm('حذف هذا السجل من جهازك؟'))return;s[key].splice(i,1);t2Save(s)}
function t2Clear(){if(!confirm('تمسح بيانات رفيق الحرم فقط (البطاقة الإضافية والمصروفات المشتركة والمهمات والملاحظات)؟ بيانات الرحلة والفندق القديمة والمفضلة ستظل زي ما هي.'))return;t2Save(T2_DEFAULT(),'تم مسح بيانات رفيق الحرم')}
function travelPhase2Home(){
 const s=t2Read(),h=t2Hotel(),content={haram:()=>t2Haram(s,h),lost:()=>t2Lost(s,h),card:()=>t2Card(s,h),phrases:t2Phrases,split:()=>t2Split(s),journal:()=>t2Journal(s)};
 if(!Object.prototype.hasOwnProperty.call(content,t2Tab))t2Tab='haram';
 return head('رفيق الحرم والطوارئ')+'<div class="t2-wrap" dir="rtl"><p class="notice">أدوات بدون إنترنت بعد تحميل التطبيق/الصفحة. بيانات إضافية على جهازك فقط؛ لا تسجيل حساب أو تتبع. المتصفح قد يمسحها عند حذف بيانات الموقع.</p><div class="t2-tabs" role="group" aria-label="أدوات رفيق الحرم">'+T2_TABS.map(([k,v])=>'<button type="button" aria-pressed="'+(k===t2Tab)+'" onclick="t2Choose(\''+k+'\')">'+esc(v)+'</button>').join('')+'</div><h2 tabindex="-1" id="t2Heading">'+esc(T2_TABS.find(x=>x[0]===t2Tab)[1])+'</h2>'+content[t2Tab]()+'<details class="card"><summary>خصوصية ومسح البيانات</summary><p class="sub">البيانات الإضافية محفوظة في التخزين المحلي لهذا الجهاز فقط وغير مشفرة. لا تسجل معلومات حساسة. مسح بيانات رفيق الحرم لن يمسح الفندق والتجمع القديم؛ عدلهم من أدوات الرحلة الأصلية.</p>'+t2Button('مسح بيانات رفيق الحرم','t2Clear()','minor')+'</details></div>'
}
