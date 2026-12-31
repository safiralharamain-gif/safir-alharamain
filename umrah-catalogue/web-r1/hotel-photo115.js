/* Shared hotel image presentation, fail closed for missing, ambiguous, or unlicensed media. */
(()=>{'use strict';
const W=window,D=document,BASE='/umrah-catalogue/web-r1/',ROLE={
 exterior:'واجهة الفندق',lobby:'الاستقبال / اللوبي',restaurant:'مطعم الفندق','room-twin':'غرفة ثنائية','room-triple':'غرفة ثلاثية','room-quad':'غرفة رباعية',room:'غرفة (نوع غير مؤكد)',bathroom:'دورة المياه',elevator:'المصاعد',view:'إطلالة مرتبطة بالفندق',street:'محيط الفندق',route:'طريق الفندق',context:'صورة مرتبطة بالموقع'
};
const ID=/^(hotel|madina):[\p{L}\p{N}][\p{L}\p{N} ]{1,119}$/u,ASSET=/^hotels\/photos\/[a-z0-9][a-z0-9_-]{1,100}-(?:360|480|720|1000|1200)\.(?:webp|jpg|jpeg)$/i,SHA=/^[a-f0-9]{64}$/;
const txt=(s,n=220)=>typeof s==='string'&&s.trim()&&s.length<=n&&!/[\u0000-\u001f<>]/.test(s)?s.trim():'';
const https=s=>{try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password&&u.href.length<=700?u.href:''}catch(_){return ''}};
const dim=n=>Number.isInteger(n)&&n>=100&&n<=2400;
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[x]);
const entries=new Map();
const src=W.SafirHotelMedia115;
const profiles=new Map(),locations=new Map();
for(const p of Array.isArray(src?.profiles)?src.profiles:[])if(p&&ID.test(p.identity)&&/^(?:makkah|madinah)\/[a-z0-9-]+$/.test(p.slug||''))profiles.set(p.identity,p.slug);
for(const q of Array.isArray(src?.locations)?src.locations:[])if(q&&ID.test(q.identity)&&Number.isFinite(q.lat)&&Number.isFinite(q.lon)&&q.lat>=20&&q.lat<=26&&q.lon>=38&&q.lon<=41&&txt(q.address,180))locations.set(q.identity,Object.freeze({...q}));
// The installed Safir 1.0.33 WebView's public navigation policy permits only these exact legacy hotel profile slugs. Do not weaken the native policy: new exact profiles use the existing allowlisted directory query route. Browser permalinks and known legacy app routes stay as they were.
const nativeUA115=navigator.userAgent||'',native115=/SafirLiveApp\//.test(nativeUA115),native33HotelSlugs115=new Set(["madinah/al-muna-kareem","madinah/anwar-al-madinah-movenpick","madinah/arkan-al-manar","madinah/emaar-royal","madinah/gewar-al-andalus","madinah/grand-millennium-al-haram","madinah/maysan-rehab-al-mysk","madinah/wafadah-al-zahra","makkah/al-massa-grand","makkah/al-shohada","makkah/emaar-grand","makkah/movenpick-hajar","makkah/saja-makkah"]),native33Known115=nativeUA115.split(/\s+/).includes('SafirLiveApp/40')&&nativeUA115.split(/\s+/).includes('SafirPhotoShare/1');
const nativeStaticHotel115=slug=>!!slug&&(!native115||native33Known115&&native33HotelSlugs115.has(slug));
const profileBySlug115=new Map(),ambiguousSlugs115=new Set();for(const [id,slug] of profiles){if(profileBySlug115.has(slug)&&profileBySlug115.get(slug)!==id)ambiguousSlugs115.add(slug);else profileBySlug115.set(slug,id)}
function hotelUrl(id,r=0,trip=null){if(!ID.test(id))return '';const slug=profiles.get(id),direct=nativeStaticHotel115(slug),u=new URL(BASE+'hotels/'+(direct?slug+'/':''),location.origin);if(!direct)u.searchParams.set('hotel',id);u.searchParams.set('room',String([0,1,2].includes(r)?r:0));if(!native115&&typeof trip==='string'&&/^[A-Za-z0-9_-]{1,120}$/.test(trip)&&!/^\d{7,}$/.test(trip))u.searchParams.set('trip',trip);return u.pathname+u.search}
function rewriteNativeHotelLink115(a){if(!native115||!a?.hasAttribute('href'))return;try{const u=new URL(a.getAttribute('href'),location.href);if(u.origin!==location.origin||u.username||u.password||u.hash)return;const m=/^\/umrah-catalogue\/web-r1\/hotels\/((?:makkah|madinah)\/[a-z0-9-]+)\/(?:index\.html)?$/.exec(u.pathname);if(!m||nativeStaticHotel115(m[1])||ambiguousSlugs115.has(m[1]))return;const id=profileBySlug115.get(m[1]);if(!id)return;u.pathname=BASE+'hotels/';u.searchParams.set('hotel',id);a.href=u.pathname+u.search}catch(_){}}
function rewriteNativeHotelLinks115(){if(native115)D.querySelectorAll('a[href]').forEach(rewriteNativeHotelLink115)}

function allRecords(o){try{return (W.HotelSearch135?.records(o)||[]).filter(h=>h&&ID.test(h.identity))}catch(_){return[]}}
function internalLink(h,r,label=h.label,trip=null){const url=hotelUrl(h.identity,r,trip);return url?'<a class="hotelNameLink116" data-hotel-internal116 href="'+esc(url)+'">'+esc(label)+(h.group?' · مجموعة فنادق':h.conditional?' · بديل معلن':'')+'</a>':''}
function hotelLabelMarkup(o,field,label,r){const rows=allRecords(o).filter(h=>h.city===field);return rows.length===1?internalLink(rows[0],r,label,o.id):''}
function hotelLinksMarkup(o,r){const a=allRecords(o);return a.length?'<section class="hotelInternalLinks116" aria-label="فنادق البرنامج"><b>صفحات الفنادق داخل سفير</b><div>'+a.map(h=>internalLink(h,r,h.label,o.id)).join('')+'</div></section>':''}
function locationMarkup(id){
 const q=locations.get(id);if(q?.needsReview)return '<p class="hotelPhotoCaution115">'+esc(q.reviewNote||'عنوان الفندق يحتاج تأكيدًا؛ لا نعرض خريطة غير مؤكدة.')+'</p>';if(!q)return '<p class="hotelPhotoCaution115">الموقع الدقيق والعنوان لم يتم التحقق منهما هنا. لا نعرض مسافة أو خريطة غير مؤكدة.</p>';
 const native=/SafirLiveApp\//.test(navigator.userAgent||'');
 return '<section class="hotelLocation116"><h3>الموقع داخل سفير</h3><p>'+esc(q.address)+'</p><details class="hotelEvidence209"><summary>تفاصيل الموقع</summary><small>إحداثيات الموضع المراجع: '+q.lat.toFixed(6)+'، '+q.lon.toFixed(6)+' · '+esc(q.date||'')+' (ليست قياسًا لمسار المشي)</small></details>'+(native?'<p class="hotelPhotoCaution115">الموقع موضح بالإحداثيات؛ لا نفتح خريطة خارج التطبيق.</p>':'<button type="button" class="outline" data-hotel-map-open116="'+esc(id)+'">اعرض الخريطة داخل سفير</button><div class="hotelMapFrame116" hidden></div>')+'</section>'
}
function openMap(btn){const q=locations.get(btn.dataset.hotelMapOpen116);if(!q||q.needsReview)return;const host=btn.nextElementSibling;if(!host||host.querySelector('iframe'))return;const f=D.createElement('iframe');f.title='خريطة الموقع داخل سفير';f.setAttribute('sandbox','allow-scripts allow-same-origin');f.referrerPolicy='no-referrer';f.loading='lazy';const u=new URL('https://www.openstreetmap.org/export/embed.html');u.searchParams.set('bbox',[q.lon-.006,q.lat-.004,q.lon+.006,q.lat+.004].join(','));u.searchParams.set('layer','mapnik');u.searchParams.set('marker',[q.lat,q.lon].join(','));f.src=u.href;host.hidden=false;host.append(f);btn.disabled=true;btn.textContent='الخريطة معروضة هنا؛ الإحداثيات من الموضع المراجع';}

/* Future reviewed points identify pixels in a specific exact-property photo, never geographic/Haram landmarks. */
const hotspotKinds223=Object.freeze({exterior:Object.freeze({entrance:'مدخل الفندق',sign:'لافتة الفندق'}),lobby:Object.freeze({reception:'الاستقبال',sign:'لافتة داخل الفندق'}),elevator:Object.freeze({elevator:'المصعد'}),restaurant:Object.freeze({restaurant:'المطعم'}),room:Object.freeze({room:'جزء من الغرفة'}),'room-twin':Object.freeze({room:'جزء من الغرفة'}),'room-triple':Object.freeze({room:'جزء من الغرفة'}),'room-quad':Object.freeze({room:'جزء من الغرفة'}),bathroom:Object.freeze({bathroom:'جزء من دورة المياه'})});
function validHotspotDate223(value){if(!/^\d{4}-\d{2}-\d{2}$/.test(value||''))return false;const d=new Date(value+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===value}
function verifiedHotspots223(p){
 const kinds=hotspotKinds223[p.role],source=https(p.source);
 if(!kinds||!source||p.rights?.exactProperty!==true||p.rights?.display!==true||!Array.isArray(p.hotspots)||p.hotspots.length>12)return Object.freeze([]);
 const seen=new Set(),valid=[];
 for(const h of p.hotspots){
  if(!h||h.status!=='manually-reviewed'||h.photoSha256!==p.sha256||!Object.hasOwn(kinds,h.kind)||!(/^[a-z0-9-]{1,48}$/).test(h.id||'')||seen.has(h.id)||!Number.isFinite(h.x)||!Number.isFinite(h.y)||h.x<0||h.x>1||h.y<0||h.y>1||https(h.source)!==source||!validHotspotDate223(h.checkedOn)||h.checkedOn<p.checkedOn||h.checkedOn>new Date().toISOString().slice(0,10))continue;
  // The label is fixed by the reviewed category; no free-form landmark, claims or geo pins.
  seen.add(h.id);valid.push(Object.freeze({id:h.id,kind:h.kind,label:kinds[h.kind],x:h.x,y:h.y,photoSha256:p.sha256,source,checkedOn:h.checkedOn}));
 }
 return Object.freeze(valid)
}
if(src?.schema===1&&Array.isArray(src.entries)&&src.entries.length<=500){
 for(const e of src.entries){
  if(!e||!ID.test(e.identity)||entries.has(e.identity)||!txt(e.name,120)||!Array.isArray(e.photos))continue;
  const photos=[],seen=new Set();
  for(const p of e.photos){
   if(photos.length>=5)break;
   if(!p||!Object.hasOwn(ROLE,p.role)||!ASSET.test(p.thumb||'')||!ASSET.test(p.full||'')||p.thumb===p.full||!SHA.test(p.sha256||'')||!SHA.test(p.thumbSha256||'')||seen.has(p.sha256)||!dim(p.width)||!dim(p.height)||!dim(p.thumbWidth)||!dim(p.thumbHeight)||p.thumbWidth>p.width||p.thumbHeight>p.height||!txt(p.caption,280)||!txt(p.author,120)||!txt(p.license,90)||(!(https(p.source)&&https(p.licenseUrl))&&!(p.sourceType==='owner-provided'&&p.rights?.attributionRequired===false))||!/^\d{4}-\d{2}-\d{2}$/.test(p.checkedOn||'')||p.rights?.display!==true||p.rights?.derivatives!==true||(p.rights?.exactProperty!==true&&!(p.role==='context'&&p.rights?.verifiedAssociation===true)))continue;
   seen.add(p.sha256);photos.push(Object.freeze({...p,source:https(p.source),licenseUrl:https(p.licenseUrl),rights:Object.freeze({...p.rights}),hotspots:verifiedHotspots223(p)}))
  }
  if(photos.length)entries.set(e.identity,Object.freeze({identity:e.identity,name:txt(e.name,120),photos:Object.freeze(photos)}))
 }
}
const city=id=>id.startsWith('hotel:')?'مكة المكرمة':'المدينة المنورة';
// Existing Safir hero city originals, reused in the public UI only at the owner's request.
// Never registered as hotel photos or eligible for derivative/export sharing.
const cityVisual189=Object.freeze({hotel:Object.freeze({file:'hero31/makkah-city-384.webp',large:'hero31/makkah-city-768.webp',width:384,height:240,label:'صورة توضيحية لمكة، وليست صورة الفندق'}),madina:Object.freeze({file:'hero31/madina-city-384.webp',large:'hero31/madina-city-768.webp',width:384,height:229,label:'صورة توضيحية للمدينة، وليست صورة الفندق'})});
function cityForIdentity189(id){return ID.test(String(id||''))?(String(id).startsWith('hotel:')?'hotel':'madina'):null}
function cityFields189(o,provided=null){const a=Array.isArray(provided)?provided:allRecords(o);return ['hotel','madina'].filter(field=>a.some(h=>h?.city===field&&cityForIdentity189(h.identity)===field))}
function cityImage189(field,cls='',kind='card'){const v=cityVisual189[field],sizes=kind==='featured'?'76px':cls==='hotelTileImage120'?'(max-width: 560px) 180px, (max-width: 1000px) 220px, 250px':'(max-width: 560px) 140px, (max-width: 1000px) 220px, 300px';return v?'<img class="'+esc(cls)+' cityVisual189" data-city-illustration189="'+field+'" src="'+BASE+v.file+'" srcset="'+BASE+v.file+' 384w, '+BASE+v.large+' 768w" sizes="'+sizes+'" width="'+v.width+'" height="'+v.height+'" loading="lazy" decoding="async" alt="'+esc(v.label)+'">':''}
function cityLabel189(field){return cityVisual189[field]?.label||''}
function cityCover189(field,kind='card'){const label=cityLabel189(field);return label?'<figure class="hotelPhoto115 hotelPhotoCover115 hotelPhoto-'+esc(kind)+' cityCover189" data-city-card189="'+field+'">'+cityImage189(field,'',kind)+'<figcaption><small>'+esc(label)+'</small><small>صورة من واجهة سفير الحالية</small></figcaption></figure>':''}
function cityFeatured189(o){const field=cityFields189(o)[0];return field?'<span class="featuredImage162 featuredNoHotel162 cityFeatured189">'+cityImage189(field,'','featured')+'<small>'+esc(cityLabel189(field))+'</small></span>':''}

const role=p=>Number.isInteger(p.historicYear)&&p.historicYear>=1900&&p.historicYear<=2100?'واجهة تاريخية · '+p.historicYear:ROLE[p.role]||'صورة الفندق';
const get=id=>entries.get(id)||null;
const records=(o,provided)=>{try{const a=Array.isArray(provided)?provided:W.HotelSearch135?.records(o);return Array.isArray(a)?a.filter(h=>h&&!h.group&&ID.test(h.identity)):[]}catch(_){return[]}};
const resolved=(o,selected=null,provided=null)=>{
 const a=records(o,provided);
 if(selected){const h=a.find(x=>x.identity===selected);return h&&get(h.identity)&&!(h.conditional&&get(h.identity).photos.every(p=>p.exactOnly===true))?[{h,entry:get(h.identity),conditional:!!h.conditional}]:[]}
 const result=[];for(const field of ['hotel','madina']){
  const rows=a.filter(h=>h.city===field);if(rows.length!==1||rows[0].conditional)continue;
  const e=get(rows[0].identity);if(e)result.push({h:rows[0],entry:e,conditional:false});
 }
 return result
};
const roomRole=r=>['room-quad','room-triple','room-twin'][r]||'';
function coverFor(e,r){
 const roles=['exterior','lobby','restaurant'];for(const k of roles){const p=e.photos.find(p=>p.role===k);if(p)return p}return null
}
function selectCover(o,r,selected=null,provided=null){
 for(const ref of resolved(o,selected,provided)){const p=coverFor(ref.entry,r);if(p)return {...ref,p}}return null
}
function profileCover(id,r){const e=get(id),p=e&&coverFor(e,r);return p?{entry:e,p,conditional:false}:null}
function credit(p,links=false){
 const a=esc(p.author),l=esc(p.license),base='<span class="hotelPhotoCredit115">'+a+' · '+l+'</span>';
 if(!links)return base;
 const mod=txt(p.modifications,220)?'<small>'+esc(p.modifications)+'</small>':'',source=p.source?'<a href="'+esc(p.source)+'" target="_blank" rel="noopener noreferrer">الصورة الأصلية</a>':'',license=p.licenseUrl?'<a href="'+esc(p.licenseUrl)+'" target="_blank" rel="noopener noreferrer">شروط الترخيص</a>':'';
 return base+(mod||source||license?'<details class="hotelPhotoRights209"><summary>حقوق الصورة</summary><div>'+mod+source+license+'</div></details>':'')
}
function image(p,cls=''){
 return '<img class="'+cls+'" src="'+BASE+esc(p.thumb)+'" width="'+p.thumbWidth+'" height="'+p.thumbHeight+'" loading="lazy" decoding="async" alt="'+esc(p.caption)+'">'
}
function coverMarkup(ref,kind='card'){
 if(!ref)return '';const {entry:e,p,conditional}=ref;
 return '<figure class="hotelPhoto115 hotelPhotoCover115 hotelPhoto-'+esc(kind)+'" data-hotel-id="'+esc(e.identity)+'" data-hotel-photo-role="'+esc(p.role)+'" data-hotel-cover-open116="'+esc(e.identity)+'">'+image(p)+'<figcaption><b>'+esc(e.name)+' · '+esc(city(e.identity))+'</b><small>'+esc(txt(p.coverCaption,180)||role(p))+(conditional?' · بديل معلن، الفندق النهائي يحتاج تأكيدًا':p.role==='context'||p.rights?.exactProperty!==true?' · صورة مرتبطة بالموقع، ليست واجهة الفندق أو غرفه':p.coverCaption?'':' · صورة استرشادية وليست تأكيدًا للغرفة المتعاقد عليها')+'</small>'+credit(p)+'</figcaption></figure>'
}
/* Featured rail: the real exact-property image is intentionally compact.
 The adjacent accessible credit link opens the in-Safir full photo/source gallery. */
function featuredCard162(o,r){
 const ref=selectCover(o,r);if(!ref||ref.conditional||ref.p.rights?.exactProperty!==true)return null;
 const {entry:e,p}=ref,url=hotelUrl(e.identity,r);if(!url)return null;
 const historical=String(p.coverCaption||'').includes('تاريخية'),year=String(p.coverCaption||p.caption||'').match(/20\d{2}/)?.[0];
 const label=historical?'واجهة تاريخية'+(year?' · '+year:'')+' · ليست الغرفة':role(p);
 return {url,credit:[p.author,p.license,p.modifications].filter(Boolean).join(' · '),
 html:'<span class="featuredImage162" data-hotel-id="'+esc(e.identity)+'" data-hotel-photo-role="'+esc(p.role)+'">'+image(p,'featuredHotelImg162')+'<small>'+esc(label)+'</small><span class="featuredPhotoMissing162" hidden>الصورة غير متاحة</span></span>'};
}
function offerCover(o,r,kind='card',selected=null,provided=null){const photo=selectCover(o,r,selected,provided);if(photo)return coverMarkup(photo,kind);const records=Array.isArray(provided)?provided:allRecords(o),fields=cityFields189(o,records),field=selected?cityForIdentity189(records.find(h=>h.identity===selected)?.identity):fields[0];return fields.includes(field)?cityCover189(field,kind):''}
/* Compact two-city lodging summary: eligible exact-property illustrations; separate alternatives,
   no guessed hotel or distance. Full source and expanded gallery remain inside Safir. */
function compactHotelLink157(h,r,label,trip=null){
 const url=hotelUrl(h.identity,r,trip);
 return url?'<a class="hotelNameLink116" data-hotel-internal116 href="'+esc(url)+'">'+esc(label)+'</a>':esc(label)
}
function compactDistance157(o,field,h){
 const value=String(o?.distance||'').trim();
 return field==='hotel'&&h&&!h.conditional&&!h.group&&/^\s*[0-9٠-٩۰-۹]+(?:[.٫][0-9٠-٩۰-۹]+)?\s*(?:متر|م|كم|كيلومتر|m|km)\s*$/i.test(value)?value:''
}
function offerLodgingTiles120(o,r,makkah,madina){
 const all=allRecords(o),cities=[['hotel','مكة',makkah],['madina','المدينة',madina]];
 const slots=cities.map(([field,label,name])=>{
  const matches=all.filter(h=>h.city===field),single=matches.length===1?matches[0]:null;
  const h=single&&!single.group&&!single.conditional?single:null,entry=h&&get(h.identity),p=entry&&coverFor(entry,r);
  const photo=p&&p.rights?.exactProperty===true&&p.rights?.display===true&&['exterior','lobby','restaurant'].includes(p.role)?p:null;
  return {field,label,name:String(name||'غير محدد'),matches,single,h,entry,photo};
 });
 const hasPhoto=slots.some(s=>s.photo),cityFields=cityFields189(o),hasVisual=hasPhoto||cityFields.length>0;
 return '<div class="program106lodging hotelLodgingTiles120 hotelLodging157'+(hasVisual?' hotelLodgingHasPhoto157':'')+'" aria-label="فنادق مكة والمدينة">'+slots.map(s=>{
  const {field,label,name,matches,single,h,entry,photo:p}=s,url=h&&hotelUrl(h.identity,r,o.id);
  const safeName=txt(name,280)||'غير محدد';
  const conditional=matches.some(v=>v.conditional)||matches.length>1;
  const group=matches.some(v=>v.group);
  const lodging=matches.length>1?matches.map(v=>compactHotelLink157(v,r,v.label,o.id)).join('<span class="hotelNameSeparator157" aria-hidden="true"> / </span>'):
   single?compactHotelLink157(single,r,conditional?single.label:safeName,o.id):esc(safeName);
  const qualification=group?'مجموعة فنادق · الفندق النهائي يحتاج تأكيدًا':conditional?(matches.length>1?'بدائل معلنة · التسكين يحتاج تأكيدًا':'الفندق أو ما يماثله · يحتاج تأكيدًا'):'';
  const year=p&&String(p.coverCaption||p.caption).match(/20\d{2}/)?.[0];
  const compactAuthor=p?String(p.author).split(/(?:[،·]\s*Wikimedia Commons)/i)[0].trim():'';
  const tileCredit=p?'<span class="hotelPhotoCredit115" title="'+esc(p.author)+'">'+esc(compactAuthor||p.author)+' · '+esc(p.license)+'</span>':'';
  const photoLabel=p?((entry.identity==='madina:منازل التقوي'||entry.identity==='hotel:انجم مكه')&&year?'واجهة تاريخية · '+year:role(p))+' · ليست الغرفة':'';
  const illustration=!p&&cityFields.includes(field),empty='<span class="hotelTileMissing120"'+(p||illustration?' hidden':'')+'>الصورة غير متاحة</span>';
  const media=hasVisual?(p?'<a class="hotelTileMedia120" data-hotel-internal116 href="'+esc(url)+'" aria-label="صور '+esc(entry.name)+' داخل سفير" title="'+esc(p.caption)+'">'+image(p,'hotelTileImage120')+empty+'</a>':'<div class="hotelTileMedia120">'+(illustration?cityImage189(field,'hotelTileImage120'):'')+empty+'</div>'):'';
  const distance=compactDistance157(o,field,h);
  return '<div class="hotelTile120" data-hotel-city120="'+field+'"'+(single?' data-hotel-identity120="'+esc(single.identity)+'"':'')+'><small class="hotelTileCity120">'+label+'</small>'+media+'<b class="hotelTileName120" title="'+esc(safeName)+'">'+lodging+'</b>'+
   (distance?'<small class="hotelTileDistance157">المسافة المعلنة: '+esc(distance)+'</small>':'')+
   (qualification?'<small class="hotelTileConditional120">'+esc(qualification)+'</small>':'')+
   (p?'<div class="hotelTileAttribution120"><small class="hotelTileRole120">'+esc(photoLabel)+'</small>'+tileCredit+'</div>':illustration?'<div class="hotelTileAttribution120 cityLabel189"><small>'+esc(cityLabel189(field))+'</small></div>':'')+'</div>';
 }).join('')+(!hasPhoto&&all.length?'<small class="hotelTileNoPhoto157">صور الفنادق غير متاحة حاليًا</small>':'')+'</div>';
}
function offerGalleryDetails157(o,r){
 const gallery=offerGallery(o,r);
 return gallery?'<details class="hotelTripGallery157"><summary>صور الفنادق</summary>'+gallery+'</details>':'';
}
function profileCoverMarkup(id,r,kind='card'){
 let ref=profileCover(id,r);
 if(!ref&&kind==='directory'){
  const e=get(id),p=e?.photos.find(x=>x.rights?.exactProperty===true)||e?.photos.find(x=>x.role==='context'&&x.rights?.verifiedAssociation===true);
  if(p)ref={entry:e,p,conditional:false};
 }
 return ref?coverMarkup(ref,kind):cityCover189(cityForIdentity189(id),kind)
}
// Categories are derived only from validated photo role and explicit rights, never from captions or guessed locations.
function galleryCategory17(p){if(p.role==='context'&&p.rights?.verifiedAssociation===true)return ['context','صور مرتبطة بالموقع'];if(p.role==='exterior'&&p.rights?.exactProperty===true)return ['exterior','واجهات الفندق'];return [p.role,role(p)]}
function galleryGroup(e,conditional=false,r=null){
 const photos=[...e.photos];if(Number.isInteger(r)){const wanted=roomRole(r);photos.sort((a,b)=>Number(b.role===wanted)-Number(a.role===wanted))}
 const cats=new Map();for(const p of photos){const [id,label]=galleryCategory17(p);const c=cats.get(id)||{id,label,count:0};c.count++;cats.set(id,c)}
 const options=[...cats.values()],filters=options.length>1?'<div class="hotelGalleryFilters17" role="group" aria-label="تصنيف صور الفندق"><button type="button" data-hotel-filter17="all" aria-pressed="true">كل الصور ('+photos.length+')</button>'+options.map(c=>'<button type="button" data-hotel-filter17="'+esc(c.id)+'" aria-pressed="false">'+esc(c.label)+' ('+c.count+')</button>').join('')+'</div>':options.length?'<p class="hotelGalleryCategory17">'+esc(options[0].label)+'</p>':'';
 return '<div class="hotelGalleryGroup115" data-hotel-id="'+esc(e.identity)+'"><h3>'+esc(e.name)+' · '+esc(city(e.identity))+' <small>('+(e.photos.length===1?'صورة واحدة متاحة':e.photos.length===2?'صورتان متاحتان':e.photos.length+' صور متاحة')+')</small></h3>'+(conditional?'<p class="hotelPhotoCaution115">فندق من البدائل المعلنة؛ المعاينة ليست تأكيدًا للفندق أو التسكين النهائي.</p>':'')+'<p class="hotelPhotoCaution115">نوع الغرفة والخدمات حسب تأكيد الشركة.</p>'+filters+'<div class="hotelPhotoRail115">'+photos.map(p=>'<figure class="hotelPhoto115 hotelPhotoGallery115" data-hotel-id="'+esc(e.identity)+'" data-hotel-photo-role="'+esc(p.role)+'" data-hotel-gallery-category17="'+esc(galleryCategory17(p)[0])+'"><a data-hotel-photo-open115 href="'+BASE+esc(p.full)+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc('افتح '+role(p)+' بحجم أكبر')+'">'+image(p)+'</a><figcaption><b>'+esc(role(p))+'</b><small>'+esc(p.caption)+'</small><small class="hotelPhotoChecked17">تاريخ مراجعة الصورة: '+esc(p.checkedOn)+'</small>'+credit(p,true)+'</figcaption></figure>').join('')+'</div></div>'
}
function galleryFilter17(group,id){
 const items=[...group.querySelectorAll('[data-hotel-gallery-category17]')],buttons=[...group.querySelectorAll('[data-hotel-filter17]')];
 if(!buttons.some(b=>b.dataset.hotelFilter17===id))return;
 for(const item of items)item.hidden=item.dataset.hotelFailed17==='1'||(id!=='all'&&item.dataset.hotelGalleryCategory17!==id);
 for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.hotelFilter17===id));
}
function profileGallery(id){const e=get(id),fallback=cityCover189(cityForIdentity189(id),'profile');return e?'<section class="hotelMedia115" aria-label="صور الفندق الموثقة"><h2>الصور المتاحة للفندق وموقعه</h2>'+galleryGroup(e)+'</section>':fallback?'<section class="hotelCitySection189" aria-label="صورة توضيحية للمدينة وليست الفندق"><h2>صورة توضيحية للمكان</h2>'+fallback+'</section>':''}
function offerGallery(o,r,provided=null){
 const exact=resolved(o,null,provided),alternatives=records(o,provided).filter(h=>h.conditional&&get(h.identity)&&!get(h.identity).photos.every(p=>p.exactOnly===true));if(!exact.length&&!alternatives.length)return '';
 return '<section class="hotelMedia115" aria-label="صور فنادق البرنامج"><h2>صور الفنادق المتاحة</h2>'+exact.map(x=>galleryGroup(x.entry,false,r)).join('')+(alternatives.length?'<div class="hotelAlternative115"><label>اختار فندقًا من البدائل لمعاينة صوره فقط<select data-hotel-choice115><option value="">اختار الفندق للمعاينة (ليس تأكيدًا للحجز)</option>'+alternatives.map(h=>'<option value="'+esc(h.identity)+'">'+esc(get(h.identity).name)+' · '+esc(city(h.identity))+'</option>').join('')+'</select></label>'+alternatives.map(h=>'<div class="hotelAlternativePane115" data-hotel-alternative115="'+esc(h.identity)+'" hidden>'+galleryGroup(get(h.identity),true,r)+'</div>').join('')+'</div>':'')+'</section>'
}
function shareCover(o,r){
 const ref=selectCover(o,r);if(!ref||ref.conditional)return null;
 // Reproduction in exported JPEG is stricter than in-site display. Only
 // explicit permission for sharing derivatives with no attribution duty.
 const rights=ref.p.rights;
 if(rights.share!==true||rights.shareDerivative!==true)return null;
 if(rights.attributionRequired!==false&&!(ref.p.license==='CC BY 4.0'&&https(ref.p.source)&&https(ref.p.licenseUrl)&&txt(ref.p.author,120)&&txt(ref.p.shareCredit,180)))return null;
 return ref
}
function hasMedia(){return entries.size>0}
function appendMarkup(host,html,position='beforeend'){if(host&&html)host.insertAdjacentHTML(position,html)}
let viewer,lastAnchor=null,list=[],index=0,scroll115=null,touch115=null;
function close(){if(viewer?.open)viewer.close()}
function move115(n){const next=index+n;if(next<0||next>=list.length||next===index)return;index=next;show()}
function photoName115(a){const id=a.closest('[data-hotel-id]')?.dataset.hotelId,e=id&&get(id);return e?e.name+' · '+city(e.identity):(D.querySelector('main h1')?.textContent?.trim()||a.closest('section')?.querySelector('h2')?.textContent?.trim()||'صورة مرتبطة بالفندق')}
function photoLabel115(a){return a.querySelector('img')?.alt||a.closest('figure')?.querySelector('img')?.alt||a.getAttribute('aria-label')||'صورة الفندق'}
function clearHotspots223(img){const stage=img.closest('.hotelHotspotStage223');if(stage){stage.before(img);stage.remove()}viewer?.querySelector('.hotelHotspotInfo223')?.remove()}
function photoForHotspot223(a){const id=a.closest('[data-hotel-id]')?.dataset.hotelId,e=id&&get(id);if(!e)return null;return e.photos.find(p=>new URL(BASE+p.full,location.origin).href===a.href)||null}
function mountHotspots223(img,a){
 const p=photoForHotspot223(a);if(!p?.hotspots?.length)return;
 const stage=D.createElement('div');stage.className='hotelHotspotStage223';
 const info=D.createElement('div');info.className='hotelHotspotInfo223';info.hidden=true;info.setAttribute('aria-live','polite');
 img.before(stage);stage.append(img);stage.after(info);
 const layer=D.createElement('div');layer.className='hotelHotspotLayer223';layer.setAttribute('role','group');layer.setAttribute('aria-label','نقاط الصورة المراجعة');layer.hidden=true;stage.append(layer);
 const update=()=>{if(img.isConnected&&!img.hidden&&img.complete&&img.naturalWidth>0&&img.src===new URL(BASE+p.full,location.origin).href)layer.hidden=false};
 for(const h of p.hotspots){const button=D.createElement('button');button.type='button';button.className='hotelHotspot223';button.style.left=(h.x*100)+'%';button.style.top=(h.y*100)+'%';button.setAttribute('aria-label',h.label);button.setAttribute('aria-pressed','false');button.textContent='+';button.addEventListener('click',()=>{
   const was=button.getAttribute('aria-pressed')==='true';for(const b of layer.querySelectorAll('button'))b.setAttribute('aria-pressed','false');button.setAttribute('aria-pressed',String(!was));info.replaceChildren();info.hidden=was;if(was)return;
   const title=D.createElement('strong'),note=D.createElement('small'),source=D.createElement('a');title.textContent=h.label;note.textContent='الموضع داخل الصورة فقط · مراجعة '+h.checkedOn+' · لا يؤكد حالة المكان اليوم.';source.href=h.source;source.textContent='مصدر الصورة';source.target='_blank';source.rel='noopener noreferrer';info.append(title,note,source);
 });layer.append(button)}
 img.addEventListener('load',update,{once:true});img.addEventListener('error',()=>{layer.hidden=true;info.hidden=true},{once:true});update()
}
function show(){
 const a=list[index],img=viewer.querySelector('.hotelPhotoViewerImage218'),label=viewer.querySelector('.hotelPhotoViewerCaption115');
 if(!a)return;
 clearHotspots223(img);
 viewer.querySelector('.hotelPhotoViewerTitle218').textContent=photoName115(a);
 viewer.querySelector('[data-hotel-index218]').textContent='الصورة '+(index+1)+' من '+list.length;
 img.hidden=false;img.src=a.href;img.alt=photoLabel115(a);const fig=a.closest('figure')?.querySelector('figcaption');
 label.replaceChildren();if(fig)for(const item of fig.children){const n=D.createElement('span');n.textContent=item.textContent.trim();if(n.textContent)label.append(n)}else label.textContent=photoLabel115(a);
 mountHotspots223(img,a);
 viewer.querySelector('[data-hotel-prev115]').disabled=index===0;viewer.querySelector('[data-hotel-next115]').disabled=index===list.length-1;
 viewer.querySelectorAll('[data-hotel-thumb218]').forEach((btn,i)=>btn.setAttribute('aria-current',i===index?'true':'false'))
}
function launch(a){
 if(!D.createElement('dialog').showModal)return false;
 if(!viewer){
  viewer=D.createElement('dialog');viewer.className='hotelPhotoViewer115';viewer.setAttribute('aria-labelledby','hotelPhotoViewerTitle218');viewer.setAttribute('dir','rtl');
  viewer.innerHTML='<header class="hotelPhotoViewerHead218"><h2 class="hotelPhotoViewerTitle218" id="hotelPhotoViewerTitle218"></h2><button type="button" data-hotel-close115 aria-label="إغلاق معرض الصور">إغلاق ×</button></header><p class="hotelPhotoViewerCount218" data-hotel-index218 role="status" aria-live="polite"></p><img class="hotelPhotoViewerImage218" alt="" draggable="false"><div class="hotelPhotoViewerNav115"><button type="button" data-hotel-prev115>‹ السابقة</button><button type="button" data-hotel-next115>التالية ›</button></div><div class="hotelPhotoViewerThumbs218" aria-label="الصور المصغرة"></div><p class="hotelPhotoViewerCaption115"></p>';
  D.body.append(viewer);const img=viewer.querySelector('.hotelPhotoViewerImage218');
  img.addEventListener('error',()=>{img.hidden=true;viewer.querySelector('.hotelPhotoViewerCaption115').textContent='تعذر عرض الصورة الكبيرة. جرّب مرة أخرى.'});
  viewer.addEventListener('click',e=>{const btn=e.target.closest('[data-hotel-thumb218]');if(e.target.closest('[data-hotel-close115]'))close();else if(e.target.closest('[data-hotel-prev115]'))move115(-1);else if(e.target.closest('[data-hotel-next115]'))move115(1);else if(btn){const i=Number(btn.dataset.hotelThumb218);if(Number.isInteger(i)&&i>=0&&i<list.length){index=i;show()}}else if(e.target===viewer){const rect=viewer.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)close()}});
  viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move115(e.key==='ArrowLeft'?1:-1)}});
  img.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.pointerType==='pen'){touch115={x:e.clientX,y:e.clientY,id:e.pointerId};try{img.setPointerCapture(e.pointerId)}catch(_){}}});
  img.addEventListener('pointerup',e=>{const t=touch115;touch115=null;if(!t||t.id!==e.pointerId)return;const dx=e.clientX-t.x,dy=e.clientY-t.y;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)move115(dx<0?1:-1)});
  img.addEventListener('pointercancel',()=>{touch115=null});
  viewer.addEventListener('close',()=>{clearHotspots223(img);img.removeAttribute('src');touch115=null;const pos=scroll115;scroll115=null;if(pos){D.body.style.overflow=pos.body;D.documentElement.style.overflow=pos.html;lastAnchor?.isConnected&&lastAnchor.focus({preventScroll:true});W.scrollTo(pos.x,pos.y);if(pos.vp?.isConnected)pos.vp.scrollTop=pos.top}lastAnchor=null;list=[]})
 }
 const rail=a.closest('.hotelPhotoRail115')||a.closest('.hotel-media-figure');if(!rail)return false;list=[...rail.querySelectorAll('[data-hotel-photo-open115]')].filter(x=>!x.closest('figure')?.hidden);const distinct=new Map(list.map(x=>[x.href,x]));list=[...distinct.values()];index=list.findIndex(x=>x.href===a.href);if(index<0)return false;lastAnchor=a;
 const thumbs=viewer.querySelector('.hotelPhotoViewerThumbs218');thumbs.replaceChildren();thumbs.hidden=list.length<2;
 list.forEach((link,i)=>{const btn=D.createElement('button'),thumb=D.createElement('img');btn.type='button';btn.dataset.hotelThumb218=String(i);btn.setAttribute('aria-label','عرض الصورة '+(i+1)+' من '+list.length+'؛ '+photoLabel115(link));thumb.src=link.querySelector('img')?.currentSrc||link.querySelector('img')?.src||link.href;thumb.alt='';thumb.loading='lazy';thumb.decoding='async';btn.append(thumb);thumbs.append(btn)});
 const vp=D.getElementById('viewport'),pos={x:W.scrollX,y:W.scrollY,top:vp?.scrollTop||0,vp,body:D.body.style.overflow,html:D.documentElement.style.overflow};
 show();try{viewer.showModal();scroll115=pos;D.body.style.overflow='hidden';D.documentElement.style.overflow='hidden';viewer.querySelector('[data-hotel-close115]').focus({preventScroll:true});return true}catch(_){scroll115=null;return false}
}
if(native115){if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',rewriteNativeHotelLinks115,{once:true});else rewriteNativeHotelLinks115();D.addEventListener('contextmenu',e=>rewriteNativeHotelLink115(e.target.closest?.('a[href]')),true)}
D.addEventListener('click',e=>{
 rewriteNativeHotelLink115(e.target.closest?.('a[href]'));
 const map=e.target.closest?.('[data-hotel-map-open116]');if(map){e.preventDefault();openMap(map);return}
 const category=e.target.closest?.('[data-hotel-filter17]');if(category){e.preventDefault();e.stopPropagation();galleryFilter17(category.closest('.hotelGalleryGroup115'),category.dataset.hotelFilter17);return}
 const a=e.target.closest?.('[data-hotel-photo-open115]');if(a){e.preventDefault();e.stopPropagation();if(!launch(a))a.closest('figure')?.querySelector('img')?.setAttribute('src',a.href);return}
 const link=e.target.closest?.('[data-hotel-internal116]');if(link){e.stopPropagation();return}
 const cover=e.target.closest?.('[data-hotel-cover-open116]');if(cover){const url=hotelUrl(cover.dataset.hotelCoverOpen116,typeof room==='number'?room:0);if(url){e.preventDefault();e.stopPropagation();location.assign(url)}return}
 const name=e.target.closest?.('.discoverCard101 .featuredInfoR3>strong');if(name&&typeof data==='function'){const id=name.closest('.discoverCard101')?.dataset.id,o=data().find(x=>x.id===id),h=o&&allRecords(o).filter(x=>x.city==='hotel');if(h?.length===1){e.preventDefault();e.stopPropagation();location.assign(hotelUrl(h[0].identity,typeof room==='number'?room:0))}}
},true);
D.addEventListener('keydown',e=>{if(e.target.closest?.('[data-hotel-internal116]'))e.stopPropagation()},true);
D.addEventListener('change',e=>{const sel=e.target.closest?.('[data-hotel-choice115]');if(!sel)return;const host=sel.closest('.hotelAlternative115');host.querySelectorAll('[data-hotel-alternative115]').forEach(p=>{p.hidden=p.dataset.hotelAlternative115!==sel.value})});
D.addEventListener('error',e=>{const city=e.target.closest?.('.cityVisual189');if(city){city.hidden=true;const h=city.closest('.hotelTile120,.cityCover189,.cityFeatured189');h?.querySelector('.hotelTileMissing120')?.removeAttribute('hidden');const note=h?.querySelector('.cityLabel189,figcaption,.cityFeatured189>small');if(note)note.textContent='صورة توضيحية غير متاحة';return}const featured=e.target.closest?.('.featuredHotelImg162');if(featured){featured.hidden=true;const host=featured.closest('.featuredImage162');host?.querySelector('.featuredPhotoMissing162')?.removeAttribute('hidden');return}const tile=e.target.closest?.('.hotelTileImage120');if(tile){tile.hidden=true;const host=tile.closest('.hotelTile120');host?.querySelector('.hotelTileMissing120')?.removeAttribute('hidden');const attribution=host?.querySelector('.hotelTileAttribution120');if(attribution)attribution.hidden=true;return}const f=e.target.closest?.('.hotelPhoto115');if(f){f.hidden=true;f.dataset.hotelFailed17='1';const group=f.closest('.hotelGalleryGroup115');if(group&&![...group.querySelectorAll('figure')].some(x=>x.dataset.hotelFailed17!=='1'))group.hidden=true;const gallery=group?.closest('.hotelMedia115');if(gallery&&![...gallery.querySelectorAll('.hotelGalleryGroup115')].some(x=>!x.hidden))gallery.hidden=true}},true);
/* Exact-property thumbnail or clearly labeled city fallback, never an invented hotel photo. */
function compactVisual200(o,field,r=0){
 if(!['hotel','madina'].includes(field)||!o||!String(o[field]||'').trim()||/بدون مبيت|غير معلن|غير محدد|لم يعلن|لم يُعلن/.test(String(o[field])))return '';
 const cityName=field==='hotel'?'مكة':'المدينة',records=allRecords(o).filter(h=>h.city===field),h=records.length===1&&!records[0].group&&!records[0].conditional?records[0]:null,e=h&&get(h.identity),photo=e&&coverFor(e,r),p=photo?.rights?.exactProperty===true&&photo?.rights?.display===true&&['exterior','lobby','restaurant'].includes(photo.role)?photo:null;
 const fallback=()=>cityImage189(field,'safirCompactHotelImg200','card')+'<small class="safirCompactHotelCaption200">'+esc(cityName)+' · صورة عامة</small>';
 if(!p)return '<span class="safirCompactHotel200" data-compact-city200="'+field+'">'+fallback()+'</span>';
 const label=String(p.coverCaption||p.caption||'').includes('تاريخية')?'واجهة تاريخية':'صورة الفندق';
 return '<span class="safirCompactHotel200" data-compact-city200="'+field+'" data-exact-photo200="1">'+image(p,'safirCompactHotelImg200')+'<small class="safirCompactHotelCaption200">'+esc(cityName)+' · '+esc(label)+'</small><small class="safirCompactHotelCredit200">'+credit(p)+'</small></span>';
}
D.addEventListener('error',event=>{const img=event.target,host=img?.closest?.('.safirCompactHotel200[data-compact-city200]');if(!host)return;const field=host.dataset.compactCity200;if(!['hotel','madina'].includes(field))return;if(host.dataset.exactPhoto200==='1'){delete host.dataset.exactPhoto200;host.innerHTML=cityImage189(field,'safirCompactHotelImg200','card')+'<small class="safirCompactHotelCaption200">'+(field==='hotel'?'مكة':'المدينة')+' · صورة عامة</small>'}else{img.hidden=true;const note=host.querySelector('.safirCompactHotelCaption200');if(note)note.textContent='الصورة غير متاحة'}},true);
W.SafirHotelPhoto115=Object.freeze({compactVisual200,hasMedia,get,selectCover,profileCoverMarkup,offerCover,featuredCard162,cityFeatured189,cityImage189,cityLabel189,offerLodgingTiles120,offerGallery,offerGalleryDetails157,profileGallery,shareCover,appendMarkup,role,hotelUrl,allRecords,hotelLabelMarkup,hotelLinksMarkup,locationMarkup,locationFor:id=>{const q=locations.get(id);return q&&!q.needsReview?q:null}});
})();
