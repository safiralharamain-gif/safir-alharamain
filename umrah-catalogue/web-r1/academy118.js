/* Optional offline academy; extends guides and مجلس without duplicating their functions. */
(function(g){
'use strict';
const KEY='umrahAcademy118';
const sources={
 ifta:{name:'دار الإفتاء المصرية: أركان العمرة وواجباتها',url:'https://www.dar-alifta.org/ar/Fatwa/Details/20047/أركان-العمرة-وواجباتها'},
 halal:{name:'دار الإفتاء المصرية: التحلل في الحج والعمرة',url:'https://dar-alifta.org/ar/fatwa/details/20710/بيان-ما-يحصل-به-التَّحَلُّل-في-الحج-والعمرة'},
 nusuk:{name:'نُسُك: دليل العمرة والزيارة (القسم الثالث)',url:'https://media.nusuk.sa/v2/cms/media/umrah_and_visit_guide_ar_31c27d9d77.pdf#page=8'},
 egypt:{name:'البوابة المصرية للعمرة: دليل المعتمر، الاستعداد',url:'https://umrah.eg/assets/media/pdf/dalil-almo2tmreen-almassryeen.pdf#page=6'},
 health:{name:'وزارة الصحة السعودية: إرشادات صحة المعتمرين',url:'https://www.moh.gov.sa/HealthAwareness/Pilgrims-Health/Documents/Health-Regulations-Umrah.pdf#page=3'}
};
const lessons=[
 ['l1','أول عمرة ليك','الإحرام هو الدخول في النسك بالنية، ثم الطواف والسعي، ويأتي التحلل بعد الحلق أو التقصير. هناك اختلاف فقهي في تصنيف بعض الأعمال كركن أو واجب؛ اسأل عالمًا مؤهلًا في حالتك.',['ifta','halal']],
 ['l2','قبل الميقات','اعرف خط الرحلة وموعد محاذاة الميقات قبل السفر. إذا كان الوصول جدة أولًا، استعد للإحرام قبل محاذاته في الطائرة، واتبع إرشادات المشرف.',['nusuk']],
 ['l3','في الطواف والسعي','تعلم المسار قبل الزحام، وابدأ الطواف من محاذاة الحجر الأسود وسر مع الناس برفق. السعي بين الصفا والمروة جزء من النسك. استخدم دليل العمرة والعداد الموجودين في التطبيق للمراجعة، وليس لإصدار حكم على صحة العمرة.',['nusuk','ifta']],
 ['l4','التحلل والمواقف الخاصة','بعد الإحرام والطواف والسعي يحلق الرجل أو يقصر، والمرأة تقصر. أي نسيان أو عارض شخصي أو خلاف في أحكام النسك يحتاج سؤال عالم مؤهل؛ لا تعتمد على إجابة عامة لتقرير صحة النسك.',['halal','ifta']],
 ['l5','اختيار الشركة والوثائق','راجع الترخيص قبل التعاقد، وتأكد من صلاحية جواز السفر والتأمين والتأشيرة والباركود المطلوب حسب نوع السفر. راجع الشروط الرسمية الحديثة قبل المغادرة.',['egypt']],
 ['l6','الاستعداد الصحي','استشر طبيبك بشأن الأمراض المزمنة والأدوية واللقاحات قبل السفر؛ لا توقف دواء ولا تغير جرعة من نفسك. اهتم بالنظافة والترطيب وفق إرشادات الطبيب.',['health','egypt']],
 ['l7','كبار السن والقدرة على الحركة','رتب التجمع والتنقل مع الأسرة والمشرف، وابتعد عن الشمس المباشرة والازدحام الشديد قدر الإمكان. توجد خدمات عربات وممرات مخصصة في الحرم؛ تأكد من المسار المتاح وقت الزيارة.',['health','nusuk']],
 ['l8','الأسرة والأطفال','اتفقوا مسبقًا على نقطة تجمع آمنة، اكتب البيانات اللازمة على بطاقة في حقيبة كل مسافر مع مراعاة الخصوصية، ولا تترك طفلًا وحده في الازدحام. هذه نصائح تنظيمية، ولأحكام نسك الطفل اسأل مختصًا.',[]],
 ['l9','بعد الرجوع','خطّة شخصية اختيارية: اختر عادة بسيطة تستطيع الاستمرار عليها، وراجعها أسبوعيًا من غير ضغط أو ادعاء ثواب محدد. لا تعتبر علامة إنجاز دليلًا على قبول العبادة.',[]]
];
const prep=['راجع هدف الرحلة والميزانية','راجع الفرق بين العمرة والحج','اقرأ الدرس الأول','اقرأ درس الميقات','اكتب أسئلة تحتاج فتوى مؤهلة','راجع الترخيص واسم الشركة','اطلب نسخة البرنامج والعقد','راجع صلاحية جواز السفر','تأكد من التأمين والوثائق','تحقق من شروط التأشيرة والباركود','راجع موعد السفر والمطار','اطلب اسم المشرف ونقطة التجمع','راجع قائمة التجهيز في التطبيق','جهز وسيلة حفظ الوثائق','ناقش الاحتياج الصحي مع الطبيب','راجع متطلبات اللقاحات الرسمية','رتب حمل أدويتك وفق الطبيب','تدرب على المشي حسب قدرتك','جهز ملابس وحذاء مناسبين','رتب احتياجات الأطفال','خطط لتنقل كبار السن','راجع مسار الطواف','راجع معنى السعي','راجع التحلل والسؤال عند الشك','جرب عداد الأشواط','جهز نسخ بيانات الفندق والمشرف','راجع سياسة الحقائب','اتفق مع الأسرة على نقطة تجمع','راجع تحديثات السفر من الشركة','أعد الاختبار وراجع ما لم يكتمل'];
const habits=['اختيار ورد قراءة مناسب لك','مراجعة درس من الأكاديمية','تخصيص وقت للصلاة والدعاء','صلة الأرحام أو مساعدة محتاج بحسب القدرة','مراجعة المصروفات والوثائق وإغلاق التزامات الرحلة','مراجعة أسبوعية للعادات دون جلد الذات'];
const quiz=[
 ['l1','ما بداية الدخول في العمرة؟',['النية والإحرام','الحجز فقط','الحلق قبل السفر'],0,'الدخول في النسك مرتبط بالإحرام والنية.'],
 ['l2','إذا كان الوصول جدة أولًا، إمتى تراجع موعد الإحرام؟',['بعد الوصول للفندق','قبل محاذاة الميقات','بعد السعي'],1,'استعد قبل محاذاة الميقات حسب مسار الرحلة.'],
 ['l3','أثناء الطواف، الأفضل إيه؟',['المزاحمة','السير عكس المسار','السير برفق مع المسار'],2,'سلامتك وسلامة غيرك أهم من المزاحمة.'],
 ['l4','لو نسيت عملًا من النسك أو التبست عليك مسألة؟',['اسأل عالمًا مؤهلًا','احكم بنفسك من علامة التطبيق','كرر النسك تلقائيًا'],0,'حكم الحالة الشخصية يحتاج سؤالًا مؤهلًا.'],
 ['l5','قبل الحجز، أراجع إيه؟',['لون الإعلان فقط','الترخيص والعقد والوثائق','عدد المتابعين فقط'],1,'تحقق من هوية الشركة والتعاقد.'],
 ['l6','تغيير جرعة الدواء قبل السفر؟',['أوقف العلاج وحدي','أجرب جرعة مختلفة','أستشير الطبيب'],2,'لا تغيّر دواءك من نفسك.'],
 ['l7','كيف أرتب لكبير السن؟',['مواصلات ونقطة تجمع مناسبة','مشاوير طويلة دون راحة','تجاهل القدرة على الحركة'],0,'خطط حسب القدرة والإرشادات الصحية.'],
 ['l8','لو اتفرقنا في الزحام؟',['كل شخص يتحرك وحده','نتبع خطة التجمع الآمنة المتفق عليها','ننتظر دون خطة'],1,'اتفقوا مسبقًا على نقطة تجمع آمنة.'],
 ['l9','العلامة في خطة ما بعد العودة معناها؟',['ضمان القبول','حكم شرعي','متابعة شخصية اختيارية فقط'],2,'العلامات وسيلة تنظيم وليست حكمًا دينيًا.']
];
function state(storage){try{const s=JSON.parse(storage.getItem(KEY)||'{}');return {days:Array.isArray(s.days)?[...new Set(s.days.filter(x=>Number.isInteger(x)&&x>=0&&x<prep.length))]:[],habits:Array.isArray(s.habits)?[...new Set(s.habits.filter(x=>Number.isInteger(x)&&x>=0&&x<habits.length))]:[],answers:s.answers&&typeof s.answers==='object'&&!Array.isArray(s.answers)?Object.fromEntries(Object.entries(s.answers).filter(([k,v])=>/^\d+$/.test(k)&&Number(k)<quiz.length&&Number.isInteger(v)&&v>=0&&v<quiz[Number(k)][2].length)):{} }}catch(e){return {days:[],habits:[],answers:{}}}}
function persist(storage,s){try{storage.setItem(KEY,JSON.stringify(s));return true}catch(e){return false}}
function addTick(s,k,i,on){if(!['days','habits'].includes(k)||!Number.isInteger(i)||i<0||i>=(k==='days'?prep:habits).length)return s;const a=s[k].filter(x=>x!==i);if(on)a.push(i);return {...s,[k]:a}}
function count(s){return quiz.reduce((n,q,i)=>n+(s.answers[i]===q[3]?1:0),0)}
const api={KEY,sources,lessons,prep,habits,quiz,state,persist,addTick,count};
if(typeof module!=='undefined'&&module.exports){module.exports=api;return}
let view='lessons',returnTo='guides';
const e=x=>esc(String(x)),sourceTags=ids=>ids.map(id=>'<a rel="noopener noreferrer" target="_blank" href="'+e(sources[id].url)+'">'+e(sources[id].name)+'</a>').join(' · ');
function card(t,s){return '<section class="card ac118-card"><h3>'+e(t)+'</h3>'+s+'</section>'}
function renderScreen(){const s=state(webStore);
 const tabs='<div class="ac118-tabs">'+[['lessons','الدروس'],['prep','30 يوم تجهيز'],['quiz','اختبار معرفة'],['habits','بعد العودة']].map(([k,t])=>'<button class="'+(view===k?'primary':'')+'" data-ac118-view="'+k+'" aria-pressed="'+(view===k)+'">'+e(t)+'</button>').join('')+'</div>';
 const intro='<p class="notice">محتوى تعليمي ومتابعة شخصيّة اختيارية؛ مش فتوى لظرفك ولا حكم على قبول عبادتك. تقدمك محفوظ على الجهاز فقط. المصادر الخارجية تحتاج إنترنت، والدروس تشتغل من غيره.</p>';
 let body='';
 if(view==='lessons')body=lessons.map(([id,t,b,src])=>card(t,'<p>'+e(b)+'</p>'+(src.length?'<small>مصادر للمراجعة: '+sourceTags(src)+'</small>':'<small>اقتراح تنظيمي شخصي، وليس فتوى.</small>'))).join('')+navigate('umrah','راجع دليل العمرة الكامل','full service')+navigate('hajj','راجع دليل الحج','full service')+navigate('packing','قائمة التجهيز الموجودة','full service');
 if(view==='prep'||view==='habits'){const k=view==='prep'?'days':'habits',a=k==='days'?prep:habits;body=card(k==='days'?'خطة اختيارية لـ30 يوم':'عادات اختيارية بعد العودة','<p aria-live="polite">أنجزت '+s[k].length+' من '+a.length+'</p><p class="sub">'+(k==='days'?'مش لازم نفس الترتيب أو يوم محدد؛ راجع المتطلبات الفعلية قبل السفر.':'اختار على قد قدرتك. مش مقياس للتدين ولا شرطًا.')+'</p>'+a.map((v,i)=>'<label class="checkLine"><input type="checkbox" data-ac118-kind="'+k+'" data-ac118-index="'+i+'" '+(s[k].includes(i)?'checked':'')+'>'+e((k==='days'?'اليوم '+(i+1)+' · ':'')+v)+'</label>').join('')+'<button class="full" data-ac118-reset="'+k+'">إعادة هذه القائمة</button>')}
 if(view==='quiz')body=card('اختبار المعرفة','<p aria-live="polite">الإجابات الصحيحة: '+count(s)+' من '+quiz.length+' · أجبت '+Object.keys(s.answers).length+'</p><p class="sub">كل سؤال مرتبط بدرس من الأكاديمية؛ تقدر تحاول مرة تانية.</p>')+quiz.map((q,i)=>card((i+1)+'. '+q[1],q[2].map((v,j)=>'<label class="checkLine"><input type="radio" name="ac118q'+i+'" data-ac118-q="'+i+'" data-ac118-answer="'+j+'" '+(s.answers[i]===j?'checked':'')+'>'+e(v)+'</label>').join('')+(Object.prototype.hasOwnProperty.call(s.answers,i)?'<p class="notice">'+e((s.answers[i]===q[3]?'إجابة صحيحة. ':'راجع الدرس. ')+q[4])+'</p>':'')+'<small>'+e(lessons.find(l=>l[0]===q[0])[1])+'</small>')).join('')+'<button class="full" data-ac118-reset="answers">أعد الاختبار</button>';
 return head('أكاديمية المعتمر')+intro+tabs+body+card('اسأل شيخًا مؤهلًا','<p>احفظ مسودة في مجلس سفير الحرمين؛ مفيش إرسال أو إجابة تلقائية، ولا محاضر متاح مضمون. اعرضها بنفسك على عالم مؤهل.</p>'+navigate('majlis106Questions','أسئلتي المحلية · غير مرسلة','full service'))+navigate('majlis106Main','مجلس سفير الحرمين · للمواعيد الفعلية فقط','full service')+'<button class="full" data-ac118-back>رجوع</button>';
}
function bind(){const page=$('page');page.querySelectorAll('[data-ac118-view]').forEach(x=>x.onclick=()=>{view=x.dataset.ac118View;render()});page.querySelectorAll('[data-ac118-kind]').forEach(x=>x.onchange=()=>{const s=state(webStore);if(!persist(webStore,addTick(s,x.dataset.ac118Kind,+x.dataset.ac118Index,x.checked)))notice('تعذر حفظ تقدمك');render()});page.querySelectorAll('[data-ac118-q]').forEach(x=>x.onchange=()=>{const s=state(webStore);const i=+x.dataset.ac118Q,j=+x.dataset.ac118Answer;if(quiz[i]&&quiz[i][2][j]!==undefined){s.answers[i]=j;if(!persist(webStore,s))notice('تعذر حفظ الإجابة');render()}});page.querySelectorAll('[data-ac118-reset]').forEach(x=>x.onclick=()=>{if(!confirm('تمسح تقدم القسم ده بس؟'))return;const s=state(webStore),k=x.dataset.ac118Reset;if(!['days','habits','answers'].includes(k))return;s[k]=k==='answers'?{}:[];if(!persist(webStore,s))notice('تعذر حفظ التغيير');render()});page.querySelector('[data-ac118-back]').onclick=()=>go(returnTo)}
const baseRender=g.render,baseBack=g.goBack;
g.goBack=function(){if(active==='academy118'){go(returnTo);return true}return baseBack.apply(this,arguments)};
g.render=function(){if(active==='academy118'){document.body.classList.remove('intro','shopHome110');drawTabs();$('nav').style.display='grid';$('page').innerHTML=renderScreen();bind();badge();return}
 baseRender.apply(this,arguments);if(['guides','majlis106Main'].includes(active)){const page=$('page');if(page&&!page.querySelector('#ac118-launch')){page.insertAdjacentHTML('afterbegin','<section class="card"><button id="ac118-launch" class="full primary">أكاديمية المعتمر · 30 يوم تجهيز ودروس واختبار</button></section>');page.querySelector('#ac118-launch').onclick=()=>{returnTo=active;go('academy118')}}}};
g.Academy118=api;g.render();
})(typeof window!=='undefined'?window:globalThis);
