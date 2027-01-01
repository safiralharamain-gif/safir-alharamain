/* Destination photos with required attribution; neutral missing-photo state on travel only. */
(()=>{'use strict';
const caption='رسم توضيحي لنوع الرحلة — ليس صورة مكان الإقامة';
function kind(destination='',property=''){
 const area=String(destination||'');if(/سيوة|سيوه/.test(area))return 'oasis';if(/الأقصر وأسوان|الاقصر واسوان/.test(area))return 'nile';if(/أسوان|اسوان/.test(area))return 'nubia';if(/الأقصر|الاقصر/.test(area))return 'temple';
 const s=area+' '+String(property);
 if(/فيلا|فلل|منازل عطلات/.test(s))return 'villa';
 if(/شاليهات|شقق مصيفية|شاليه|مصيف|مطروح|الساحل|دهب|شرم|الغردقة|مرسى علم|قرى سياحية|منتجعات/.test(s))return 'sea';
 if(/مركب|نايل|كروز|الأقصر وأسوان/.test(s))return 'nile';
 if(/النوبة|نوبي|أسوان/.test(s))return 'nubia';
 if(/سيوة/.test(s))return 'oasis';
 if(/الأقصر/.test(s))return 'temple';
 return 'travel'
}
function paint(ctx,k,x,y,w,h){ctx.save();ctx.translate(x,y);ctx.scale(w/400,h/220);ctx.beginPath();ctx.rect(0,0,400,220);ctx.clip();
 const rect=(a,b,c,d,col)=>{ctx.fillStyle=col;ctx.fillRect(a,b,c,d)},poly=(pts,col)=>{ctx.fillStyle=col;ctx.beginPath();pts.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.fill()},oval=(a,b,c,d,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(a,b,c,d,0,0,Math.PI*2);ctx.fill()},line=(pts,col,width=3)=>{ctx.strokeStyle=col;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();pts.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.stroke()};
 let g=ctx.createLinearGradient(0,0,0,220);g.addColorStop(0,'#abd9dd');g.addColorStop(1,'#fff1c8');rect(0,0,400,220,g);oval(317,42,25,25,'#f7d078');
 const waves=(y0,col)=>{for(let i=0;i<4;i++)for(let j=0;j<6;j++){let a=j*70-(i%2)*24,b=y0+i*12;line([[a,b],[a+20,b-3],[a+42,b]],col,2)}};
 const palm=(a,b,h)=>{line([[a,b],[a-4,b-h/2],[a+4,b-h]],'#8e6240',8);for(let i=0;i<5;i++){let dx=[-46,-26,0,28,48][i],dy=[7,-20,-29,-20,7][i];line([[a+4,b-h],[a+dx/2,b-h+dy/1.6],[a+dx,b-h+dy]],'#326d4f',7)}};
 const house=(a,b,s,nubian=false)=>{ctx.save();ctx.translate(a,b);ctx.scale(s,s);rect(0,0,120,70,'#f9e9c4');poly([[-5,2],[58,-26],[125,2]],nubian?'#168d8d':'#ab5d43');rect(48,35,24,35,'#80513c');rect(13,15,23,21,'#326b72');rect(84,15,23,21,'#326b72');if(nubian){oval(60,8,21,9,'#f5c35e');rect(0,56,120,5,'#169d9d')};ctx.restore()};
 if(k==='sea'||k==='villa'){rect(0,90,400,75,'#379cb2');waves(104,'#c3edf0');poly([[0,141],[400,156],[400,220],[0,220]],'#efd3a0');if(k==='villa'){house(119,100,1.25);rect(75,186,250,12,'#63a9aa');palm(45,188,104);palm(354,188,90)}else{palm(48,185,112);poly([[248,156],[275,105],[302,156]],'#b78347');line([[275,108],[275,181]],'#675442',4);oval(275,150,47,12,'#f7e7bd')}}
 else if(k==='oasis'){poly([[0,115],[83,67],[168,117],[255,58],[400,121],[400,220],[0,220]],'#ceaa65');poly([[0,145],[134,117],[244,143],[400,103],[400,220],[0,220]],'#ebc78b');oval(197,185,114,25,'#4c9fa5');palm(67,197,100);palm(312,187,90);palm(350,180,80)}
 else if(k==='nile'){poly([[0,102],[83,87],[153,117],[244,82],[400,96],[400,220],[0,220]],'#adbc89');rect(0,127,400,93,'#469fac');waves(167,'#bce5e2');poly([[77,150],[323,150],[285,177],[112,177]],'#183f50');rect(116,113,171,36,'#fff5dd');rect(146,90,113,24,'#faf1d5');for(let i=0;i<6;i++)rect(131+i*25,123,16,14,'#497e91');rect(187,83,9,7,'#30565a')}
 else if(k==='temple'){poly([[0,130],[110,84],[242,118],[400,90],[400,220],[0,220]],'#d5bb80');rect(0,178,400,42,'#ddbd82');rect(63,75,274,28,'#b28a58');rect(55,169,290,16,'#b28a58');for(let i=0;i<5;i++){rect(78+i*52,102,32,68,'#cfab73');rect(76+i*52,102,36,9,'#b28a58');rect(77+i*52,161,34,9,'#b28a58')}poly([[50,76],[199,43],[350,76]],'#a57f55')}
 else if(k==='nubia'){rect(0,130,400,90,'#e7c78f');rect(0,178,400,42,'#4ca8b5');house(35,99,.8,true);house(140,76,1.05,true);house(278,110,.8,true);waves(184,'#d5edef')}
 else{poly([[0,126],[80,79],[175,129],[263,56],[400,130],[400,220],[0,220]],'#729c86');poly([[0,150],[125,104],[250,154],[400,107],[400,220],[0,220]],'#aac097');line([[20,213],[150,169],[267,171],[390,125]],'#f5e2a2',15)}
 ctx.restore();
}

const travelPage=location.pathname.endsWith('/services/travel.html');
const artBase='assets/img/dest206/';
const art=Object.freeze({"khan":{"src":"assets/img/inside-trip-imgs/khan-1.jpg","label":"صورة توضيحية لنشاط مائي","kind":"sea"},"port":{"src":"assets/img/inside-trip-imgs/port-said.jpg","label":"صورة من وجهة بورسعيد","kind":"sea"},"villa":{"src":"assets/img/inside-trip-imgs/villa.jpg","label":"صورة توضيحية لنوع الإقامة","kind":"villa"},"oasis":{"src":"assets/img/dest207/siwa-384.webp","wide":"assets/img/dest207/siwa-768.webp","label":"صورة للوجهة: بحيرات الملح في سيوة","kind":"oasis","credit":"Marsupium · CC BY 4.0","source":"Siwa_salt_pools_18.jpg","license":"CC BY 4.0"},"temple":{"src":"assets/img/dest207/luxor-384.webp","wide":"assets/img/dest207/luxor-768.webp","label":"صورة للوجهة: معبد الكرنك في الأقصر","kind":"temple","credit":"Vyacheslav Argenberg · CC BY 4.0","source":"Luxor,_Egypt,_Karnak,_Great_Hypostyle_Hall,_Columns.jpg","license":"CC BY 4.0"},"nile":{"src":"assets/img/dest207/aswan-384.webp","wide":"assets/img/dest207/aswan-768.webp","label":"صورة للوجهة: نهر النيل في أسوان","kind":"nile","credit":"Vyacheslav Argenberg · CC BY 4.0","source":"Panoramic_view_of_Aswan,_Egypt.jpg","license":"CC BY 4.0"},"nubia":{"src":"assets/img/dest207/aswan-384.webp","wide":"assets/img/dest207/aswan-768.webp","label":"صورة للوجهة: نهر النيل في أسوان","kind":"nubia","credit":"Vyacheslav Argenberg · CC BY 4.0","source":"Panoramic_view_of_Aswan,_Egypt.jpg","license":"CC BY 4.0"},"alex":{"src":"assets/img/dest207/alexandria-384.webp","wide":"assets/img/dest207/alexandria-768.webp","label":"صورة للوجهة: كورنيش الإسكندرية","kind":"sea","credit":"Lanternix · Public domain","source":"CornicheAlexandria.jpg","license":"Public domain"},"sharm":{"src":"assets/img/dest207/sharm-384.webp","wide":"assets/img/dest207/sharm-768.webp","label":"صورة للوجهة: ساحل شرم الشيخ","kind":"sea","credit":"Serhio Magpie · CC BY 4.0","source":"Gold_Beach_in_Sharm_el-Sheikh.jpg","license":"CC BY 4.0"},"hurghada":{"src":"assets/img/dest207/giftun-384.webp","wide":"assets/img/dest207/giftun-768.webp","label":"صورة للوجهة: جزيرة جفتون قرب الغردقة","kind":"sea","credit":"Vojtasekd · CC BY 4.0","source":"Giftun,_Eden_Island.jpg","license":"CC BY 4.0"},"yacht":{"src":"assets/img/dest206/yacht-384.webp","wide":"assets/img/dest206/yacht-768.webp","label":"صورة توضيحية لرحلات اليخت","kind":"sea"},"coast":{"src":"../hero31/coast-205-384.webp","wide":"../hero31/coast-205-768.webp","label":"صورة من ساحل مطروح","kind":"sea"}});
function spec(destination,property=''){
 const d=String(destination||'');if(/اليخت|يخت/.test(d))return art.yacht;if(/خان خديجة/.test(d))return art.khan;if(/بورسعيد/.test(d))return art.port;if(/فلل|فيلا/.test(d))return art.villa;
 if(/شرم/.test(d))return art.sharm;if(/الغردقة/.test(d))return art.hurghada;
 if(/مطروح|الساحل|شاطئ|البحر/.test(d))return art.coast;
 if(/الإسكندرية|اسكندرية|أليكس|اليكس/.test(d))return art.alex;
 const k=kind(d,property);return ['oasis','temple','nile','nubia'].includes(k)?art[k]:{kind:k,label:'لا توجد صورة مؤكدة للوجهة'};
}
const disclosure='ليست صورة مكان الإقامة أو الحجز.';
function canvasFallback(k){if(travelPage){const c=document.createElement('div');c.className='dxPhotoMissing207';c.setAttribute('role','img');c.setAttribute('aria-label','صورة الوجهة غير متاحة');c.textContent='صورة الوجهة غير متاحة';return c}const c=document.createElement('canvas');c.width=400;c.height=220;c.setAttribute('role','img');c.setAttribute('aria-label','رسم توضيحي لنوع الرحلة');const ctx=c.getContext('2d');if(ctx)paint(ctx,k,0,0,c.width,c.height);return c}
function imageNode(a){const img=document.createElement('img');img.src=a.src;img.alt=a.label+' — '+disclosure;img.loading='lazy';img.decoding='async';img.width=800;img.height=480;if(a.wide){img.srcset=a.src+' 384w, '+a.wide+' 768w';img.sizes='(max-width: 600px) 90vw, (max-width: 900px) 70vw, 45vw'}return img}
function figure(destination,property){const el=document.createElement('figure');el.className='dxVisual190';const a=travelPage?spec(destination,property):{kind:kind(destination,property),label:'رسم توضيحي لنوع الرحلة'};
 const label=document.createElement('figcaption');label.textContent=a.label+' · '+disclosure;if(a.credit){const cr=document.createElement('a');cr.href='#dx-photo-credits';cr.textContent=' · مصدر الصورة';label.append(cr)}
 if(a.src){const img=imageNode(a);img.addEventListener('error',()=>{img.replaceWith(canvasFallback(a.kind));label.textContent='صورة الوجهة غير متاحة'},{once:true});el.append(img,label)}else el.append(canvasFallback(a.kind),label);return el
}
const pending=new Map();
async function load(destination,property){const a=spec(destination,property);if(!a.src)return {kind:a.kind,label:a.label,img:null};const src=a.wide||a.src;if(!pending.has(src)){pending.set(src,new Promise(ok=>{const img=new Image();let done=false;const finish=v=>{if(done)return;done=true;clearTimeout(timer);ok(v)};const timer=setTimeout(()=>finish(null),2200);img.onload=()=>finish(img.naturalWidth?img:null);img.onerror=()=>finish(null);img.src=src}).then(v=>{if(!v)pending.delete(src);return v}))}let img=null;try{img=await pending.get(src)}catch(_){}return img?{kind:a.kind,label:a.label,credit:a.credit,img}:{kind:a.kind,label:'صورة الوجهة غير متاحة',img:null}}
function draw(ctx,a,x,y,w,h){if(a?.img?.naturalWidth){const im=a.img,ratio=Math.min(w/im.naturalWidth,h/im.naturalHeight),iw=Math.round(im.naturalWidth*ratio),ih=Math.round(im.naturalHeight*ratio);const c=document.createElement('canvas');c.width=iw;c.height=ih;const g=c.getContext('2d');g.drawImage(im,0,0,iw,ih);g.globalCompositeOperation='destination-in';let mask=g.createLinearGradient(0,0,iw,0);mask.addColorStop(0,'transparent');mask.addColorStop(.07,'#000');mask.addColorStop(.93,'#000');mask.addColorStop(1,'transparent');g.fillStyle=mask;g.fillRect(0,0,iw,ih);mask=g.createLinearGradient(0,0,0,ih);mask.addColorStop(0,'transparent');mask.addColorStop(.08,'#000');mask.addColorStop(.92,'#000');mask.addColorStop(1,'transparent');g.fillStyle=mask;g.fillRect(0,0,iw,ih);ctx.drawImage(c,x+(w-iw)/2,y+(h-ih)/2);return a.label}if(travelPage){ctx.save();ctx.fillStyle='#eee8dc';ctx.fillRect(x,y,w,h);ctx.restore();return 'صورة الوجهة غير متاحة'}paint(ctx,a?.kind||'travel',x,y,w,h);return 'رسم توضيحي لنوع الرحلة'}
function labelExisting(host,img,a){if(!host||!img)return;if(!a.src){img.replaceWith(canvasFallback(a.kind));return;}
 const label=document.createElement('small');label.className='dxArchivePhoto206';label.textContent=a.label+' · '+disclosure;
 // Only replace with the explicitly allowlisted destination visual. Original linked route/date remain.
 img.alt=a.label+' — '+disclosure;img.loading='lazy';img.decoding='async';img.src=a.src;if(a.wide){img.srcset=a.src+' 384w, '+a.wide+' 768w';img.sizes='(max-width:560px) 46vw, (max-width:850px) 30vw, 25vw'}
 img.addEventListener('error',()=>{const fallback=canvasFallback(a.kind);fallback.className=img.className;img.replaceWith(fallback);label.textContent='صورة الوجهة غير متاحة'},{once:true});
 host.after(label);
}
if(travelPage){
  const slides=Array.from(document.querySelectorAll('[data-dx-slide]')),play=document.querySelector('[data-dx-slide-play]'),next=document.querySelector('[data-dx-slide-next]'),prev=document.querySelector('[data-dx-slide-prev]'),pref=matchMedia('(prefers-reduced-motion: reduce)');let ix=0,timer=0,on=!pref.matches;function slideBy(step){if(!slides.length)return;ix=(ix+step+slides.length)%slides.length;slides.forEach((el,n)=>el.hidden=n!==ix)}function update(){clearInterval(timer);if(on&&!document.hidden&&!pref.matches&&slides.length>1)timer=setInterval(()=>{if(!document.querySelector('.dxStoryDialog222[open]'))slideBy(1)},6500);if(play){play.textContent=on&&!pref.matches?'إيقاف':'تشغيل';play.setAttribute('aria-label',on&&!pref.matches?'إيقاف حركة الصور':'تشغيل حركة الصور');play.disabled=pref.matches}}if(play)play.addEventListener('click',()=>{on=!on;update()});if(next)next.addEventListener('click',()=>{slideBy(1);update()});if(prev)prev.addEventListener('click',()=>{slideBy(-1);update()});pref.addEventListener?.('change',update);document.addEventListener('visibilitychange',update);update();
  for(const c of document.querySelectorAll('[data-dx-card]'))if(!c.querySelector('.dxVisual190'))c.prepend(figure(c.dataset.destination,c.querySelector('.dx-property')?.textContent||''));
 for(const c of document.querySelectorAll('[data-archive-card]')){const link=c.querySelector('.domPicture37');labelExisting(link,link?.querySelector('img'),spec(c.dataset.destination))}
 for(const card of document.querySelectorAll('.d66destination')){const b=card.querySelector('[data-d66-dest]'),img=b?.querySelector('img');if(b&&img)labelExisting(img,img,spec(b.dataset.d66Dest));}
 for(const c of document.querySelectorAll('[data-dx-destination206]'))if(!c.querySelector('.dxVisual190')){const host=c.querySelector('.d66destIntro206');if(host)host.prepend(figure(c.dataset.dxDestination206,''))}
}
window.SafirDomesticVisual190=Object.freeze({kind,paint,figure,caption,spec,load,draw});
for(const e of document.querySelectorAll('[data-dx-visual190]'))e.prepend(figure(e.dataset.dxVisual190,''));
})();

