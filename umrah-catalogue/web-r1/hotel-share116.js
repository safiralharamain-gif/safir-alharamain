(()=>{'use strict';
const D=document,$=id=>D.getElementById(id),status=()=>$('share-status'),BASE='/umrah-catalogue/web-r1/';
const href=()=>location.href.split('#')[0],wait=(p,ms=2500)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(Error('timeout')),ms))]);
const image=async path=>{const i=new Image;i.src=path;await wait(i.decode());return i};
const el=(tag,cls,text)=>{const n=D.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
function line(x,s,y,size=28,max=880,bold=false){x.direction='rtl';x.textAlign='right';x.textBaseline='middle';x.fillStyle='#22272b';let n=size;do{x.font=(bold?'bold ':'')+n+'px Shamel,Arial,sans-serif';if(x.measureText(s).width<=max||n<16)break;n--}while(true);x.fillText(s,950,y,max)}
function actualPhoto(id){return window.SafirHotelPhoto115?.get(id)?.photos.find(p=>p.rights?.share===true&&p.rights?.shareDerivative===true&&p.rights?.exactProperty===true&&p.role==='exterior')||null}
function updateLabel(photo=!!actualPhoto(D.body.dataset.identity)){const b=$('share');if(b)b.textContent=photo?'شارك الفندق بصورة وتفاصيل':'شارك بطاقة معلومات الفندق'}
const factSummary=id=>window.SafirHotelMedia115?.officialFacts143?.[id]||(id==='hotel:قصر العليان'?{rows:['المسافة المعلنة من الفندق: 1,200 متر من الحرم','طريقة القياس غير محددة؛ ليست مسافة مشي متحققة.','الانتقالات: يذكر المشغّل خدمة نقل؛ الجدول يحتاج تأكيدًا.','واي فاي مجاني وفق المشغّل.'],source:'المصدر: مجموعة العليان + خريطة Google · 28 ديسمبر 2026'}:id==='madina:نسك المدينه'?{rows:['فندق نسك المدينة مستقل عن نسك طيبة ونسك الهجرة.','مسار المشي والبوابة وخدمات النقل تحتاج تأكيدًا.','ملاءمة كبار السن وتصنيف النجوم لم يتم التحقق منهما.'],source:'المصدر: مجموعة نسك + خريطة Google · 28 ديسمبر 2026'}:null);
async function build(){
 const h=D.querySelector('h1')?.textContent.trim(),id=D.body.dataset.identity;if(!h||!id||h==='معلومات الفندق'||h.includes('غير موجود'))throw Error('unknown hotel');
 const url=href(),city=id.startsWith('madina:')?'المدينة المنورة':'مكة المكرمة',api=window.SafirHotelPhoto115,photo=actualPhoto(id),locationInfo=api?.locationFor(id),facts=factSummary(id);
 let picture=null;if(photo){try{picture=await image(BASE+photo.thumb)}catch(_){}}
 const hasPhoto=!!picture,c=D.createElement('canvas');c.width=1000;c.height=hasPhoto?970:facts?740:570;const x=c.getContext('2d');x.fillStyle='#faf8f3';x.fillRect(0,0,c.width,c.height);x.strokeStyle='#c6a15b';x.lineWidth=4;x.strokeRect(20,20,960,c.height-40);
 line(x,'سفير الحرمين · دليل الفنادق',67,34,880,true);
 try{const logo=await image(BASE+'logowide.png'),k=Math.min(160/logo.naturalWidth,55/logo.naturalHeight);x.drawImage(logo,43,42,logo.naturalWidth*k,logo.naturalHeight*k)}catch(_){}
 line(x,h,150,45,900,true);line(x,city,207,34);line(x,locationInfo?'الموقع المنشور: '+locationInfo.address:'الموقع الدقيق يحتاج تحققًا',266,28);
 line(x,'شوف برامج العمرة المرتبطة بالفندق داخل سفير',326,28);
 if(hasPhoto){const k=Math.min(350/picture.naturalWidth,370/picture.naturalHeight);x.drawImage(picture,(1000-picture.naturalWidth*k)/2,355,picture.naturalWidth*k,picture.naturalHeight*k);line(x,photo.coverCaption||photo.caption,755,23,920);line(x,photo.author+' · '+photo.license,797,19,920);line(x,photo.shareCredit||photo.modifications,831,17,920);x.direction='ltr';x.textAlign='left';x.font='14px Arial';const src=photo.source.match(/.{1,102}/g)||[];src.forEach((v,j)=>x.fillText(v,35,864+j*20,930));x.fillText(photo.licenseUrl,35,935,930)}
 else {x.fillStyle='#f0e2bd';x.fillRect(43,362,914,56);line(x,'بطاقة معلومات الفندق، وليست صورة للفندق',390,29,920,true);
  if(facts){facts.rows.forEach((v,j)=>line(x,v,453+j*42,23,900));line(x,facts.source,650,19,900);line(x,'التفاصيل والتسكين النهائي حسب تأكيد الشركة.',690,21,900)}
  else line(x,'المعلومات المتاحة حسب المصادر والبرامج المعلنة',465,23)}
 const blob=await new Promise((r,j)=>c.toBlob(b=>b&&b.size<=400000?r(b):j(Error('encode')),'image/jpeg',.88)),caption=['🏨 '+h,'📍 '+city+(locationInfo?'\n'+locationInfo.address:''),hasPhoto?'الصورة: واجهة الفندق التاريخية، ليست صورة الغرفة.':'بطاقة معلومات الفندق، وليست صورة للفندق.',...(!hasPhoto&&facts?facts.rows.concat(facts.source):[]),'🕋 شاهد برامج العمرة المرتبطة بالفندق داخل سفير',url].join('\n');
 return {blob,caption,file:new File([blob],hasPhoto?'Safir-hotel.jpg':'Safir-hotel-information.jpg',{type:'image/jpeg'}),url,hasPhoto,displayOnlyPhoto:!photo&&!!api?.get(id)?.photos?.some(p=>p.role==='exterior'&&p.rights?.display===true&&p.rights?.exactProperty===true)};
}
let prepared=null,pending=null,sequence=0,preview=null,previewURL=null,previewValue=null;
function prepare(){updateLabel();if(prepared?.url===href())return Promise.resolve(prepared);if(pending)return pending;const seq=sequence;const job=build().then(v=>{if(seq===sequence&&v.url===href()){prepared=v;updateLabel(v.hasPhoto);return v}return null}).catch(()=>null).finally(()=>{if(pending===job)pending=null});pending=job;return job}
function closePreview(){if(previewURL){URL.revokeObjectURL(previewURL);previewURL=null}const d=preview;preview=null;previewValue=null;if(d){try{if(d.open&&typeof d.close==='function')d.close()}catch(_){}d.remove()}}
function save(v){if(v.url!==href())return false;const url=URL.createObjectURL(v.blob),a=D.createElement('a');a.href=url;a.download=v.file.name;D.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);return true}
function openPreview(v){
 closePreview();previewValue=v;const d=el('dialog','hotelSharePreview122');preview=d;d.setAttribute('aria-label',v.hasPhoto?'معاينة صورة الفندق والتفاصيل':'معاينة بطاقة معلومات الفندق');
 const head=el('h2','',v.hasPhoto?'معاينة صورة الفندق والتفاصيل':'معاينة بطاقة معلومات الفندق'),note=el('p','',v.hasPhoto?'صورة واجهة تاريخية وليست صورة الغرفة. راجعها قبل المشاركة.':v.displayOnlyPhoto?'صور الواجهة متاحة للعرض مع المصدر والترخيص، لكن لم نعتمد صورة لإعادة المشاركة ضمن البطاقة. دي بطاقة معلومات، وليست صورة الفندق.':'لم تتوفر صورة حقيقية مسموح باستخدامها. هذه بطاقة معلومات، وليست صورة للفندق.');
 const figure=el('figure'),img=el('img'),cap=el('figcaption','',v.hasPhoto?'معاينة الصورة والتفاصيل':'معاينة البطاقة المعلوماتية');previewURL=URL.createObjectURL(v.blob);img.src=previewURL;img.alt=cap.textContent;figure.append(img,cap);
 const t=el('textarea');t.value=v.caption;t.readOnly=true;t.setAttribute('aria-label','تفاصيل الفندق والرابط');const actions=el('div','shareActions122'),a=el('button','outline',v.hasPhoto?'حفظ الصورة':'حفظ البطاقة'),copy=el('button','outline','نسخ التفاصيل والرابط'),send=el('button','gold',v.hasPhoto?'مشاركة الصورة والتفاصيل':'مشاركة البطاقة والتفاصيل'),close=el('button','outline','إغلاق'),link=el('button','outline','نسخ الرابط فقط (بدون صورة)'),out=el('p','status','راجع المعاينة أولاً؛ لم يتم حفظ أو إرسال أي شيء.');out.setAttribute('role','status');
 for(const btn of [a,copy,send,close,link])btn.type='button';
 const current=()=>v.url===href();
 a.onclick=()=>{try{out.textContent=save(v)?'تم طلب حفظ الملف فقط.':'تغيّرت اختياراتك؛ أعد تجهيز البطاقة.'}catch(_){out.textContent='لم يتم حفظ الملف؛ حاول مرة أخرى.'}};
 copy.onclick=async()=>{if(!current()){out.textContent='تغيّرت اختياراتك؛ أعد تجهيز البطاقة.';return}try{await navigator.clipboard.writeText(v.caption);out.textContent='تم نسخ التفاصيل فقط؛ لم تُرسل رسالة.'}catch(_){t.focus();t.select();out.textContent='حددنا النص؛ انسخه يدويًا.'}};
 link.onclick=async()=>{if(!current()){out.textContent='تغيّرت اختياراتك؛ أعد تجهيز البطاقة.';return}try{await navigator.clipboard.writeText(v.url);out.textContent='تم نسخ رابط الفندق فقط، بدون صورة أو إرسال.'}catch(_){const l=el('input');l.type='text';l.readOnly=true;l.value=v.url;l.setAttribute('aria-label','رابط الفندق فقط');d.append(l);l.focus();l.select();out.textContent='حددنا رابط الفندق فقط؛ انسخه يدويًا.'}};
 let supported=false;try{supported=navigator.canShare?.({files:[v.file]})===true}catch(_){}send.hidden=!supported;
 send.onclick=async()=>{if(!current()){out.textContent='تغيّرت اختياراتك؛ أعد تجهيز البطاقة.';return}try{await navigator.share({files:[v.file],text:v.caption});out.textContent='تم فتح المشاركة.'}catch(e){if(e.name!=='AbortError')out.textContent='المشاركة المباشرة غير متاحة؛ استخدم حفظ الملف ونسخ التفاصيل.'}};
 close.onclick=closePreview;d.addEventListener('cancel',e=>{e.preventDefault();closePreview()});actions.append(a,copy,link,send,close);d.append(head,note,figure,t,actions,out);D.body.append(d);try{if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','')}catch(_){d.setAttribute('open','')};t.setSelectionRange(0,0);t.scrollTop=0;
}
async function share(){const v=prepared?.url===href()?prepared:await prepare();if(!v){if(status())status().textContent='لم نتمكن من تجهيز البطاقة؛ حاول بعد تحديث بيانات الفندق.';return}openPreview(v);if(status())status().textContent='المعاينة جاهزة؛ اختر حفظ البطاقة أو مشاركة التفاصيل بنفسك.'}
function reset(){sequence++;prepared=null;pending=null;if(previewValue&&previewValue.url!==href())closePreview();updateLabel()}
updateLabel();window.SafirHotelShare116=Object.freeze({share,prepare,reset});
})();
