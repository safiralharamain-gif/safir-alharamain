/* Market prices and opportunity hunter: local-only, no network or notification permissions. */
(function(g){
'use strict';
const AIRPORTS=['برج العرب','القاهرة','الأقصر','أسوان','الغردقة','شرم الشيخ','سوهاج','أسيوط','سفنكس'];
const KEY='umrahMarket117:v1',ROOMS=['رباعي','ثلاثي','ثنائي'],SEASONS=['رجب','شعبان','شعبان واستقبال رمضان','أول رمضان','وسط رمضان','رمضان كامل','العشر الأواخر','أواخر رمضان','رمضان','شوال'];
const fmt=n=>Number(n).toLocaleString('ar-EG',{maximumFractionDigits:2});
const nowOf=o=>typeof o.now==='function'?o.now():Date.now();
const norm=s=>String(s||'').normalize('NFKC').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/[\u0640\u064b-\u065f]/g,'').trim().replace(/\s+/g,' ').toLowerCase();
const day=s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s||''))&&Number.isFinite(Date.parse(s))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
function seasonOf(o){
 const t=norm([o.season,o.title,o.period].filter(Boolean).join(' '));
 if(/العشر\s*(?:الايام\s*)?الاواخر/.test(t))return 'العشر الأواخر';
 if(/استقبال رمضان|شعبان.*رمضان|رمضان.*شعبان/.test(t))return 'شعبان واستقبال رمضان';
 if(/رمضان كامل|كامل رمضان|شهر رمضان كامل/.test(t))return 'رمضان كامل';
 if(/اخر رمضان|اواخر رمضان|ختام رمضان/.test(t))return 'أواخر رمضان';
 if(/اول رمضان|بدايه رمضان/.test(t))return 'أول رمضان';
 if(/وسط رمضان|منتصف رمضان/.test(t))return 'وسط رمضان';
 if(/شوال/.test(t)&&!/رمضان/.test(t))return 'شوال';
 if(/رمضان/.test(t))return 'رمضان';if(/شعبان/.test(t))return 'شعبان';if(/رجب/.test(t))return 'رجب';
 return ''
}
function airportOf(raw){const s=norm(raw).replace(/^مطار\s+/, '').replace(/\s+الدولي$/, '');if(/^(برج العرب|القاهره|الاقصر|اسوان|الغردقه|شرم الشيخ|سوهاج|اسيوط|سفنكس)$/.test(s))return {'برج العرب':'برج العرب','القاهره':'القاهرة','الاقصر':'الأقصر','اسوان':'أسوان','الغردقه':'الغردقة','شرم الشيخ':'شرم الشيخ','سوهاج':'سوهاج','اسيوط':'أسيوط','سفنكس':'سفنكس'}[s];return ''}
const isPrice=x=>typeof x==='number'&&Number.isFinite(x)&&x>0&&x<=100000000;
const validID=x=>typeof x==='string'&&/^[-A-Za-z0-9_]{1,80}$/.test(x);
function isComplete(o,opts){
 const now=nowOf(opts);
 if(typeof DurationPrice119!=='undefined'&&!DurationPrice119.duration(o))return false;
 if(!o||!validID(o.id)||o.paused||o.demo||o.estimateOnly106||o.flightExcluded105||o.airfareUnknown108||o.central107&&!o.flightIncluded||!Number.isFinite(Date.parse(o.until))||Date.parse(o.until)<=now||!Number.isInteger(o.days)||o.days<1||o.days>99||!Array.isArray(o.prices)||o.prices.length!==3||!String(o.hotel||'').trim()||!String(o.madina||'').trim())return false;
 if(o.start&&(!day(o.start)||o.start<new Date(now).toISOString().slice(0,10)))return false;
 const end=o.returnDate||o.end;if(end&&(!day(end)||o.start&&(end<o.start||(Date.parse(end)-Date.parse(o.start))/86400000+1!==o.days)))return false;
 // A known public row source is mandatory. The app's owner-brand approved asset can be recognized by caller's explicit adapter only.
 try{if(typeof opts.eligible!=='function'||opts.eligible(o)!==true||typeof opts.partial!=='function'||opts.partial(o)!==false)return false}catch(e){return false}
 return true
}
// Conservative exact duplicate identity; ambiguous repeated ID with differing fields is dropped instead of choosing a price.
function stableKey(o,r,price,currency,season,airport){return JSON.stringify([norm(o.license||o.company),norm(o.title),norm(o.period),o.start||'',o.returnDate||o.end||'',o.days,norm(o.hotel),norm(o.madina),airport,season,currency,r,price])}
function rows(opts){
 let input;try{input=typeof opts.offers==='function'?opts.offers():opts.offers}catch(e){return []}
 if(!Array.isArray(input))return [];
 const byID=new Map(),conflicts=new Set();
 for(const o of input){if(!o||!validID(o.id))continue;const prev=byID.get(o.id);if(!prev){byID.set(o.id,o);continue}const signature=x=>JSON.stringify([x.company,x.license,x.title,x.start,x.returnDate||x.end,x.days,x.hotel,x.madina,x.period,x.airport,x.season,x.currency,x.prices,x.paused,x.until,x.flightExcluded105,x.estimateOnly106,x.airfareUnknown108]);if(signature(prev)!==signature(o))conflicts.add(o.id)}
 const seen=new Set(),out=[];
 for(const [id,o] of [...byID].sort((a,b)=>a[0].localeCompare(b[0]))){
  if(conflicts.has(id)||!isComplete(o,opts))continue;
  const currency=String(o.currency||opts.defaultCurrency||'').toUpperCase(),season=seasonOf(o),airport=airportOf(o.airport);
  if(!/^[A-Z]{3}$/.test(currency)||!season||!airport||!norm(o.license||o.company))continue;
  const verified=[o.verified,o.priceReviewDate].filter(x=>day(x)&&x<=new Date(nowOf(opts)).toISOString().slice(0,10)).sort().pop()||'';
  const src=String(o.sourceLabel||'').trim();let owner=false;try{owner=typeof opts.ownerSource==='function'&&opts.ownerSource(o)===true}catch(e){}if(!verified&&!src&&!owner)continue;
  for(let r=0;r<3;r++){const price=o.prices[r];if(!isPrice(price))continue;
   const key=stableKey(o,r,price,currency,season,airport);if(seen.has(key))continue;seen.add(key);
   out.push({id,provider:norm(o.license||o.company),company:String(o.company||''),title:String(o.title||''),room:r,currency,season,airport,days:o.days,start:day(o.start)?o.start:'',price,verified,source:src})
  }
 }
 return out
}
const groupKey=r=>JSON.stringify([r.room,r.currency,r.season,r.airport,r.days]);
function statistical(a){const sorted=a.map(x=>x.price).sort((a,b)=>a-b),n=sorted.length;if(!n)return null;const m=Math.floor(n/2),dates=a.map(x=>x.verified).filter(Boolean).sort();return {count:n,providers:new Set(a.map(x=>x.provider)).size,min:sorted[0],max:sorted[n-1],median:n%2?sorted[m]:(sorted[m-1]+sorted[m])/2,mean:sorted.reduce((s,x)=>s+x,0)/n,oldest:dates[0]||'',newest:dates.at(-1)||'',freshnessKnown:dates.length,ids:a.map(x=>x.id).sort()}}
function groups(rs){const m=new Map();for(const r of rs){const k=groupKey(r);if(!m.has(k))m.set(k,[]);m.get(k).push(r)}return [...m].map(([key,rows])=>({key,room:rows[0].room,currency:rows[0].currency,season:rows[0].season,airport:rows[0].airport,days:rows[0].days,rows,stats:statistical(rows)})).sort((a,b)=>a.room-b.room||a.currency.localeCompare(b.currency)||SEASONS.indexOf(a.season)-SEASONS.indexOf(b.season)||a.airport.localeCompare(b.airport)||a.days-b.days)}
function quote(group,value){if(!group||!isPrice(value))return {status:'invalid',label:'أدخل سعر الفرد والتسكين والموسم والمطار والمدة المطابقة.'};const s=group.stats;if(s.count<3||s.providers<2)return {status:'insufficient',label:'العينة قليلة ولا تكفي للحكم على مناسبة السعر.',stats:s};const status=value<s.min?'below':value>s.max?'above':'within';return {status,label:{below:'السعر أقل من أسعار العينة المطابقة؛ راجع المكونات والتوفر.',above:'السعر أعلى من نطاق العينة المطابقة؛ راجع تفاصيل الخدمة.',within:'السعر داخل نطاق العينة المطابقة؛ قارن المكونات والفندق قبل الحجز.'}[status],deltaMedian:value-s.median,stats:s}}
function validCriterion(c){return obj(c)&&validID(c.id)&&!['__proto__','constructor','prototype'].includes(c.id)&&Number.isInteger(c.room)&&c.room>=0&&c.room<3&&/^[A-Z]{3}$/.test(c.currency)&&SEASONS.includes(c.season)&&!!airportOf(c.airport)&&Number.isInteger(c.days)&&c.days>=1&&c.days<=99&&isPrice(c.budget)&&typeof c.paused==='boolean'&&(!c.from||day(c.from))&&(!c.to||day(c.to))&&(!c.from||!c.to||c.from<=c.to)}
function criterion(input,id){const c={id,room:Number(input.room),currency:String(input.currency||''),season:String(input.season||''),airport:airportOf(input.airport),days:Number(input.days),budget:Number(input.budget),paused:!!input.paused,from:String(input.from||''),to:String(input.to||'')};return validCriterion(c)?c:null}
function match(c,r){return validCriterion(c)&&!c.paused&&c.room===r.room&&c.currency===r.currency&&c.season===r.season&&c.airport===r.airport&&c.days===r.days&&r.price<=c.budget&&(!c.from||r.start&&r.start>=c.from)&&(!c.to||r.start&&r.start<=c.to)}
const empty=()=>({version:1,watches:[],seen:{},history:{}});
function readState(storage){
 try{if(!storage||typeof storage.getItem!=='function')return {state:empty(),error:true};let raw=storage.getItem(KEY);if(raw===null)return {state:empty(),error:false};const p=JSON.parse(raw);
 if(Array.isArray(p))return p.length<=20&&p.every(validCriterion)&&new Set(p.map(c=>c.id)).size===p.length?{state:{...empty(),watches:p},error:false,migrated:true}:{state:empty(),error:true};
 if(!obj(p)||p.version!==1||!Array.isArray(p.watches)||!obj(p.seen)||!obj(p.history)||p.watches.length>20||!p.watches.every(validCriterion)||new Set(p.watches.map(c=>c.id)).size!==p.watches.length)return {state:empty(),error:true};
 return {state:p,error:false}
 }catch(e){return {state:empty(),error:true}}
}
function writeState(storage,p){try{storage.setItem(KEY,JSON.stringify(p));return true}catch(e){return false}}
function changeWatch(opts,input,id){
 const {state,error}=readState(opts.storage);if(error)return false;
 if(id&&state.watches.some(c=>c.id===id)){const prior=state.watches.find(c=>c.id===id),next=criterion(input,id);if(!next)return false;state.watches=state.watches.map(c=>c.id===id?next:c);if(JSON.stringify({...prior,paused:false})!==JSON.stringify({...next,paused:false}))delete state.seen[id];return writeState(opts.storage,state)}
 if(state.watches.length>=20)return false;let fresh='watch_'+nowOf(opts).toString(36)+'_'+Math.random().toString(36).slice(2,9);while(state.watches.some(c=>c.id===fresh))fresh+='x';const c=criterion(input,fresh);if(!c)return false;state.watches.push(c);return writeState(opts.storage,state)
}
function removeWatch(opts,id){const {state,error}=readState(opts.storage);if(error)return false;state.watches=state.watches.filter(c=>c.id!==id);delete state.seen[id];return writeState(opts.storage,state)}
function pauseWatch(opts,id){const {state,error}=readState(opts.storage);if(error)return false;const c=state.watches.find(c=>c.id===id);if(!c)return false;c.paused=!c.paused;return writeState(opts.storage,state)}
function scan(opts){
 const rs=rows(opts),{state,error}=readState(opts.storage);if(error)return {alerts:[],matches:[],storageError:true};
 const alerts=[],matches=[];let changed=false;
 for(const c of state.watches){if(c.paused)continue;const seen=obj(state.seen[c.id])?state.seen[c.id]:Object.create(null);
  const hits=rs.filter(r=>match(c,r)).sort((a,b)=>a.price-b.price||a.id.localeCompare(b.id));matches.push({criterion:c,rows:hits});
  for(const r of hits){const k='offer:'+r.id+':'+r.room,prior=Object.prototype.hasOwnProperty.call(seen,k)?seen[k]:null;
   if(!isPrice(prior)||r.price<prior){alerts.push({watchId:c.id,offer:r});seen[k]=r.price;changed=true}
  }
  // Keep bounded dedup storage; refuse rather than forget and re-alert when over capacity.
  if(Object.keys(seen).length>2500)return {alerts:[],matches,storageError:true};
  state.seen[c.id]=seen;
 }
 if(changed&&!writeState(opts.storage,state))return {alerts:[],matches,storageError:true};
 return {alerts,matches,storageError:false}
}
function history(opts,group){
 if(!group)return {label:'لا توجد مقارنة تاريخية كافية'};
 const {state,error}=readState(opts.storage);if(error)return {label:'لا توجد مقارنة تاريخية كافية؛ الحفظ المحلي غير متاح'};
 const date=new Date(nowOf(opts)).toISOString().slice(0,10),idKey=JSON.stringify(group.stats.ids);
 const list=Array.isArray(state.history[group.key])?state.history[group.key].filter(x=>day(x.date)&&isPrice(x.median)&&typeof x.ids==='string').slice(-12):[];
 const prior=list.filter(x=>x.date<date&&x.ids===idKey).at(-1);
 const sameDay=list.findIndex(x=>x.date===date);const snap={date,median:group.stats.median,ids:idKey};
 if(sameDay>=0)list[sameDay]=snap;else list.push(snap);state.history[group.key]=list.slice(-12);
 if(Object.keys(state.history).length>200||!writeState(opts.storage,state))return {label:'لا توجد مقارنة تاريخية كافية؛ لم يُحفظ القياس'};
 if(!prior)return {label:'لا توجد مقارنة تاريخية كافية'};
 return {label:'فرق وسيط نفس مجموعة البرامج بين نسختين محليتين محفوظتين (ليس اتجاهًا للسوق)',date:prior.date,delta:group.stats.median-prior.median}
}
function label(group){return ROOMS[group.room]+' · '+group.currency+' · '+group.season+' · '+group.airport+' · '+group.days+' يوم'}
function mount(root,opts){
 if(!root||!root.ownerDocument)return;const doc=root.ownerDocument,elem=(tag,text,attrs={})=>{const e=doc.createElement(tag);if(text!==undefined)e.textContent=text;for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));return e},append=(n,...a)=>{n.append(...a);return n};
 let selected='',editID='',msg='',quoteValue='',dateFrom='',dateTo='',budgetValue='',watchSpec=null;
 const makeBtn=(s,f)=>{const b=elem('button',s,{type:'button'});b.onclick=f;return b};
 const section=(title)=>append(elem('section',undefined,{class:'card market117-card'}),elem('h3',title));
 const input=(id,type,placeholder,value)=>elem('input',undefined,{id,type,placeholder,value:value||'',...(type==='number'?{min:1,max:100000000,step:'any'}:{})});
 const field=(labelText,e)=>append(elem('label',labelText),e);
 const select=(id,choices,v)=>{const e=elem('select',undefined,{id});for(const [key,label] of choices){const o=elem('option',label,{value:key});o.selected=String(key)===String(v);e.append(o)}return e};
 function render(){
  const gs=groups(rows(opts));if(!gs.some(g=>g.key===selected))selected=gs[0]?.key||'';
  const current=gs.find(g=>g.key===selected),result=scan(opts);
  root.replaceChildren(elem('h2','مؤشر أسعار العمرة وصياد الفرص'),elem('p','مقارنة عينة من الأسعار المعلنة النشطة المكتملة فقط حسب نفس التسكين والعملة والموسم والمطار والمدة. لا ضمان للتوفر، ولا تقييم نهائي للجودة.',{class:'sub'}));
  const pick=elem('select',undefined,{id:'market117-group','aria-label':'فئة المقارنة'});for(const x of gs){const o=elem('option',label(x),{value:x.key});o.selected=x.key===selected;pick.append(o)}pick.onchange=()=>{selected=pick.value;quoteValue='';if(!editID)watchSpec=null;render()};
  const board=section('لوحة الأسعار المعلنة');board.append(field('اختر فئة متجانسة',pick));
  if(!current)board.append(elem('p','لا توجد عينة مكتملة بموسم ومطار ومدة معلومة في الكتالوج الحالي.'));
  else{const t=current.stats;board.append(elem('p','عدد العروض: '+t.count+' · جهات معلنة: '+t.providers),elem('p','الأدنى '+fmt(t.min)+' · الوسيط '+fmt(t.median)+' · المتوسط '+fmt(t.mean)+' · الأعلى '+fmt(t.max)+' '+current.currency),elem('small',t.freshnessKnown?'رصد المصدر بتاريخ بين '+t.oldest+' و'+t.newest+' · '+t.freshnessKnown+' من '+t.count+' عرض لها تاريخ مراجعة':'تواريخ المصادر غير مؤرخة؛ لا يُفترض أنها حديثة'));const hist=history(opts,current);board.append(elem('p',hist.label+(hist.date?' · '+hist.date+' · فرق '+fmt(hist.delta)+' '+current.currency:''),{class:'sub'}))}
  root.append(board);
  const calc=section('هل السعر ده مناسب؟'),val=input('market117-quote','number','سعر الفرد',quoteValue),out=elem('p','',{role:'status'});
  calc.append(field('سعر الفرد في نفس الفئة والعملة',val),makeBtn('راجع السعر',()=>{quoteValue=val.value;const r=quote(current,Number(quoteValue));out.textContent=r.label+(Number.isFinite(r.deltaMedian)?' فرق الوسيط: '+fmt(r.deltaMedian)+' '+current.currency:'')}),out);root.append(calc);
  const watch=section('صياد الفرص على جهازك');watch.append(elem('p','اختر نفس الفئة وحد أقصى لسعر الفرد. المطابقة من آخر كتالوج محمّل فقط عند فتح التطبيق أو تحديثه، لا يوجد إرسال أو إشعار في الخلفية.',{class:'sub'}));
  const wspec=watchSpec||current||{room:0,currency:opts.defaultCurrency||'EGP',season:'شعبان',airport:'برج العرب',days:15};
  const wr=select('market117-watchroom',ROOMS.map((v,i)=>[i,v]),wspec.room),wc=select('market117-watchcurrency',[...new Set([opts.defaultCurrency||'EGP',...gs.map(x=>x.currency),wspec.currency])].map(x=>[x,x]),wspec.currency),ws=select('market117-watchseason',SEASONS.map(x=>[x,x]),wspec.season),wa=select('market117-watchairport',AIRPORTS.map(x=>[x,x]),wspec.airport),wd=input('market117-watchdays','number','عدد الأيام',wspec.days);
  const b=input('market117-budget','number','الميزانية للفرد',budgetValue),df=input('market117-from','date','',dateFrom),dt=input('market117-to','date','',dateTo);
  const readWatch=()=>({room:Number(wr.value),currency:wc.value,season:ws.value,airport:wa.value,days:Number(wd.value)});
  watch.append(field('التسكين',wr),field('العملة',wc),field('الموسم المحدد',ws),field('مطار السفر',wa),field('مدة الرحلة بالأيام',wd),field('الحد الأقصى للفرد',b),field('السفر من (اختياري)',df),field('إلى (اختياري)',dt),makeBtn(editID?'حفظ التعديل':'احفظ معيار البحث',()=>{budgetValue=b.value;dateFrom=df.value;dateTo=dt.value;const wasPaused=!!(editID&&watchSpec?.paused);watchSpec={...readWatch(),paused:wasPaused};const ok=changeWatch(opts,{...watchSpec,budget:budgetValue,from:dateFrom,to:dateTo},editID||undefined);msg=ok?'تم الحفظ على هذا الجهاز فقط.':'راجع الفئة والميزانية والتاريخ أو مساحة الحفظ.';if(ok){editID='';budgetValue=dateFrom=dateTo='';watchSpec=null}render()}),elem('p',msg,{role:'status'}));
  if(result.alerts.length)watch.append(elem('p',result.alerts.length+' فرصة جديدة أو سعر أقل في أحدث كتالوج محمّل.',{class:'notice',role:'status'}));
  const s=readState(opts.storage);if(s.error||result.storageError)watch.append(elem('p','الحفظ المحلي غير متاح؛ لن نفترض أن التنبيه تم حفظه.'));
  for(const c of s.state.watches){const item=append(elem('div',undefined,{class:'market117-watch'}),elem('b',label(c)+' · حد '+fmt(c.budget)+(c.paused?' · موقوف':'')),elem('small',(c.from||c.to)?'تاريخ السفر: '+(c.from||'أي تاريخ')+' – '+(c.to||'أي تاريخ'):'أي تاريخ سفر معلوم داخل الفئة'));
   const hit=result.matches.find(m=>m.criterion.id===c.id)?.rows||[];
   item.append(elem('p',c.paused?'البحث متوقف':hit.length+' عرض مطابق حاليًا'));
   for(const r of hit.slice(0,6)){const line=append(elem('div',undefined,{class:'market117-hit'}),elem('span',r.company+' · '+r.title+' · '+fmt(r.price)+' '+r.currency));if(typeof opts.openOffer==='function')line.append(makeBtn('التفاصيل',()=>opts.openOffer(r.id)));item.append(line)}
   item.append(makeBtn('تعديل',()=>{editID=c.id;watchSpec=c;selected=groupKey(c);budgetValue=String(c.budget);dateFrom=c.from;dateTo=c.to;msg='عدّل المعيار ثم احفظ.';render()}),makeBtn(c.paused?'استئناف':'إيقاف',()=>{msg=pauseWatch(opts,c.id)?'تم تحديث البحث محليًا.':'تعذر الحفظ.';render()}),makeBtn('حذف',()=>{if(typeof g.confirm==='function'&&!g.confirm('حذف معيار البحث من هذا الجهاز؟'))return;msg=removeWatch(opts,c.id)?'تم حذف المعيار محليًا.':'تعذر الحذف.';if(editID===c.id){editID='';watchSpec=null;budgetValue=dateFrom=dateTo=''}render()}));watch.append(item)
  }
  root.append(watch);
  if(g.ArabicMarketSearch117&&typeof g.ArabicMarketSearch117.mount==='function'){
   const box=section('بحث بالكلمات');root.append(box);g.ArabicMarketSearch117.mount(box,{defaultCurrency:opts.defaultCurrency||'EGP',onApply:c=>{editID='';watchSpec=c;budgetValue=String(c.budget);dateFrom=c.from||'';dateTo=c.to||'';msg='راجع المعايير المقروءة ثم اضغط حفظ. لم يتم حفظها تلقائيًا.';render()}})
  }
 }
 root.setAttribute('dir','rtl');root.classList.add('market117');render();return {refresh:render}
}
g.UmrahMarket117=Object.freeze({KEY,ROOMS,SEASONS,seasonOf,airportOf,rows,groups,groupKey,statistical,quote,criterion,match,readState,changeWatch,removeWatch,pauseWatch,scan,history,mount});
if(typeof module==='object'&&module.exports)module.exports=g.UmrahMarket117;
})(typeof window==='object'?window:globalThis);
