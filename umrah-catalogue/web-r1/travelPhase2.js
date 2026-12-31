/* Offline pilot: private, device-only practical tools. No automatic location or data transmission. */
const T2_KEY='safirTripCompanion2';
const T2_DEFAULT=()=>({city:'',hotelHint:'',meetingHint:'',check:[],notes:[],people:2,expenses:[]});
const t2Clean=(x,max=120)=>typeof x==='string'?x.trim().slice(0,max):'';
const t2Int=(x,min,max)=>Number.isSafeInteger(x)&&x>=min&&x<=max;
// A memory's optional photo is re-encoded into a small JPEG on the device. Never persist the original file or upload it.
const T2_MEMORY_PHOTO_LIMIT=110000,T2_MEMORY_TOTAL_LIMIT=900000;
const t2MemoryPhoto=x=>typeof x==='string'&&x.length<=T2_MEMORY_PHOTO_LIMIT&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(x)?x:'';
function t2ReadNote(x){
 if(!x||!['lost','memory'].includes(x.kind))return null;
 const note={kind:x.kind,text:t2Clean(x.text,400),date:t2Clean(x.date,10),done:x.done===true};
 if(x.kind==='memory'){
  const place=t2Clean(x.place,120),photo=t2MemoryPhoto(x.photo);
  if(place)note.place=place;
  if(photo)note.photo=photo;
  if(note.text||place||photo)return note;
 }else if(note.text)return note;
 return null
}

function t2Read(){
 const d=T2_DEFAULT();let s;try{s=read(T2_KEY,d)}catch(e){return d}
 if(!s||typeof s!=='object')return d;
 d.city=['مكة المكرمة','المدينة المنورة'].includes(s.city)?s.city:'';
 d.hotelHint=t2Clean(s.hotelHint,120);d.meetingHint=t2Clean(s.meetingHint,120);
 d.check=Array.isArray(s.check)?s.check.slice(0,50).filter(x=>x&&t2Clean(x.title)).map(x=>({title:t2Clean(x.title),done:x.done===true})):[];
 d.notes=Array.isArray(s.notes)?s.notes.slice(0,60).map(t2ReadNote).filter(Boolean):[];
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
 photoShare116.text('بطاقة الرجوع للفندق',text)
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
function t2LocalDate(){
 const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')
}
function t2DateOk(x){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(x)||x.slice(0,4)==='0000')return false;
 try{return new Date(x+'T12:00:00Z').toISOString().slice(0,10)===x}catch(_){return false}
}
function t2MemoryCard(x,i){
 const fields=[['date','التاريخ',x.date],['place','المكان',x.place],['text','الملاحظة',x.text],['photo','الصورة',x.photo]].filter(a=>a[2]);
 return '<article class="card t2-note t2MemoryCard27"><small class="tag">✦ ذكرى شخصية</small>'+
 (x.date?'<p class="sub"><bdi>'+esc(x.date)+'</bdi></p>':'')+
 (x.place?'<h4 dir="auto">'+esc(x.place)+'</h4>':'')+
 (x.photo?'<img class="t2MemoryPhoto27" loading="lazy" alt="الصورة التي اخترتها لهذه الذكرى" src="'+x.photo+'">':'')+
 (x.text?'<p dir="auto">'+esc(x.text)+'</p>':'')+
 '<details><summary>نزّل نسخة من الذكرى</summary><form onsubmit="t2ExportMemory(event,'+i+')"><p class="sub">اختار بالضبط إيه اللي تحب تحفظه في ملف محلي. مفيش إرسال أو مشاركة تلقائية.</p>'+
 fields.map(([key,label])=>'<label class="checkLine"><input type="checkbox" name="'+key+'"> '+label+'</label>').join('')+
 '<button type="submit" class="minor full">حفظ المحتوى المحدد</button><small>النسخة اللي تنزّلها مش هتتمسح تلقائيًا لو حذفت الذكرى.</small></form></details>'+
 t2Button('حذف الذكرى','t2Delete(\'notes\','+i+')','minor')+'</article>'
}
function t2DiaryKind(){
 const memory=$('t2Kind')?.value==='memory', fields=$('t2MemoryFields');if(!fields)return;
 fields.hidden=!memory;fields.disabled=!memory;$('t2Note').required=!memory;
 $('t2NoteLabel').textContent=memory?'وصف مختصر (اختياري)':'وصف مختصر';
 if(!memory)$('t2MemoryPhoto').value='';
}
let t2JournalSnapshot27=[];
function t2JournalCurrent27(s,i){return JSON.stringify(s.notes[i])===t2JournalSnapshot27[i]}
function t2Journal(s){
 t2JournalSnapshot27=s.notes.map(x=>JSON.stringify(x));
 const motion=typeof webMotionReduced32==='function'&&!webMotionReduced32()?' t2DiaryMotion27':'';
 const photos=s.notes.reduce((a,x)=>a+(x.photo?.length||0),0);
 const memory=s.notes.map((x,i)=>[x,i]).filter(([x])=>x.kind==='memory');
 const lost=s.notes.map((x,i)=>[x,i]).filter(([x])=>x.kind==='lost');
 return '<section class="card"><h3>قائمة خاصة بالرحلة</h3><small>مش بديل لقائمة تجهيز السفر الأساسية.</small>'+navigate('packing','قائمة التجهيز الأساسية','full')+
 '<form onsubmit="t2AddCheck(event)">'+t2Field('t2Check','مهمة خاصة بي')+'<button class="primary">أضف المهمة</button></form>'+
 s.check.map((x,i)=>'<div class="t2-balance"><label class="checkLine"><input type="checkbox" '+(x.done?'checked ':'')+'onchange="t2Tick(\'check\','+i+',this.checked)"><span>'+esc(x.title)+'</span></label>'+t2Button('حذف','t2Delete(\'check\','+i+')','minor')+'</div>').join('')+'</section>'+
 '<section class="card t2Diary27'+motion+'"><h3>مفقوداتي وذكرياتي</h3><p class="sub">دفتر رحلتك الخاص: المكان والتاريخ والملاحظة وصورتك الاختيارية. على الجهاز ده فقط، بدون مزامنة أو رفع للصور. البيانات غير مشفرة.</p>'+
 '<form id="t2DiaryForm" onsubmit="t2AddNote(event)"><label for="t2Kind">النوع</label><select id="t2Kind" onchange="t2DiaryKind()"><option value="memory">ذكرى شخصية</option><option value="lost">شيء مفقود</option></select>'+
 '<fieldset id="t2MemoryFields" class="t2MemoryFields27"><legend>تفاصيل الذكرى (اختيارية)</legend>'+t2Field('t2MemoryPlace','اسم المكان العام (اختياري)')+
 '<label for="t2MemoryDate">تاريخ الذكرى (اختياري)</label><input id="t2MemoryDate" type="date" value="'+t2LocalDate()+'">'+
 '<label for="t2MemoryPhoto">صورة من اختيارك (اختيارية)</label><input id="t2MemoryPhoto" type="file" accept="image/jpeg,image/png,image/webp" '+(photos>=T2_MEMORY_TOTAL_LIMIT?'disabled ':'')+'>'+
 '<small>اختار JPG أو PNG أو WebP حتى 6 ميجا. الصورة تتصغّر وتتحوّل محليًا إلى JPEG بدون بيانات الصورة الأصلية (بما فيها بيانات الموقع). المساحة محدودة؛ احذف بعض الصور أو الذكريات إذا امتلأت.</small></fieldset>'+
 '<label id="t2NoteLabel" for="t2Note">وصف مختصر (اختياري)</label><textarea id="t2Note" maxlength="400" placeholder="من غير بيانات جواز السفر أو الموقع الخاص أو رقم الغرفة"></textarea><button id="t2DiarySubmit" class="primary">حفظ الملاحظة</button><p id="t2DiaryStatus" role="status" aria-live="polite" class="sub"></p></form>'+
 '<p class="sub">'+s.notes.length+' / 60 ملاحظة · مساحة صور الذكريات '+Math.round(photos/T2_MEMORY_TOTAL_LIMIT*100)+'٪</p>'+
 '<h3>دفتر رحلاتي</h3><div class="t2MemoryGrid27">'+(memory.length?memory.map(([x,i])=>t2MemoryCard(x,i)).join(''):'<p class="sub">لسه مفيش ذكريات. ابدأ بذكرى من رحلتك.</p>')+'</div>'+
 (memory.length?t2Button('مسح كل الذكريات فقط','t2ClearMemories()','minor'):'')+
 '<h3>المفقودات</h3>'+(lost.length?lost.map(([x,i])=>'<article class="t2-note"><small>مفقوداتي · '+esc(x.date)+'</small><p dir="auto">'+esc(x.text)+'</p><label class="checkLine"><input type="checkbox" '+(x.done?'checked ':'')+'onchange="t2Tick(\'notes\','+i+',this.checked)">تم العثور عليه</label>'+t2Button('حذف','t2Delete(\'notes\','+i+')','minor')+'</article>').join(''):'<p class="sub">لم تسجل شيئًا مفقودًا.</p>')+
 '<style>.t2Diary27 .t2MemoryFields27{min-width:0;border:1px solid currentColor;border-radius:12px;padding:12px;margin:10px 0}.t2Diary27 .t2MemoryFields27[hidden]{display:none}.t2Diary27 .t2MemoryFields27 input[type=file]{font-size:13px;max-width:100%;overflow:hidden}.t2Diary27 .t2MemoryGrid27{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:10px}.t2Diary27 .t2MemoryCard27{min-width:0;padding:12px;overflow-wrap:anywhere;margin:0 0 10px;border-radius:16px}.t2Diary27 .t2MemoryPhoto27{display:block;max-width:100%;width:100%;max-height:280px;object-fit:contain;margin:8px 0;border-radius:12px}.t2Diary27 .t2MemoryCard27 .tag{display:inline-block;margin-bottom:7px}.t2Diary27 .t2MemoryCard27 h4{margin:5px 0}.t2Diary27 .t2MemoryCard27 details{margin:10px 0}.t2Diary27 .t2MemoryCard27 form{min-width:0}.t2Diary27 .t2MemoryCard27 button{max-width:100%;white-space:normal}.t2Diary27 .t2MemoryCard27 .checkLine{display:flex;align-items:center;gap:8px;min-height:44px}.t2Diary27 .t2MemoryCard27 .checkLine input{flex:none}@media(prefers-reduced-motion:no-preference){.t2DiaryMotion27 details[open] form{animation:t2MemoryReveal27 .18s ease-out}@keyframes t2MemoryReveal27{from{transform:translateY(-4px)}to{transform:translateY(0)}}}</style>'+
 '</section>'
}
function t2ClearMemories(){
 const s=t2Read();if(!s.notes.some(x=>x.kind==='memory'))return;
 if(!confirm('تمسح كل ذكرياتك وصورها من الجهاز ده؟ المفقودات والمهمات والبيانات التانية هتفضل زي ما هي. الملفات اللي نزلتها قبل كده مش هتتمسح.'))return;
 s.notes=s.notes.filter(x=>x.kind!=='memory');t2Save(s,'تم مسح الذكريات فقط')
}
async function t2PrepareMemoryPhoto(file){
 if(!file||file.size<12||file.size>6000000)throw Error('file size');
 const sig=new Uint8Array(await file.slice(0,12).arrayBuffer());
 const jpeg=sig[0]===255&&sig[1]===216&&sig[2]===255;
 const png=[137,80,78,71,13,10,26,10].every((x,i)=>sig[i]===x);
 const webp=String.fromCharCode(...sig.slice(0,4))==='RIFF'&&String.fromCharCode(...sig.slice(8,12))==='WEBP';
 if(!jpeg&&!png&&!webp)throw Error('file type');
 const mime=jpeg?'image/jpeg':png?'image/png':'image/webp';
 // Re-wrap only validated raster bytes with the verified MIME type, not a user-controlled extension.
 const url=URL.createObjectURL(file.slice(0,file.size,mime));let image=new Image();
 try{
  await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject;image.src=url});
  const w=image.naturalWidth,h=image.naturalHeight;if(!w||!h||w*h>30000000)throw Error('dimensions');
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:false});if(!ctx)throw Error('canvas');
  for(const edge of [640,480,360,240]){
   const scale=Math.min(1,edge/Math.max(w,h));canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
   ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0,canvas.width,canvas.height);
   for(const quality of [.78,.6,.45]){const value=canvas.toDataURL('image/jpeg',quality);if(t2MemoryPhoto(value))return value}
  }
  throw Error('photo too large')
 }finally{image.onload=image.onerror=null;image.src='';URL.revokeObjectURL(url)}
}
function t2ExportMemory(e,i){
 e.preventDefault();const form=e.currentTarget,s=t2Read(),x=s.notes[i];if(!x||x.kind!=='memory'||!t2JournalCurrent27(s,i))return notice('الذكرى اتغيرت. افتح يومياتي من جديد قبل الحفظ.');
 const selected=key=>form.elements.namedItem(key)?.checked===true;
 const content=[
  selected('date')&&x.date?'<p><b>التاريخ:</b> <bdi>'+esc(x.date)+'</bdi></p>':'',
  selected('place')&&x.place?'<h2><bdi>'+esc(x.place)+'</bdi></h2>':'',
  selected('text')&&x.text?'<p class="note" dir="auto">'+esc(x.text)+'</p>':'',
  selected('photo')&&x.photo?'<img src="'+x.photo+'" alt="صورة الذكرى المختارة">':''
 ].filter(Boolean).join('');
 if(!content)return notice('اختار معلومة واحدة على الأقل قبل الحفظ.');
 const html='<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data:; style-src \'unsafe-inline\'; base-uri \'none\'"><title>ذكرى من دفتر رحلاتي</title><style>body{margin:24px auto;padding:16px;max-width:650px;font:16px/1.7 system-ui,sans-serif;background:#faf7ef;color:#202b2b}main{padding:20px;border:1px solid #e0e5e0;border-radius:18px;background:white;overflow-wrap:anywhere}.note{white-space:pre-wrap}img{display:block;max-width:100%;height:auto;border-radius:12px;margin:12px 0}</style><main><h1>ذكرى من دفتر رحلاتي</h1>'+content+'</main></html>';
 let url='',a;
 try{url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));a=document.createElement('a');a.href=url;a.download='Safir-memory.html';document.body.appendChild(a);a.click();notice('بدأ طلب تنزيل الذكرى المختارة فقط. تأكد من حفظ الملف؛ لو التطبيق لم يدعم التنزيل افتح سفير في المتصفح.')}
 catch(_){notice('تعذر بدء التنزيل. جرّب من المتصفح. لم يتم إرسال أي بيانات.')}
 finally{a?.remove();if(url)setTimeout(()=>URL.revokeObjectURL(url),30000)}
}
function t2AddCheck(e){e.preventDefault();const s=t2Read(),title=t2Clean($('t2Check').value);if(!title)return notice('اكتب المهمة.');if(s.check.length>=50)return notice('الحد 50 مهمة.');s.check.push({title,done:false});t2Save(s)}
async function t2AddNote(e){
 e.preventDefault();const form=e.currentTarget,button=$('t2DiarySubmit'),status=$('t2DiaryStatus');
 if(!button||button.disabled)return;
 const text=t2Clean($('t2Note').value,400),kind=$('t2Kind').value,memory=kind==='memory';
 const place=memory?t2Clean($('t2MemoryPlace').value,120):'',date=memory?$('t2MemoryDate').value:t2LocalDate(),file=memory?$('t2MemoryPhoto').files[0]:null;
 if(!['lost','memory'].includes(kind)||(!text&&!place&&!file))return notice('اكتب وصفًا أو مكانًا أو اختار صورة للذكرى.');
 if(memory&&date&&!t2DateOk(date))return notice('راجع تاريخ الذكرى.');
 if(t2Read().notes.length>=60)return notice('الحد 60 ملاحظة.');
 button.disabled=true;if(status)status.textContent=file?'بنجّهز نسخة صغيرة من الصورة على جهازك…':'';
 try{
  const photo=file?await t2PrepareMemoryPhoto(file):'';
  // A render/navigation or a changed input while decoding cancels this stale save.
  if($('t2DiaryForm')!==form||$('t2Kind')?.value!==kind||t2Clean($('t2Note').value,400)!==text||memory&&(t2Clean($('t2MemoryPlace').value,120)!==place||$('t2MemoryDate').value!==date||$('t2MemoryPhoto').files[0]!==file)){
   if($('t2DiaryForm')===form)notice('البيانات اتغيرت. اضغط حفظ من جديد.');return
  }
  const s=t2Read();if(s.notes.length>=60)return notice('الحد 60 ملاحظة.');
  if(photo&&s.notes.reduce((a,x)=>a+(x.photo?.length||0),0)+photo.length>T2_MEMORY_TOTAL_LIMIT)return notice('مساحة صور الذكريات امتلأت. احذف ذكرى قديمة أو احفظ من غير صورة.');
  const note={kind,text,date,done:false};if(place)note.place=place;if(photo)note.photo=photo;
  s.notes.push(note);t2Save(s,memory?'تم حفظ الذكرى على جهازك فقط':'تم حفظ الملاحظة على جهازك فقط')
 }catch(_){notice('تعذر تجهيز الصورة. اختار JPG أو PNG أو WebP أصغر، أو احفظ الذكرى بدون صورة. لم تُمسح ملاحظاتك.')}
 finally{if($('t2DiaryForm')===form){button.disabled=false;if(status)status.textContent=''}}
}
function t2Tick(key,i,done){if(!['check','notes'].includes(key))return;const s=t2Read();if(!t2Int(i,0,s[key].length-1))return;if(key==='notes'&&!t2JournalCurrent27(s,i))return notice('الملاحظة اتغيرت. افتح يومياتي من جديد.');s[key][i].done=!!done;t2Save(s)}
function t2Delete(key,i){if(!['check','notes','expenses'].includes(key))return;const s=t2Read();if(!t2Int(i,0,s[key].length-1))return;if(key==='notes'&&!t2JournalCurrent27(s,i))return notice('الملاحظة اتغيرت. افتح يومياتي من جديد.');if(!confirm('حذف هذا السجل من جهازك؟'))return;s[key].splice(i,1);t2Save(s)}
function t2Clear(){if(!confirm('تمسح بيانات رفيق الحرم فقط (البطاقة الإضافية والمصروفات المشتركة والمهمات والملاحظات وصور الذكريات)؟ بيانات الرحلة والفندق القديمة والمفضلة ستظل زي ما هي.'))return;t2Save(T2_DEFAULT(),'تم مسح بيانات رفيق الحرم')}
function travelPhase2Home(){
 const s=t2Read(),h=t2Hotel(),content={haram:()=>t2Haram(s,h),lost:()=>t2Lost(s,h),card:()=>t2Card(s,h),phrases:t2Phrases,split:()=>t2Split(s),journal:()=>t2Journal(s)};
 if(!Object.prototype.hasOwnProperty.call(content,t2Tab))t2Tab='haram';
 return head('رفيق الحرم والطوارئ')+'<div class="t2-wrap" dir="rtl"><p class="notice">أدوات بدون إنترنت بعد تحميل التطبيق/الصفحة. بيانات إضافية على جهازك فقط؛ لا تسجيل حساب أو تتبع. المتصفح قد يمسحها عند حذف بيانات الموقع.</p><div class="t2-tabs" role="group" aria-label="أدوات رفيق الحرم">'+T2_TABS.map(([k,v])=>'<button type="button" aria-pressed="'+(k===t2Tab)+'" onclick="t2Choose(\''+k+'\')">'+esc(v)+'</button>').join('')+'</div><h2 tabindex="-1" id="t2Heading">'+esc(T2_TABS.find(x=>x[0]===t2Tab)[1])+'</h2>'+content[t2Tab]()+'<details class="card"><summary>خصوصية ومسح البيانات</summary><p class="sub">البيانات الإضافية محفوظة في التخزين المحلي لهذا الجهاز فقط وغير مشفرة. لا تسجل معلومات حساسة. مسح بيانات رفيق الحرم لن يمسح الفندق والتجمع القديم؛ عدلهم من أدوات الرحلة الأصلية.</p>'+t2Button('مسح بيانات رفيق الحرم','t2Clear()','minor')+'</details></div>'
}
