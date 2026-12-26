/* Offline trip assistant; no network, contacts or location requests. */
const TRAVEL103_KEY='travelTools103';
let travel103Draft={};
function travel103Read(){
 const defaults={hotel:{ar:'',en:'',building:'',landmark:''},meeting:{location:'',description:'',time:'',photo:''},bus:{location:'',description:'',time:'',photo:''},steps:[],bags:{start:'',arrive:'',startAt:'',arriveAt:''}};
 try{const s=read(TRAVEL103_KEY,{});return {...defaults,...s,hotel:{...defaults.hotel,...s.hotel},meeting:{...defaults.meeting,...s.meeting},bus:{...defaults.bus,...s.bus},bags:{...defaults.bags,...s.bags},steps:Array.isArray(s.steps)?s.steps:[]}}catch(e){return defaults}
}
function travel103Commit(s){try{save(TRAVEL103_KEY,s);return true}catch(e){notice('المساحة المحلية غير كافية؛ لم يتغير الحفظ السابق. احذف صورة قديمة أو جرّب صورة أصغر.');return false}}
function travel103Done(s,msg){if(travel103Commit(s)){travel103Draft={};render();notice(msg)}}
function travel103When(v){return v?String(v).replace('T',' · '):'غير محدد'}
function travel103Text(id){return $(id).value.trim()}
function travel103Field(id,label,value,max=150){return '<label>'+esc(label)+'<input id="'+id+'" maxlength="'+max+'" value="'+esc(value)+'"></label>'}
function travel103Photo(p){return typeof p==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p)&&p.length<=180000?p:''}
function travel103Home(){travel103Draft={};return head('أدواتي أثناء العمرة')+'<p class="notice">تعمل دون إنترنت. بيانات الفندق والتجمع والحقائب والمصروفات تظل على جهازك، ولا تُرسل تلقائيًا للمشرف.</p><div class="guideGrid">'+[['hotel103','بطاقة الرجوع للفندق','اسم وعلامة مميزة بخط كبير'],['meeting103','نقطة التجمع','احفظ وصف وصورة المكان'],['bus103','نقطة نزول الباص','احفظ المكان والوقت'],['steps103','يوم الانتقال','مواعيد وخطوات تحددها أنت'],['bags103','عداد الحقائب','قارن العدد قبل وبعد الوصول'],['report103','تقرير مصروفاتي','الميزانية مقابل المنصرف']].map(([p,t,d])=>navigate(p,esc(t)+'<small>'+esc(d)+'</small>')).join('')+'</div>'+navigate('trip09','بيانات رحلتي الخاصة','full')+navigate('money09','تسجيل المصروفات','full')}
function travel103Hotel(){
 const s=travel103Read().hotel;
 const trip=read('myTrip09',{hotel:''});
 return head('بطاقة الرجوع للفندق')+'<section class="card travelCard103"><small>أعرض البطاقة عند الحاجة للرجوع للفندق</small><h3>'+esc(s.ar||'أدخل اسم الفندق')+'</h3><p dir="ltr">'+esc(s.en)+'</p>'+line('رقم المبنى',s.building)+line('علامة مميزة',s.landmark)+'</section><form class="card" onsubmit="travel103SaveHotel(event)">'+travel103Field('trAr103','اسم الفندق بالعربي',s.ar||trip.hotel||'')+travel103Field('trEn103','اسم الفندق بالإنجليزي',s.en)+travel103Field('trBuilding103','رقم المبنى / العنوان المختصر',s.building)+travel103Field('trLandmark103','علامة مميزة قريبة',s.landmark,250)+'<small>تأكد بنفسك من العنوان؛ لا تستخدم اسمًا تخمينيًا.</small><button class="primary">حفظ البطاقة</button></form>'
}
function travel103SaveHotel(e){e.preventDefault();const s=travel103Read();const ar=travel103Text('trAr103'),en=travel103Text('trEn103');if(!ar&&!en)return notice('أدخل اسم الفندق');s.hotel={ar,en,building:travel103Text('trBuilding103'),landmark:travel103Text('trLandmark103')};travel103Done(s,'تم حفظ بطاقة الفندق')}
function travel103Place(kind){
 const s=travel103Read()[kind],photo=travel103Photo(s.photo);
 return head(kind==='meeting'?'نقطة التجمع':'مكان نزول الباص')+'<form class="card" onsubmit="travel103SavePlace(event,\''+kind+'\')">'+travel103Field('trLoc103','اسم المكان',s.location)+'<label>وصف المكان / علامة مميزة<textarea maxlength="500" id="trDesc103">'+esc(s.description)+'</textarea></label><label>التاريخ والوقت (تدخلهم بنفسك)<input type="datetime-local" id="trTime103" value="'+esc(s.time)+'"></label>'+'<button type="button" class="minor" onclick="travel103Now(\'trTime103\')">الوقت الآن</button>'+'<label>اختار صورة محفوظة على الموبايل<input type="file" id="trPhoto103" accept="image/*" onchange="travel103Pick(this,\''+kind+'\')"></label><img alt="صورة المكان" class="travelPhoto103" id="trPreview103" '+(photo?'src="'+photo+'"':'hidden')+'><p id="trPhotoStatus103" class="sub"></p>'+'<button type="button" class="minor" onclick="travel103RemovePhoto(\''+kind+'\')">إزالة الصورة</button>'+'<p class="sub">الصورة اختيارية، تُصغّر وتُحفظ محليًا فقط، ولا نطلب صلاحية الكاميرا أو الموقع.</p><button class="primary" id="trSavePlace103">حفظ المكان</button></form>'
}
function travel103Now(id){let d=new Date(),z=x=>String(x).padStart(2,'0');$(id).value=d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+'T'+z(d.getHours())+':'+z(d.getMinutes())}
function travel103Pick(input,kind){
 const f=input.files&&input.files[0];if(!f)return;const status=$('trPhotoStatus103'),button=$('trSavePlace103'),preview=$('trPreview103');
 if(!f.type.startsWith('image/')||f.size>20*1024*1024){status.textContent='اختار صورة لا تتجاوز 20 ميجابايت';return}
 button.disabled=true;status.textContent='جاري تصغير الصورة…';const r=new FileReader();
 function fail(){button.disabled=false;status.textContent='تعذرت قراءة الصورة، الصورة السابقة محفوظة. جرّب JPG أو PNG.'}
 r.onerror=fail;r.onload=()=>{const img=new Image();img.onerror=fail;img.onload=()=>{
 try{let scale=Math.min(1,640/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);let data=c.toDataURL('image/jpeg',0.7);
 if(data.length>180000)data=c.toDataURL('image/jpeg',0.4);if(!travel103Photo(data))throw Error('large');if(!preview.isConnected)return;
 travel103Draft[kind]=data;preview.src=data;preview.hidden=false;status.textContent='الصورة جاهزة. اضغط حفظ المكان.';button.disabled=false;
 }catch(e){fail()}};img.src=r.result};r.readAsDataURL(f)
}
function travel103RemovePhoto(kind){travel103Draft[kind]='';$('trPreview103').removeAttribute('src');$('trPreview103').hidden=true;$('trPhoto103').value='';$('trPhotoStatus103').textContent='اضغط حفظ المكان لتأكيد إزالة الصورة'}
function travel103SavePlace(e,kind){e.preventDefault();if(!['meeting','bus'].includes(kind))return;const s=travel103Read(),old=s[kind];const location=travel103Text('trLoc103'),description=travel103Text('trDesc103'),time=$('trTime103').value,photo=Object.prototype.hasOwnProperty.call(travel103Draft,kind)?travel103Draft[kind]:travel103Photo(old.photo);if(!location&&!description&&!photo)return notice('أدخل اسم المكان أو وصفه أو صورته');s[kind]={location,description,time,photo};travel103Done(s,'تم حفظ المكان')}
function travel103Steps(){
 const s=travel103Read(),steps=s.steps.map((x,i)=>({x,i})).sort((a,b)=>(a.x.time||'9999').localeCompare(b.x.time||'9999'));
 return head('برنامج يوم الانتقال')+'<p class="sub">أضف خطواتك ومواعيدك حسب التعليمات الفعلية من الشركة والمشرف.</p><form class="card" onsubmit="travel103AddStep(event)">'+travel103Field('trStep103','الخطوة (مثلاً استلام الحقائب)','',150)+'<label>موعدها<input type="datetime-local" id="trStepTime103"></label><button class="primary">إضافة الخطوة</button></form>'+steps.map(({x,i})=>'<section class="card"><label class="checkLine"><input type="checkbox" '+(x.done?'checked':'')+' onchange="travel103Tick('+i+',this.checked)"><b>'+esc(x.title)+'</b></label><p>'+esc(travel103When(x.time))+'</p>'+btn('حذف الخطوة','travel103DeleteStep('+i+')','minor')+'</section>').join('')+(steps.length?'':'<p class="sub">مفيش خطوات مسجلة لسه.</p>')
}
function travel103AddStep(e){e.preventDefault();const s=travel103Read(),title=travel103Text('trStep103');if(!title)return notice('أدخل اسم الخطوة');if(s.steps.length>=100)return notice('الحد 100 خطوة؛ احذف خطوة قديمة');s.steps.push({title,time:$('trStepTime103').value,done:false});travel103Done(s,'أضيفت الخطوة')}
function travel103Tick(i,on){const s=travel103Read();if(!s.steps[i])return;s.steps[i].done=!!on;travel103Done(s,'تم تسجيل الحالة')}
function travel103DeleteStep(i){const s=travel103Read();if(s.steps[i]&&confirm('حذف الخطوة؟')){s.steps.splice(i,1);travel103Done(s,'حُذفت الخطوة')}}
function travel103Bags(){
 const b=travel103Read().bags,known=b.start!==''&&b.arrive!=='',delta=known?Number(b.arrive)-Number(b.start):0;
 return head('عداد الحقائب')+'<section class="card '+(known&&delta?'travelWarn103':'')+'"><h3>'+(!known?'سجّل العددين للمقارنة':delta===0?'✓ العدد متطابق':delta<0?'⚠ ينقص العدد '+(-delta)+' حقيبة':'⚠ زاد العدد '+delta+' حقيبة')+'</h3><small>تنبيه بالعدد فقط؛ راجع الحقائب الفعلية فورًا.</small></section><form class="card" onsubmit="travel103SaveBags(event)"><label>العدد وقت التحرك<input id="trBagStart103" type="number" min="0" max="999" step="1" required value="'+esc(b.start)+'"></label><small>آخر تسجيل: '+esc(travel103When(b.startAt))+'</small><label>العدد عند الوصول (يمكن تركه فارغًا حتى الوصول)<input id="trBagArrive103" type="number" min="0" max="999" step="1" value="'+esc(b.arrive)+'"></label><small>آخر تسجيل: '+esc(travel103When(b.arriveAt))+'</small><button class="primary">حفظ العدد</button></form>'+btn('بدء حركة جديدة','travel103ResetBags()','full')
}
function travel103SaveBags(e){e.preventDefault();const s=travel103Read(),start=$('trBagStart103').value,arrive=$('trBagArrive103').value;if(start===''||![start,arrive].every(v=>v===''||Number.isInteger(Number(v))&&Number(v)>=0&&Number(v)<=999))return notice('راجع عدد الحقائب');const now=new Date().toISOString();s.bags={start,arrive,startAt:start===s.bags.start?s.bags.startAt:now,arriveAt:arrive===''?'':arrive===s.bags.arrive?s.bags.arriveAt:now};travel103Done(s,'حُفظ عدد الحقائب')}
function travel103ResetBags(){if(confirm('بدء حركة جديدة؟ العدد السابق سيُمسح.')){const s=travel103Read();s.bags={start:'',arrive:'',startAt:'',arriveAt:''};travel103Done(s,'ابدأ تسجيل العدد الجديد')}}
function travel103Report(){
 const b=read('money09',{rate:'',budget:'',spend:[]}),entries=Array.isArray(b.spend)?b.spend.filter(x=>Number.isFinite(Number(x.amount))&&Number(x.amount)>0):[],total=entries.reduce((n,x)=>n+Number(x.amount),0),budgetKnown=b.budget!==''&&b.budget!=null&&Number.isFinite(Number(b.budget))&&Number(b.budget)>=0,budget=Number(b.budget)||0,diff=budget-total,rate=Number(b.rate)||0;
 return head('تقرير مصروفات الرحلة')+'<section class="card"><h3>المصروفات بالريال السعودي</h3>'+line('الميزانية المخططة',budgetKnown?budget.toFixed(2)+' ر.س':'غير محددة')+line('إجمالي المسجل فعليًا',total.toFixed(2)+' ر.س')+(budgetKnown?line(diff<0?'تجاوز الميزانية':'المتبقي',Math.abs(diff).toFixed(2)+' ر.س'):'')+(rate>0?line('المنصرف بالجنيه (سعر الصرف الذي أدخلته)',(total*rate).toFixed(2)+' ج'):'')+'</section><section class="card"><h3>المصروفات المسجلة ('+entries.length+')</h3>'+entries.map(x=>line(esc(x.name),Number(x.amount).toFixed(2)+' ر.س')).join('')+(!entries.length?'<p class="sub">لا توجد مصروفات مسجلة.</p>':'')+'</section><p class="notice">هذا التقرير من ميزانيتك ومصاريفك المسجلة، ولا يقدر تكاليف لم تدخلها بنفسك.</p>'+navigate('money09','تسجيل أو تعديل مصروفاتي','primary')+navigate('travel103','رجوع لأدوات الرحلة','full')
}
