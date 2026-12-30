;(function(){
'use strict';
const selected=new Map();let enabled=false;
const C=(v)=>String(v??'').trim(),own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const knownFamily=(o)=>{
 const id=C(o.id),label=C(o.sourceLabel);
 const rules=[
 [/^bavly101_\d+_\d+$/,'بافلي ترافيل – إعلان الشركة الرسمي','2068'],
 [/^toqa2015_106_\d+_\d+$/,'تقى للسياحة – إعلان الشركة الرسمي 5 ديسمبر 2026','2015'],
 [/^truedream1161_107_\d+_\d+$/,'ترو دريم – إعلان الموقع الرسمي','1161'],
 [/^royalty651_117_\d{8}_\d+$/,'رويالتي للسياحة · جدول الشركة الرسمي','651']
 ];
 const f=rules.find(r=>r[0].test(id)&&label===r[1]&&C(o.license)===r[2]);
 if(f)return f[2]+':'+label;
 // Exact same public source URL and label, not merely matching platform name.
 if(label&&/^https:\/\/[^\s]+$/i.test(C(o.sourceUrl)))return 'url:'+C(o.sourceUrl)+':'+label;
 return '';
};
function key(o){
 if(!o||!o.id||!C(o.license)||!knownFamily(o)||!/^\d{4}-\d{2}-\d{2}$/.test(C(o.start))||!DurationPrice119.duration(o)||!C(o.airport)||!C(o.flight)||!C(o.hotel)||!C(o.madina)||!Array.isArray(o.prices)||!o.prices.some(n=>Number.isFinite(n)&&n>0)||o.paused||o.estimateOnly106)return '';
 // No normalization of materially different values: all fields except explicit variants must agree.
 const variant=new Set(['id','title','period','start','returnDate','until','hotel','madina','prices','thumb']);
 const fields=Object.keys(o).filter(k=>!variant.has(k)).sort().map(k=>[k,o[k]]);
 return JSON.stringify([knownFamily(o),companyName(o),fields]);
}
function groups(rows){
 const out=[],map=new Map();
 for(const o of rows){
  const k=key(o);
  if(!k){out.push({rows:[o]});continue;}
  let g=map.get(k);if(!g){g={key:k,rows:[]};out.push(g);map.set(k,g);}g.rows.push(o);
 }
 return out;
}
function checkbox(){
 return '<label class="group66toggle"><input type="checkbox" '+(enabled?'checked':'')+' onchange="group66Set(this.checked)"> عرض مواعيد البرنامج معًا <small>يجمع المواعيد والفنادق المرتبطة بنفس الإعلان</small></label>';
}
function eligibleHome(){return !viewLocal&&!isDemo()&&!q&&!area&&!airport&&!limit&&!region&&chip==='الكل'&&payment154==='all'&&!dateFrom&&!dateTo&&!durationMin&&!durationMax&&!searchCompany&&sortMode==='default'}
function canGroup(){return enabled&&(active==='firm'||(active==='home'&&eligibleHome()))}
function label(o){return [durationCopy122(o.period||o.start),o.hotel,o.madina,rooms[room]+' '+priceDisplay106(o,room)].filter(Boolean).join(' · ')}
function renderGroup(g){
 if(g.rows.length===1)return card(g.rows[0]);
 const current=g.rows.find(o=>o.id===selected.get(g.key))||g.rows[0];
 const token=current.id;
 return '<div class="group66wrap" data-group66="'+esc(token)+'"><div class="group66head"><b>مواعيد / فنادق من نفس المصدر ('+g.rows.length+')</b><small>اختار الموعد والفندق؛ السعر لكل اختيار مستقل. الفنادق البديلة تحتاج تأكيدًا.</small><select aria-label="اختار موعد وفندق البرنامج" onchange="group66Select(this)">'+g.rows.map(o=>'<option value="'+esc(o.id)+'" '+(o.id===current.id?'selected':'')+'>'+esc(label(o))+'</option>').join('')+'</select></div><div class="group66card">'+card(current)+'</div></div>';
}
function groupRows(rows){return canGroup()?groups(rows).map(renderGroup).join(''):rows.map(o=>card(o)).join('')}
function summary(g){
 const a=g.offers||[],hotels=new Set(a.map(o=>C(o.hotel)).filter(Boolean)),install=a.filter(o=>o.installments===true).length;
 const prices=new Map();for(const o of a){const d=DurationPrice119.duration(o),p=DurationPrice119.price(o,priceOpts119(0));if(d&&p!==null&&!o.estimateOnly106)prices.set(d,Math.min(prices.get(d)||Infinity,p));}
 // Explicitly minimum published quad quote, never a cross-duration cheapest ranking.
 return '<section class="group66stats card" aria-label="ملخص برامج الشركة"><b>ملخص البرامج الحالية</b><div><span>الاختيارات الحالية: '+a.length+'</span><span>فنادق مكة المذكورة: '+hotels.size+'</span><span>بالتقسيط المعلن: '+install+'</span>'+([...prices].sort((a,b)=>a[0]-b[0]).map(([d,p])=>'<span>'+daysLabel122(d)+' · رباعي من '+esc(fmt(p))+'</span>').join(''))+'</div><small>الأسعار والتوفر النهائي حسب وقت الحجز.</small>'+navigate('archive108','الأرشيف الموسمي · منفصل عن الحالي','minor')+'</section>';
}
window.group66Set=function(v){enabled=!!v;if(active==='home')showResults();else if(active==='firm')render()};
window.group66Select=function(el){
 const wrap=el.closest('.group66wrap'),rows=active==='firm'?(publicFirms105().find(x=>x.key===chosenFirm)?.offers||[]):filteredOffers100();
 if(!wrap||!canGroup())return;
 const old=rows.find(o=>o.id===wrap.dataset.group66),o=rows.find(o=>o.id===el.value);
 if(!old||!o||!key(old)||key(old)!==key(o))return;
 selected.set(key(o),o.id);wrap.querySelector('.group66card').innerHTML=card(o);
};
window.group66Rows=groupRows;window.group66Checkbox=checkbox;window.group66Can=canGroup;window.group66Eligible=eligibleHome;window.group66Summary=summary;window.group66Key=key;window.group66Groups=groups;
const style=document.createElement('style');style.textContent='.group66toggle{display:flex;align-items:center;gap:8px;min-height:44px;font-size:.9em;line-height:1.5;margin:8px 0}.group66toggle input{width:20px;height:20px;flex:none}.group66wrap,.group66card{min-width:0;max-width:100%;width:100%;box-sizing:border-box}.group66wrap{border:1px solid #c5a363;border-radius:14px;padding:7px}.group66head{display:grid;gap:5px;padding:5px;min-width:0}.group66head small{font-size:.85em}.group66head select{width:100%;max-width:100%;min-height:44px;font-size:inherit}.group66card>.shopTrip110{margin:0}.group66stats>div{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.group66stats>div span{border:1px solid #c5a36355;padding:6px 9px;border-radius:8px}.group66stats small{display:block;margin:5px 0}';document.head.append(style);
}());
