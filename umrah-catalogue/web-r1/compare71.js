/* R71: explicit, local-only comparison share preview. No network uploads or private UI capture. */
(()=>{
'use strict';
let modal=null,urls=[],files=[],nativeImages44=[],state=null,sequence=0,focus=null,watch=null,timer=0;
const clean=x=>safePublicText100(String(x??''));
// Date and duration are independent facts. Never treat a period label containing
// duration or a Ramadan range as a different confirmed departure date.
const compareISO166=v=>typeof v==='string'&&/^20\d{2}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v+'T00:00:00Z'))&&new Date(v+'T00:00:00Z').toISOString().slice(0,10)===v?v:'';
function compareDates166(o){
 const d=DurationPrice119.dates(o);return {start:d.start,end:d.end};
}
window.compareDates166=compareDates166;
window.compare71Date=o=>share69Date(compareDates166(o).start)||'';
window.compareReturn166=o=>share69Date(compareDates166(o).end)||'';
window.comparePeriod166=o=>!compareDates166(o).start?clean(durationCopy122(o?.period||'')):'';

const native=()=>typeof SAFIR_LIVE42!=='undefined'&&SAFIR_LIVE42;const nativePhoto44=()=>!!window.SafirNativePhoto44?.enabled;
function node(tag,text,cls){const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n}
function btn71(label,action,cls){const b=node('button',label,cls);b.type='button';b.addEventListener('click',action);return b}
function exportFields203(rows,fields,r){return fields.filter(([label])=>label!=='تنبيه السعر والفندق').map(([label,values])=>[label.replace(/\s*\(الموعد يحتاج تأكيدًا\)/g,''),values.map(v=>publicShareKnown203(clean(v)))]).concat([['أساس السعر المعلن',rows.map(o=>o.prices?.[r]>0?publicSharePriceHint203(o):'')]]).filter(([,v])=>v.some(Boolean))}
function caption(rows,r,url,diffs,fields,compact=false){
 const n=Number(new URL(url).searchParams.get('adults')),adults=Number.isInteger(n)&&n>=1&&n<=50?n:[4,3,2][r];const lines=['🕋 مقارنة برامج العمرة | سفير الحرمين','✨ التسكين: '+roomPriceLabel114(r).replace('سعر الفرد في ','')+' · '+programsLabel122(rows.length)+' · '+adultsLabel122(adults),trip72Occupancy114({r,a:adults}),''];
 rows.slice(0,8).forEach((o,i)=>{
  if(diffs||compact){lines.push((i+1)+') '+clean(companyName(o))+' · '+clean(window.SafirMarketingName338?.label(o,durationCopy122(o.title))||durationCopy122(o.title)));for(const [label,values] of fields)if(label!=='تنبيه السعر والفندق'&&label!=='التسكين وعدد البالغين'){const v=publicShareKnown203(clean(values[i]));if(v)lines.push(clean(label)+': '+v)};if(!fields.length)lines.push('لا توجد تفاصيل مختلفة بين القيم المعلنة.');lines.push('');return}
  const date=compare71Date(o),end=compareReturn166(o),days=DurationPrice119.duration(o),period=comparePeriod166(o);
  lines.push((i+1)+') '+[publicShareKnown203(companyName(o)),clean(window.SafirMarketingName338?.label(o,durationCopy122(o.title))||durationCopy122(o.title))].filter(Boolean).join(' · '));if(date)lines.push('موعد السفر: '+date);if(end)lines.push('موعد العودة: '+end);if(days)lines.push('مدة الرحلة: '+daysLabel122(days));
  if(publicShareKnown203(period))lines.push('الفترة المعلنة: '+period);
  const hotels=[publicShareKnown203(o.hotel)?'مكة: '+publicShareKnown203(o.hotel):'',publicShareKnown203(o.madina)?'المدينة: '+publicShareKnown203(o.madina):''].filter(Boolean);if(hotels.length)lines.push(hotels.join(' | '));const air=[publicShareKnown203(o.airport),publicShareKnown203(o.flight)].filter(Boolean);if(air.length)lines.push(air.join(' · '));if(o.prices?.[r]>0)lines.push(roomPriceLabel114(r)+' حسب الإعلان: '+priceDisplay106(o,r));
  if(validRoom139(r,adults)&&DurationPrice119.currency(o)==='EGP'&&Number.isFinite(o.prices?.[r])&&o.prices[r]>0)lines.push('إجمالي أسعار البالغين المعلنة: '+(startPrice95(o)?'يبدأ من ':'')+fmt(o.prices[r]*adults));
  if(o.installments===true)lines.push('تقسيط معلن');
  lines.push('');
 });
 const warnings=new Map();rows.forEach((o,i)=>{const w=o.prices?.[r]>0?publicSharePriceHint203(o):'';if(w){const a=warnings.get(w)||[];a.push(i+1);warnings.set(w,a)}});for(const [w,ids] of warnings)lines.push((ids.length===rows.length?'أساس الأسعار':'البرامج '+ids.join('، '))+': '+w);if(warnings.size)lines.push('');
 if(rows.length>8)lines.push('وباقي '+(rows.length-8)+' برنامج في صورة الجدول والرابط.','');
 lines.push(!validRoom139(r,adults)?'الأسعار للفرد فقط.':'الإجمالي المعلن للبالغين فقط.','التفاصيل الكاملة لكل برنامج في الرابط.', '',(window.SafirBusinessContacts168?.list||[]).map(c=>c.phone).reduce((a,n,i)=>(a+(i===0?'':i===4?'\n':'  |  ')+n),''),'','📲 افتح نفس المقارنة'+(diffs?' (الاختلافات فقط)':'')+':','',url);
 return lines.join('\n')
}
function valid(){if(!state||window.SafirControl81?.fresh()!==true||window.safirRevisionPending50?.())return false;try{if(state.selection&&state.selection()!==state.selectionKey)return false;const current=new Map(data().map(o=>[o.id,o]));return state.rows.every(o=>{const now=current.get(o.id);return now&&snapshot115(now)===state.snapshots.get(o.id)})}catch(_){return false}}
function stopWatcher(){watch?.disconnect();watch=null;clearInterval(timer);timer=0}
function invalidatePreview(){if(!modal||!state)return;sequence++;stopWatcher();urls.forEach(x=>URL.revokeObjectURL(x));urls=[];files=[];nativeImages44=[];state=null;modal.querySelector('.compare71Images')?.replaceChildren();const ta=modal.querySelector('textarea');if(ta){ta.value='';ta.closest('details')?.remove()}modal.querySelectorAll('.compare71Actions button,.compare71Mode128 button').forEach(b=>b.disabled=true);modal.querySelector('.compare71Status').textContent='المقارنة اتغيرت أو برنامج لم يعد متاحًا. اقفلها وافتح المقارنة الحالية من جديد.';}
function currentPreview(){if(valid())return true;invalidatePreview();return false}
function watchPreview(){const page=document.getElementById('page');if(page){watch=new MutationObserver(()=>{if(state&&!valid())invalidatePreview()});watch.observe(page,{childList:true,subtree:false})}timer=setInterval(()=>{if(state&&!valid())invalidatePreview()},1000)}
function close(){if(!modal)return false;sequence++;stopWatcher();urls.forEach(x=>URL.revokeObjectURL(x));urls=[];files=[];nativeImages44=[];state=null;const d=modal;modal=null;try{if(d.open)d.close()}catch(_){}d.remove();focus?.focus?.({preventScroll:true});focus=null;return true}
window.closeCompare71=close;
function balancedWords(ctx,text,max){const units=String(text||'').trim().replace(/(\d[\d,٬.]*)(?=\s+(?:جنيه|ج(?:\s|$)|يومًا|أيام|ليالٍ|ليلة))/g,'$1').split(/\s+/).filter(Boolean),out=[];let line='';for(let i=0;i<units.length;i++){let w=units[i];if(/^\d[\d,٬.]*$/.test(w)&&/^(?:جنيه|ج|يومًا|أيام|ليالٍ|ليلة)$/.test(units[i+1]||''))w+=' '+units[++i];const next=line?line+' '+w:w;if(ctx.measureText(next).width<=max){line=next;continue}if(line){out.push(line);line=''}if(ctx.measureText(w).width<=max){line=w;continue}for(const c of Array.from(w)){if(line&&ctx.measureText(line+c).width>max){out.push(line);line=''}line+=c}}if(line)out.push(line);if(out.length>1&&out.at(-1).split(' ').length===1){const p=out.at(-2).split(' '),last=out.at(-1);const take=/^(?:جنيه|ج|يومًا|أيام|ليالٍ|ليلة)$/.test(p.at(-1))&&/^\d[\d,٬.]*$/.test(p.at(-2)||'')?2:1,tail=p.slice(-take).join(' ');if(p.length>take+1&&ctx.measureText(tail+' '+last).width<=max){out[out.length-2]=p.slice(0,-take).join(' ');out[out.length-1]=tail+' '+last}}return out}
function wrap(ctx,value,width,trusted=false){const x=(trusted?String(value??''):clean(value));return x?balancedWords(ctx,x,width):[]}
function fields128(fields,mode){
 if(mode!=='compact')return fields;
 return fields.filter(([label])=>label===roomPriceLabel114(state.r)||label.startsWith('إجمالي أسعار ')||['التسكين وعدد البالغين','موعد السفر','موعد العودة','مدة الرحلة','الفترة المعلنة (الموعد يحتاج تأكيدًا)','مطار السفر','فندق مكة','فندق المدينة','تنبيه السعر والفندق'].includes(label))
}
async function image(rows,table,r,i,total,mode){
 await document.fonts.ready;const portrait=await safirOwnerPortrait220();
 const n=rows.length,pad=22,labelW=280,cellW=440,W=labelW+n*cellW;
 const c=document.createElement('canvas');c.width=W;c.height=900;const g=c.getContext('2d');if(!g)throw Error('canvas');
 const font=(size,b=false)=>(b?'700 ':'400 ')+size+'px Shamel, Arial, sans-serif';
 const blocks=[['التفاصيل',rows.map(o=>[publicShareKnown203(companyName(o)),clean(window.SafirMarketingName338?.label(o,durationCopy122(o.title))||durationCopy122(o.title))].filter(Boolean).join(' | '))],...exportFields203(rows,table,r)];
 const layouts=blocks.map(([label,values],k)=>{
  g.font=font(k===0?30:27,k===0||label===roomPriceLabel114(r));const merged=k>0&&['تنبيه السعر والفندق','التسكين وعدد البالغين'].includes(label)&&values.every(v=>v===values[0]);let lines=merged?[wrap(g,values[0],n*cellW-pad*2,label==='تنبيه السعر والفندق')]:values.map(v=>wrap(g,v,cellW-pad*2,label==='تنبيه السعر والفندق'));g.font=font(26,true);let labels=wrap(g,label,labelW-pad*2);
  let h=Math.max(k===0?104:74,Math.max(labels.length,...lines.map(a=>a.length))*40+pad*2);return {label,labels,lines,h,merged}
 });
 const H=183+layouts.reduce((a,x)=>a+x.h,0)+208;if(H>4500||W*H>13e6)throw Error('large image');
 c.height=H;g.fillStyle='#fffdf8';g.fillRect(0,0,W,H);g.direction='rtl';g.textAlign='center';g.textBaseline='top';
 g.fillStyle='#292f33';g.fillRect(0,0,W,165);g.fillStyle='#f2dfad';g.font=font(38,true);safirPaintPortrait220(g,portrait,20,16,128);g.fillText('سفير الحرمين | مقارنة برامج العمرة',(W+145)/2,30,W-180);
 g.fillStyle='#fff';g.font=font(25);g.fillText('التسكين: '+roomPriceLabel114(r).replace('سعر الفرد في ','')+' | '+(mode==='compact'?'مختصرة':'تفصيلية')+' | '+(i+1)+' / '+total,(W+145)/2,91,W-180);
 let y=183;
 for(let k=0;k<layouts.length;k++){
  const l=layouts[k],price=l.label===roomPriceLabel114(r);
  g.fillStyle=k===0?'#e7d5aa':price?'#f7e8c6':k%2?'#faf5e8':'#fff';g.fillRect(0,y,W,l.h);
  g.strokeStyle='#d4bd87';g.lineWidth=1;g.strokeRect(0,y,W,l.h);
  g.font=font(26,true);g.fillStyle='#3c3020';l.labels.forEach((line,j)=>g.fillText(line,W-labelW/2,y+pad+j*40));
  g.font=font(k===0?30:27,k===0||price);g.fillStyle=price?'#8a5712':'#292f33';
  for(let x=0;x<(l.merged?1:n);x++){const right=W-labelW-x*cellW;g.strokeStyle='#d4bd87';g.beginPath();g.moveTo(right,y);g.lineTo(right,y+l.h);g.stroke();l.lines[x].forEach((line,j)=>g.fillText(line,right-(l.merged?n*cellW:cellW)/2,y+pad+j*40))}
  y+=l.h
 }
 g.font=font(24);g.fillStyle='#3c3020';g.fillText('إجمالي البالغين فقط؛ الأطفال والتكاليف غير المعلنة ليست ضمن الإجمالي.',W/2,y+14);g.fillText('التفاصيل الكاملة لكل برنامج في الرابط.',W/2,y+54);
 const registry=window.SafirBusinessContacts168;const contacts=registry?.list||[],primary=contacts.slice(0,4),other=contacts.slice(4),contactText=a=>a.map(c=>c.phone).join('  |  ');g.fillStyle='#f1e6cc';g.fillRect(22,y+88,W-44,91);g.direction='ltr';g.textAlign='center';g.fillStyle='#26392e';g.font=font(27,true);g.fillText(contactText(primary),W/2,y+98,W-88);g.fillText(contactText(other),W/2,y+137,W-88);
 return window.SafirImageQuality140.encode(c,Math.floor(900000/Math.max(total,2)),.85)
}
async function prepare(rows,fields,r,mode){
 const token=++sequence,display=modal.querySelector('.compare71Images'),status=modal.querySelector('.compare71Status'),share=modal.querySelector('[data-compare-file71]');
 try{
  const batches=[];for(let i=0;i<rows.length;i+=3)batches.push(rows.slice(i,i+3));
  for(let k=0;k<batches.length;k++){
   const part=batches[k],offset=k*3,cols=fields.map(([label,v])=>[label,v.slice(offset,offset+part.length)]);
   const blob=await image(part,cols,r,k,batches.length,mode);if(token!==sequence||!modal||!currentPreview())return;
   const u=URL.createObjectURL(blob);urls.push(u);if(nativePhoto44()&&batches.length<=3){try{const encoded=await window.SafirNativePhoto44.encode(blob);if(token!==sequence||!modal||!currentPreview())return;nativeImages44.push(encoded)}catch(_){nativeImages44=[]}}
   if(typeof File==='function')files.push(new File([blob],'مقارنة-العمرة-'+(k+1)+'.jpg',{type:'image/jpeg'}));
   const fig=node('figure'),pan=node('div',null,'compare71Pan');const img=node('img');img.src=u;img.alt='صورة جدول المقارنة '+(k+1)+' من '+batches.length;pan.append(img);fig.append(pan,btn71('تكبير الصورة',e=>{const big=pan.classList.toggle('compare71Zoom');e.currentTarget.textContent=big?'تصغير الصورة':'تكبير الصورة';},'minor'));
   const cap=node('figcaption','الصورة '+(k+1)+' من '+batches.length);fig.append(cap);
   {const a=node('a','حفظ الصورة','compare71Save');a.href=u;a.download='مقارنة-العمرة-'+(k+1)+'.jpg';a.addEventListener('click',e=>{if(!currentPreview())e.preventDefault()});fig.append(a)}
   display.append(fig);
  }
  if(token!==sequence||!modal||!currentPreview())return;
  share.hidden=false;share.disabled=files.length!==batches.length;status.textContent=share.disabled?'تعذر تجهيز كل صور المقارنة. لم تتم المشاركة.':'الصورة والكابشن جاهزين للمراجعة. اختار المشاركة أو الحفظ بنفسك.';// Text sharing stays available even when image rendering fails.
 }catch(e){if(token===sequence&&modal)status.textContent='تعذر تجهيز صورة المقارنة. تقدر تشارك النص والرابط، ولم يتم إرسال شيء.'}
}
window.compare71Open=function(rows,r,url,diffs,fields,selection=null){
 if(window.SafirControl81?.fresh()!==true||window.safirRevisionPending50?.())return notice('فيه تحديث جديد. راجع السعر الحالي بعد تحديث الصفحة قبل المتابعة.');
 if(rows.length<2||rows.length>50||!url)return notice('اختار برنامجين على الأقل للمقارنة');
 close();focus=document.activeElement;state={rows,r,url,diffs,fields,mode:'detailed',selection,selectionKey:selection?selection():null,text:caption(rows,r,url,diffs,fields),snapshots:new Map(rows.map(o=>[o.id,snapshot115(o)]))};
 const d=node('dialog',null,'compare71Dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','مشاركة وصورة المقارنة');modal=d;
 const top=node('div',null,'compare71Top');top.append(node('h2','شارك المقارنة'),btn71('إغلاق ×',close,'minor'));d.append(top);
 d.append(node('p','نفس البرامج ونفس نوع التسكين. شارك النص والرابط مباشرة أو اختار الصورة؛ فتح واتساب مش معناه إرسال.','sub'));
 const choices=node('div',null,'compare71Mode128');choices.setAttribute('role','group');choices.setAttribute('aria-label','نوع بطاقة المقارنة');
 const switchMode=mode=>{if(!currentPreview()||state.mode===mode)return;photoShare116.clearDesktop(d);sequence++;urls.forEach(x=>URL.revokeObjectURL(x));urls=[];files=[];nativeImages44=[];state.mode=mode;const selected=fields128(fields,mode);state.text=caption(rows,r,url,diffs,selected,mode==='compact');d.querySelector('textarea').value=state.text;d.querySelector('.compare71Images').replaceChildren();share.disabled=true;status.textContent='النص والرابط جاهزين؛ بنجهز الصورة الاختيارية…';for(const b of choices.children)b.setAttribute('aria-pressed',String(b.dataset.mode===mode));prepare(rows,selected,r,mode)};
 for(const [mode,label] of [['detailed','مقارنة تفصيلية'],['compact','مقارنة مختصرة']]){const b=btn71(label,()=>switchMode(mode),'minor');b.dataset.mode=mode;b.setAttribute('aria-pressed',String(mode==='detailed'));choices.append(b)}d.append(choices);
 const status=node('p','النص والرابط جاهزين؛ بنجهز الصورة الاختيارية…','compare71Status');status.setAttribute('aria-live','polite');
 const actions=node('div',null,'compare71Actions');
 const share=btn71(share69Desktop()?'احفظ الصور وانسخ الكابشن لواتساب':'شارك الصورة والكابشن',async()=>{if(!currentPreview())return notice('المقارنة اتغيرت. افتحها من جديد.');const reviewed=state,ticket=sequence,still=()=>state===reviewed&&sequence===ticket&&currentPreview();const yes=await photoShare116.deliver([...files],reviewed.text,still,d,status,[...nativeImages44]);if(yes&&still())status.textContent='اتسلّم طلب المشاركة لتطبيق المشاركة؛ سفير ما يقدرش يؤكد النشر أو الإرسال.'},'primary');share.dataset.compareFile71='1';share.hidden=false;share.disabled=true;const copy=btn71('نسخ الكابشن والرابط',async()=>{if(!currentPreview())return;const reviewed=state,ticket=sequence;try{if(!navigator.clipboard?.writeText)throw Error('clipboard');await navigator.clipboard.writeText(reviewed.text);if(state===reviewed&&sequence===ticket&&currentPreview())status.textContent='تم نسخ الكابشن والرابط؛ لم يتم الإرسال.'}catch(_){if(state===reviewed&&sequence===ticket&&currentPreview())status.textContent='تعذر النسخ. يمكنك تحديد النص في المعاينة ونسخه.'}},'minor');copy.dataset.compareCopy128='1';copy.disabled=false;const textWA=btn71('افتح واتساب بالنص والرابط',()=>{if(!currentPreview())return;const href='https://wa.me/?text='+encodeURIComponent(state.text);if(href.length>24000)return status.textContent='النص طويل؛ انسخه بدل فتح واتساب مباشرة.';const a=node('a');a.href=href;a.target='_blank';a.rel='noopener noreferrer';document.body.append(a);try{a.click();status.textContent='تم طلب فتح واتساب بالنص والرابط. راجع التطبيق واضغط إرسال بنفسك؛ لم يتم الإرسال من سفير.'}catch(_){status.textContent='تعذر فتح واتساب؛ انسخ النص والرابط وحاول تاني.'}finally{a.remove()}},'primary'),copyLink=btn71('انسخ الرابط فقط',async()=>{if(!currentPreview())return;const reviewed=state,ticket=sequence;try{if(!navigator.clipboard?.writeText)throw Error();await navigator.clipboard.writeText(reviewed.url);if(state===reviewed&&sequence===ticket&&currentPreview())status.textContent='تم نسخ الرابط فقط؛ لم تتم مشاركة أو إرسال شيء.'}catch(_){if(state===reviewed&&sequence===ticket&&currentPreview())status.textContent='تعذر نسخ الرابط. تقدر تحدده من النص في المعاينة.'}},'minor');actions.append(textWA,copy,copyLink,share);
 d.append(actions,status,node('div',null,'compare71Images'));const preview=node('details');preview.open=true;preview.append(node('summary','معاينة النص والرابط'));const ta=node('textarea');ta.readOnly=true;ta.value=state.text;ta.rows=12;ta.setAttribute('aria-label','نص المشاركة');preview.append(ta);d.append(preview);
 d.addEventListener('cancel',e=>{e.preventDefault();close()});d.addEventListener('close',close,{once:true});d.addEventListener('click',e=>{if(e.target===d)close()});document.body.append(d);d.showModal();watchPreview();prepare(rows,fields,r,'detailed')
};
})();

