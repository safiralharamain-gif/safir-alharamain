const guideContent={
 umrah:{title:'دليل العمرة',intro:'خطوات عامة للمناسك؛ اسأل المشرف أو دار الإفتاء عن الحالات الخاصة.',steps:[
 ['1 · قبل الميقات','جهّز لباس الإحرام واعرف الميقات المناسب لمسار الرحلة. اغتسل قبل الإحرام إن تيسر. عند الميقات انوِ العمرة وابدأ التلبية.'],
 ['2 · الطواف','ابدأ من جهة الحجر الأسود واجعل الكعبة عن يسارك. أكمل سبعة أشواط دون مزاحمة، ثم صلّ ركعتين إن تيسر.'],
 ['3 · السعي','ابدأ بالصفا، والذهاب للمروة شوط والرجوع للصفا شوط. أكمل سبعة أشواط تنتهي عند المروة. ادعُ بما تيسر.'],
 ['4 · التحلل','بعد السعي يحلق الرجل أو يقصّر، وتقص المرأة من أطراف شعرها.'],
 ['5 · الزيارة','زيارة المسجد النبوي عبادة مستقلة وليست ركنًا من العمرة. التزم بالتصاريح والتعليمات الحالية.']
 ],source:'نسك: nusuk.sa/coming-for-umrah/how-to-perform-umrah/ · دار الإفتاء المصرية، فتوى 20047'},
 hajj:{title:'دليل الحج',intro:'ترتيب عام؛ يختلف التطبيق باختلاف التمتع والقران والإفراد والأعذار الشرعية.',steps:[
 ['قبل أيام الحج','تحقّق من التصريح والحملة، وتعرّف على نوع النسك والأعمال المطلوبة منك مع المفتي أو المشرف.'],
 ['8 ذي الحجة · التروية','التوجه إلى منى وفق خطة التفويج والمبيت فيها بحسب التوجيهات.'],
 ['9 ذي الحجة · عرفات','الوقوف بعرفة، ثم الانتقال إلى مزدلفة بعد الغروب وفق التعليمات.'],
 ['10 ذي الحجة · يوم النحر','رمي جمرة العقبة والحلق أو التقصير وطواف الإفاضة والسعي لمن عليه سعي، والهدي لمن يجب عليه. اسأل عن ترتيب الأعمال المناسب لحالتك.'],
 ['11–13 ذي الحجة · التشريق','رمي الجمرات والمبيت بمنى وفق الأحكام؛ يجوز التعجل بشروطه.'],
 ['العودة','طواف الوداع لمن يلزمه قبل مغادرة مكة، والالتزام بخطة المجموعة.']
 ],source:'وزارة الحج والعمرة السعودية: دليل الحج التوعوي · دار الإفتاء المصرية، أركان الحج، فتوى 1191'},
 verify:{title:'قبل ما تحجز',intro:'وجود الشركة في الدليل لا يثبت وحده اعتمادها لتنفيذ كل رحلة أو توفر العرض حاليًا.',steps:[
 ['الترخيص','راجع اسم الشركة ورقمها وفئة نشاطها عبر بوابة وزارة السياحة والآثار المصرية.'],
 ['البرنامج','اطلب اسم المنظم ومواعيد السفر والفنادق وعدد الليالي والنقل وما يدخل في السعر.'],
 ['المستندات','اسأل عن العقد وتسجيل الرحلة والكود التعريفي للعمرة حسب الموسم.'],
 ['السداد','اطلب إيصالًا رسميًا وشروط الإلغاء والاسترداد مكتوبة، وتحقق من المستفيد قبل دفع أي مبلغ.'],
 ['الشكوى والاستعلام','خط وزارة السياحة والآثار 19654 للاستعلام.']
 ],source:'trans.hajj.gov.eg/Citizenservices/CitizenservicesMain.aspx · البوابة المصرية للعمرة'},
 faq:{title:'أسئلة شائعة للمعتمر',intro:'نصائح قبل التعاقد وليست وعودًا من التطبيق.',steps:[
 ['الفندق قريب يعني كام؟','اطلب المسافة الفعلية سيرًا وطريقة النقل وليس رقمًا فقط؛ راجع احتياجات كبار السن.'],
 ['رباعي أم ثلاثي أم ثنائي؟','السعر للفرد حسب التسكين. حاسبة الأسرة لا تفترض سعر الأطفال إن لم يُعلن.'],
 ['هل التقسيط متاح؟','ليس كل برنامج قابلًا للتقسيط؛ راجع المقدم والمتبقي والرسوم إن وجدت.'],
 ['هل التأشيرة تكفي؟','راجع متطلبات التسجيل والباركود الحالية حسب نوع الرحلة لدى الشركة والبوابة الرسمية.'],
 ['هل الصور ضمان للفندق؟','اطلب تأكيد الفندق الفعلي والخدمات كتابةً.']
 ],source:'نصائح سفير الحرمين ومراجعة شروط الشركة'}
};
const checklistItems=['جواز السفر ووثائقه المطلوبة','العقد وإيصال السداد','تأكيد التأشيرة والباركود إن كان مطلوبًا','تذاكر الطيران ومواعيد التجمع','نسخة من عنوان الفندق ورقم المشرف','لباس الإحرام والملابس المناسبة','حقيبة صغيرة وحذاء مريح','شاحن وهاتف مع بيانات المجموعة','الأدوية الشخصية وفق وصف الطبيب','الاحتياجات الصحية حسب تعليمات السفر','التأكد من سياسة الأمتعة','حفظ نسخة ورقية من الوثائق'];
function guides(){
 const cards=[['majlis106Main','مجلس سفير الحرمين','لقاءات وأسئلة وتسجيلات'],['travel103','أدواتي أثناء العمرة','الفندق والتجمع والحقائب والميزانية'],['umrah','دليل العمرة','من الإحرام إلى التحلل'],['hajj','دليل الحج','أيام المناسك باختصار'],['verify','قبل الحجز','الترخيص والتعاقد'],['packing','قائمة التجهيز','علّم على اللي جهزته'],['ritualCounter','عداد الأشواط','طواف وسعي دون إنترنت'],['faq','أسئلة شائعة','اختيار الفندق والتقسيط']];
 return '<h2>رفيق المعتمر والحاج</h2><p class="sub">معلومات عملية وأدوات قبل وأثناء الرحلة.</p><div class="guideGrid">'+cards.map(([k,t,s])=>btn(esc(t)+'<small>'+esc(s)+'</small>',"go('"+k+"')")).join('')+'</div>'+navigate('calc','حاسبة تكلفة الأسرة ←','full primary')+navigate('ad','مقارنة إعلان بالصورة ←','full');
}
function guidePage(k){const g=guideContent[k];return head(g.title)+'<p class="notice">'+esc(g.intro)+'</p>'+g.steps.map(([t,s])=>'<section class="card guideStep"><strong>'+esc(t)+'</strong><p>'+esc(s)+'</p></section>').join('')+'<div class="card sub">المراجعة: '+esc(g.source)+'</div>'+navigate('guides','رجوع للأدوات','full')}
/* Optional accessories already present in متجر سفير. A shop visit is never
 * completion of the checklist, and an accessory is not a required document. */
const packingProducts223=Object.freeze({
 0:{note:'إكسسوار لحفظ الورق، مش بديل للوثائق المطلوبة.',items:[['t03','حافظة جواز السفر']]},
 5:{note:'اختار المناسب لك فقط، حسب احتياجك.',items:[['i01','ملابس إحرام للرجال'],['i02','ملابس إحرام للأطفال'],['i03','حزام الإحرام']]},
 6:{note:'لو محتاج حقيبة صغيرة أو صندل مناسب للإحرام.',items:[['t02','حقيبة ظهر'],['i04','صندل مناسب للإحرام']]}
});
function packingShopLinks223(i){const p=packingProducts223[i];return !p?'':'<div class="packingStoreLinks223"><small class="sub">'+esc(p.note)+'</small><div class="actions" role="group" aria-label="مستلزمات اختيارية من متجر سفير">'+p.items.map(([id,title])=>'<a class="minor" data-packing-product223="'+esc(id)+'" href="services/store.html?product='+encodeURIComponent(id)+'">'+esc(title)+'</a>').join('')+'</div></div>'}
function packing(){
 const raw=read('packing08',[]),a=Array.isArray(raw)?raw:[];
 return head('قائمة تجهيز السفر')+'<div class="rate">تم تجهيز <b>'+a.filter(i=>Number.isInteger(i)&&i>=0&&i<checklistItems.length).length+' / '+checklistItems.length+'</b></div><p class="sub">عندي بالفعل؟ علّم على البند لما تكون جهزته بالكامل. روابط المتجر اختيارية للاستفسار، ومش بتضيف حاجة للقائمة تلقائيًا.</p><section class="card">'+checklistItems.map((v,i)=>'<div class="packingRow223"><label class="checkLine"><input id="packingCheck223'+i+'" aria-label="عندي بالفعل أو جهزت البند بالكامل: '+esc(v)+'" type="checkbox" '+(a.includes(i)?'checked':'')+' onchange="packTick('+i+',this.checked)">'+esc(v)+'</label>'+(!a.includes(i)?packingShopLinks223(i):'')+'</div>').join('')+'</section>'+btn('إعادة القائمة',"if(confirm('إعادة القائمة؟')){save('packing08',[]);render()}",'full');
}
function packTick(i,on){if(!Number.isInteger(i)||i<0||i>=checklistItems.length)return;const wasFocused=document.activeElement?.id==='packingCheck223'+i,raw=read('packing08',[]);let a=(Array.isArray(raw)?raw:[]).filter(x=>x!==i);if(on)a.push(i);save('packing08',a);render();if(wasFocused)document.getElementById('packingCheck223'+i)?.focus({preventScroll:true})}
let ritualMode='tawaf';
function ritualCounter(){
 const k=ritualMode==='tawaf'?'tawaf':'sai',n=Math.max(0,Math.min(7,Number(read('count08'+k,0))||0));
 return head('عداد الأشواط')+'<div class="actions">'+btn('الطواف',"ritualMode='tawaf';render()",k==='tawaf'?'primary':'')+btn('السعي',"ritualMode='sai';render()",k==='sai'?'primary':'')+'</div><section class="card" style="text-align:center"><div class="counterHero">'+n+' / 7</div><p>'+ (n===7?'اكتملت الأشواط المسجلة.':k==='tawaf'?'سجّل بعد إتمام كل شوط عند نقطة البداية.':'الذهاب للصفا أو المروة شوط مستقل؛ يبدأ السعي من الصفا.')+'</p><div class="actions">'+btn('＋ شوط',"ritualStep(1)",'primary')+btn('− تراجع',"ritualStep(-1)")+'</div>'+btn('تصفير العداد',"if(confirm('تصفير العداد؟')){save('count08'+ritualMode,0);render()}",'full')+'</section><p class="sub">العداد للتذكير فقط. لا تستعمل الهاتف أثناء الحركة إذا شغلك عن سلامتك.</p>';
}
function ritualStep(d){let k='count08'+ritualMode;save(k,Math.max(0,Math.min(7,(Number(read(k,0))||0)+d)));render()}
function membership(){return head('عضوية دليل الشركات')+'<section class="card"><h3>عضوية بيانات التواصل — غير مفعّلة</h3><p>أرقام الشركات وعناوينها تُعرض بعد تفعيل اشتراك موثّق من الخادم. الاشتراك والدفع لهذه العضوية لم يُفعّلا بعد، وهي مختلفة عن حساب العميل المجاني. تصفح الأسماء والبرامج والترخيص مجانًا.</p><hr><p class="sub">لا توجد بيانات الاتصال الخاصة بالدليل داخل ملف التطبيق.</p></section>'+navigate('companies','رجوع لدليل الشركات','primary')}
