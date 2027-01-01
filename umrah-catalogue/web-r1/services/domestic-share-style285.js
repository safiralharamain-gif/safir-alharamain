/* One Umrah-shaped brand grid for domestic sharing. Prefer the exact released
 * JPEG for an unchanged approved offer/room; fallback renders current data
 * with the same original logo, owner portrait, Shamel, and no zoom. */
(()=>{'use strict';
const ROOT='/umrah-catalogue/web-r1/',BG='#f7f3ea',INK='#202b2b',GOLD='#795b2c';
const loadAsset=async url=>{const i=new Image;i.src=url;await i.decode();return i};
let fonts;
function ready(){return fonts||(fonts=Promise.all([document.fonts.load('400 28px Shamel'),document.fonts.load('700 32px Shamel')]).then(x=>{if(x.some(a=>!a.length)||!document.fonts.check('700 32px Shamel'))throw Error('Shamel unavailable')}).catch(e=>{fonts=null;throw e}))}
function currentArt(r,t,approved){const item=window.SafirDomesticShare283?.[r.id];return item&&JSON.stringify(item.record)===JSON.stringify(r)&&item.approved===approved&&item.images?.[t]||''}
async function exact(r,t,approved,c){
 const url=currentArt(r,t,approved);if(!/^\/umrah-catalogue\/web-r1\/media\/og\/domestic-[a-z0-9-]+\.jpg$/.test(url))return null;
 try{const res=await fetch(url,{credentials:'same-origin',redirect:'error'});if(!res.ok||!/^image\/jpeg(?:;|$)/i.test(res.headers.get('content-type')||''))return null;const blob=await res.blob();if(blob.size<=0||blob.size>1000000)return null;
 let im;try{im=await createImageBitmap(blob)}catch(_){const address=await new Promise((ok,fail)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=fail;reader.readAsDataURL(blob)});im=await loadAsset(address)}try{if((im.naturalWidth||im.width)!==1200||(im.naturalHeight||im.height)!==630)return null;c.width=1200;c.height=630;c.getContext('2d').drawImage(im,0,0);return blob}finally{im.close?.()}
 }catch(_){return null}
}
function date(s){const [year,month,day]=String(s).split('-'),months=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];return (Number(day)+' '+(months[Number(month)-1]||'')+' '+year).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[+d])}
function round(ctx,x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke()}}
async function draw(c,r,t,price,approved,source,portrait){
 await ready();const logo=await loadAsset(ROOT+'logowide.png');c.width=1200;c.height=630;const x=c.getContext('2d');x.fillStyle=BG;x.fillRect(0,0,1200,630);round(x,10,10,1180,610,32,null,'#c8ab72');
 const fit=(v,px,py,w,n,color=INK,weight=700,align='right')=>{x.direction='rtl';x.textAlign=align;x.textBaseline='top';x.fillStyle=color;for(;n>15;n-=1){x.font=weight+' '+n+'px Shamel';if(x.measureText(String(v)).width<=w)break};x.fillText(String(v),px,py,w);return Math.min(w,x.measureText(String(v)).width)};
 const visual=window.SafirDomesticVisual190;
 if(source?.img&&visual?.draw)visual.draw(x,source,18,22,630,464);else if(visual?.paint)visual.paint(x,visual.kind(r.destination,r.property),38,50,590,403);
 x.drawImage(logo,0,0,455,458,1000,13,66,66);x.drawImage(logo,530,0,570,245,1069,15,84,36);fit('الرحلات',1160,48,90,23,'#bd9447');x.fillStyle='#c8ab72';x.fillRect(670,86,490,3);
 if(approved){round(x,20,40,365,48,12,'#287A50');fit('بالضوابط الإسلامية',360,44,320,30,'#fff')}
 fit(r.title,1160,104,495,42);fit(date(r.departureDate),1160,168,495,31,GOLD);
 fit((r.departureDate!==r.start?'مدة الإقامة: ':'')+r.days+' أيام / '+r.nights+' ليالي',1160,216,495,27);
 fit('مكان الإقامة',1160,261,495,20,GOLD,400);fit(r.property,1160,290,495,31);
 fit('الانطلاق',1160,343,495,20,GOLD,400);fit(r.origin,1160,373,495,29);
 const mark=window.SafirDomesticCompanyLogo287?.[String(r.registeredLicense)];let stamp=null;
 if(mark?.company===r.companyName&&/^firm[0-9]+\.png$/.test(mark.logo||''))try{stamp=await loadAsset(ROOT+mark.logo)}catch(_){}
 const width=fit(r.companyName,1160,419,stamp?375:495,25,GOLD);
 if(stamp){const k=Math.min(100/stamp.naturalWidth,38/stamp.naturalHeight,1),w=stamp.naturalWidth*k,h=stamp.naturalHeight*k;x.drawImage(stamp,1160-width-10-w,414+(38-h)/2,w,h)}
 fit(r.priceBasisConflict?'القطار: أساس متعارض 2,900 أو 4,200 ج':r.priceBasis?'النقل متغير حسب تذكرة القطار':'التوافر عند الاستفسار',1160,471,495,22,GOLD);
 round(x,660,525,505,85,20,INK);const room=t==='single'?'فردي':t==='double'?'ثنائي':r.roomPricesEGP.triple_family?'ثلاثي/عائلي':'ثلاثي';
 fit('سعر الفرد المعلن - '+room,912,526,475,20,'#F4E7CF',700,'center');fit(new Intl.NumberFormat('en-US').format(price)+' ج',912,550,475,36,'#fff',700,'center');
 fit(source?.img?'صورة للوجهة، مش مكان الإقامة':'رسم توضيحي، مش مكان الإقامة',646,466,630,18,GOLD);
 if(source?.credit){x.direction='ltr';x.textAlign='right';x.font='15px Arial';x.fillStyle=INK;x.fillText(source.credit+' - resized/soft edge',646,493,600)}
 x.save();x.beginPath();x.arc(77,555,55,0,Math.PI*2);x.fillStyle='#c2a46c';x.fill();x.beginPath();x.arc(77,555,50,0,Math.PI*2);x.clip();const k=Math.min(100/portrait.naturalWidth,100/portrait.naturalHeight);x.drawImage(portrait,27+(100-portrait.naturalWidth*k)/2,505+(100-portrait.naturalHeight*k)/2,portrait.naturalWidth*k,portrait.naturalHeight*k);x.restore();
 x.direction='ltr';x.textAlign='left';x.textBaseline='top';x.font='700 25px Shamel';x.fillStyle=GOLD;x.fillText('01150337383',148,553);fit('باقي التفاصيل على سفير',646,553,310,18,GOLD);fit('رحلة تليق بمقامك',646,579,310,21);
}
window.SafirDomesticShareStyle285=Object.freeze({ready,exact,draw});
})();
