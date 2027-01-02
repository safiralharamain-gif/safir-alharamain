/* R66 — public comparisons: real data only; ephemeral shared view, explicit draft review */
(()=>{
'use strict';
const validId=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,120}$/.test(x);
const validRoom=r=>Number.isInteger(r)&&r>=0&&r<3;
function resolve(ids){
 const seen=new Set(),rows=[];let unavailable=0;
 for(const id of ids){if(!validId(id)){unavailable++;continue}if(seen.has(id))continue;seen.add(id);
 const o=activeBooking112(id);if(!o||!publicTripURL49(o)){unavailable++;continue}rows.push(o)}
 return {rows,unavailable};
}
function known(x){return x!==null&&x!==undefined&&String(x).trim()&&!/غير (?:معلن|محدد|معروف|متوفر|متاح|مذكور)|يحتاج تأكيد|لم يُعلن|لم يعلن|^[-—؟]+$/.test(String(x))}
function count66(v){const n=Number(v);return Number.isInteger(n)&&n>=1&&n<=50?n:Math.max(1,Math.min(50,Math.trunc(Number(compareCount)||1)))}
function occupancy66(r,n){return trip72Occupancy114({r,a:n})}
function total66(o,r,n){if(!validRoom139(r,n))return null;if(DurationPrice119.currency(o)!=='EGP'&&Number.isFinite(o.prices?.[r])&&o.prices[r]>0)return 'العملة مختلفة؛ إجمالي البالغين بالجنيه غير متاح';return DurationPrice119.currency(o)==='EGP'&&Number.isFinite(o.prices?.[r])&&o.prices[r]>0?(startPrice95(o)?'يبدأ من ':'')+fmt(o.prices[r]*n)+(priceCaution95(o)?' · تكلفة تحتاج تأكيدًا':''):'غير معلن'}
function tableModel71(rows,r,diffs,adults=count66(compareCount)){
 const cols=[[roomPriceLabel114(r),o=>o.prices?.[r]>0?comparisonPrice234(o,r):null],['إجمالي أسعار البالغين المعلنة ('+adultsLabel122(adults)+')',o=>total66(o,r,adults)],['التسكين وعدد البالغين',o=>roomPriceLabel114(r).replace('سعر الفرد في ','')+' · '+adultsLabel122(adults)+(occupancy66(r,adults)?' · '+occupancy66(r,adults):'')],['موعد السفر',o=>compare71Date(o)],['موعد العودة',o=>compareReturn166(o)],['الفترة المعلنة (الموعد يحتاج تأكيدًا)',o=>comparePeriod166(o)],['مدة الرحلة',o=>{const d=DurationPrice119.duration(o);return d?daysLabel122(d):null}],['مطار السفر',o=>o.airport],['شركة الطيران',o=>o.flight],['فندق مكة',o=>hotelCompare122(o,'hotel').display],['فندق المدينة',o=>hotelCompare122(o,'madina').display],['طريقة السداد',o=>o.installments===true?'تقسيط معلن':'لم يُعلن تقسيط'],['تنبيه السعر والفندق',o=>priceCaution95(o)||'الأسعار والتوفر حسب وقت الحجز']];
 return cols.filter(([key])=>(validRoom139(r,adults)||!key.startsWith('إجمالي أسعار '))&&(key!=='الفترة المعلنة (الموعد يحتاج تأكيدًا)'||rows.some(o=>known(comparePeriod166(o))))).map(([name,get])=>[name,rows.map(get)]).filter(([_,v])=>!diffs||(_==='تنبيه السعر والفندق'&&rows.some(o=>priceCaution95(o)))||_.startsWith('إجمالي أسعار ')||_===roomPriceLabel114(r)||_==='التسكين وعدد البالغين'||new Set(_==='فندق مكة'?rows.map(o=>hotelCompare122(o,'hotel').key):_==='فندق المدينة'?rows.map(o=>hotelCompare122(o,'madina').key):v.map(compareValue102)).size>1)
}
/* Screen-only comparison semantics: a missing value never proves equality. Export retains
 * its existing price/context model and never receives display-only labels. */
function compareCell218(name,value,o){
 const hotel=name==='فندق مكة'?'hotel':name==='فندق المدينة'?'madina':null;
 const fact=hotel?hotelCompare122(o,hotel):null;
 const raw=String(value??'').trim(),key=fact?fact.key:compareValue102(raw);
 if(name==='الفترة المعلنة (الموعد يحتاج تأكيدًا)'&&!raw&&compareDates166(o).start)
  return {key:'__exact_date__',text:'موعد محدد',missing:false,uncertain:false};
 const missing=key==='__unknown__'||!raw||/^(?:غير (?:معلن|محدد|معروف|متوفر|متاح|مذكور|مؤكد)(?:ة| بالإعلان)?|السعر عند الطلب|تحتاج? تأكيد(?:ًا|اً|ا)?|يحتاج تأكيد(?:ًا|اً|ا)?|لم يُ?علن(?: تقسيط)?|لم يُ?ذكر)$/u.test(raw);
 const priceUncertain=(name==='تنبيه السعر والفندق'||name.startsWith('سعر الفرد في ')||name.startsWith('إجمالي أسعار '))&&!!priceCaution95(o);
 const uncertain=!missing&&(!!fact?.conditional||priceUncertain||name==='الفترة المعلنة (الموعد يحتاج تأكيدًا)'||/يحتاج تأكيد|تحتاج تأكيد|تحتاج تحديد|غير مؤكد|يبدأ من/.test(raw));
 return {key:missing?'__unknown__':key,text:missing?(name==='طريقة السداد'&&raw?'تحتاج تأكيدًا · '+raw:'تحتاج تأكيدًا'):raw,missing,uncertain};
}
function comparisonRows218(rows,r,diffs,adults){
 const model=tableModel71(rows,r,false,adults);
 const fact=o=>typeof o==='string'&&o.trim()?safePublicText100(o).trim():null;
 const idx=model.findIndex(([name])=>name==='طريقة السداد');
 model.splice(idx<0?model.length:idx,0,
  ['الوجبات حسب الإعلان',rows.map(o=>fact(o.meals))],
  ['المشمول حسب الإعلان',rows.map(o=>fact(o.included))],
  ['غير المشمول والإضافات',rows.map(o=>fact(o.excluded))],
  ['أساس المقارنة السعرية',rows.map(o=>eligiblePrice95(o,r)?(UmrahComparison103.priceKey79(o,r)?'سعر معلن على أساس طيران مشمول؛ يُقارن مع نفس الموسم والمطار والشروط فقط':'الموسم أو المطار أو تكاليف ومكونات السعر تحتاج تأكيدًا'):(o.prices?.[r]>0?'خارج المقارنة السعرية؛ راجع الشروط':'السعر يحتاج تأكيدًا'))]);
 return model.map(([name,values])=>{
  const cells=values.map((v,i)=>compareCell218(name,v,rows[i]));
  const uncertain=cells.some(v=>v.missing||v.uncertain);
  const different=new Set(cells.filter(v=>!v.missing).map(v=>v.key)).size>1;
  return {name,cells,different,uncertain};
 }).filter(row=>!diffs||row.different||row.uncertain)
}
function table(rows,r,diffs,adults=count66(compareCount)){
 const model=comparisonRows218(rows,r,diffs,adults);
 if(!document.getElementById('compareHeading234')){const st=document.createElement('style');st.id='compareHeading234';st.textContent='.webCompareScrollR2.compareHeading234{max-height:min(70vh,620px);overflow:auto;overscroll-behavior:auto;scrollbar-width:auto}.compareHeading234 .webCompareTableR2 thead th{position:sticky;top:0;z-index:2;overflow-wrap:break-word;word-break:normal;max-width:190px}.compareHeading234 .webCompareTableR2 thead th:first-child{z-index:3}.compareHeading234 .webCompareTableR2 thead th small{display:block;white-space:normal;line-height:1.45}.compareHeading234 .webCompareTableR2 th:first-child{min-width:98px;max-width:115px;overflow-wrap:normal}.compareHeading234 .webCompareTableR2 [data-compare-photo-row234] .hotelPhoto115{max-width:180px}.compareHeading234 .webCompareTableR2 [data-compare-photo-row234] img{max-height:140px;object-fit:contain}@media(max-width:480px){.compareHeading234 .webCompareTableR2 th,.compareHeading234 .webCompareTableR2 td{font-size:13px;padding:8px 9px;min-width:145px}.compareHeading234 .webCompareTableR2 th:first-child{min-width:98px;max-width:105px}}@media print{.webCompareScrollR2.compareHeading234{max-height:none;overflow:visible}.compareHeading234 .webCompareTableR2{min-width:0;table-layout:fixed}.compareHeading234 .webCompareTableR2 th,.compareHeading234 .webCompareTableR2 td{position:static!important;min-width:0;max-width:none;font-size:10pt;overflow-wrap:anywhere}.compareHeading234 .webCompareTableR2 [data-compare-photo-row234]{display:none}}';document.head.append(st)}
 const label=different=>different?'اختلاف معلن':'تحتاج تأكيدًا';
 const shade='box-shadow:inset 0 0 0 999px rgba(180,140,74,.10)';
 // Photos and complete property credits remain available, but not in the sticky
 // heading: the header should identify programmes, not cover half the viewport.
 const covers=rows.map(o=>window.SafirHotelPhoto115?.offerCover(o,r,'compare')||'');
 const photoRow=covers.some(Boolean)?'<tr data-compare-photo-row234><th scope="row">صور الإقامة</th>'+covers.map(v=>'<td>'+ (v||'لا توجد صورة متاحة في الكتالوج')+'</td>').join('')+'</tr>':'';
 return companyBadgeLegend349()+'<p class="sub" id="compareScrollHint234">حرّك الجدول يمين وشمال أو لأعلى وأسفل؛ عناوين البرامج ونوع المعلومة ثابتة جوه الجدول.</p><div class="webCompareScrollR2 compareHeading234" role="region" aria-label="جدول مقارنة البرامج" aria-describedby="compareScrollHint234" tabindex="0"><table class="webCompareTableR2"><thead><tr><th scope="col">التفاصيل</th>'+rows.map(o=>'<th scope="col">'+esc(companyName(o))+tripBadge115(o)+'<br><small>'+esc(window.SafirMarketingName338?.label(o,durationCopy122(o.title))||durationCopy122(o.title))+'</small></th>').join('')+'</tr></thead><tbody>'+photoRow+model.map(({name,cells,different,uncertain})=>'<tr data-compare-row218="'+(different?'different':uncertain?'uncertain':'same')+'"><th scope="row"'+(different?' style="'+shade+'"':'')+'>'+esc(({'طريقة السداد':'هتدفع إزاي؟','المشمول حسب الإعلان':'إيه اللي شامل في الرحلة؟','غير المشمول والإضافات':'إيه اللي ممكن تدفعه زيادة؟','أساس المقارنة السعرية':'إمتى الأسعار ينفع تتقارن؟'})[name]||name)+((different||uncertain)?'<small style="display:block;font-weight:normal;margin-top:3px;color:inherit">'+label(different)+(different&&uncertain?' · تحتاج تأكيدًا':'')+'</small>':'')+'</th>'+cells.map(c=>'<td'+(different?' style="'+shade+'"':'')+(c.missing?' data-compare-missing218="true"':'')+'>'+esc(c.text==='السعر يحتاج تأكيدًا'?'محتاجين نأكد السعر مع الشركة':c.text)+(c.uncertain&&!/تحتاج|يحتاج|غير مؤكد/.test(c.text)?'<small style="display:block;color:inherit">تحتاج تأكيدًا</small>':'')+'</td>').join('')+'</tr>').join('')+(model.length?'':'<tr><td colspan="'+(rows.length+1)+'">مفيش اختلافات في التفاصيل المعلنة؛ تقدر تعرض كل التفاصيل مرة تانية.</td></tr>')+'</tbody></table></div><p class="sub" id="compareDifferenceNote218" role="status">'+(diffs?'أخفينا التفاصيل المتطابقة فقط. التفاصيل الناقصة أو غير المؤكدة لسه ظاهرة.':'الخلفية الخفيفة بتوضح الاختلافات المعلنة، والمعلومات الناقصة تحتاج تأكيدًا.')+' لا تعني الخلفية إن برنامج أفضل من التاني.</p>'
}
function tradeoffs(rows,r,adults=count66(compareCount)){
 const groups=UmrahComparison103.groups79(rows,r).filter(g=>g.rows.length>=2),lines=[];
 for(const g of groups.slice(0,4)){const low=g.rows[0],high=g.rows.at(-1),diff=high.prices[r]-low.prices[r],basis=g.key.split('|').at(-1);
  lines.push(daysLabel122(DurationPrice119.duration(low))+' · '+UmrahMarket117.seasonOf(low)+' · '+UmrahMarket117.airportOf(low.airport)+' · '+roomPriceLabel114(r).replace('سعر الفرد في ','')+': '+(diff===0?'السعر المعلن متساوٍ ('+fmt(low.prices[r])+').':'فرق سعر الفرد المعلن '+fmt(diff)+' بين '+companyName(low)+' · '+low.title+' و'+companyName(high)+' · '+high.title+'.')+(basis.startsWith('basis:')?' نفس أساس حساب التذكرة المعلن؛ قد يتغير السعر النهائي.':' الطيران مشمول في الإعلانين.'));
  // Only the existing strict price group may produce a difference; no child,
  // unknown fee, or incomplete occupancy enters the adult-only arithmetic.
  const cents=Math.round(diff*100);
  if(diff>0&&validRoom139(r,adults)&&Number.isSafeInteger(cents)&&Math.abs(cents/100-diff)<.000001&&Number.isSafeInteger(cents*adults))
   lines.push('فرق الأسعار المعلنة لنفس '+adultsLabel122(adults)+' فقط: '+fmt(cents*adults/100)+' (بدون الأطفال أو المصاريف غير المعلنة؛ مش إجمالي حجز مؤكد).');

 }
 const matched=new Set(groups.flatMap(g=>g.rows.map(o=>o.id)));
 if(groups.length)for(const group of groups)lines.push('سعر الفرد داخل نفس المجموعة المتوافقة، من الأقل: '+group.rows.map(o=>companyName(o)+' · '+o.title+' '+fmt(o.prices[r])).join('؛ ')+'.');
 const outside=rows.filter(o=>!matched.has(o.id));
 if(outside.length)lines.push('خارج الترتيب المباشر: '+outside.map(o=>companyName(o)+' · '+o.title+' ('+(!eligiblePrice95(o,r)?'أساس السعر أو المدة غير مكتمل':!UmrahComparison103.priceKey79(o,r)?'الموسم أو المطار أو مكونات التكلفة تحتاج تأكيدًا':'لا يوجد برنامج بنفس المدة والموسم والمطار والمكونات المعلنة')+')').join('؛ ')+'. قارن تفاصيلهم من غير ترتيب سعري مباشر.');
 if(groups.length>4)lines.push('فيه مجموعات تانية من نفس المدة؛ راجع التفاصيل في الجدول.');
 if(rows.length>1)for(const [label,key] of [['فنادق مكة','hotel'],['فنادق المدينة','madina'],['مطارات السفر','airport'],['شركات الطيران أو المسارات','flight']]){
  if(key==='hotel'||key==='madina'){const facts=rows.map(o=>hotelCompare122(o,key)),vals=[...new Map(facts.filter(x=>x.key!=='__unknown__').map(x=>[x.key,x])).values()];if(vals.length>1){const same=vals.some((a,i)=>vals.slice(i+1).some(b=>a.ids.some(id=>b.ids.includes(id))));lines.push(label+(same?' لها خيارات مشتركة ومختلفة حسب الإعلان؛ لا يعني ذلك تأكيد نفس الفندق: ':' مختلفة حسب الإعلان: ')+vals.slice(0,3).map(x=>x.display).join('، ')+(vals.length>3?' وغيرها.':'.'))}}else{const vals=[...new Set(rows.map(o=>o[key]).filter(known).map(x=>String(x).trim()))];if(vals.length>1)lines.push(label+' مختلفة حسب الإعلان: '+vals.slice(0,3).join('، ')+(vals.length>3?' وغيرها.':'.'))}
 }
 // Show factual differences even if two prices cannot be compared. Transport is
 // quoted only from an explicit published inclusion; no guessed transfer route.
 if(rows.length>1)for(const [label,field] of [
  ['الوجبات المعلنة',o=>o.meals],
  ['النقل والخدمات حسب الإعلان',o=>/قطار|انتقال|مواصلات|(?:^|[ ،])نقل|باص|أتوبيس/.test(String(o.included||''))?o.included:null]
 ]){
  const facts=rows.map(o=>{const v=typeof field(o)==='string'?safePublicText100(field(o)).trim():'';return known(v)&&v.length<=210?v:''});
  if(!facts.some(Boolean))continue;
  if(new Set(facts.filter(Boolean)).size>1||facts.some(v=>!v)){
   lines.push(label+': '+facts.map((v,i)=>'البرنامج '+(i+1)+' ('+companyName(rows[i])+'): '+(v||'تحتاج تأكيدًا')).join('؛ ')+'.');
  }
 }
 // Compare exact calendar dates separately; unknown is not evidence of equality.
 if(rows.length>1){
  const dates=rows.map(o=>compareDates166(o)),starts=dates.map(x=>x.start),ends=dates.map(x=>x.end),durations=rows.map(o=>DurationPrice119.duration(o)||null);
  const compareDateField=(values,label)=>{
   const knownDates=[...new Set(values.filter(Boolean))],all=values.every(Boolean),nice=knownDates.map(share69Date);
   if(all&&knownDates.length===1)return label+' نفسه في كل البرامج: '+nice[0]+'.';
   if(knownDates.length>1)return label+' مختلف حسب البيانات المعلنة: '+nice.join('، ')+(all?'.':'؛ بعض البرامج تحتاج تأكيد الموعد.');
   return values.some(v=>!v)?label+' يحتاج تأكيدًا'+(knownDates.length?' لبعض البرامج.':'.'):'';
  };
  const startLine=compareDateField(starts,'موعد السفر'),endLine=compareDateField(ends,'موعد العودة');
  const ds=[...new Set(durations.filter(Boolean))];
  if(rows.length===2&&starts.every(Boolean)&&starts[0]===starts[1]&&durations.every(Boolean)&&durations[0]!==durations[1]){
   const longer=durations[1]>durations[0]?'الثاني':'الأول',diff=Math.abs(durations[1]-durations[0]);lines.push('البرنامجان بنفس موعد السفر: '+share69Date(starts[0])+'؛ البرنامج '+longer+' أطول بـ'+daysLabel122(diff,true)+'.');
  }else{
   if(startLine)lines.push(startLine);
   if(ds.length>1)lines.push('مدة الرحلة مختلفة: '+ds.map(daysLabel122).join('، ')+(durations.every(Boolean)?'.':'؛ مدة بعض البرامج تحتاج تأكيدًا.'));
   else if(durations.every(Boolean)&&ds.length===1)lines.push('مدة الرحلة نفسها في كل البرامج: '+daysLabel122(ds[0])+'.');
   else if(durations.some(x=>!x))lines.push('مدة الرحلة تحتاج تأكيدًا'+(ds.length?' لبعض البرامج.':'.'));
  }
  if(endLine)lines.push(endLine);
 }
 const nights=rows.map(o=>{const m=o.makkahNights,d=o.medinaNights;return Number.isInteger(m)&&Number.isInteger(d)&&m>0&&d>0&&m+d+1===DurationPrice119.duration(o)?{m,d}:null});
 if(nights.every(Boolean)&&new Set(nights.map(x=>x.m+'|'+x.d)).size>1)lines.push('توزيع الليالي المعلن مختلف: '+nights.slice(0,3).map((x,i)=>'البرنامج '+(i+1)+': '+nightsLabel175(x.m)+' في مكة و'+nightsLabel175(x.d)+' في المدينة').join('؛ ')+'.');
 return '<details class="card compareTrade66"><summary>الفرق بين البرامج بالتفصيل</summary>'+lines.map(x=>'<p>'+esc(x)+'</p>').join('')+'<small>الفرق في السعر وحده مش معناه إن خدمة معينة هي سبب الزيادة. الأسعار المعلنة والتوفر حسب وقت الحجز.</small></details>';
}
window.webCompareTableR2=rows=>table(rows,room,onlyDifferences102);
function link(rows,r,diffs=false,adults=count66(compareCount)){
 if(rows.length<2||rows.length>50||!validRoom(r))return '';
 const u=new URL('https://safiralharamain.com/umrah-catalogue/web-r1/');u.searchParams.set('compare',rows.map(o=>o.id).join(','));u.searchParams.set('room',String(r));u.searchParams.set('adults',String(adults));if(diffs)u.searchParams.set('diff','1');return window.SafirAttribution130?.decorate(u.href)||u.href
}
function sharedTripLink66(o,r,adults=count66(compareCount)){const raw=publicTripURL49(o);if(!raw||!validRoom(r))return '';const u=new URL(raw);u.searchParams.set('room',String(r));u.searchParams.set('adults',String(adults));return u.href}
function sharePanel(rows,r,missing=0,diffs=false,adults=count66(compareCount)){
 const url=link(rows,r,diffs,adults);if(!url)return rows.length>50?'<p class="sub">اختار 50 برنامجًا أو أقل لمشاركة المقارنة.</p>':'';
 return '<section class="card compareShare66"><h3>شارك المقارنة بالصورة والرابط</h3><p class="sub">نفس البرامج ونفس نوع التسكين وعدد البالغين. الأسعار حسب البيانات الحالية وقت فتح الرابط.'+(missing?' عدد البرامج المستبعدة لعدم التوفر: '+missing+'.':'')+'</p><input readonly dir="ltr" aria-label="رابط المقارنة" value="'+esc(url)+'"><div class="actions"><button class="primary" data-compare-share66 data-compare-image71>شارك المقارنة بالصورة</button></div></section>'
}
let shared=null,resumeLocal295=false;
const initial=new URL(location.href),p=initial.searchParams;
if(p.has('compare')&&p.getAll('compare').length===1&&p.getAll('room').length===1&&/^[012]$/.test(p.get('room'))&&!p.has('trip')&&p.get('compare').length<=6050&&(!p.has('diff')||p.getAll('diff').length===1&&/^[01]$/.test(p.get('diff')))&&(!p.has('adults')||p.getAll('adults').length===1&&/^(?:[1-9]|[1-4][0-9]|50)$/.test(p.get('adults')))){
 const ids=p.get('compare').split(',');
 if(ids.length>=1&&ids.length<=50){
  // An ordinary shared link is always separate from the recipient's saved cart.
  // Only an exact local cart plus a valid history / own release checkpoint can resume locally.
  const nav=performance.getEntriesByType('navigation')[0]?.type||'',same=Array.isArray(pair)&&pair.length===ids.length&&new Set(ids).size===ids.length&&ids.every(id=>pair.includes(id));
  let checkpoint=false;try{const c=JSON.parse(sessionStorage.getItem('safir-public-reload-r41')||'null');checkpoint=!!c&&c.route==='summary'&&c.nav121?.r==='summary'&&c.path===location.pathname&&typeof c.v==='string'&&c.v===p.get('live')&&Number.isFinite(c.at)&&Date.now()-c.at>=0&&Date.now()-c.at<=120000}catch(_){}
  resumeLocal295=p.getAll('localcompare').length===1&&p.get('localcompare')==='1'&&same&&ids.length>=2&&((['reload','back_forward'].includes(nav)&&history.state?.safirBack65?.r==='summary')||checkpoint);
  if(!resumeLocal295)shared={ids,r:Number(p.get('room')),diff:p.get('diff')==='1',adults:p.has('adults')?Number(p.get('adults')):[4,3,2][Number(p.get('room'))]};
 }
}
function leaveShared(){shared=null;const u=new URL(location.href);u.searchParams.delete('compare');u.searchParams.delete('room');u.searchParams.delete('diff');u.searchParams.delete('adults');history.replaceState(history.state,'',u.href);}
const originalSummary=window.summary;
window.summary=function(a){
 if(!shared)return originalSummary(a);
 const {rows,unavailable}=resolve(shared.ids);
 return head('مقارنة مشتركة')+'<section class="card compareShared66"><p>المقارنة دي جت لك من رابط مشاركة. سلة المقارنة بتاعتك لسه محفوظة زي ما هي.</p>'+(shared.ids.length>4?'<p class="notice">ده رابط مقارنة قديم فيه أكتر من 4 برامج. احتفظنا بكل البرامج المتاحة زي ما وصلت لك؛ الاختيارات الجديدة بحد أقصى 4 برامج.</p>':'')+(unavailable?'<p class="sub">عدد البرامج المستبعدة لعدم التوفر أو الصلاحية: '+unavailable+'.</p>':'')+'<button data-compare-return66>ارجع لسلتي</button></section>'+
 (rows.length?'<label>التسكين: <select data-compare-room66>'+rooms.map((v,i)=>'<option value="'+i+'" '+(i===shared.r?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label><label><input type="checkbox" data-compare-diff66 '+(shared.diff?'checked':'')+'> اعرض اختلافات التفاصيل فقط</label>'+ '<label>عدد البالغين <input data-compare-adults66 aria-label="عدد البالغين في المقارنة المشتركة" type="number" min="1" max="50" value="'+shared.adults+'"></label><p class="sub">'+esc(occupancy66(shared.r,shared.adults)||'إجمالي البالغين فقط؛ الأطفال والتكاليف غير المعلنة ليست ضمن الإجمالي.')+'</p>'+(rows.length>=2?comparisonDecision240(rows,shared.r,shared.adults,false):'')+tradeoffs(rows,shared.r,shared.adults)+table(rows,shared.r,shared.diff,shared.adults)+'<div class="webCompareGridR2">'+rows.map(o=>'<section class="card"><b>'+esc(companyName(o))+tripBadge115(o)+'</b><h3>'+esc(durationCopy122(o.title))+'</h3><a href="'+esc(sharedTripLink66(o,shared.r,shared.adults))+'">تفاصيل الرحلة</a></section>').join('')+'</div>'+sharePanel(rows,shared.r,unavailable,shared.diff,shared.adults):'<section class="card">البرامج المشاركة غير متاحة حاليًا. تقدر تختار برامج جديدة من سلتك.</section>')
};
let starting=!!shared;
const oldRender=window.render;
window.render=function(...args){
 const v=oldRender.apply(this,args);
 if(active!=='compare'||pair.length)window.invalidateCompareClear234?.();
 if(!starting&&shared&&active!=='summary')leaveShared();if(active==='summary')resumeLocal295=false;if(active!=='summary'&&!resumeLocal295){const u=new URL(location.href);if(u.searchParams.has('localcompare')){for(const k of ['localcompare','compare','diff','adults'])u.searchParams.delete(k);if(active!=='details')u.searchParams.delete('room');history.replaceState(history.state,'',u.href)}}
 const page=document.getElementById('page');if(!page)return v;
 if(active==='summary'){const control=page.querySelector('[data-compare-diff66],input[onchange="toggleDiff102(this.checked)"]');if(control&&page.querySelector('#compareDifferenceNote218')){control.setAttribute('aria-describedby','compareDifferenceNote218');control.setAttribute('aria-label','إظهار الاختلافات فقط');control.style.cssText+=';width:20px;min-height:20px;flex:0 0 auto;margin:0;accent-color:#B48C4A';const l=control.closest('label');if(l){l.classList.add('compareDiffToggle218');l.style.cssText+=';display:flex;align-items:center;gap:10px;min-height:44px;cursor:pointer';const tn=[...l.childNodes].find(n=>n.nodeType===3&&n.textContent.includes('اعرض اختلافات'));if(tn)tn.textContent=' إظهار الاختلافات فقط'}}}
 if(active==='summary'&&shared){page.querySelector('.cp103')?.remove();}
 else if(['summary','compare'].includes(active)){
 page.querySelectorAll('.compareTrade66,.compareShare66').forEach(el=>el.remove());
 const res=resolve(pair),rows=compareOrder102(res.rows),unavailable=res.unavailable;
 if(pair.length>4&&!page.querySelector('.compareLegacy156')){const note=document.createElement('p');note.className='notice compareLegacy156';note.textContent='سلتك فيها '+pair.length+' برامج محفوظة سابقًا. احتفظنا بيهم؛ للإضافة الجديدة قلّل العدد أو اختار الاستبدال حتى 4 برامج.';page.insertBefore(note,page.children[1]||null)}
 if(rows.length>=2&&active==='summary')page.querySelector('.webCompareScrollR2')?.insertAdjacentHTML('beforebegin',tradeoffs(rows,room,count66(compareCount)));
 if(rows.length>=2)page.insertAdjacentHTML('beforeend',sharePanel(rows,room,unavailable,active==='summary'&&onlyDifferences102));
 if(active==='summary'&&rows.length>=2){const u=new URL(location.href),href=link(rows,room,onlyDifferences102);const params=new URL(href).searchParams;for(const k of ['compare','room','diff','adults']){if(params.has(k))u.searchParams.set(k,params.get(k));else u.searchParams.delete(k)}for(const k of ['trip','catalog','section','results'])u.searchParams.delete(k);u.searchParams.set('localcompare','1');if(u.href!==location.href)history.replaceState(history.state,'',u.href);window.safirCommitHistory122?.()}
 }
 return v;
};
function comparePreviewKey66(){return JSON.stringify(shared&&active==='summary'?['shared',shared.ids,shared.r,shared.diff,shared.adults]:[active,pair,room,active==='summary'&&onlyDifferences102,pin102,count66(compareCount)])}
// Keep a real share-pointer gesture on the existing button while a number field is focused.
// The click commits the latest visible count exactly once before rebuilding the preview.
const compareShareTrigger128='[data-compare-share66],[data-compare-image71],button[onclick="compare71OpenLocal()"]';
const compareCountInput128='[data-compare-adults66],input[onchange="setCompareCount(this.value)"]';
function commitCompareCount128(){
 const el=document.querySelector('#page '+compareCountInput128.split(',').join(',#page '));
 if(!el)return true;const n=Number(el.value);
 if(!Number.isInteger(n)||n<1||n>50||el.validity?.badInput){el.focus({preventScroll:true});notice('اختار عددًا من 1 إلى 50');return false}
 if(shared&&active==='summary'){
  if(n!==shared.adults){shared.adults=n;const u=new URL(location.href);u.searchParams.set('adults',String(n));history.replaceState(history.state,'',u.href);render()}
 }else if(n!==count66(compareCount)){setCompareCount(n)}
 return true
}
function openCurrentCompare128(){
 if(!commitCompareCount128())return;
 const isShared=!!shared&&active==='summary',rows=isShared?resolve(shared.ids).rows:compareOrder102(resolve(pair).rows),r=isShared?shared.r:room,diffs=isShared?shared.diff:active==='summary'&&onlyDifferences102,adults=isShared?shared.adults:count66(compareCount);
 if(rows.length<2||!validRoom(r))return notice('اختار برنامجين على الأقل للمقارنة');
 compare71Open(rows,r,link(rows,r,diffs,adults),diffs,tableModel71(rows,r,diffs,adults),comparePreviewKey66)
}
window.compare71OpenLocal=openCurrentCompare128;
document.addEventListener('pointerdown',e=>{if(e.isPrimary!==false&&e.button===0&&e.target.closest(compareShareTrigger128)&&document.activeElement?.matches(compareCountInput128))e.preventDefault()},true);
document.addEventListener('click',e=>{
 const btn=e.target.closest(compareShareTrigger128);if(btn){e.preventDefault();e.stopImmediatePropagation();openCurrentCompare128();return}
 const back=e.target.closest('[data-compare-return66]');if(back){leaveShared();go('compare')}
},true);
document.addEventListener('change',e=>{
 if(!shared)return;
 if(e.target.matches('[data-compare-adults66]')){const n=Number(e.target.value);if(!Number.isInteger(n)||n<1||n>50){e.target.value=shared.adults;return notice('اختار عددًا من 1 إلى 50')}shared.adults=n;const u=new URL(location.href);u.searchParams.set('adults',String(n));history.replaceState(history.state,'',u.href);render();return}
 if(e.target.matches('[data-compare-room66]')&&validRoom(Number(e.target.value))){shared.r=Number(e.target.value);const u=new URL(location.href);u.searchParams.set('room',String(shared.r));history.replaceState(history.state,'',u.href);render()}
 if(e.target.matches('[data-compare-diff66]')){shared.diff=e.target.checked;const u=new URL(location.href);if(shared.diff)u.searchParams.set('diff','1');else u.searchParams.delete('diff');history.replaceState(history.state,'',u.href);render()}
});
if(shared){setTimeout(()=>{const u=new URL(location.href);if(u.searchParams.has('localcompare')){u.searchParams.delete('localcompare');history.replaceState(history.state,'',u.href)}starting=false;go('summary')},0)}
/* WhatsApp: require traveler and payment choices before opening the reviewed draft. */
function draft(b,o,x){return bookingPrefix69(trip77InquiryText(o,x.s,b.context126))}
const draw=window.drawBooking112,launch=window.launchBooking112;
window.drawBooking112=function(){
 draw();const b=booking112,o=b&&activeBooking112(b.id);if(!b||b.fast137||!o||b.channel!=='wa'||!publicTripURL49(o))return;
 const x=b.review66||(b.review66={s:trip81Norm(b.selection||trip72State(o)),reviewed:'',bad:{}});bookingClearReview126(b);
 const sheet=document.querySelector('.bookingSheet112');if(!sheet)return;const actions=sheet.querySelector('.bookingActions112'),panel=document.createElement('section');panel.className='bookingReview66';
 panel.innerHTML='<h3>راجع اختياراتك</h3><details data-family-edit186><summary>عدّل عدد المسافرين والغرف وطريقة الدفع</summary><div class="bookingFields66"><label>عدد البالغين<input data-field66="a" type="number" min="1" max="100" step="1" inputmode="numeric" value="'+x.s.a+'"></label><label>التسكين<select data-field66="r">'+rooms.map((r,i)=>'<option value="'+i+'" '+(x.s.r===i?'selected':'')+'>'+esc(r)+'</option>').join('')+'</select></label><label>هتدفع إزاي؟<select data-field66="pay">'+Object.entries(trip72Pays).map(([k,v])=>'<option value="'+k+'" '+(x.s.pay===k?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label></div><div data-bed139>'+fifthBox139(o,x.s,true)+'</div>' +trip81Fields(x.s)+'</details><p class="sub" style="white-space:pre-line" data-occupancy114 '+(trip72Occupancy114(x.s)?'':'hidden')+'>'+esc(trip72Occupancy114(x.s))+'</p><p class="sub" data-review-status66>راجع عدد المسافرين والغرف وطريقة الدفع. بعدها جهّز الرسالة وافتح واتساب بنفسك.</p><button data-review66 class="full">راجع الرسالة قبل واتساب</button><textarea readonly aria-label="معاينة رسالة واتساب" hidden style="display:none!important"></textarea>';
 (sheet.querySelector('.bookingPreview126')||sheet).append(panel);const proceed=actions?.querySelector('button.primary,a.bookingWaReady112'),preview=panel.querySelector('textarea'),status=panel.querySelector('[data-review-status66]'),ready=document.createElement('a'),copy=document.createElement('button');
 const review=panel.querySelector('[data-review66]');ready.className='primary bookingWaReady112 bookingWa126';ready.textContent='افتح واتساب مع '+(businessContacts112.find(c=>c.international===b.number)?.label||'فريق سفير');if(proceed)proceed.replaceWith(ready);else panel.append(ready);if(actions&&review){review.classList.add('primary','bookingWa126');actions.prepend(review)}copy.type='button';copy.textContent='نسخ تفاصيل الرسالة';const photo=document.createElement('button');photo.type='button';photo.className='minor';photo.dataset.optionalPhoto273='1';photo.textContent='أعد تجهيز صورة الاستفسار';panel.append(copy,photo);const textOnly=bookingTextAnchor186(b,actions||panel,()=>{const now=activeBooking112(b.id);return now&&!errors().length&&x.reviewed&&draft(b,now,x)===x.reviewed?x.reviewed:''});
 function hide(el){el.hidden=true;el.style.setProperty('display','none','important')}
 function show(el){el.hidden=false;el.style.removeProperty('display')}
 function invalidate(){bookingClearReview126(b);preview.value='';hide(preview);hide(ready);ready.removeAttribute('href');hide(textOnly);textOnly.removeAttribute('href');hide(copy);hide(photo);photo.textContent='أعد تجهيز صورة الاستفسار';show(review)}
 function fieldId(el){return (el.dataset.field66||el.dataset.family81)+':'+(el.dataset.index81||'')}
 function errors(){return Object.values(x.bad).concat(trip81AgeIssue330(x.s)?[{msg:trip81AgeIssue330(x.s)}]:[])}
 function syncBackground(){b.selection=trip81Commit(o,x.s);b.room=x.s.r;if(active==='details'&&detail===o.id){const block=document.querySelector('#page .trip72Panel');if(block)block.outerHTML=trip72Panel(o);trip72RefreshThumb114(o,x.s);if(typeof share69Prepare==='function')share69Prepare();window.SafirDetail122?.refresh(o,x.s)}bookingRefreshFamily126(o,b,errors().length>0);if(!errors().length)bookingWarmImage274(b)}
 function edit(e){const el=e.target,key=el.dataset.field66||el.dataset.family81;if(!key)return;invalidate();const before=x.s,fid=fieldId(el),res=trip81Field(x.s,key,key==='fifth'?el.checked:el.value,Number(el.dataset.index81),!!el.validity?.badInput);
 if(res.msg){x.bad[fid]={msg:res.msg,val:el.value};trip81Error126(el,res.msg);status.textContent='';bookingRefreshFamily126(o,b,true);return}
 delete x.bad[fid];trip81Error126(el,'');x.s=res.s;
 if((key==='c'||key==='i')&&before[key]!==x.s[key]){panel.querySelector('[data-minors81]').innerHTML=trip81MinorMarkup(x.s);for(const k of Object.keys(x.bad))if(k.startsWith('ca:')||k.startsWith('cb:')||k.startsWith('ia:'))delete x.bad[k]}
 if(key==='r'){const adult=panel.querySelector('[data-field66=a]');if(!x.bad['a:'])adult.value=x.s.a}
 if(key==='a'||key==='r'){panel.querySelector('[data-bed139]').innerHTML=fifthBox139(o,x.s,true);roomLabels139(panel.querySelector('[data-field66=r]'),x.s.a)}
 const heading=document.getElementById('bookingTitle112');if(heading)heading.textContent=!quoteRoom139(x.s)?'استفسار عن توزيع خاص للغرف':trip72Price(o,x.s.r)===null?'استفسار عن سعر التسكين والتوافر':'استفسر عن الرحلة';const occupancy=panel.querySelector('[data-occupancy114]');if(occupancy){occupancy.textContent=trip72Occupancy114(x.s);occupancy.hidden=!occupancy.textContent}syncBackground();status.textContent=errors().length?'':'الاختيار اتحدث. راجع الرسالة قبل فتح واتساب.'}
 for(const el of panel.querySelectorAll('[data-field66],[data-family81]')){const bad=x.bad[fieldId(el)];if(bad){el.value=bad.val;trip81Error126(el,bad.msg)}}
 roomLabels139(panel.querySelector('[data-field66=r]'),x.s.a);if(errors().length)panel.querySelector('[data-family-edit186]').open=true;panel.addEventListener('input',edit);panel.addEventListener('change',edit);invalidate();bookingRefreshFamily126(o,b,errors().length>0);
 copy.addEventListener('click',async()=>{if(window.safirRevisionPending50?.())return notice('راجع التحديث الجديد قبل نسخ الرسالة.');const now=activeBooking112(b.id);if(!now||errors().length||!x.reviewed||draft(b,now,x)!==x.reviewed||!bookingCanonicalWA126(b,x.reviewed))return;try{await navigator.clipboard.writeText(x.reviewed);notice('تم نسخ الرسالة')}catch(_){preview.focus();preview.select();notice('حدد النص وانسخه يدويًا.')}});
 ready.addEventListener('click',e=>{const now=activeBooking112(b.id),href=bookingReadyWA112(b,x.reviewed||'');if(!now||errors().length||!x.reviewed||draft(b,now,x)!==x.reviewed||!href||ready.getAttribute('href')!==href){e.preventDefault();notice('راجع الرسالة الأول.')}});
 review.addEventListener('click',()=>{if(window.SafirControl81&&!window.SafirControl81.fresh()){status.textContent=window.SafirControl81.staleNote();return}invalidate();if(errors().length){status.textContent='';panel.querySelector('[data-family-edit186]').open=true;trip81FocusError126(panel);return}if(!b.number){status.textContent='اختار رقم واتساب من فريقنا.';return}const now=activeBooking112(b.id);if(!now||b.snapshot!==snapshot115(now)){status.textContent='العرض اتغير؛ افتح تفاصيله من جديد.';return}const content=draft(b,now,x);if(content.length>3500){status.textContent='الرسالة طويلة؛ تواصل مع المكتب بالاتصال.';return}syncBackground();x.reviewed=content;bookingMarkReviewed126(b,content);preview.value=content;show(preview);trip81ResizePreview126(preview);status.textContent='بنجهّز الصورة والرسالة مع بعض. راجعهم وابعتهم بنفسك.';if(!bookingCanonicalWA126(b,content)){status.textContent='راجع العرض الحالي.';return}bookingTextAction186(b,textOnly,content);textOnly.textContent='افتح واتساب بالنص فقط لو لزم';show(photo);hide(review);bookingPhoto126(b,content,panel,status,ready,copy,photo,preview)});
 photo.addEventListener('click',()=>{const now=activeBooking112(b.id);if(!now||errors().length||!x.reviewed||draft(b,now,x)!==x.reviewed||!bookingCanonicalWA126(b,x.reviewed)){status.textContent='راجع الرسالة الأول.';return}bookingPhoto126(b,x.reviewed,panel,status,ready,copy,photo,preview)})
};
window.launchBooking112=function(){const b=booking112,x=b?.review66;if(!x||b.channel!=='wa')return launch();const o=activeBooking112(b.id);if(!o||!x.reviewed||Object.keys(x.bad).length||trip81AgeIssue330(x.s)||draft(b,o,x)!==x.reviewed)return notice('راجع الرسالة الأول.');return launch()};
})();
