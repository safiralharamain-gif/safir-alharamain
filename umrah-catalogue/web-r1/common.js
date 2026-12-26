const fields={title:'اسم البرنامج',period:'موعد السفر والعودة',company:'الشركة المنظمة',start:'تاريخ السفر الميلادي',days:'مدة الرحلة بالأيام',airport:'مطار السفر',flight:'شركة الطيران',first:'بداية الرحلة',hotel:'فندق مكة',area:'منطقة السكن',mekkaDays:'أيام مكة',distance:'الوصول للحرم والمسافة',madina:'فندق المدينة',madinaDays:'أيام المدينة',meals:'الوجبات',p0:'رباعي',p1:'ثلاثي',p2:'ثنائي',kid:'سعر الطفل',baby:'سعر الرضيع',plan:'تفاصيل وشروط السداد',deposit:'المقدم %',months:'عدد الشهور',included:'السعر يشمل',excluded:'السعر لا يشمل',notes:'ملاحظات إضافية',until:'إيقاف تلقائي بتوقيت جهازك'};
function digits(s){return s.replace(/[٠-٩۰-۹]/g,d=>String(d.charCodeAt(0)&15)).replace(/[\u200e\u200f\u061c]/g,'')}
function notice(s){clearTimeout(toastTime);$('toast').textContent=s;toastTime=setTimeout(()=>$('toast').textContent='',4500)}
let toastTime;function stopScan(){}function ocr103Reset(){}function ocr103Publishable(o){return true}function ocr103Evidence(o){return ''}
function normalize091(s){return digits(String(s||'')).normalize('NFKC').toLowerCase().replace(/[\u0640\u064b-\u065f\u0670]/g,'').replace(/[آأإٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
function priceTrust091(o){
 if(o.priceState==='confirmed_owner')return 'أكدها المالك مع الشركة';
 if(o.priceState==='needs_check')return 'السعر يحتاج مراجعة';
 if(o.sourceLabel||o.id.startsWith('asl1448_'))return 'سعر منشور يحتاج تأكيد التوفر';
 return 'السعر يحتاج مراجعة';
}
function status091(o){return Date.parse(o.until)<=Date.now()?'expired':o.paused?'draft':'active'}

