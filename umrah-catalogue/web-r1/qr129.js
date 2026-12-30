/* Offline QR drawing for Safir's public programme links. Encoder: qrcode-generator v1.4.4 (MIT). */
(function(){'use strict';
 const ROOT='/umrah-catalogue/web-r1/',ORIGIN='https://safiralharamain.com',fields=new Set(['trip','room','adults','quote','children','ca','cb','infants','ia','pay','fifth']);
 function validate(value){if(typeof value!=='string'||value.length<30||value.length>2000)return null;try{const u=new URL(value);if(u.origin!==ORIGIN||u.protocol!=='https:'||u.hash||u.username||u.password||!/^https:\/\/safiralharamain\.com\//.test(value))return null;
 const short=/^\/p\/(SF-[0-9ABCDEFGHJKMNPQRSTVWXYZ]{10})\/$/.exec(u.pathname);if(short)return !u.search&&window.SafirTripPreview204?.hasRef(short[1])===true&&u.href===value?value:null;
 const staticTrip=new RegExp('^'+ROOT+'trip/([A-Za-z0-9_-]{1,120})/$').exec(u.pathname),id=staticTrip?.[1]||u.pathname===ROOT&&u.searchParams.get('trip');if(!id||!/^[A-Za-z0-9_-]{1,120}$/.test(id))return null;
 const seen=new Set();for(const [k,v] of u.searchParams){if(window.SafirAttribution130?.keys.includes(k)){if(seen.has(k)||window.SafirAttribution130.field(k,v)!==v)return null;seen.add(k);continue}if(!fields.has(k)||seen.has(k)||!v||!/^[-,A-Za-z0-9_]+$/.test(v)||v.length>300)return null;seen.add(k);if(staticTrip&&k==='trip')return null;
 if(k==='fifth'&&(v!=='1'||u.searchParams.get('room')!=='0'||u.searchParams.get('adults')!=='5')||k==='room'&&!/^[0-2]$/.test(v)||['adults','children','infants','quote'].includes(k)&&!/^\d{1,10}$/.test(v)||k==='pay'&&!/^(cash|installment|ask)$/.test(v)||['ca','ia'].includes(k)&&!/^([0-9]{1,2}|x)(,([0-9]{1,2}|x))*$/.test(v)||k==='cb'&&!/^(no|yes|x)(,(no|yes|x))*$/.test(v))return null;}
 return u.href===value?value:null;
 }catch(_){return null}}
 // The encoder is fixed, first-party, and only needed while rendering a QR share.
 let pending=null;
 function ready(){
  if(typeof qrcode==='function')return Promise.resolve(true);
  if(pending)return pending;
  const task=new Promise((resolve,reject)=>{
   const script=document.createElement('script');script.src=ROOT+'vendor/qrcode-generator-1.4.4.js?site=r129';script.async=true;let timer,done=false;
   function finish(ok){if(done)return;done=true;clearTimeout(timer);script.onload=script.onerror=null;if(ok&&typeof qrcode==='function')resolve(true);else{script.remove();reject(Error('QR encoder unavailable'))}}
   script.onload=()=>finish(true);script.onerror=()=>finish(false);timer=setTimeout(()=>finish(false),8000);
   try{document.head.append(script)}catch(_){finish(false)}
  });
  pending=task;task.then(()=>{if(pending===task)pending=null},()=>{if(pending===task)pending=null});return task;
 }
 function draw(ctx,value,x,y,target){const url=validate(value);if(!url||typeof qrcode!=='function'||!ctx)throw Error('QR link');const qr=qrcode(0,'M');qr.addData(url,'Byte');qr.make();const n=qr.getModuleCount(),quiet=4,module=Math.floor(target/(n+quiet*2)),size=module*(n+quiet*2);if(module<4)throw Error('QR size');const left=Math.round(x+(target-size)/2),top=Math.round(y+(target-size)/2);ctx.save();ctx.fillStyle='#fff';ctx.fillRect(left,top,size,size);ctx.fillStyle='#111';for(let row=0;row<n;row++)for(let col=0;col<n;col++)if(qr.isDark(row,col))ctx.fillRect(left+(col+quiet)*module,top+(row+quiet)*module,module,module);ctx.restore();return {size,module,n,left,top,url};}
 window.SafirQR129=Object.freeze({validate,draw,ready});
})();
