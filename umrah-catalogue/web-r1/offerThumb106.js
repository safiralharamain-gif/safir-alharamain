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
 function markup(o,large,index,options){
  const m=model(o,index,options),size=large?'offerVisual':'offerMini',ref=root.SafirProgramReference173?.label(o)||'';
  // Never inject o.thumb, sourceUrl, notes, public contacts, branch addresses, or a raw flyer into public markup.
  return '<div class="'+size+' programCard106 programCard106--'+m.theme+'" dir="rtl" aria-label="تصميم ملخص البرنامج">'
   +'<div class="program106top"><div class="program106logo'+(m.logoDark?' program106logoDark':'')+'">'+(m.logo?'<img src="'+m.logo+'" alt="شعار الشركة" loading="lazy">':'<span>الشعار قيد التحقق</span>')+'</div>'
   +'<div class="program106head">'+(large?'<small class="program106firm">'+html(m.firm)+'</small>':'')+'<b class="program106title">'+html(m.title)+'</b>'
   +'<div class="program106meta"><span>'+html(large?m.period:(m.date||m.period))+'</span><span>'+html(m.days)+'</span></div>'+(ref?'<small class="program106caption" data-program-ref173>رقم البرنامج: <bdi dir="ltr">'+ref.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')+'</bdi></small>':'')+'</div></div>'
   +((root.SafirHotelPhoto115?.offerLodgingTiles120(o,index,m.makkah,m.madina))||'<div class="program106lodging"><div><small>مكة</small><b>'+(root.SafirHotelPhoto115?.hotelLabelMarkup(o,'hotel',m.makkah,index)||html(m.makkah))+'</b></div><div><small>المدينة</small><b>'+(root.SafirHotelPhoto115?.hotelLabelMarkup(o,'madina',m.madina,index)||html(m.madina))+'</b></div></div>')
   +'<div class="program106price"><div><small>سعر الفرد في الغرفة '+html(({رباعي:'الرباعية',ثلاثي:'الثلاثية',ثنائي:'الثنائية'})[m.room])+'</small><b class="program106amount">'+html(m.priceText)+'</b></div>'
   +(m.noFlight?'<span class="program106flight">بدون تذكرة طيران</span>':m.airfareUnknown?'<span class="program106flight">سعر الخدمات المعلنة</span>':m.estimate?'<span class="program106flight">سعر ابتدائي · التفاصيل غير مكتملة</span>':'')+'</div>'
   +(large&&String(o.id||'').startsWith('royalty651_117_')?'<small class="program106caption">ملخص البرنامج</small>':'')+(large&&(m.noFlight||m.estimate||m.airfareUnknown)?'<small class="program106caption">لا يمثل التكلفة الكاملة</small>':'')+'</div>';
 }
 const api={model,markup};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 else root.programThumb106=api;
})(typeof globalThis!=='undefined'?globalThis:this);
