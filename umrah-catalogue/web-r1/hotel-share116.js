(()=>{'use strict';
const D=document,$=id=>D.getElementById(id),status=()=>$('share-status'),BASE='/umrah-catalogue/web-r1/';
const wait=(p,ms=2500)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(Error('timeout')),ms))]);
const image=async path=>{const i=new Image;i.src=path;await wait(i.decode());return i};
function line(x,s,y,size=28,max=880,bold=false){x.direction='rtl';x.textAlign='right';x.textBaseline='middle';x.fillStyle='#22272b';let n=size;do{x.font=(bold?'bold ':'')+n+'px Shamel,Arial,sans-serif';if(x.measureText(s).width<=max||n<16)break;n--}while(true);x.fillText(s,950,y,max)}
async function build(){
 const h=D.querySelector('h1')?.textContent.trim(),id=D.body.dataset.identity;if(!h||!id||h==='معلومات الفندق'||h.includes('غير موجود'))throw Error('unknown hotel');
 const url=new URL(location.href);url.hash='';const city=id.startsWith('madina:')?'المدينة المنورة':'مكة المكرمة';
 const api=window.SafirHotelPhoto115,e=api?.get(id),photo=e?.photos.find(p=>p.rights?.shareDerivative&&p.rights?.exactProperty&&p.role==='exterior');
 const locationInfo=api?.locationFor(id),c=D.createElement('canvas');c.width=1000;c.height=photo?970:570;const x=c.getContext('2d');x.fillStyle='#faf8f3';x.fillRect(0,0,c.width,c.height);x.strokeStyle='#c6a15b';x.lineWidth=4;x.strokeRect(20,20,960,c.height-40);
 line(x,'سفير الحرمين · دليل الفنادق',67,34,880,true);
 try{const logo=await image(BASE+'logowide.png'),k=Math.min(160/logo.naturalWidth,55/logo.naturalHeight);x.drawImage(logo,43,42,logo.naturalWidth*k,logo.naturalHeight*k)}catch(_){}
 line(x,h,150,45,900,true);line(x,city,207,34);line(x,locationInfo?'الموقع المنشور: '+locationInfo.address:'الموقع الدقيق يحتاج تحققًا',266,28);
 line(x,'شوف برامج العمرة المرتبطة بالفندق داخل سفير',326,28);
 let hasPhoto=false;
 if(photo){try{const i=await image(BASE+photo.thumb),k=Math.min(350/i.naturalWidth,370/i.naturalHeight);x.drawImage(i,(1000-i.naturalWidth*k)/2,355,i.naturalWidth*k,i.naturalHeight*k);line(x,photo.coverCaption||photo.caption,755,23,920);line(x,photo.author+' · '+photo.license,797,19,920);line(x,photo.shareCredit||photo.modifications,831,17,920);x.direction='ltr';x.textAlign='left';x.font='14px Arial';const src=photo.source.match(/.{1,102}/g)||[];src.forEach((v,j)=>x.fillText(v,35,864+j*20,930));x.fillText(photo.licenseUrl,35,925,930);hasPhoto=true}catch(_){}}
 if(!hasPhoto){line(x,'بطاقة معلومات الفندق، وليست صورة للفندق',410,30,920,true);line(x,'المعلومات المتاحة حسب المصادر والبرامج المعلنة',455,23)}
 const blob=await new Promise((r,j)=>c.toBlob(b=>b&&b.size<=400000?r(b):j(Error('encode')),'image/jpeg',.88)),caption='🏨 '+h+'\n📍 '+city+(locationInfo?'\n'+locationInfo.address:'')+'\n'+(hasPhoto?'الصورة: واجهة الفندق التاريخية، ليست صورة الغرفة.':'بطاقة معلومات الفندق، وليست صورة للفندق.')+'\n🕋 شاهد برامج العمرة المرتبطة بالفندق داخل سفير\n'+url.href;
 return {blob,caption,file:new File([blob],'Safir-hotel.jpg',{type:'image/jpeg'}),url:url.href};
}
let prepared=null,pending=null;
function prepare(){if(!pending)pending=build().then(v=>{prepared=v;return v}).catch(()=>null).finally(()=>{pending=null});return pending}
function save(v){const url=URL.createObjectURL(v.blob),a=D.createElement('a');a.href=url;a.download='Safir-hotel.jpg';D.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
async function share(){
 if(!prepared){status().textContent='بنجهز الصورة والتفاصيل؛ اضغط مشاركة مرة أخرى لما تكون جاهزة.';const v=await prepare();status().textContent=v?'الصورة جاهزة. اضغط مشاركة مرة أخرى.':'لم نتمكن من تجهيز صورة الفندق بعد.';return}
 const v=prepared;if(v.url!==new URL(location.href.split('#')[0]).href){prepared=null;return share()}
 try{if(navigator.canShare?.({files:[v.file]})){await navigator.share({files:[v.file],text:v.caption});status().textContent='تم فتح مشاركة الصورة والتفاصيل.';return}}catch(e){if(e.name==='AbortError')return}
 let saved=false,copied=false;try{save(v);saved=true}catch(_){}try{await navigator.clipboard.writeText(v.caption);copied=true}catch(_){}status().textContent=(saved?'تم طلب حفظ الصورة. ':'لم يتم حفظ الصورة. ')+(copied?'تم نسخ التفاصيل. ':'لم يتم نسخ التفاصيل. ')+'افتح واتساب وأرفق الصورة والتفاصيل.';
 const old=$('hotel-share-fallback116');old?.remove();const box=D.createElement('div');box.id='hotel-share-fallback116';const b=D.createElement('button');b.type='button';b.className='outline';b.textContent='حفظ الصورة';b.onclick=()=>save(v);const t=D.createElement('textarea');t.readOnly=true;t.value=v.caption;t.setAttribute('aria-label','تفاصيل الفندق للنسخ');box.append(b,t);status().after(box)
}
window.SafirHotelShare116=Object.freeze({share,prepare,reset:()=>{prepared=null}});
})();
