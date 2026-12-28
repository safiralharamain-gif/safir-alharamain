// Public booking inquiry, not a booking confirmation. A closed business-team allowlist.
const businessContacts112=Object.freeze([{label:'أحمد شريف · سفير الحرمين',phone:'01150337383',international:'+201150337383'},{label:'مكتب سفير الحرمين',phone:'01155011636',international:'+201155011636'},{label:'رقم فريق سفير · أورانج',phone:'01206858005',international:'+201206858005'},{label:'رقم فريق سفير · فودافون',phone:'01040558052',international:'+201040558052'}]);
let booking112=null,bookingFocus112=null,companyTripBack112=null;
function activeBooking112(id){return id?data().find(o=>o.id===id&&publicEligibleOffer105(o)):null}
function bookingDetails114(o,index=room){
 if(!o)return [];
 const safe=x=>safePublicText100(String(x||'')),record=firmResolution100(o.company,o.license).record,baseline=referenceExpected113.get(o.id),publicNotes=baseline&&baseline===referenceSignature113(o)&&fullMatch115(o)?referencePublicNotes114.get(o.id)||'':'';
 const parts=['البرنامج: '+safe(o.title),'الجهة المعلنة: '+safe(companyName(o))];
 if(record)parts.push('ترخيص الشركة: '+record.license+' · المقر: '+safe(record.gov));
 else if(isAslBrand105(o.company))parts.push('الجهة المسوّقة: أصل المقام – سفير الحرمين؛ اسم الشركة المنفذة غير معلن.');
 const add=(label,value)=>{if(value!==null&&value!==undefined&&String(value).trim())parts.push(label+': '+safe(value))};
 add('الموعد',o.period);add('الذهاب',o.start);add('العودة',o.returnDate||o.end);add('المدة بالأيام',o.days);add('مطار السفر',o.airport);add('الطيران والمسار',o.flight);add('بداية الرحلة',o.first);
 add('فندق مكة',o.hotel);add('المنطقة',o.area);add('المسافة',o.distance);add('أيام مكة',o.mekkaDays);add('فندق المدينة',o.madina);add('أيام المدينة',o.madinaDays);add('الوجبات',o.meals);if(reviewedPublicNotes50.has(o.id)){add('ليالي مكة',o.makkahNights);add('ليالي المدينة',o.medinaNights)}
 parts.push('التسكين المطلوب: '+rooms[index]);parts.push('أسعار الفرد بالجنيه المصري: '+rooms.map((label,i)=>label+' '+(Number.isFinite(o.prices?.[i])&&o.prices[i]>0?priceDisplay106(o,i):'غير معلن')).join(' | '));
 if(o.kid>0)add('سعر الطفل بالجنيه',fmt(o.kid));if(o.baby>0)add('سعر الرضيع بالجنيه',fmt(o.baby));
 if(o.flightExcluded105)parts.push('تذكرة الطيران غير مشمولة في السعر المعلن.');
 else if(airfareUnclear106(o))parts.push('السعر المعلن للخدمات الموضحة فقط.');
 else if(o.estimateOnly106)parts.push('سعر يبدأ من؛ بعض التفاصيل والتكاليف غير مذكورة.');
 else if(/(?:يشمل|شامل|شاملة)\s+(?:السعر\s+)?(?:تذكرة\s+الطيران|الطيران|التذاكر)/.test(String(o.included||'')+' '+String(publicNotes)))parts.push('الطيران مشمول حسب الإعلان.');
 else parts.push('السعر منشور؛ التوفر ومكونات السعر النهائية حسب الإعلان.');
 if(o.installments===true){parts.push('التقسيط متاح حسب الإعلان');add('شروط التقسيط',o.plan);if(o.deposit>0)add('المقدم %',o.deposit);if(o.months>0)add('عدد الشهور',o.months)}
 add('يشمل',o.included);add('لا يشمل',o.excluded);
 // Only notes from the immutable bundled public snapshot may be forwarded.
 // Local edits and other sources may contain private notes, so no arbitrary free-text notes are sent.
 if(publicNotes){const raw=publicNotes;const clean=digits(String(raw)).replace(/(?:https?:\/\/|www\.)\S+/gi,'').replace(/\b[\w.+-]+@[\w.-]+\.\w+\b/g,'').replace(/(?:\+?20[\s-]*)?0?1[0125](?:[\s().-]*\d){8}(?!\d)/g,'').replace(/\b0?3(?:[\s-]*\d){7}(?!\d)/g,'').replace(/السعر والتوفر يحتاجان تأكيد الشركة\.?/g,'').replace(/التوفر والسعر النهائي واعتماد البرنامج للموسم يحتاج تأكيد[ًا]*\.?/g,'').replace(/السعر للفرد بالجنيه كما نُشر؛\s*/g,'').trim();if(clean)parts.push('تفاصيل الإعلان: '+fareCopy79(clean).slice(0,1000))}
 return parts;
}
function bookingMessage112(o,index=room){
 if(!o)return 'السلام عليكم، عايز أتواصل مع سفير الحرمين.';
 return ['السلام عليكم، عايز أحجز الرحلة دي','كود الرحلة: '+o.id,...bookingDetails114(o,index)].join(String.fromCharCode(10));
}
// Versioned reference URLs are enabled only after the matching public snapshot is verified.
const referenceIDs113=new Set(["asl1448_01","asl1448_02","asl1448_03","asl1448_04","asl1448_05","asl1448_06","asl1448_07","asl1448_08","asl1448_09","asl1448_10","asl1448_11","asl1448_12","rashed1101","rashed3001","rashedram1","rashedram2","kadmar21","kadmar28","kadmar01","royal18","royal24a","royal24b","classy28","moon5a","moon5b","moon23a","moon23b","moon23c","moon3feb","dreamers101_0","dreamers101_1","dreamers101_2","dreamers101_3","beh2297_101_0","beh2297_101_1","bavly101_0_0","bavly101_0_1","bavly101_0_2","bavly101_0_3","bavly101_1_0","bavly101_1_1","bavly101_1_2","bavly101_1_3","bavly101_2_0","bavly101_2_1","bavly101_2_2","bavly101_2_3","bavly101_3_0","bavly101_3_1","bavly101_3_2","bavly101_3_3","bavly101_4_0","bavly101_4_1","bavly101_4_2","bavly101_4_3","bavly101_5_0","bavly101_5_1","bavly101_5_2","bavly101_5_3","bavly101_6_0","bavly101_6_1","bavly101_6_2","bavly101_6_3","bavly101_7_0","bavly101_7_1","hawai101_0","hawai101_1","beh2297_101_2","alex415_101_0","alex415_101_1","alex415_101_2","alex415_101_3","alex415_101_4","hawai101_2","fly1292_101_0","fly1292_101_1","rts2112_105_0","rts2112_105_1","rts2112_105_2","toqa2015_106_0_0","toqa2015_106_0_1","toqa2015_106_0_2","toqa2015_106_1_0","toqa2015_106_1_1","toqa2015_106_1_2","toqa2015_106_2_0","toqa2015_106_2_1","toqa2015_106_2_2","marble2444_106_0","truedream1161_107_0_0","truedream1161_107_0_1","truedream1161_107_0_2","truedream1161_107_0_3","truedream1161_107_1_0","truedream1161_107_1_1","truedream1161_107_1_2","truedream1161_107_1_3","truedream1161_107_2_0","truedream1161_107_2_1","truedream1161_107_2_2","truedream1161_107_2_3","branch324_107_0","branch324_107_1","branch324_107_2","branch324_107_3","branch324_107_4","branch324_107_5","branch167_107_0","branch167_107_1","branch167_107_2","branch525_107_0","img1719_108_0_0","img1719_108_0_1","img1719_108_0_2","img1719_108_1_0","img1719_108_1_1","img1719_108_1_2","img1719_108_2_0","img1719_108_2_1","img1719_108_2_2","img1719_108_3_0","img1719_108_3_1","img1719_108_3_2","img1719_108_4_0","img1719_108_4_1","img1719_108_4_2","img1719_108_5_0","img1719_108_5_1","img1719_108_5_2","img1719_108_6_0","img1719_108_6_1","img1719_108_6_2","offer1219_109_0","offer1219_109_1","offer1219_109_2","offer1219_109_3","offer1219_109_4","offer1219_109_5","offer1219_109_6","offer1219_109_7","offer1219_109_8","offer1219_109_9","offer1219_109_10","offer1219_109_11","offer1588_109_12","offer1588_109_13","offer1588_109_14","offer1588_109_15","offer249_109_16","offer249_109_17","offer249_109_18","offer249_109_19","offer249_109_20","offer249_109_21","offer2090_109_22","offer2090_109_23","offer2090_109_24","offer2090_109_25","offer2090_109_26","offer2090_109_27","offer2090_109_28","offer2090_109_29","offer2189_111_0","offer2189_111_1","offer2189_111_2","offer2189_111_3","offer2189_111_4","offer2189_111_5","offer2189_111_6","offer2189_111_7","offer2189_111_8","offer2189_111_9","offer2189_111_10","offer2189_111_11","offer2189_111_12","offer2189_111_13","offer2189_111_14","offer2189_111_15","offer2189_111_16","offer2189_111_17","offer2189_111_18","offer2189_111_19","offer2189_111_20","offer2189_111_21","offer2189_111_22","offer2189_111_23","offer2189_111_24","offer2189_111_25","offer2189_111_26","offer2189_111_27","offer2189_111_28","offer2189_111_29","offer2189_111_30","offer790_111_31","offer790_111_32","offer2202_111_33","offer2554_111_34","offer2554_111_35","offer2554_111_36","offer2554_111_37","offer2554_111_38","offer2554_111_39","offer2554_111_40","offer2554_111_41","offer2554_111_42","offer2554_111_43","offer2554_111_44","offer2554_111_45","offer2184_111_46","offer2184_111_47","offer2184_111_48","offer2184_111_49","offer2184_111_50","offer2184_111_51","offer2184_111_52","offer2184_111_53","offer2184_111_54","offer2184_111_55","offer2184_111_56","offer2184_111_57","offer2184_111_58","offer2184_111_59","offer2184_111_60","offer2184_111_61","offer2184_111_62","offer2184_111_63","offer2184_111_64","offer2184_111_65","offer2184_111_66","offer2184_111_67","offer2184_111_68","offer2184_111_69","offer2184_111_70","offer2184_111_71","offer2184_111_72","offer2184_111_73","offer2184_111_74","offer2184_111_75","offer2184_111_76","offer2184_111_77","offer2184_111_78","offer2184_111_79","offer2184_111_80","offer2184_111_81","offer2184_111_82","offer2184_111_83","offer2184_111_84","offer2184_111_85","offer2184_111_86","offer2184_111_87","offer2184_111_88","offer2184_111_89","offer2184_111_90","offer2184_111_91","offer2184_111_92","offer2184_111_93"]); // audited live reference snapshot 1.0.12, 1448H
function referenceSignature113(o){return JSON.stringify([String(o.id||''),String(o.license||''),String(o.company||''),String(o.title||''),String(o.period||''),String(o.start||''),String(o.returnDate||o.end||''),String(o.until||''),Number.isFinite(o.days)?o.days:null,String(o.hotel||''),String(o.madina||''),String(o.airport||''),String(o.flight||''),Array.isArray(o.prices)?o.prices.slice(0,3).map(n=>Number.isFinite(n)&&n>0?n:null):[],Number.isFinite(o.kid)?o.kid:null,Number.isFinite(o.baby)?o.baby:null,!!o.flightExcluded105,!!o.estimateOnly106,!!o.airfareUnknown108,!!o.paused,!!o.installments,String(o.verified||'')])}
referenceIDs113.add('hamsa2244_116_0');
const referenceV118=new Set(["royalty651_117_20270103_0","royalty651_117_20270103_1","royalty651_117_20270203_0","royalty651_117_20270203_1","royalty651_117_20270203_2","royalty651_117_20270212_0","royalty651_117_20270212_1","royalty651_117_20270212_2","royalty651_117_20270215_0","royalty651_117_20270225_0","royalty651_117_20270225_1","royalty651_117_20270225_2","royalty651_117_20270225_3","asl1448_13_jan21","asl1448_02","asl1448_07"]);for(const id of referenceV118)referenceIDs113.add(id);
const referenceV127=new Set(["classy1183_r8_feb08","classy1183_r8_feb22","classy1183_r8_feb24"]);for(const id of referenceV127)referenceIDs113.add(id);
const referenceExpected113=new Map(),referencePublicNotes114=new Map(),referenceFull115=new Map();
function canonical115(v){if(Array.isArray(v))return v.map(canonical115);if(v&&typeof v==='object'){const o=Object.create(null);for(const k of Object.keys(v).sort())if(v[k]!==undefined)o[k]=canonical115(v[k]);return o}return typeof v==='string'?v.normalize('NFC').replace(/\r\n/g,'\n'):v}
function snapshot115(o){if(!o)return '';const row={...o};delete row.thumb;delete row.bundled;const p=firmResolution100(o.company,o.license).record;return JSON.stringify(canonical115({row,profile:{name:companyName(o),license:p?.license||'',gov:p?.gov||''}}))}
function fullMatch115(o){const c=o&&activeBooking112(o.id),s=o&&referenceFull115.get(o.id);return !!s&&!viewLocal&&s===snapshot115(o)&&!!c&&s===snapshot115(c)}

const reviewedPublicNotes50=new Set(["mahmoud999_r49_412","mahmoud999_r49_414","mahmoud999_r49_415","mahmoud999_r49_413","mahmoud999_r49_411","mahmoud999_r49_410","mahmoud999_r49_409","mahmoud999_r49_408","mahmoud999_r49_407","mahmoud999_r49_406","mahmoud999_r49_405","mahmoud999_r49_404","mahmoud999_r49_403","mahmoud999_r49_402","mahmoud999_r49_399"]);
function initReferences113(){if(referenceExpected113.size)return;for(const o of bundledFeed.offers)if(referenceIDs113.has(o.id)||reviewedPublicNotes50.has(o.id)){referenceExpected113.set(o.id,referenceSignature113(o));referenceFull115.set(o.id,snapshot115(o));referencePublicNotes114.set(o.id,String(o.notes||''))}}
const referenceReviewedPipeline={"bavly2068_r10_jan26ac_0":"gen5","bavly2068_r10_jan26ac_1":"gen5","bavly2068_r10_jan26ac_2":"gen5","bavly2068_r10_jan26ac_3":"gen5","bavly2068_r10_feb17_0":"gen5","bavly2068_r10_feb17_1":"gen5","bavly2068_r10_feb17_2":"gen5","bavly2068_r10_feb23_0":"gen5","bavly2068_r10_feb23_1":"gen5","bavly2068_r10_feb25_0":"gen5","bavly2068_r10_feb25_1":"gen5","firstmas1978_r11_jan14":"gen6","firstmas1978_r11_jan15":"gen6","firstmas1978_r11_jan24":"gen6","firstmas1978_r11_jan25":"gen6","firstmas1978_r11_jan27":"gen6","img1719_r26_20261231_0":"gen7","img1719_r26_20261231_1":"gen7","img1719_r26_20261231_2":"gen7","img1719_r26_20261231_3":"gen7","img1719_r26_20270204_0":"gen7","img1719_r26_20270204_1":"gen7","img1719_r26_20270204_2":"gen7","img1719_r26_20270204_3":"gen7","img1719_r26_20270213_0":"gen7","img1719_r26_20270213_1":"gen7","r28_525_20261229_0":"gen8","r28_525_20261229_1":"gen8","r28_525_20261229_2":"gen8","r28_525_20261229_3":"gen8","r28_525_20261229_4":"gen8","r28_525_20261231_0":"gen8","r28_525_20261231_1":"gen8","r28_1719_20270106_0":"gen8","r28_1719_20270106_1":"gen8","r28_1719_20270106_2":"gen8","fly1292_101_0":false,"fly1292_101_1":false,"hawai101_2":false};
for(const id of Object.keys(referenceReviewedPipeline))if(referenceReviewedPipeline[id])referenceIDs113.add(id);
function referenceURL113(o){
 const revised=referenceReviewedPipeline[o?.id];if(revised===false)return "";
 if(!o||viewLocal||!referenceIDs113.has(o.id)||!activeBooking112(o.id))return '';
 const expected=referenceExpected113.get(o.id);
 if(!expected||expected!==referenceSignature113(o)||!fullMatch115(o))return '';
 if(typeof revised==='string')return 'https://safiralharamain.com/umrah-reference/releases/'+revised+'/?v='+revised+'&id='+encodeURIComponent(o.id)+'&season=1448H';
 return 'https://safiralharamain.com/umrah-reference/'+(referenceV127.has(o.id)?'releases/1.0.27/?v=1.0.27':referenceV118.has(o.id)?'releases/1.0.18/?v=1.0.18':o.id==='hamsa2244_116_0'?'releases/1.0.16/?v=1.0.16':'?v=1.0.12')+'&id='+encodeURIComponent(o.id)+'&season=1448H';
}
function publicTripURL49(o){
 if(!o||viewLocal||isDemo()||!/^[A-Za-z0-9_-]{1,120}$/.test(String(o.id||''))||!activeBooking112(o.id))return '';
 return 'https://safiralharamain.com/umrah-catalogue/web-r1/?trip='+encodeURIComponent(o.id);
}
function bookingText113(o,index=room,selection=null){
 if(!o)return 'السلام عليكم، عايز أتواصل مع سفير الحرمين.';
 const url=o?trip72Direct(o,selection||{...trip72State(o),r:index}):'';
 if(url)return ['السلام عليكم، عايز أحجز الرحلة دي',url,'كود الرحلة: '+o.id,...bookingDetails114(o,index)].join(String.fromCharCode(10));
 return bookingMessage112(o,index);
}
function bookingPrefix69(text){const value=String(text||'').trim().replace(/^📩 الرسالة دي جاية من (?:موقع|تطبيق) سفير\s*/,'');return '📩 الرسالة دي جاية من '+(typeof SAFIR_LIVE42!=='undefined'&&SAFIR_LIVE42?'تطبيق':'موقع')+' سفير\n\n'+value;}
function bookingLink112(number,text){const c=businessContacts112.find(x=>x.international===number);return c?'https://wa.me/'+c.international.slice(1)+'?text='+encodeURIComponent(bookingPrefix69(text)):''}
// Ready custom inquiry gets a real same-tab HTTPS link; reviewed text and current snapshot must match.
function bookingReadyWA112(b,text){if(b?.id&&window.safirRevisionPending50?.())return false;
 if(!b||b.channel!=='wa'||!businessContacts112.some(c=>c.international===b.number))return '';
 if(b.id&&(!activeBooking112(b.id)||b.snapshot!==snapshot115(activeBooking112(b.id))))return '';
 const msg=bookingPrefix69(text);return msg.length<=3500?bookingLink112(b.number,msg):'';
}
function bookingCustomWA112(a){
 const href=bookingReadyWA112(booking112,booking112?.text||'');
 if(!href||a.getAttribute('href')!==href){notice('الرحلة أو الرسالة اتغيرت، افتح الاستفسار من جديد.');return false}
 return true
}
function openBooking112(id='',custom=''){
 if(id&&window.safirRevisionPending50?.())return notice('فيه تحديث جديد. راجع السعر الحالي بعد تحديث الصفحة قبل المتابعة.');
 const o=activeBooking112(id);
 if(id&&(!o||!trip81CanAct(id)))return notice('راجع بيانات المسافرين وتوفر العرض.');
 closeBooking112(false);bookingFocus112=document.activeElement;
 const selection=o?{...trip72State(o)}:null;booking112={id,channel:'',number:'',text:bookingPrefix69(custom||(o?trip77InquiryText(o,selection):bookingText113(o))),room:selection?.r??room,selection,custom:!!custom,snapshot:snapshot115(o)};
 drawBooking112();
}
function drawBooking112(){
 if(!booking112)return;
 let panel=$('bookingOverlay112');
 if(!panel){panel=document.createElement('div');panel.id='bookingOverlay112';panel.className='bookingOverlay112';panel.addEventListener('click',e=>{if(e.target===panel)closeBooking112()});document.body.append(panel)}
 const b=booking112,o=activeBooking112(b.id);
 if(b.id&&!o){closeBooking112();return notice('العرض لم يعد متاحًا.')}
 const contacts=businessContacts112.map((c,i)=>'<label class="bookingNumber112"><input type="radio" name="contact112" value="'+i+'" '+(b.number===c.international?'checked':'')+' onchange="selectBooking112('+i+')"><span><b>'+esc(c.label)+'</b><bdi dir="ltr">'+c.phone+'</bdi></span></label>').join('');
 panel.innerHTML='<section role="dialog" aria-modal="true" aria-labelledby="bookingTitle112" class="bookingSheet112" tabindex="-1"><div class="bookingTop112"><h2 id="bookingTitle112">'+(o?'احجز لي في الرحلة':'تواصل مع سفير الحرمين')+'</h2><button aria-label="إغلاق" onclick="closeBooking112()">×</button></div>'+(o?'<p class="bookingProgram112">'+esc(o.title)+'<br><small>'+esc(o.period||'الموعد يحتاج تأكيدًا')+'</small></p>':'')+'<small>اختار طريقة التواصل والرقم من فريقنا. إحنا بنساعدك مجانًا، والحجز بسعر شركة السياحة وشروطها، من غير رسوم إضافية لسفير على المعتمر.</small><div class="actions bookingChannels112"><button aria-pressed="'+(b.channel==='call')+'" onclick="selectChannel112(&quot;call&quot;)">☎ اتصال</button><button aria-pressed="'+(b.channel==='wa')+'" onclick="selectChannel112(&quot;wa&quot;)">واتساب</button></div>'+ (b.channel?'<fieldset><legend>اختار رقم من فريقنا</legend>'+contacts+'</fieldset>':'<p class="bookingHint112">اختار اتصال أو واتساب أولًا.</p>')+(b.number?'<div class="actions bookingActions112">'+(b.channel==='wa'?(b.custom&&bookingReadyWA112(b,b.text)?'<a class="primary bookingWaReady112" href="'+esc(bookingReadyWA112(b,b.text))+'" onclick="return bookingCustomWA112(this)">افتح واتساب</a>':'<button class="primary" onclick="launchBooking112()">افتح واتساب</button>'):typeof SAFIR_LIVE42!=='undefined'&&SAFIR_LIVE42&&typeof window.Device?.dial==='function'?'<button class="primary" onclick="launchBooking112()">افتح شاشة الاتصال</button>':'<a class="primary bookingTel112" href="tel:'+esc(b.number)+'">اتصال</a>')+'<button onclick="copyBooking112()">نسخ الرقم</button></div>':'')+'<button class="full minor" onclick="closeBooking112()">رجوع</button></section>';
 trip72Review();panel.querySelector('section').focus({preventScroll:true});
}
function selectChannel112(c){if(!booking112||!['call','wa'].includes(c))return;booking112.channel=c;booking112.number='';drawBooking112()}
function selectBooking112(i){if(!booking112||!businessContacts112[i])return;booking112.number=businessContacts112[i].international;drawBooking112()}
function closeBooking112(restore=true){if(!booking112&&!$('bookingOverlay112'))return false;const el=$('bookingOverlay112');if(el)el.remove();booking112=null;if(restore&&bookingFocus112?.isConnected)bookingFocus112.focus();bookingFocus112=null;return true}
function launchBooking112(){
 if(booking112?.id&&window.safirRevisionPending50?.())return notice('فيه تحديث جديد. راجع السعر الحالي بعد تحديث الصفحة قبل المتابعة.');
 const b=booking112;if(!b||!businessContacts112.some(c=>c.international===b.number))return;
 if(b.id&&(!activeBooking112(b.id)||b.snapshot!==snapshot115(activeBooking112(b.id)))){closeBooking112();return notice('العرض اتغير أو انتهى، افتح تفاصيله من جديد.')}
 if(b.channel==='wa'){const current=b.id?activeBooking112(b.id):null;const text=bookingPrefix69(b.custom?b.text:current&&b.selection?trip77InquiryText(current,b.selection):bookingText113(current,b.room));if(text.length>3500)return notice('الرسالة أطول من الحد المسموح، تواصل مع المكتب.');const url=bookingLink112(b.number,text);if(url)location.href=url;return}
 if(b.channel==='call'&&typeof window.Device?.dial==='function'){try{Device.dial(b.number)}catch(e){notice('تعذر فتح الهاتف، انسخ الرقم للاتصال.')}return}
 copyBooking112();
}
async function copyBooking112(){
 if(booking112?.id&&window.safirRevisionPending50?.())return notice('فيه تحديث جديد. راجع السعر الحالي بعد تحديث الصفحة قبل المتابعة.');
 const b=booking112,c=businessContacts112.find(x=>x.international===b?.number);if(!c)return;
 if(typeof window.Device?.copyPublicNumber==='function'){try{Device.copyPublicNumber(c.international);return}catch(e){}}
 try{if(navigator.clipboard){await navigator.clipboard.writeText(c.phone);notice('تم نسخ الرقم');return}}catch(e){}
 const el=document.createElement('input');el.value=c.phone;el.readOnly=true;el.dir='ltr';el.setAttribute('aria-label','رقم الهاتف للنسخ اليدوي');$('bookingOverlay112')?.querySelector('section')?.append(el);el.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}if(ok){el.remove();notice('تم نسخ الرقم')}else notice('حدد الرقم الظاهر وانسخه يدويًا.');
}
document.addEventListener('keydown',e=>{if(!booking112)return;if(e.key==='Escape'){e.preventDefault();closeBooking112();return}if(e.key==='Tab'){const list=[...$('bookingOverlay112').querySelectorAll('button,input,textarea,a')].filter(el=>!el.disabled);if(!list.length)return;const first=list[0],last=list[list.length-1];if(e.shiftKey&&(document.activeElement===first||document.activeElement===$('bookingOverlay112').querySelector('section'))){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
function companyTrip112(o){
 const p=profile(companyName(o)),r=firmResolution100(o.company,o.license).record,owned=isAslBrand105(o.company)&&!o.license;
 const logo=verifiedLogo105(o.company,o.license),branches=r?(branchInfo102[r.license]?.branches||[]):[];
 return '<section class="card companyTrip112"><h3>بيانات الجهة المعلنة</h3><div class="companyTripHead112">'+(logo?'<img src="'+esc(logo)+'" alt="شعار الجهة المعلنة">':'<span>الشعار قيد التحقق</span>')+'<div><b>'+esc(companyName(o))+'</b><small>'+(owned?'التسويق والمتابعة: أصل المقام – سفير الحرمين · الشركة السياحية المنفذة: لم يُذكر اسمها':r?'جهة سياحية · تحقق من اعتماد البرنامج قبل الحجز':'الشركة المنفذة تحتاج تأكيدًا')+'</small></div></div>'+(r?line('رقم الترخيص السياحي',r.license)+line('محافظة المقر المسجل',r.gov||'غير محدد')+'<small>مرجع السجل: '+esc(r.verifiedDate||'يحتاج تحديثًا')+' · لا يثبت اعتماد الرحلة أو توفرها.</small>':'')+line('مطار مغادرة البرنامج',o.airport||'غير معلن')+'<button class="full minor" data-id="'+esc(o.id)+'" onclick="openCompanyTrip112(this.dataset.id)">كل برامج الجهة المعلنة ‹</button></section>'
}
function openCompanyTrip112(id){const o=activeBooking112(id);if(!o)return;companyTripBack112={id,previous:prev};chosenFirm=groupKey(companyName(o));lastFirmTab='details';go('firm')}

document.addEventListener('click',e=>{const a=e.target?.closest?.('.bookingTel112');if(!a||!window.SafirControl81||!booking112?.id)return;const o=activeBooking112(booking112.id);if(window.safirRevisionPending50?.()||!o||snapshot115(o)!==booking112.snapshot){e.preventDefault();e.stopImmediatePropagation();notice(window.SafirControl81.staleNote()||'راجع الرحلة الحالية قبل الاتصال.')}},true);
