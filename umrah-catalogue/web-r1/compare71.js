/* R71: explicit, local-only comparison share preview. No network uploads or private UI capture. */
(()=>{
'use strict';
let modal=null,urls=[],files=[],nativeImages44=[],state=null,sequence=0,focus=null,watch=null,timer=0;
const clean=x=>safePublicText100(String(x??''));
window.compare71Date=function(o){const period=clean(o.period);if(period&&/محرم|صفر|ربيع|جمادى|رجب|شعبان|رمضان|شوال|القعدة|الحجة/.test(period))return period;const start=share69Date(o.start),end=share69Date(o.returnDate||o.end);return start?start+(end?' إلى '+end:''):period};
const native=()=>typeof SAFIR_LIVE42!=='undefined'&&SAFIR_LIVE42;const nativePhoto44=()=>!!window.SafirNativePhoto44?.enabled;
function node(tag,text,cls){const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n}
function btn71(label,action,cls){const b=node('button',label,cls);b.type='button';b.addEventListener('click',action);return b}
function caption(rows,r,url,diffs,fields){
 const n=Number(new URL(url).searchParams.get('adults')),adults=Number.isInteger(n)&&n>=1&&n<=50?n:[4,3,2][r];const lines=['🕋 مقارنة برامج العمرة | سفير الحرمين','✨ التسكين: '+rooms[r]+' · '+rows.length+' برنامج · '+adults+' بالغين',...(adults%[4,3,2][r]?['⚠️ عدد البالغين لا يُكمل غرف التسكين المختار؛ راجع توزيع الغرف والسعر.']:[]),''];
 rows.slice(0,8).forEach((o,i)=>{
  if(diffs){lines.push((i+1)+') '+clean(companyName(o))+' · '+clean(o.title));for(const [label,values] of fields)lines.push(clean(label)+': '+((label==='تنبيه السعر والفندق'?values[i]:clean(values[i]))||'غير معلن'));if(!fields.length)lines.push('لا توجد تفاصيل مختلفة بين القيم المعلنة.');lines.push('');return}
  const period=compare71Date(o),date=period+(o.days&&!/\d+\s*(?:يوم|أيام|ليال)/.test(period)?' | '+o.days+' يوم':'');
  lines.push((i+1)+') '+clean(companyName(o)), '📅 '+(date||'الموعد غير معلن'),'🏨 مكة: '+(clean(o.hotel)||'غير معلن')+' | المدينة: '+(clean(o.madina)||'غير معلن'),'✈️ '+(clean(o.airport)||'المطار غير معلن')+(o.flight?' · '+clean(o.flight):''),'💰 '+(o.prices?.[r]>0?roomPriceLabel114(r)+': '+priceDisplay106(o,r):'السعر غير معلن'));
  if(DurationPrice119.currency(o)==='EGP'&&Number.isFinite(o.prices?.[r])&&o.prices[r]>0)lines.push('إجمالي أسعار البالغين المعلنة: '+fmt(o.prices[r]*adults));
  if(priceCaution95(o))lines.push('⚠️ '+priceCaution95(o));
  if(o.installments===true)lines.push('💳 تقسيط معلن'+(o.plan?' · '+clean(o.plan):''));
  lines.push('');
 });
 if(rows.length>8)lines.push('وباقي '+(rows.length-8)+' برنامج في صورة الجدول والرابط.','');
 lines.push('الأسعار المعلنة والتوفر حسب وقت الحجز. اختلاف المدة والخدمات يؤثر على المقارنة.','','📲 افتح نفس المقارنة'+(diffs?' (الاختلافات فقط)':'')+':',url);
 return lines.join('\n')
}
function valid(){if(!state||window.safirRevisionPending50?.())return false;try{if(state.selection&&state.selection()!==state.selectionKey)return false;const current=new Map(data().map(o=>[o.id,o]));return state.rows.every(o=>{const now=current.get(o.id);return now&&snapshot115(now)===state.snapshots.get(o.id)})}catch(_){return false}}
function stopWatcher(){watch?.disconnect();watch=null;clearInterval(timer);timer=0}
function invalidatePreview(){if(!modal||!state)return;sequence++;stopWatcher();urls.forEach(x=>URL.revokeObjectURL(x));urls=[];files=[];nativeImages44=[];state=null;modal.querySelector('.compare71Images')?.replaceChildren();const ta=modal.querySelector('textarea');if(ta){ta.value='';ta.closest('details')?.remove()}modal.querySelectorAll('.compare71Actions button').forEach(b=>b.disabled=true);modal.querySelector('.compare71Status').textContent='المقارنة اتغيرت أو برنامج لم يعد متاحًا. اقفلها وافتح المقارنة الحالية من جديد.';}
function currentPreview(){if(valid())return true;invalidatePreview();return false}
function watchPreview(){const page=document.getElementById('page');if(page){watch=new MutationObserver(()=>{if(state&&!valid())invalidatePreview()});watch.observe(page,{childList:true,subtree:false})}timer=setInterval(()=>{if(state&&!valid())invalidatePreview()},1000)}
function close(){if(!modal)return false;sequence++;stopWatcher();urls.forEach(x=>URL.revokeObjectURL(x));urls=[];files=[];nativeImages44=[];state=null;const d=modal;modal=null;try{if(d.open)d.close()}catch(_){}d.remove();focus?.focus?.({preventScroll:true});focus=null;return true}
window.closeCompare71=close;
function wrap(ctx,value,width,trusted=false){
 const x=(trusted?String(value??''):clean(value))||'غير معلن',words=x.split(/\s+/),out=[];let line='';
 const put=w=>{const next=line?line+' '+w:w;if(ctx.measureText(next).width<=width){line=next;return}if(line){out.push(line);line=''}if(ctx.measureText(w).width<=width){line=w;return}let part='';for(const c of Array.from(w)){if(part&&ctx.measureText(part+c).width>width){out.push(part);part=''}part+=c}line=part};
 words.forEach(put);if(line)out.push(line);return out.length?out:['غير معلن']
}
async function image(rows,table,r,i,total){
 await document.fonts.ready;
 const n=rows.length,W=260+n*440,pad=22,labelW=240,cellW=440;
 const c=document.createElement('canvas');c.width=W;c.height=900;const g=c.getContext('2d');if(!g)throw Error('canvas');
 const font=(size,b=false)=>(b?'700 ':'400 ')+size+'px Shamel, Arial, sans-serif';
 const blocks=[['التفاصيل',rows.map(o=>clean(companyName(o))+' | '+clean(o.title))],...table];
 const layouts=blocks.map(([label,values],k)=>{
  g.font=font(k===0?30:27,k===0||label===roomPriceLabel114(r));let lines=values.map(v=>wrap(g,v,cellW-pad*2,label==='تنبيه السعر والفندق'));g.font=font(26,true);let labels=wrap(g,label,labelW-pad*2);
  let h=Math.max(k===0?104:74,Math.max(labels.length,...lines.map(a=>a.length))*40+pad*2);return {label,labels,lines,h}
 });
 const H=158+layouts.reduce((a,x)=>a+x.h,0)+108;if(H>4500||W*H>13e6)throw Error('large image');
 c.height=H;g.fillStyle='#fffdf8';g.fillRect(0,0,W,H);g.direction='rtl';g.textAlign='right';g.textBaseline='top';
 g.fillStyle='#292f33';g.fillRect(0,0,W,140);g.fillStyle='#f2dfad';g.font=font(38,true);g.fillText('سفير الحرمين | مقارنة برامج العمرة',W-28,25);
 g.fillStyle='#fff';g.font=font(25);g.fillText('التسكين: '+rooms[r]+' | '+(i+1)+' / '+total,W-28,83);
 let y=158;
 for(let k=0;k<layouts.length;k++){
  const l=layouts[k],price=l.label===roomPriceLabel114(r);
  g.fillStyle=k===0?'#e7d5aa':price?'#f7e8c6':k%2?'#faf5e8':'#fff';g.fillRect(0,y,W,l.h);
  g.strokeStyle='#d4bd87';g.lineWidth=1;g.strokeRect(0,y,W,l.h);
  g.font=font(26,true);g.fillStyle='#3c3020';l.labels.forEach((line,j)=>g.fillText(line,W-pad,y+pad+j*40));
  g.font=font(k===0?30:27,k===0||price);g.fillStyle=price?'#8a5712':'#292f33';
  for(let x=0;x<n;x++){const right=W-labelW-x*cellW;g.strokeStyle='#d4bd87';g.beginPath();g.moveTo(right,y);g.lineTo(right,y+l.h);g.stroke();l.lines[x].forEach((line,j)=>g.fillText(line,right-pad,y+pad+j*40))}
  y+=l.h
 }
 g.font=font(24);g.fillStyle='#3c3020';g.fillText('الأسعار المعلنة والتوفر حسب وقت الحجز. اختلاف المدة والخدمات مهم.',W-28,y+22);
 return await new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(Error('encode')),'image/jpeg',0.92))
}
async function prepare(rows,fields,r){
 const token=++sequence,display=modal.querySelector('.compare71Images'),status=modal.querySelector('.compare71Status'),share=modal.querySelector('[data-compare-file71]');
 try{
  const batches=[];for(let i=0;i<rows.length;i+=3)batches.push(rows.slice(i,i+3));
  for(let k=0;k<batches.length;k++){
   const part=batches[k],offset=k*3,cols=fields.map(([label,v])=>[label,v.slice(offset,offset+part.length)]);
   const blob=await image(part,cols,r,k,batches.length);if(token!==sequence||!modal||!currentPreview())return;
   const u=URL.createObjectURL(blob);urls.push(u);if(nativePhoto44()&&batches.length<=3){try{const encoded=await window.SafirNativePhoto44.encode(blob);if(token!==sequence||!modal||!currentPreview())return;nativeImages44.push(encoded)}catch(_){nativeImages44=[]}}
   if(!native()&&typeof File==='function')files.push(new File([blob],'مقارنة-العمرة-'+(k+1)+'.jpg',{type:'image/jpeg'}));
   const fig=node('figure'),pan=node('div',null,'compare71Pan');const img=node('img');img.src=u;img.alt='صورة جدول المقارنة '+(k+1)+' من '+batches.length;pan.append(img);fig.append(pan,btn71('تكبير الصورة',e=>{const big=pan.classList.toggle('compare71Zoom');e.currentTarget.textContent=big?'تصغير الصورة':'تكبير الصورة';},'minor'));
   const cap=node('figcaption','الصورة '+(k+1)+' من '+batches.length);fig.append(cap);
   if(!native()){const a=node('a','حفظ الصورة','compare71Save');a.href=u;a.download='مقارنة-العمرة-'+(k+1)+'.jpg';a.addEventListener('click',e=>{if(!currentPreview())e.preventDefault()});fig.append(a)}
   display.append(fig);
  }
  if(token!==sequence||!modal||!currentPreview())return;
  const can=nativePhoto44()?nativeImages44.length===batches.length&&nativeImages44.reduce((n,x)=>n+x.length,0)<=1200000:!native()&&files.length===batches.length&&navigator.share&&typeof navigator.canShare==='function'&&navigator.canShare({files});
  if(can){share.hidden=false;share.disabled=false;status.textContent='الصورة جاهزة. اختار المشاركة أو حفظ الصورة.'}
  else status.textContent=native()?'الصورة جاهزة للعرض. التطبيق الحالي يشارك النص والرابط فقط. افتح الرابط في Chrome أو خذ لقطة للصورة.':'الصورة جاهزة للحفظ؛ مشاركة الملفات غير متاحة على هذا المتصفح. احفظ الصورة ثم شارك النص والرابط.'
 }catch(e){if(token===sequence&&modal)status.textContent='تعذر تجهيز الصورة هنا؛ مشاركة النص والرابط ما زالت متاحة.'}
}
window.compare71Open=function(rows,r,url,diffs,fields,selection=null){
 if(window.safirRevisionPending50?.())return notice('فيه تحديث جديد. راجع السعر الحالي بعد تحديث الصفحة قبل المتابعة.');
 if(rows.length<2||rows.length>50||!url)return notice('اختار برنامجين على الأقل للمقارنة');
 close();focus=document.activeElement;state={rows,r,url,diffs,selection,selectionKey:selection?selection():null,text:caption(rows,r,url,diffs,fields),snapshots:new Map(rows.map(o=>[o.id,snapshot115(o)]))};
 const d=node('dialog',null,'compare71Dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','مشاركة وصورة المقارنة');modal=d;
 const top=node('div',null,'compare71Top');top.append(node('h2','شارك المقارنة'),btn71('إغلاق ×',close,'minor'));d.append(top);
 d.append(node('p','نفس البرامج ونفس نوع التسكين. راجع الصورة والنص قبل المشاركة.','sub'));
 const status=node('p','جاري تجهيز صورة الجدول…','compare71Status');status.setAttribute('aria-live','polite');
 const actions=node('div',null,'compare71Actions');
 const share=btn71('شارك الصورة والنص والرابط',async()=>{if(!currentPreview())return notice('المقارنة اتغيرت. اقفل وافتحها من جديد.');try{if(nativePhoto44()){const reviewed=state,selection=sequence;if(window.SafirNativePhoto44.launch([...nativeImages44],reviewed.text,()=>state===reviewed&&sequence===selection&&currentPreview()))return;return notice('الصورة مش جاهزة أو المقارنة اتغيرت؛ جرّب مشاركة النص والرابط.')}if(!navigator.canShare?.({files}))return notice('الجهاز لا يدعم مشاركة الصورة. احفظها وشارك النص.');await navigator.share({title:'مقارنة برامج العمرة',text:state.text,files:[...files]})}catch(e){if(e.name!=='AbortError')notice('مشاركة الصورة لم تكتمل؛ احفظ الصورة أو شارك النص.')}},'primary');share.dataset.compareFile71='1';share.hidden=true;share.disabled=true;
 actions.append(share,btn71('شارك النص والرابط',()=>{if(!currentPreview())return notice('المقارنة اتغيرت. افتحها من جديد.');Device.share(state.text)},'primary'),btn71('نسخ النص',async()=>{if(!currentPreview())return notice('المقارنة اتغيرت. افتحها من جديد.');const review=state,ticket=sequence;const still=()=>modal===d&&state===review&&sequence===ticket&&currentPreview();try{await navigator.clipboard.writeText(review.text);if(still())notice('تم نسخ النص')}catch(_){if(!still())return;const ta=d.querySelector('textarea');if(!ta||!ta.isConnected)return;const preview=ta.closest('details');if(preview)preview.open=true;ta.focus();ta.select();notice('حدد النص وانسخه يدويًا.')}},'minor'));
 d.append(actions,status,node('div',null,'compare71Images'));const preview=node('details');preview.open=false;preview.append(node('summary','معاينة النص والرابط'));const ta=node('textarea');ta.readOnly=true;ta.value=state.text;ta.rows=12;ta.setAttribute('aria-label','نص المشاركة');preview.append(ta);d.append(preview);
 d.addEventListener('cancel',e=>{e.preventDefault();close()});d.addEventListener('close',close,{once:true});d.addEventListener('click',e=>{if(e.target===d)close()});document.body.append(d);d.showModal();watchPreview();prepare(rows,fields,r)
};
})();
