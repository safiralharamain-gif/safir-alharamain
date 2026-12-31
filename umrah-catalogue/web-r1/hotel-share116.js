(()=>{'use strict';
async function ownerPortrait220(){const i=new Image;i.src='/umrah-catalogue/web-r1/media/ahmed-ihram-original.webp';await Promise.race([i.decode(),new Promise((_,r)=>setTimeout(()=>r(Error('portrait')),3500))]);if(i.naturalWidth!==272||i.naturalHeight!==270)throw Error('portrait');return i}
function paintPortrait220(ctx,img,x,y,size,frame='#c2a46c'){ctx.save();ctx.fillStyle=frame;ctx.fillRect(x-4,y-4,size+8,size+8);ctx.fillStyle='#fffdfa';ctx.fillRect(x,y,size,size);const k=Math.min(size/img.naturalWidth,size/img.naturalHeight);ctx.drawImage(img,x+(size-img.naturalWidth*k)/2,y+(size-img.naturalHeight*k)/2,img.naturalWidth*k,img.naturalHeight*k);ctx.restore()}

const D=document,$=id=>D.getElementById(id),status=()=>$('share-status'),BASE='/umrah-catalogue/web-r1/';
const href=()=>location.href.split('#')[0],wait=(p,ms=2500)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(Error('timeout')),ms))]);
const image=async path=>{const i=new Image;i.src=path;await wait(i.decode());return i};
const el=(tag,cls,text)=>{const n=D.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
function line(x,s,y,size=28,max=880,bold=false){x.direction='rtl';x.textAlign='right';x.textBaseline='middle';x.fillStyle='#22272b';let n=size;do{x.font=(bold?'bold ':'')+n+'px Shamel,Arial,sans-serif';if(x.measureText(s).width<=max||n<16)break;n--}while(true);x.fillText(s,950,y,max)}
function actualPhoto(id){return window.SafirHotelPhoto115?.get(id)?.photos.find(p=>p.rights?.share===true&&p.rights?.shareDerivative===true&&p.rights?.exactProperty===true&&p.role==='exterior')||null}
function updateLabel(photo=!!actualPhoto(D.body.dataset.identity)){const b=$('share');if(b)b.textContent=photo?'شارك الفندق بصورة وتفاصيل':'شارك بطاقة معلومات الفندق'}
// Reuse the exact facts rendered on the resolved hotel profile, including independent verified
// operator panels. No lookup by name, no inferred distances, no source-independent ratings.
const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
const uniq=a=>[...new Set(a.filter(Boolean))];
function publicURL(s){try{const u=new URL(s,location.href);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch(_){return ''}}
function snapshot(){
 const h=clean(D.querySelector('h1')?.textContent),id=D.body.dataset.identity;
 if(!h||!id||h==='معلومات الفندق'||h.includes('غير موجود'))throw Error('unknown hotel');
 const city=id.startsWith('madina:')?'المدينة المنورة':'مكة المكرمة',api=window.SafirHotelPhoto115,photo=actualPhoto(id),q=api?.locationFor(id);
 const rows=[],notices=[],sources=[],maps=[];
 const add=(label,value)=>{if(label&&value&&!rows.some(r=>r.label===label&&r.value===value))rows.push({label,value})};
 if(q){add('عنوان الفندق',q.address);add('الإحداثيات المراجعة',q.lat.toFixed(6)+'، '+q.lon.toFixed(6)+' (ليست مسافة مشي)');maps.push('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q.lat+','+q.lon));if(q.date)sources.push('مراجعة الموقع: '+q.date);if(q.source)sources.push('مصدر الموقع: '+q.source)}
 for(const panel of D.querySelectorAll('main .facts')){
  for(const a of panel.querySelectorAll('.facts-grid article')){const label=clean(a.querySelector('h3')?.textContent),value=clean(a.querySelector('p')?.textContent);add(label,value);
   const pin=clean(a.querySelector('bdi')?.textContent);if(label==='عنوان الفندق'&&/^2[0-6]\.\d+,\s*3[8-9]\.\d+$/.test(pin)){add('إحداثيات عنوان الفندق',pin);maps.push('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(pin))}
  }
  for(const n of panel.querySelectorAll('.notice')){const txt=uniq([...n.querySelectorAll('b,h3,p,a')].map(v=>clean(v.textContent))).join(' · ')||clean(n.textContent);if(txt)notices.push(txt)}
  for(const n of panel.querySelectorAll('.source')){const txt=clean(n.textContent);if(txt)sources.push(txt);for(const a of n.querySelectorAll('a[href]')){const u=publicURL(a.href);if(!u)continue;if(/^https:\/\/www\.google\.com\/maps\//.test(u))maps.push(u);else sources.push(u)}}
 }
 const priority=v=>v.label==='عنوان الفندق'?0:/^الإحداثيات|^إحداثيات/.test(v.label)?2:/منطقة|الموقع/.test(v.label)?1:3;rows.sort((a,b)=>priority(a)-priority(b));const address=uniq(rows.filter(v=>/عنوان|منطقة|الموقع/.test(v.label)&&!/إحداثيات/.test(v.label)).map(v=>v.value));
 const sourceRows=uniq(sources);
 return {id,h,city,photo,q,rows,notices:uniq(notices),sources:sourceRows,maps:uniq(maps),address,url:href()};
}
const keyOf=s=>JSON.stringify([s.id,s.h,s.rows,s.notices,s.sources,s.maps,s.url,s.photo?.thumb]);
function currentKey(){try{return keyOf(snapshot())}catch(_){return ''}}
function balancedWords(ctx,text,max){const units=String(text||'').trim().replace(/(\d[\d,٬.]*)(?=\s+(?:جنيه|ج(?:\s|$)|يومًا|أيام|ليالٍ|ليلة))/g,'$1').split(/\s+/).filter(Boolean),out=[];let line='';for(let i=0;i<units.length;i++){let w=units[i];if(/^\d[\d,٬.]*$/.test(w)&&/^(?:جنيه|ج|يومًا|أيام|ليالٍ|ليلة)$/.test(units[i+1]||''))w+=' '+units[++i];const next=line?line+' '+w:w;if(ctx.measureText(next).width<=max){line=next;continue}if(line){out.push(line);line=''}if(ctx.measureText(w).width<=max){line=w;continue}for(const c of Array.from(w)){if(line&&ctx.measureText(line+c).width>max){out.push(line);line=''}line+=c}}if(line)out.push(line);if(out.length>1&&out.at(-1).split(' ').length===1){const p=out.at(-2).split(' '),last=out.at(-1);const take=/^(?:جنيه|ج|يومًا|أيام|ليالٍ|ليلة)$/.test(p.at(-1))&&/^\d[\d,٬.]*$/.test(p.at(-2)||'')?2:1,tail=p.slice(-take).join(' ');if(p.length>take+1&&ctx.measureText(tail+' '+last).width<=max){out[out.length-2]=p.slice(0,-take).join(' ');out[out.length-1]=tail+' '+last}}return out}
function wrap(x,s,size,max=1080){x.font=size+'px Shamel,Arial,sans-serif';return balancedWords(x,s,max)}
function paint(x,s,y,size=29,bold=false){x.font=(bold?'bold ':'')+size+'px Shamel,Arial,sans-serif';x.direction='rtl';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#22272b';x.fillText(s,600,y,1080)}
let contactsJob;function contactsForHotelShare(){if(window.SafirBusinessContacts168)return Promise.resolve(window.SafirBusinessContacts168);if(!contactsJob)contactsJob=new Promise((ok,no)=>{const script=el('script');script.src=BASE+'business-contacts168.js?site=contacts168';script.onload=()=>window.SafirBusinessContacts168?ok(window.SafirBusinessContacts168):no(Error('registry'));script.onerror=()=>no(Error('registry'));D.head.append(script)}).catch(e=>{contactsJob=null;throw e});return wait(contactsJob,4000)}
async function build(s){await contactsForHotelShare();const registry=window.SafirBusinessContacts168;const contacts=registry?.list||[],primary=contacts.slice(0,4),other=contacts.slice(4),contactText=a=>a.map(c=>c.phone).join('  |  ');
 const {id,h,city,photo,rows,notices,sources,maps,address,url}=s;
 let picture=null,cityPicture=false;
 if(photo)try{picture=await image(BASE+photo.thumb)}catch(_){}
 const hasPhoto=!!picture;
 if(!picture){const file=id.startsWith('madina:')?'madina-city-768.webp':'makkah-city-768.webp';try{picture=await image(BASE+'hero31/'+file);cityPicture=true}catch(_){}}
 const disclosure=hasPhoto?(photo.coverCaption||photo.caption):'صورة '+(id.startsWith('madina:')?'المدينة':'مكة')+' التوضيحية، ليست الفندق';
 const portrait=await ownerPortrait220();const c=D.createElement('canvas');c.width=1200;const x=c.getContext('2d');
 // Keep the exact available address on the card; split wrapping lines without an ellipsis.
 const confirmedAddress=rows.filter(v=>v.label==='عنوان الفندق').map(v=>v.value);const knownAddress=uniq(confirmedAddress.length?confirmedAddress:address).filter(v=>!/(?:يحتاج|غير متاح|غير مذكور|لم يتوفر)/.test(v));const addressLines=knownAddress.flatMap(v=>wrap(x,v,32));
 const highlights=rows.filter(v=>/المسافة|الوصول للحرم|الانتقالات|كبار السن|سهولة الوصول|التصنيف الرسمي/.test(v.label)&&String(v.value).length<=110&&!/(?:يحتاج|غير مؤكد|غير مذكور|غير متحققة|ليست مسافة مشي|لا نضمن|تخضع للتوافر|لم نقس)/.test(v.value)).slice(0,3);
 const highlightLines=highlights.flatMap(v=>wrap(x,v.label+': '+v.value,27));
 const credit=hasPhoto?uniq([photo.author&&photo.license?photo.author+' · '+photo.license:'',photo.shareCredit||photo.modifications,photo.source,photo.licenseUrl]).flatMap(v=>wrap(x,v,18)):['التفاصيل والمصادر في الرابط.'];
 const displayHeight=cityPicture?440:330;const picHeight=picture?displayHeight+104:0;
 c.height=(picture?470:510)+addressLines.length*43+picHeight+highlightLines.length*37+credit.length*28;
 x.fillStyle='#faf8f3';x.fillRect(0,0,c.width,c.height);x.strokeStyle='#c6a15b';x.lineWidth=4;x.strokeRect(20,20,c.width-40,c.height-40);
 x.fillStyle='#efe4cb';x.fillRect(42,40,1116,53);paint(x,'سفير الحرمين · دليل الفنادق',65,35,true);paintPortrait220(x,portrait,64,104,120);x.font='bold 48px Shamel,Arial,sans-serif';x.direction='rtl';x.textAlign='center';x.fillStyle='#22272b';x.fillText(h,672,129,890);x.font='bold 34px Shamel,Arial,sans-serif';x.fillText(city,672,192,890);
 let y=248;if(addressLines.length){paint(x,'العنوان / الموقع',y,29,true);y+=38}for(const v of addressLines){paint(x,v,y,32);y+=43}
 if(picture){const k=Math.min(1060/picture.naturalWidth,displayHeight/picture.naturalHeight);x.drawImage(picture,(1200-picture.naturalWidth*k)/2,y,picture.naturalWidth*k,picture.naturalHeight*k);y+=displayHeight;x.fillStyle='#f0e2bd';x.fillRect(42,y+5,1116,60);paint(x,disclosure,y+35,30,true);y+=104}
 
 for(const v of highlightLines){paint(x,v,y,27);y+=37}
 for(const v of credit){paint(x,v,y,18);y+=28}
 if(hasPhoto){paint(x,'التفاصيل الكاملة والمصادر في النص المرفق.',y,23);y+=30}x.fillStyle='#efe4cb';x.fillRect(42,y,1116,98);x.font='bold 26px Shamel,Arial,sans-serif';x.direction='ltr';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#26392e';x.fillText(contactText(primary),600,y+27,1060);x.fillText(contactText(other),600,y+67,1060);
 const enc=q=>new Promise(r=>c.toBlob(r,'image/jpeg',q));let blob;for(const q of [.94,.90,.86,.80,.74,.68,.60]){blob=await enc(q);if(blob?.size&&blob.size<=400000)break}if(!blob?.size||blob.size>400000)throw Error('encode');
 const title=(/^فندق(?:\s|$)/.test(h)?h:'فندق '+h)+' في '+city;const details=[...knownAddress.map(v=>'العنوان: '+v),...highlights.map(v=>v.label+': '+v.value)];const caption=['🏨 '+title,...details,...(picture?[disclosure]:[]),...(hasPhoto?uniq([photo.author&&photo.license?photo.author+' · '+photo.license:'',photo.shareCredit||photo.modifications,photo.source,photo.licenseUrl]):[]),'',contactText(primary),contactText(other),'','التفاصيل وبرامج الفندق:','',url].join('\n');
 return {blob,caption,title,file:new File([blob],hasPhoto?'Safir-hotel.jpg':'Safir-hotel-information.jpg',{type:'image/jpeg'}),url,key:keyOf(s),hasPhoto,cityPicture,displayOnlyPhoto:!photo&&!!window.SafirHotelPhoto115?.get(id)?.photos?.some(p=>p.role==='exterior'&&p.rights?.display===true&&p.rights?.exactProperty===true)};
}
let prepared=null,pending=null,sequence=0,preview=null,previewURL=null,previewValue=null;
function prepare(){updateLabel();let s;try{s=snapshot()}catch(_){return Promise.resolve(null)}const key=keyOf(s);if(prepared?.key===key)return Promise.resolve(prepared);if(pending?.key===key)return pending;const seq=++sequence;const job=build(s).then(v=>{if(seq===sequence&&v.key===currentKey()){prepared=v;updateLabel(v.hasPhoto);return v}return null}).catch(()=>null).finally(()=>{if(pending===job)pending=null});job.key=key;pending=job;return job}
function closePreview(){if(previewURL){URL.revokeObjectURL(previewURL);previewURL=null}const d=preview;preview=null;previewValue=null;if(d){try{if(d.open&&typeof d.close==='function')d.close()}catch(_){}d.remove()}}
function save(v){if(v.key!==currentKey())return false;const url=URL.createObjectURL(v.blob),a=D.createElement('a');a.href=url;a.download=v.file.name;D.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);return true}
function openPreview(v){
 closePreview();previewValue=v;const d=el('dialog','hotelSharePreview122');preview=d;d.setAttribute('aria-label',v.title);
 const head=el('h2','',v.title),note=el('p','',v.hasPhoto?'صورة واجهة تاريخية وليست صورة الغرفة. راجعها قبل المشاركة.':v.displayOnlyPhoto?'صور الواجهة متاحة للعرض مع المصدر والترخيص، لكن لم نعتمد صورة لإعادة المشاركة ضمن البطاقة. دي بطاقة معلومات، وليست صورة الفندق.':v.cityPicture?'صورة توضيحية للمدينة المقدسة، وليست صورة الفندق. راجع العنوان والتفاصيل والمصادر المرفقة.':'لم تتوفر صورة حقيقية مسموح باستخدامها. هذه بطاقة معلومات، وليست صورة للفندق.');
 const figure=el('figure'),img=el('img'),cap=el('figcaption','',v.hasPhoto?'معاينة الصورة والتفاصيل':'معاينة البطاقة المعلوماتية');previewURL=URL.createObjectURL(v.blob);img.src=previewURL;img.alt=cap.textContent;figure.append(img,cap);
 const t=el('textarea');t.value=v.caption;t.readOnly=true;t.setAttribute('aria-label','تفاصيل الفندق والرابط');const actions=el('div','shareActions122'),a=el('button','outline',v.hasPhoto?'حفظ الصورة':'حفظ البطاقة'),copy=el('button','outline','نسخ التفاصيل والرابط'),send=el('button','gold',v.hasPhoto?'مشاركة الصورة والتفاصيل':'مشاركة البطاقة والتفاصيل'),close=el('button','outline','إغلاق'),link=el('button','outline','نسخ الرابط فقط (بدون صورة)'),out=el('p','status','راجع المعاينة أولاً؛ لم يتم حفظ أو إرسال أي شيء.');out.setAttribute('role','status');
 for(const btn of [a,copy,send,close,link])btn.type='button';
 const current=()=>d.isConnected&&v.key===currentKey()&&previewValue===v;
 a.onclick=()=>{try{out.textContent=save(v)?'تم طلب حفظ الملف فقط.':'تغيّرت اختياراتك؛ أعد تجهيز البطاقة.'}catch(_){out.textContent='لم يتم حفظ الملف؛ حاول مرة أخرى.'}};
 copy.onclick=async()=>{if(!current()){out.textContent='تغيّرت اختياراتك؛ أعد تجهيز البطاقة.';return}try{if(!navigator.clipboard?.writeText)throw Error('clipboard');await navigator.clipboard.writeText(v.caption);if(current())out.textContent='تم نسخ التفاصيل فقط؛ لم تُرسل رسالة.'}catch(_){if(!current())return;t.focus();t.select();out.textContent='حددنا النص؛ انسخه يدويًا.'}};
 link.onclick=async()=>{if(!current()){out.textContent='تغيّرت اختياراتك؛ أعد تجهيز البطاقة.';return}try{if(!navigator.clipboard?.writeText)throw Error('clipboard');await navigator.clipboard.writeText(v.url);if(current())out.textContent='تم نسخ رابط الفندق فقط، بدون صورة أو إرسال.'}catch(_){if(!current())return;d.querySelectorAll('[data-hotel-manual-link218]').forEach(n=>n.remove());const l=el('input');l.dataset.hotelManualLink218='1';l.type='text';l.readOnly=true;l.value=v.url;l.setAttribute('aria-label','رابط الفندق فقط');d.append(l);l.focus();l.select();out.textContent='حددنا رابط الفندق فقط؛ انسخه يدويًا.'}};
 let supported=false;try{supported=navigator.canShare?.({files:[v.file]})===true}catch(_){}send.hidden=!supported;if(!supported&&/SafirLiveApp\//.test(navigator.userAgent||''))out.textContent='معاينة الفندق جاهزة. احفظ البطاقة وانسخ التفاصيل، ثم أرفقهما بنفسك؛ لم تُرسل رسالة.';
 send.onclick=async()=>{if(!current()){out.textContent='تغيّرت اختياراتك؛ أعد تجهيز البطاقة.';return}try{await navigator.share({title:v.title,files:[v.file],text:v.caption});if(current())out.textContent='انتهت خيارات المشاركة؛ لا نؤكد إرسال أي رسالة.'}catch(e){if(current())out.textContent=e.name==='AbortError'?'تم إلغاء المشاركة.':'المشاركة المباشرة غير متاحة؛ استخدم حفظ الملف ونسخ التفاصيل.'}};
 close.onclick=closePreview;d.addEventListener('cancel',e=>{e.preventDefault();closePreview()});actions.append(a,copy,link,send,close);d.append(head,note,figure,t,actions,out);D.body.append(d);try{if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','')}catch(_){d.setAttribute('open','')};t.setSelectionRange(0,0);t.scrollTop=0;
}
async function share(){const v=prepared?.key===currentKey()?prepared:await prepare();if(!v){if(status())status().textContent='لم نتمكن من تجهيز البطاقة؛ حاول بعد تحديث بيانات الفندق.';return}openPreview(v);if(status())status().textContent='المعاينة جاهزة؛ اختر حفظ البطاقة أو مشاركة التفاصيل بنفسك.'}
function reset(){sequence++;prepared=null;pending=null;if(previewValue&&previewValue.key!==currentKey())closePreview();updateLabel()}
updateLabel();window.SafirHotelShare116=Object.freeze({share,prepare,reset});
})();

