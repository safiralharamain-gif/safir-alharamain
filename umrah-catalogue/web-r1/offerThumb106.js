// Generated summary artwork, not a source advertisement. No new bitmap assets.
(function(root){
 'use strict';
 const roomNames=['رباعي','ثلاثي','ثنائي'];
 const num='0-9٠-٩۰-۹';
 function safeText(v){
  return String(v==null?'':v).replace(/(?:https?:\/\/|www\.|wa\.me\/)[^\s<>]+/gi,'').replace(new RegExp('[+＋]?(?:['+num+'][\s().ـ-]*){9,}','g'),'').replace(/\S+@\S+\.\S+/g,'').replace(/[\u202a-\u202e\u2066-\u2069]/g,'').replace(/\s+/g,' ').trim();
 }
 const html=s=>safeText(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
 // For formatted numeric prices, only call the application formatter on a validated number.
 function model(o,index,options={}){
  if(!o||typeof o!=='object')o={};
  const i=Number.isInteger(index)&&index>=0&&index<roomNames.length?index:0;
  const rawPrice=Array.isArray(o.prices)?o.prices[i]:null,price=typeof rawPrice==='number'&&Number.isFinite(rawPrice)&&rawPrice>0?rawPrice:null;
  const fmt=typeof options.format==='function'?options.format:n=>Number(n).toLocaleString('ar-EG')+' ج';
  let date='';
  if(typeof o.start==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(o.start)){
   const d=new Date(o.start+'T00:00:00Z');
   if(Number.isFinite(d.valueOf())&&d.toISOString().slice(0,10)===o.start)date=d.toLocaleDateString('ar-EG',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
  }
  const period=safeText(o.period),title=(typeof durationCopy122==='function'?durationCopy122(safeText(o.title)):safeText(o.title))||'برنامج عمرة',firm=safeText(o.company)||'الشركة غير محددة';
  const days=Number.isInteger(o.days)&&o.days>0&&o.days<=365?(typeof daysLabel122==='function'?daysLabel122(o.days):o.days===1?'يوم واحد':o.days===2?'يومان':o.days+' '+(o.days<=10?'أيام':'يومًا')):'المدة غير محددة';
  const suppliedLogo=typeof options.logo==='function'?String(options.logo(o.company,o.license)||''):'';
  const logo=/^(?:firm\d{1,5}\.png|logowide\.png)$/.test(suppliedLogo)?suppliedLogo:'';
  const noFlight=!!(o.flightExcluded105||/تذكرة الطيران غير مشمول|غير شامل[ة]? (?:تذكرة )?الطيران|بدون (?:تذكرة )?طيران/.test(String(o.excluded||'')+' '+String(o.title||'')));
  const season=title+' '+period,theme=/العشر\s+الأواخر/.test(season)?'last':/شعبان.*رمضان|استقبال رمضان/.test(season)?'reception':/رمضان/.test(season)?'ramadan':/شعبان/.test(season)?'shaban':/رجب/.test(season)?'rajab':'neutral';
  return {title,firm,logo,logoDark:/^firm(?:955|789|798|2059|2112|1454|1719)\.png$/.test(logo),period:period||date||'الموعد غير محدد',date,days,makkah:safeText(o.hotel)||'غير محدد',madina:safeText(o.madina)||'غير محدد',room:roomNames[i],price,priceText:price===null?'السعر عند الطلب':((typeof startPrice95==='function'?startPrice95(o):o.estimateOnly106)?'يبدأ من ':'')+safeText(fmt(price)),noFlight,airfareUnknown:!!o.airfareUnknown108,estimate:!!o.estimateOnly106,theme};
 }
 // The published structured departure date is the same date shown on the card.
 // `until` is offer validity, never a booking deadline. A confirmed full booking
 // state or popularity cannot be inferred from absence, expiry, clicks or price.
 const date195=s=>typeof s==='string'&&/^20\d{2}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
 function cairo195(now){try{if(root.Itinerary121?.cairoDay)return root.Itinerary121.cairoDay(now);const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day}catch(_){return ''}}
 function days195(a,b){return date195(a)&&date195(b)?Math.round((Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/86400000):null}
 function remaining195(n){return n===1?'يوم واحد':n===2?'يومين':n+' '+(n<=10?'أيام':'يومًا')}
 function ribbonStatus195(o,now=new Date()){
  if(!o||!Number.isFinite(+now))return null;const today=cairo195(now);if(!date195(today))return null;
  let published=false;try{published=typeof root.publicSource105==='function'&&root.publicSource105(o)===true}catch(_){}
  if(!published)return null;const d=days195(today,o.start),end=Date.parse(o.until);
  if(d!==null&&d<0)return {kind:'past',text:'موعد السفر مضى',title:'الموعد المعلن '+o.start+' مضى؛ لا يؤكد تنفيذ الرحلة.'};
  if(o.paused===true)return {kind:'closed',text:'العرض موقوف',title:'العرض موقوف حسب بيانات النشر؛ ليس تأكيدًا لاكتمال الحجوزات.'};
  if(Number.isFinite(end)&&end<=+now)return {kind:'closed',text:'انتهت صلاحية العرض',title:'انتهت صلاحية العرض المنشور؛ لا يعني اكتمال الحجوزات.'};
  let deadline=null;try{deadline=root.Itinerary121?.deadline(o,now)||null}catch(_){}
  if(deadline&&Number.isInteger(deadline.days)&&deadline.days>=0&&deadline.days<=7)return {kind:'deadline',text:deadline.days===0?'آخر يوم للحجز المعلن':'باقي '+remaining195(deadline.days)+' على آخر حجز معلن',title:'آخر موعد حجز موثّق: '+deadline.date+'؛ حسب الإعلان، لا يضمن التوفر.'};
  if(d===null)return {kind:'unknown',text:'موعد السفر يحتاج تأكيدًا',title:'لم يتوفر تاريخ سفر ميلادي دقيق منشور.'};
  return {kind:d<=7?'near':'travel',text:d===0?'السفر النهارده':d===1?'السفر بكرة':d===2?'السفر بعد يومين':'السفر بعد '+d+' '+(d<=10?'أيام':'يوم'),title:'العدّ حسب موعد السفر المعلن '+o.start+' بتوقيت القاهرة؛ ليس موعد إغلاق الحجز ولا تأكيدًا لتوفر مقاعد.'};
 }
 // Promotional labels are derived from known public fields only. No scarcity, ranking or sales claims.
 let priceRibbonCache205=null;
 function promoRibbon205(o,index){
  if(!o||!Number.isInteger(index)||index<0||index>2||o.paused||o.demo)return [];
  const out=[];
  try{
   if(typeof root.publicSource105!=='function'||root.publicSource105(o)!==true)return out;
   if(o.installments===true)out.push({kind:'installment',text:'تقسيط',title:'طريقة السداد بالتقسيط معلنة في البرنامج؛ راجع شروطها.'});
   if(root.SafirControl81?.fresh()===true&&typeof root.eligiblePrice95==='function'&&root.eligiblePrice95(o,index)){
    const feed=root.SafirControl81.getFeed(),today=cairo195(new Date()),key=String(feed?.revision||'')+'|'+today+'|'+index;
    if(!priceRibbonCache205||priceRibbonCache205.feed!==feed||priceRibbonCache205.key!==key){
     const eligible=root.data().filter(x=>!root.offerFirmConflict100(x)&&root.eligiblePrice95(x,index));
     const groups=root.DurationPrice119.groups(eligible,root.priceOpts119(index)).groups,lowest=new Set();
     for(const g of groups)if(new Set(g.rows.map(x=>String(x.license||x.company))).size>=3)for(const row of g.winners)lowest.add(row.id);
     priceRibbonCache205={feed,key,lowest};
    }
    if(priceRibbonCache205.lowest.has(o.id))out.push({kind:'fair',text:'سعر مناسب',title:'من أقل الأسعار المعلنة القابلة للمقارنة لنفس المدة والتسكين؛ ليس ترتيبًا لسعر غير مكتمل.'});
   }
  }catch(_){}
  return out
 }
 function ribbonMarkup195(o,index){const r=ribbonStatus195(o),promos=r&&['past','closed'].includes(r.kind)?[]:promoRibbon205(o,index);const tags=[r,...promos].filter(Boolean).slice(0,2);return tags.length?'<div class="program195RibbonRow">'+tags.map(t=>'<small class="program195Ribbon" data-program-ribbon195="'+t.kind+'" title="'+html(t.title)+'">'+html(t.text)+'</small>').join('')+'</div>':''}
 function markup(o,large,index,options){
  const m=model(o,index,options),size=large?'offerVisual':'offerMini',ref=(root.SafirProgramReference173?.display?.(o)||root.SafirProgramReference173?.label(o))||'';
  // Never inject o.thumb, sourceUrl, notes, public contacts, branch addresses, or a raw flyer into public markup.
  return '<div class="'+size+' programCard106 programCard106--'+m.theme+'" dir="rtl" aria-label="تصميم ملخص البرنامج">'
   +(large?'':ribbonMarkup195(o,index))+'<div class="program106top'+(options?.externalCompany?' program106topNoLogo202':'')+'">'+(options?.externalCompany?'':'<div class="program106logo'+(m.logoDark?' program106logoDark':'')+'">'+(m.logo?'<img src="'+m.logo+'" alt="شعار الشركة" loading="lazy">':'<span>الشعار قيد التحقق</span>')+'</div>')
   +'<div class="program106head">'+(large?'<small class="program106firm">'+html(m.firm)+'</small>':'')+'<b class="program106title">'+html(m.title)+'</b>'
   +'<div class="program106meta"><span>'+html(m.date||m.period)+'</span><span>'+html(m.days)+'</span></div>'+(ref?'<small class="program106caption" data-program-ref173>رقم البرنامج: <bdi dir="ltr">'+ref.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')+'</bdi></small>':'')+'</div></div>'
   +((root.SafirHotelPhoto115?.offerLodgingTiles120(o,index,m.makkah,m.madina))||'<div class="program106lodging"><div><small>مكة</small><b>'+(root.SafirHotelPhoto115?.hotelLabelMarkup(o,'hotel',m.makkah,index)||html(m.makkah))+'</b></div><div><small>المدينة</small><b>'+(root.SafirHotelPhoto115?.hotelLabelMarkup(o,'madina',m.madina,index)||html(m.madina))+'</b></div></div>')
   +'<div class="program106price"><div><small>سعر الفرد في الغرفة '+html(({رباعي:'الرباعية',ثلاثي:'الثلاثية',ثنائي:'الثنائية'})[m.room])+'</small><b class="program106amount">'+html(m.priceText)+'</b></div>'
   +(m.noFlight?'<span class="program106flight">بدون تذكرة طيران</span>':m.airfareUnknown?'<span class="program106flight">سعر الخدمات المعلنة</span>':m.estimate?'<span class="program106flight">سعر ابتدائي · التفاصيل غير مكتملة</span>':'')+'</div>'
   +(large&&String(o.id||'').startsWith('royalty651_117_')?'<small class="program106caption">ملخص البرنامج</small>':'')+(large&&(m.noFlight||m.estimate||m.airfareUnknown)?'<small class="program106caption">لا يمثل التكلفة الكاملة</small>':'')+'</div>';
 }
 function v1Parts(o,index,options={}){
 const m=model(o,index,options),ref=(root.SafirProgramReference173?.display?.(o)||root.SafirProgramReference173?.label(o))||'';
 const tag=ribbonStatus195(o),tags=[tag,...(tag&&['past','closed'].includes(tag.kind)?[]:promoRibbon205(o,index))].filter(Boolean).slice(0,2);
 const name=(key,value)=>root.SafirHotelPhoto115?.hotelLabelMarkup(o,key,value,index)||html(value);
 const photo=root.SafirHotelPhoto115?.compactVisual200(o,'hotel',index)||root.SafirHotelPhoto115?.compactVisual200(o,'madina',index)||'<span class="v1CityFallback"><img src="hero31/makkah-city-384.webp" alt="مكة المكرمة" loading="lazy" width="384" height="240"><small>مكة · صورة توضيحية</small></span>';
 return {title:'<h3 class="program106title">'+html(m.title)+'</h3>',media:'<div class="v1CardMedia">'+photo+(tags.length?'<div class="v1CardTags">'+tags.map(t=>'<small class="program195Ribbon" data-program-ribbon195="'+t.kind+'" title="'+html(t.title)+'">'+html(t.text)+'</small>').join('')+'</div>':'')+'</div>',
 facts:'<div class="v1CardFacts"><span>'+html(m.date||m.period)+'</span><span>'+html(m.days)+'</span></div>'+(ref?'<small class="program106caption" data-program-ref173>رقم البرنامج: <bdi dir="ltr">'+html(String(ref))+'</bdi></small>':'')+'<div class="v1CardLodging"><div><small>مكة</small><b>'+name('hotel',m.makkah)+'</b></div><div><small>المدينة</small><b>'+name('madina',m.madina)+'</b></div></div>',
 price:'<div class="program106price"><div><small>سعر الفرد في الغرفة '+html(({رباعي:'الرباعية',ثلاثي:'الثلاثية',ثنائي:'الثنائية'})[m.room])+'</small><b class="program106amount">'+html(m.priceText)+'</b></div>'+(m.noFlight?'<span class="program106flight">بدون تذكرة طيران</span>':m.airfareUnknown?'<span class="program106flight">سعر الخدمات المعلنة</span>':m.estimate?'<span class="program106flight">سعر ابتدائي · التفاصيل غير مكتملة</span>':'')+'</div>'};
 }
 const api={model,markup,ribbonStatus195,v1Parts};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 else root.programThumb106=api;
})(typeof globalThis!=='undefined'?globalThis:this);
