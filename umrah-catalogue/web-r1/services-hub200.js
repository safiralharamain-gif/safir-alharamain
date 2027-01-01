/* Shared directory for the existing services page and native dialog. No booking, pricing or account mutations. */
(()=>{'use strict';
const tabs=[
 ['travel','سفر وخدمات','plane','خدمات السفر في مكان واحد'],
 ['plan','خطّط واحسب','menu','اختار بثقة، ورتّب ميزانيتك'],
 ['content','محتوى وأدلة','book','معلومة واضحة لرحلة أهدى'],
 ['mine','مساحتي','heart','اختياراتك وأدوات رحلتك'],
 ['business','شركات وتعاون','hotel','دليل الشركات وفرص التعاون'],
 ['help','مساعدة','chat','الدعم والإعدادات والتواصل']
];
// id, category, group, label, description, type, original target, original aliases, icon
const rows=[
['umrah','travel','خدمات السفر','العمرة','البرامج الحالية وخيارات السفر','action','programs','البرامج|برامج العمرة','umrah'],
['hajj','travel','خدمات السفر','الحج','اختار نوع الحج واسأل عن التفاصيل','url','services/hajj.html','حجز الحج','hajj'],
['domestic','travel','خدمات السفر','الرحلات الداخلية','اكتشف أحلى الوجهات وبرامج الرحلات','url','services/travel.html','الرحلات|فسح|سياحة داخلية','map'],
['stay','travel','خدمات السفر','الفنادق والإقامة','دوّر على مكان إقامة يناسبك','url','services/hotels.html','الفنادق|حجز الفنادق','hotel'],
['stayMakkah235','travel','فنادق وإقامة','فنادق مكة','الفنادق وبرامج العمرة المرتبطة بيها','url','hotels/?city=%D9%85%D9%83%D8%A9%20%D8%A7%D9%84%D9%85%D9%83%D8%B1%D9%85%D8%A9','فندق مكة|مكة المكرمة|الحرم المكي','hotel'],
['stayMadinah235','travel','فنادق وإقامة','فنادق المدينة','الفنادق وبرامج العمرة المرتبطة بيها','url','hotels/?city=%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9%20%D8%A7%D9%84%D9%85%D9%86%D9%88%D8%B1%D8%A9','فندق المدينة|المدينة المنورة|المسجد النبوي','hotel'],
['stayEgypt235','travel','فنادق وإقامة','فنادق مصر والرحلات الداخلية','اسأل عن الإقامة في مصر','url','services/hotels.html?destination=egypt#request','الفنادق السياحية|فندق داخلي|مصيف','hotel'],
['transport','travel','خدمات السفر','النقل','السيارات والحافلات وانتقالات المطار','url','services/transport.html','المواصلات','bus'],
['flight','travel','خدمات السفر','الطيران','التذاكر والمواعيد وطلبات السفر','url','services/flights.html','حجز الطيران','plane'],
['visa','travel','خدمات السفر','التأشيرات','اختار الدولة ونوع الاستفسار','url','services/visa.html','تأشيرة','visa'],
['store','travel','خدمات السفر','متجر سفير','مستلزمات السفر وقائمة احتياجاتك','url','services/store.html','المتجر|مستلزمات العمرة','bag'],
['summer','travel','طلبات خاصة','المصيف والفلل','شوف الأقسام واسألنا عن الإقامة','url','services/stay-preview.html','شاليهات|منتجعات|فلل','hotel'],
['gift','travel','طلبات خاصة','أهدي عمرة','اسأل عن هدية عمرة لحد بتحبه','url','services/gift.html','إهداء عمرة','heart'],
['barcode','travel','طلبات خاصة','الباركود','اعرف المطلوب وجهّز سؤالك','url','services/barcode.html','باركود','visa'],
['custom','travel','طلبات خاصة','صمّم عمرتك بنفسك','قولنا محتاج إيه وراجع طلبك','screen','custom','اطلب برنامج يناسبك|صمّم رحلتك|صمّم عمرتك|عمرة على ذوقك','spark'],
['allservices','travel','طلبات خاصة','كل الخدمات السياحية','دليل الخدمات العامة','url','services/','كل خدمات السفر|كل الخدمات','map'],
['advisor','plan','اختار الأنسب','ساعدني أختار','خطوات بسيطة لترتيب اختياراتك','screen','advisor117Page','مش عارف تختار؟ خلينا نساعدك','spark'],
['explorer','plan','اختار الأنسب','الفنادق ومخطط المجموعة','دليل الفنادق والرحلات القريبة ومخطط المجموعة','screen','explorer118Page','دليل الفنادق والرحلات القريبة ومخطط المجموعة','hotel'],
['market','plan','اختار الأنسب','أسعار وفرص','تابع الأسعار والمواعيد وشوف الفرص','screen','market117Page','مؤشر الأسعار وصياد الفرص|تغير الأسعار|البحث بالمصري','compare'],
['matcher','plan','اختار الأنسب','على حسب الفلوس اللي معايا','احسب للفرد أو للكبار كلهم','screen','matcher','اختار عمرتك بالميزانية','check'],
['airport','plan','اختار الأنسب','من برج العرب','برامج تعلن السفر من المطار','screen','borg102','برامج من مطار برج العرب','plane'],
['leave','plan','اختار الأنسب','طلّعني عمرة في إجازتي','قولنا إجازتك إمتى وأيام راحتك','screen','leavePage102','عمرتي في إجازتي','clock'],
['photo','plan','اختار الأنسب','قارن بإعلان','صورة الإعلان والسعر المكتوب فيه','screen','ad','قارن بصورة إعلان','compare'],
['recent','plan','اختار الأنسب','راجعناها مؤخرًا','العروض المؤرخة حسب مراجعة المصدر','screen','recent09','عروض راجعناها مؤخرًا','clock'],
['family','plan','الحاسبات','تكلفة الأسرة','بيانات المسافرين وملخص السعر','screen','calc','حاسبة تكلفة الأسرة','people'],
['door','plan','الحاسبات','من باب البيت','المواصلات والإضافات مع تكلفة الرحلة','screen','doorPage102','التكلفة من باب البيت','bus'],
['payment','plan','الحاسبات','المقدم والقسط','بحث التقسيط وسيناريو السداد','screen','paymentPage102','كاش أم تقسيط|سيناريو سداد','compare'],
['money','plan','الحاسبات','ميزانية المصروفات','سجّل مصروفاتك وراجع المتبقي','screen','money09','مصروفات','cart'],
['archive','plan','المواسم','أرشيف المواسم','عروض سابقة موضحة كتاريخية','screen','archive108','الأرشيف الموسمي','book'],
['season','plan','المواسم','الموسم القادم','رتّب اهتمامك للموسم التالي','screen','season108','استعد للموسم القادم','clock'],
['blog','content','استكشف وتعلّم','مقالات ونصائح','المدونة والموضوعات العملية','url','services/blog.html','مدونة سفير','book'],
['destinations','content','استكشف وتعلّم','دليل الوجهات','أماكن ومزارات وخطة زيارات','url','services/haramain-guide.html','مجلة ودليل السفر','map'],
['rituals','content','استكشف وتعلّم','دليل المناسك','شرح الحج والعمرة والمواد السابقة','url','services/guides.html','دليل العمرة والحج','book'],
['guides','content','استكشف وتعلّم','أدلة اختيار البرامج','اختار حسب احتياجك وراجع الإعلان','url','guides/','أدلة اختيار العمرة','book'],
['video','content','استكشف وتعلّم','الفيديو والبث','المكتبة والبث من المصادر الرسمية','url','services/video.html','مكتبة الفيديو والبث|شاهد الحرمين الشريفين','play'],
['majlis','content','استكشف وتعلّم','مجلس سفير','اللقاءات والأسئلة والإرشاد','screen','majlis106Main','مجلس سفير الحرمين','chat'],
['gallery','content','استكشف وتعلّم','معرض الرحلات','الصور السابقة مع سياقها التاريخي','url','services/gallery.html','صور رحلاتنا|المعرض','map'],
['official','content','استكشف وتعلّم','مصادر رسمية','الجهات والمصادر والتحقق الرسمي','screen','official47','المصادر والتراخيص الرسمية','shield'],
['companionGuide','content','استكشف وتعلّم','رفيق المناسك','محتوى رفيق المعتمر والحاج','screen','guides','رفيق المعتمر والحاج','book'],
['account','mine','اختياراتي','حسابي','ادخل حسابك وشوف اختياراتك','url','services/account.html','تسجيل الدخول|حساب','people'],
['myTrips','mine','اختياراتي','طلباتي ورحلاتي','كمّل الطلبات والاختيارات اللي حفظتها على جهازك','url','services/account.html#my-trips','ملف إجازتي|سجل استفساراتي|مسوداتي|طلبات الحجز|استكمال الطلب','book'],
['fav','mine','اختياراتي','المفضلة','المجموعات المحفوظة حسب نوع الخدمة','screen','fav','محفوظاتي','heart'],
['compare','mine','اختياراتي','المقارنة','ارجع للبرامج اللي اخترتها','screen','compare','قارن البرامج','compare'],
['savedFirms','mine','اختياراتي','شركاتي المفضلة','الشركات اللي حفظتها','action','savedFirms','الشركات المفضلة','heart'],
['hidden','mine','اختياراتي','البرامج المخفية','راجع الإخفاء واستعد ما تحتاجه','screen','hiddenPage102','البرامج المخفية واستعادتها','shield'],
['trip','mine','أدوات السفر العامة','رحلتي الخاصة','مواعيد الرحلة والفندق وملاحظاتك','screen','trip09','رحلتي','book'],
['tripPlan','mine','أدوات العمرة والحج','خطتي للزيارات','الوجهات التي اخترتها من الدليل','url','services/haramain-guide.html#plan156','خطة الزيارات','map'],
['tripTools','mine','أدوات العمرة والحج','أدوات العمرة','بطاقة الفندق والتجمع والباص والحقائب','screen','travel103','أدوات الرحلة|أثناء الرحلة|أدواتي أثناء العمرة|بطاقة الفندق|نقطة التجمع|يوم الانتقال','bag'],
['haramBuddy','mine','أدوات العمرة والحج','رفيق الحرم','بطاقتك والمساعدة والعبارات اليومية','screen','phase2Travel','رفيق الحرم والطوارئ|أنا تايه|ترجمة|يومياتي','shield'],
['packing','mine','أدوات العمرة والحج','تجهيز شنطة العمرة','قائمة تجهيز المعتمر والحاج','screen','packing','تجهيز الشنطة|قائمة تجهيز السفر|أثناء الرحلة','bag'],
['counter','mine','أدوات العمرة والحج','عداد الأشواط','اختصار العداد الموجود داخل رفيق الحرم','screen','ritualCounter','عداد الطواف والسعي','clock'],
['companies','business','الشركات والوكلاء','دليل الشركات','بحث ومحافظات ومعلومات الشركات','screen','national46','دليل شركات مصر','hotel'],
['verify','business','الشركات والوكلاء','تحقق من شركة','بحث الاسم أو رقم الترخيص','screen','check47','تحقق من شركة أو ترخيص','shield'],
['companyLogin','business','الشركات والوكلاء','دخول الشركات','بوابة الشركة بعد اعتماد الحساب','url','services/company-login.html','حساب الشركة','people'],
['join','business','الشركات والوكلاء','سجّل شركتك','طلب انضمام للمراجعة','action','join','سجّل شركتك وبرامجك','hotel'],
['membership','business','الشركات والوكلاء','عضوية دليل الشركات','عضوية بيانات الدليل غير مفعّلة؛ ليست حساب العميل المجاني','screen','membership','العضوية وبيانات الشركات','people'],
['advertise','business','فرص التعاون','أعلن عن شركتك','اطلب تفاصيل المساحة الإعلانية','url','services/advertise.html','أعلن عن شركتك هنا','brief'],
['affiliate','business','فرص التعاون','اربح معنا','طريقة التعاون والاتفاق قبل البدء','url','services/affiliate.html','اربح معنا بالتسويق','people'],
['jobs','business','فرص التعاون','وظائف وتعاون','اعرض خبرتك ونوع التعاون المطلوب','action','jobs','الوظائف والتعاون','brief'],
['contact','help','الدعم والتواصل','تواصل معنا','اختار وسيلة التواصل والموظف','action','contact','تواصل معانا|تواصل مع سفير الحرمين','chat'],
['contactPage','help','الدعم والتواصل','معلومات المكتب','صفحة التواصل ووسائل الاتصال','url','services/contact.html','صفحة التواصل|عنوان المكتب','info'],
['contactScreen','help','الدعم والتواصل','وسائل التواصل','مسار التواصل الحالي داخل الكتالوج','screen','contact','تواصل مع سفير الحرمين','chat'],
['faq','help','الدعم والتواصل','الأسئلة الشائعة','إجابات الأسئلة المتكررة','url','services/faq.html','أسئلة وأجوبة','chat'],
['feedback','help','الدعم والتواصل','شكاوى واقتراحات','تفاصيل واضحة لمراجعة الفريق','action','feedback','الشكاوى والاقتراحات','chat'],
['tracking','help','الدعم والتواصل','استفسر عن طلب سابق','اسأل الفريق عن طلبك، مش متابعة تلقائية','action','track','متابعة طلبك|استفسر عن طلب حجز سابق','clock'],
['shipping','help','الدعم والتواصل','استفسر عن التوصيل','اسأل الفريق عن الإمكانية والتكلفة','action','shipping','استفسار عن الشحن والتوصيل','bus'],
['about','help','الدعم والتواصل','عن سفير','من نحن وكيف نساعدك','url','services/about.html','من نحن','info'],
['privacy','help','الإعدادات','الخصوصية','الحفظ والموافقة وبياناتك','url','services/privacy.html','الخصوصية وحفظ البيانات','shield'],
['reading','help','الإعدادات','راحة القراءة','الخط والألوان والحركة والأرقام','screen','settings09','راحة القراءة والمظهر','settings'],
['preferences','help','الإعدادات','تفضيلات السفر','محافظتك والمطار اللي يناسبك','action','preferences','الموقع|المحافظة','map'],
['welcome','help','الإعدادات','شاشة الترحيب','ارجع لشاشة البداية','screen','welcome','البداية','spark']
];
const registry=Object.freeze(rows.map(r=>Object.freeze({id:r[0],category:r[1],group:r[2],label:r[3],description:r[4],targetType:r[5],target:r[6],aliases:r[7].split('|'),icon:r[8]})));
const tabIds=new Set(tabs.map(x=>x[0])), ids=new Map(registry.map(x=>[x.id,x])), KEY='safir-hub200-ui';
const actions=Object.freeze({programs:()=>goProgramsWebR2(),savedFirms:()=>showSavedCompanies(),join:()=>p47Join(),contact:()=>p47Contact(),jobs:()=>p47DraftOpen('jobs'),feedback:()=>p47DraftOpen('feedback'),track:()=>p47DraftOpen('track'),shipping:()=>p47DraftOpen('shipping'),preferences:()=>window.safirLocationOpen52?.()});
let state={tab:'travel',query:'',scroll:0,last:''};try{const a=JSON.parse(sessionStorage.getItem(KEY)||'null');if(a&&tabIds.has(a.tab)){state={tab:a.tab,query:typeof a.query==='string'?a.query.slice(0,100):'',scroll:Number.isFinite(a.scroll)?Math.max(0,a.scroll):0,last:ids.has(a.last)?a.last:''}}}catch{}
const norm=s=>String(s??'').normalize('NFKC').replace(/[\u064b-\u065f\u0640\u0670]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase().replace(/\s+/g,' ').trim();
function save(){try{sessionStorage.setItem(KEY,JSON.stringify(state))}catch{}}
function esc200(s){return String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))}
const icon=k=>typeof p47Icon==='function'?p47Icon(k):'';
const match=(r,q)=>{const text=norm([r.label,r.description,r.group,tabs.find(t=>t[0]===r.category)[1],...r.aliases].join(' '));return norm(q).split(' ').every(x=>text.includes(x))};
function cards(r){let inner='<span class="hub200-icon">'+icon(r.icon)+'</span><span class="hub200-copy"><b>'+esc200(r.label)+'</b><small>'+esc200(r.description)+'</small></span>';return r.targetType==='url'?'<a class="hub200-card" data-hub-item="'+r.id+'" href="'+esc200(r.target)+'">'+inner+'</a>':'<button type="button" class="hub200-card" data-hub-item="'+r.id+'">'+inner+'</button>'}
function panel(scope){const query=state.query.trim(),chosen=tabs.find(t=>t[0]===state.tab);let out='',count=0;const cats=query?tabs:[chosen];
 for(const [id,label,ico,desc] of cats){const selected=registry.filter(r=>r.category===id&&(!query||match(r,query)));if(!selected.length&&!(!query&&id==='content'))continue;count+=selected.length;out+='<section class="hub200-category" aria-label="'+esc200(label)+'"><h3>'+esc200(label)+'</h3><p class="hub200-description">'+esc200(desc)+'</p>';if(id==='content'&&!query&&typeof p47DateCard==='function')out+='<div class="hub200-date">'+p47DateCard(true)+'</div>';for(const group of [...new Set(selected.map(r=>r.group))])out+='<h4>'+esc200(group)+'</h4><div class="hub200-grid">'+selected.filter(r=>r.group===group).map(cards).join('')+'</div>';if(id==='help'&&!query&&typeof safirLocalTools42==='function')out+=safirLocalTools42();out+='</section>'}
 if(query&&!count)return '<p class="hub200-empty" role="status">ملقيناش خدمة مطابقة. جرّب كلمة تانية أو امسح البحث.</p>';
 return (query?'<p class="hub200-results" role="status">'+count+' نتيجة مطابقة</p>':'')+out;
}
function tabButtons(scope){return tabs.map(([id,l,k])=>'<button type="button" id="hub200-'+scope+'-tab-'+id+'" role="tab" aria-selected="'+(id===state.tab)+'" tabindex="'+(id===state.tab?'0':'-1')+'" aria-controls="hub200-'+scope+'-panel" data-hub-tab="'+id+'">'+icon(k)+'<span>'+l+'</span></button>').join('')}
function markup(scope){return '<div class="safirServicesHub" data-hub-scope="'+scope+'"><div class="hub200-search"><label for="hub200-'+scope+'-search">دور على خدمة أو أداة</label><div class="hub200-search-row"><input id="hub200-'+scope+'-search" type="search" value="'+esc200(state.query)+'" placeholder="مثلاً: تكلفة الأسرة أو الطيران" autocomplete="off" maxlength="100" data-hub-search><button type="button" data-hub-clear aria-label="مسح البحث">مسح</button></div></div><div class="hub200-tabs" role="tablist" aria-label="أقسام خدماتك">'+tabButtons(scope)+'</div><div id="hub200-'+scope+'-panel" role="tabpanel" aria-labelledby="hub200-'+scope+'-tab-'+state.tab+'" data-hub-panel>'+panel(scope)+'</div></div>'}
function redraw(root){const scope=root.dataset.hubScope;root.querySelectorAll('[data-hub-tab]').forEach(t=>{t.setAttribute('aria-selected',String(t.dataset.hubTab===state.tab));t.tabIndex=t.dataset.hubTab===state.tab?0:-1});const p=root.querySelector('[data-hub-panel]');p.setAttribute('aria-labelledby','hub200-'+scope+'-tab-'+state.tab);p.innerHTML=panel(scope);save()}
function remember(root,id){state.last=ids.has(id)?id:'';const sc=root.closest('.p47Body');state.scroll=sc?sc.scrollTop:Math.max(window.scrollY,document.getElementById('viewport')?.scrollTop||0);save()}
function restore(scope){const root=document.querySelector('[data-hub-scope="'+scope+'"]');if(!root)return;const card=state.last?root.querySelector('[data-hub-item="'+state.last+'"]'):null,sc=root.closest('.p47Body');if(sc)sc.scrollTop=state.scroll;else{window.scrollTo(0,state.scroll);const v=document.getElementById('viewport');if(v)v.scrollTop=state.scroll}if(card)card.focus({preventScroll:true})}
document.addEventListener('input',e=>{if(!e.target.matches('[data-hub-search]'))return;const root=e.target.closest('.safirServicesHub');state.query=e.target.value.slice(0,100);state.scroll=0;state.last='';redraw(root)});
document.addEventListener('click',e=>{const t=e.target.closest('[data-hub-tab],[data-hub-clear],[data-hub-item]');if(!t)return;const root=t.closest('.safirServicesHub');if(!root)return;if(t.hasAttribute('data-hub-clear')){state.query='';state.scroll=0;state.last='';root.querySelector('[data-hub-search]').value='';redraw(root);root.querySelector('[data-hub-search]').focus();return}
 if(t.dataset.hubTab){state.tab=t.dataset.hubTab;state.query='';state.last='';state.scroll=0;root.querySelector('[data-hub-search]').value='';redraw(root);return}
 const r=ids.get(t.dataset.hubItem);if(!r)return;remember(root,r.id);const drawer=!!root.closest('#portal47');if(r.targetType==='url'){if(drawer)closePortal47();return}
 e.preventDefault();if(drawer)closePortal47();const previous=typeof active==='string'?active:'';if(r.targetType==='screen'&&PUBLIC_ROUTES.has(r.target))go(r.target);else if(r.targetType==='action'&&Object.hasOwn(actions,r.target))actions[r.target]();if(typeof active==='string'&&active!==previous&&active!=='more')hubReturn110=active;
});
document.addEventListener('keydown',e=>{const t=e.target.closest('[data-hub-tab]');if(!t||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;const root=t.closest('.safirServicesHub'),arr=[...root.querySelectorAll('[data-hub-tab]')],i=arr.indexOf(t);let n=e.key==='Home'?0:e.key==='End'?arr.length-1:(i+(e.key==='ArrowLeft'?1:-1)+arr.length)%arr.length;e.preventDefault();arr[n].click();arr[n].focus()});
function capture(scope){const root=document.querySelector('[data-hub-scope="'+scope+'"]');if(!root)return;const current=document.activeElement?.closest('[data-hub-item]');remember(root,current&&root.contains(current)?current.dataset.hubItem:state.last)}
window.SafirServicesHub200=Object.freeze({markup,restore,capture,registry,tabs});
})();
