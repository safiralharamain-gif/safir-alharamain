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
// Confirm full fare only when the public row records affirmative inclusion; a flight name alone is not evidence.
function airfareIncluded66(o){return !!o&&!o.airfareUnknown108&&!o.flightExcluded105&&(o.airfareUnknown108===false||o.flightIncluded===true||/(?:تذكرت[اي]|تذكر[ةه]|تذاكر)\s+(?:ال)?طيران|الطيران\s+(?:مشمول|شامل)/.test(String(o.included||'')))}
function fareRisk95(o){
 if(!o)return {air:false,basis:null,fx:false,fees:false,starting:false};
 const normalize=s=>String(s??'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[ـ\u064b-\u065f]/g,'');
 const terms=normalize([o.included,o.excluded,o.notes].filter(Boolean).join('؛ ')),sentences=terms.split(/[؛\n]|\.\s|·/);
 let basis=Number(o.airfareBasisEGP)>0?Number(o.airfareBasisEGP):null,air=!!basis;
 for(const s of sentences){
  if(!/(?:الطيران|تذكرة|تذاكر|التذكرة)/.test(s))continue;
  if(/(?:فرق|فروق|متغير|تقديري|تقديرية|مقدر(?:ة)?|قابل(?:ة)? للتغيير|سعرها التقديري|يضاف|محسوب على|مبني على|أساس\s+(?:سعر\s+)?(?:التذكرة|تذكرة)|زيادة)/.test(s)&&!/غير مشمول|لا يشمل|بدون تذكرة|غير شامل/.test(s)){
   air=true;const m=s.match(/(?:التقديري(?:ة)?|محسوب(?:ة)?(?: على)?|بقيمة|مقدر(?:ة)?(?: ب)?|أساس\s+(?:سعر\s+)?(?:التذكرة|تذكرة))\s*([\d,٬]+)\s*(?:جنيه|ج(?:\s|$))/);if(!basis&&m){const n=Number(m[1].replace(/[,٬]/g,''));if(n>0&&n<1000000)basis=n}
  }
 }
 const fx=/(?:سعر (?:ال)?صرف|تغير سعر الريال|تقلب الصرف|السعر الصرفي)[^؛.·\n]{0,65}(?:قابل|تغيير|يتغير|تعديل|فرق|فروق|يتحمل)|(?:فروق|فرق|تغير|تقلب|تعديل)[^؛.·\n]{0,65}(?:الصرف|الريال)|السعر قابل للتعديل مع تغير سعر الريال/.test(terms)||(/سعر (?:ال)?صرف\s*\d/.test(terms)&&/أي زيادة قبل السفر|فروق محتملة/.test(terms));
 const fees=/(?:رسوم|ضوابط)[^؛.·\n]{0,45}(?:جديدة محتملة|جديدة يتحمل|قد تتغير)|(?:فروق|فرق)[^؛.·\n]{0,65}الرسوم الجديدة/.test(terms);
 const starting=!!o.estimateOnly106||/(?:الأسعار|السعر)[^؛.·\n]{0,55}(?:يبدأ|تبدأ) من/.test(terms);
 return {air,basis,fx,fees,starting}
}
function fixedFare66(o){if(!airfareIncluded66(o)||o.estimateOnly106||o.flightExcluded105||o.airfareUnknown108)return false;const risk=fareRisk95(o);return !risk.air&&!risk.fx&&!risk.starting}
function fareTerms66(o){return ['license','company','title','period','start','returnDate','end','days','airport','flight','hotel','madina','area','distance','first','makkahNights','medinaNights','mekkaDays','madinaDays','meals','included','excluded','installments','plan','deposit','months','airfareBasisEGP','airfareUnknown108','flightExcluded105','flightIncluded','estimateOnly106','priceState','notes'].map(k=>o[k]??'')}
// Exact published service terms only. Missing fields cannot prove equality; this
// display gate does not change eligibility, stored watch keys or raw prices.
function serviceBasis222(o){
 const clause=x=>typeof x==='string'?x.normalize('NFKC').replace(/[ـ\u064b-\u065f]/g,'').replace(/\s+/g,' ').trim():'';
 const values=[o?.included,o?.excluded,o?.meals].map(clause);
 if(values.some(x=>!x||/^(?:غير (?:معلن|محدد|معروف|متاح|مذكور|معلوم|معلنه|محدده|موضح)(?: بالاعلان)?|لم يذكر|لم يعلن|(?:يحتاج|تحتاج) تاكيد(?:ا)?|[-—؟]+)$/.test(norm(x))))return null;
 return JSON.stringify(values);
}
function comparableSample222(rows){return rows.length>0&&rows.every(r=>typeof r.serviceBasis222==='string'&&r.serviceBasis222===rows[0].serviceBasis222)}
function fareIdentity66(o){return JSON.stringify([o.id,...fareTerms66(o),String(o.currency||'EGP').toUpperCase()])}
function isComplete(o,opts){
 const now=nowOf(opts);
 if(typeof DurationPrice119!=='undefined'&&!DurationPrice119.duration(o))return false;
 if(!o||!fixedFare66(o)||fareRisk95(o).fees||!validID(o.id)||o.paused||o.demo||o.estimateOnly106||o.flightExcluded105||o.airfareUnknown108||o.central107&&!o.flightIncluded||!Number.isFinite(Date.parse(o.until))||Date.parse(o.until)<=now||!Number.isInteger(o.days)||o.days<1||o.days>99||!Array.isArray(o.prices)||o.prices.length!==3||!String(o.hotel||'').trim()||!String(o.madina||'').trim())return false;
 if(!day(o.start)||o.start<new Date(now).toISOString().slice(0,10))return false;
 const end=o.returnDate||o.end;if(end&&(!day(end)||o.start&&(end<o.start||(Date.parse(end)-Date.parse(o.start))/86400000+1!==o.days)))return false;
 // A known public row source is mandatory. The app's owner-brand approved asset can be recognized by caller's explicit adapter only.
 try{if(typeof opts.eligible!=='function'||opts.eligible(o)!==true||typeof opts.partial!=='function'||opts.partial(o)!==false)return false}catch(e){return false}
 return true
}
// Conservative exact duplicate identity; ambiguous repeated ID with differing fields is dropped instead of choosing a price.
function stableKey(o,r,price,currency,season,airport){return JSON.stringify([...fareTerms66(o),airport,season,currency,r,price])}
function rows(opts){
 if(g.SafirControl81&&!g.SafirControl81.fresh())return [];
 let input;try{input=typeof opts.offers==='function'?opts.offers():opts.offers}catch(e){return []}
 if(!Array.isArray(input))return [];
 const byID=new Map(),conflicts=new Set();
 for(const o of input){if(!o||!validID(o.id))continue;const prev=byID.get(o.id);if(!prev){byID.set(o.id,o);continue}const signature=x=>JSON.stringify([fareIdentity66(x),x.season,x.prices,x.paused,x.until]);if(signature(prev)!==signature(o))conflicts.add(o.id)}
 const seen=new Set(),out=[];
 for(const [id,o] of [...byID].sort((a,b)=>a[0].localeCompare(b[0]))){
  if(conflicts.has(id)||g.SafirControl81?.hasChanged(o)||!isComplete(o,opts))continue;
  const currency=String(o.currency||opts.defaultCurrency||'').toUpperCase(),season=seasonOf(o),airport=airportOf(o.airport);
  if(!/^[A-Z]{3}$/.test(currency)||!season||!airport||!norm(o.license||o.company))continue;
  const verified=[o.verified,o.priceReviewDate].filter(x=>day(x)&&x<=new Date(nowOf(opts)).toISOString().slice(0,10)).sort().pop()||'';
  const src=String(o.sourceLabel||'').trim();let owner=false;try{owner=typeof opts.ownerSource==='function'&&opts.ownerSource(o)===true}catch(e){}if(!verified&&!src&&!owner)continue;
  for(let r=0;r<3;r++){const price=o.prices[r];if(!isPrice(price))continue;
   const key=stableKey(o,r,price,currency,season,airport);if(seen.has(key))continue;seen.add(key);
   out.push({id,provider:norm(o.license||o.company),makkahTarget:targetKey(o.hotel),madinaTarget:targetKey(o.madina),company:String(o.company||''),title:String(o.title||''),room:r,currency,season,airport,days:o.days,start:day(o.start)?o.start:'',price,verified,source:src,serviceBasis222:serviceBasis222(o),identity:JSON.stringify([fareIdentity66(o),airport,season,currency,r])})
  }
 }
 return out
}
const groupKey=r=>JSON.stringify([r.room,r.currency,r.season,r.airport,r.days]);
function statistical(a){const sorted=a.map(x=>x.price).sort((a,b)=>a-b),n=sorted.length;if(!n)return null;const m=Math.floor(n/2),dates=a.map(x=>x.verified).filter(Boolean).sort();return {count:n,providers:new Set(a.map(x=>x.provider)).size,min:sorted[0],max:sorted[n-1],median:n%2?sorted[m]:(sorted[m-1]+sorted[m])/2,mean:sorted.reduce((s,x)=>s+x,0)/n,oldest:dates[0]||'',newest:dates.at(-1)||'',freshnessKnown:dates.length,ids:a.map(x=>x.id).sort()}}
function groups(rs){const m=new Map();for(const r of rs){const k=groupKey(r);if(!m.has(k))m.set(k,[]);m.get(k).push(r)}return [...m].map(([key,rows])=>({key,room:rows[0].room,currency:rows[0].currency,season:rows[0].season,airport:rows[0].airport,days:rows[0].days,rows,stats:statistical(rows),comparable:comparableSample222(rows)})).sort((a,b)=>a.room-b.room||a.currency.localeCompare(b.currency)||SEASONS.indexOf(a.season)-SEASONS.indexOf(b.season)||a.airport.localeCompare(b.airport)||a.days-b.days)}
// Partition exact documented terms within the existing category without changing
// its persisted criterion or mixing unknown terms. Unknown rows remain browsable.
function cohorts234(group){
 if(!group)return [];
 if(group.comparable)return [{...group,basis:group.rows[0].serviceBasis222,cohortId:'only'}];
 const known=new Map(),unknown=[];
 for(const r of group.rows){const basis=typeof r.serviceBasis222==='string'&&r.serviceBasis222?r.serviceBasis222:null;if(!basis)unknown.push(r);else{if(!known.has(basis))known.set(basis,[]);known.get(basis).push(r)}}
 const cohorts=[...known].map(([basis,rows])=>({...group,key:JSON.stringify([group.key,basis]),basis,cohortId:basis,rows,stats:statistical(rows),comparable:true})).sort((a,b)=>b.stats.count-a.stats.count||b.stats.providers-a.stats.providers||a.basis.localeCompare(b.basis));
 if(unknown.length)cohorts.push({...group,key:JSON.stringify([group.key,null]),basis:null,cohortId:'unknown',rows:unknown,stats:statistical(unknown),comparable:false});
 return cohorts
}
function quote(group,value){if(!group||!isPrice(value))return {status:'invalid',label:'أدخل سعر الفرد والتسكين والموسم والمطار والمدة المطابقة.'};const s=group.stats;if(group.comparable!==true)return {status:'insufficient',label:'المكونات المعلنة أو الإضافات والوجبات مختلفة أو ناقصة؛ مش هنحكم على السعر بالمقارنة بين خدمات غير متطابقة.'};if(s.count<3||s.providers<2)return {status:'insufficient',label:'العينة قليلة ولا تكفي للحكم على مناسبة السعر.',stats:s};const status=value<s.min?'below':value>s.max?'above':'within';return {status,label:{below:'السعر أقل من أسعار العينة المطابقة؛ راجع المكونات والتوفر.',above:'السعر أعلى من نطاق العينة المطابقة؛ راجع تفاصيل الخدمة.',within:'السعر داخل نطاق العينة المطابقة؛ قارن المكونات والفندق قبل الحجز.'}[status],deltaMedian:value-s.median,stats:s}}
// Follow exact named company/hotel targets, never fuzzy-match or infer unknown names.
const WATCH_TARGETS=['companyTarget','makkahTarget','madinaTarget'];
function targetKey(v){
 if(typeof v!=='string'||v.length>160||/[\x00-\x1f\x7f<>]/.test(v))return '';
 const x=norm(v);return x&&!/^(?:غير (?:معلن|محدد|معروف|متاح|مذكور|معلوم)|لم (?:يذكر|يعلن)|يحتاج تاكيد|فندق غير محدد|[-–—؟]+)$/.test(x)?x:'';
}
function watchTargetValues(o){return {companyTarget:targetKey(String(o.license||o.company||'')),makkahTarget:targetKey(o.hotel),madinaTarget:targetKey(o.madina)}}
function watchTargetChoices(opts){
 const maps=Object.fromEntries(WATCH_TARGETS.map(k=>[k,new Map()]));let offers;
 try{offers=typeof opts.offers==='function'?opts.offers():opts.offers}catch(_){return maps}
 for(const o of Array.isArray(offers)?offers:[]){if(!o)continue;try{if(typeof opts.eligible!=='function'||opts.eligible(o)!==true)continue}catch(_){continue}
  const keys=watchTargetValues(o),labels={companyTarget:o.company,makkahTarget:o.hotel,madinaTarget:o.madina};
  for(const k of WATCH_TARGETS)if(keys[k]&&typeof labels[k]==='string'&&labels[k].trim()&&!maps[k].has(keys[k]))maps[k].set(keys[k],labels[k].trim())
 }return maps;
}
const hasTarget=c=>WATCH_TARGETS.some(k=>!!c[k]);
function validCriterion(c){
 if(!obj(c)||!validID(c.id)||['__proto__','constructor','prototype'].includes(c.id)||!Number.isInteger(c.room)||c.room<0||c.room>=3||!/^[A-Z]{3}$/.test(c.currency)||typeof c.paused!=='boolean'||c.from&&!day(c.from)||c.to&&!day(c.to)||c.from&&c.to&&c.from>c.to)return false;
 if(WATCH_TARGETS.some(k=>c[k]!==undefined&&(typeof c[k]!=='string'||c[k]!==''&&targetKey(c[k])!==c[k])))return false;
 const named=hasTarget(c),duration=Number.isInteger(c.days)&&c.days>=1&&c.days<=99;
 return (SEASONS.includes(c.season)||named&&c.season==='')&&(!!airportOf(c.airport)||named&&c.airport==='')&&(duration||named&&c.days===null)&&(isPrice(c.budget)||named&&c.budget===null);
}
function criterion(input,id){
 const rawAirport=String(input.airport||'');const airport=airportOf(rawAirport);if(rawAirport&&!airport)return null;
 const c={id,room:Number(input.room),currency:String(input.currency||''),season:String(input.season||''),airport,days:input.days===null||input.days===''?null:Number(input.days),budget:input.budget===null||input.budget===''?null:Number(input.budget),paused:!!input.paused,from:String(input.from||''),to:String(input.to||'')};
 for(const k of WATCH_TARGETS){if(input[k]===undefined||input[k]==='')continue;const target=targetKey(input[k]);if(!target)return null;c[k]=target}
 return validCriterion(c)?c:null;
}
function match(c,r){return validCriterion(c)&&!c.paused&&c.room===r.room&&c.currency===r.currency&&(!c.season||c.season===r.season)&&(!c.airport||c.airport===r.airport)&&(!c.days||c.days===r.days)&&(c.budget===null||r.price<=c.budget)&&(!c.from||r.start&&r.start>=c.from)&&(!c.to||r.start&&r.start<=c.to)&&(!c.companyTarget||c.companyTarget===r.provider)&&(!c.makkahTarget||c.makkahTarget===r.makkahTarget)&&(!c.madinaTarget||c.madinaTarget===r.madinaTarget)}
const empty=()=>({version:1,watches:[],seen:{},history:{}});
function readState(storage){
 try{if(!storage||typeof storage.getItem!=='function')return {state:empty(),error:true};let raw=storage.getItem(KEY);if(raw===null)return {state:empty(),error:false};const p=JSON.parse(raw);
 if(Array.isArray(p))return p.length<=20&&p.every(validCriterion)&&new Set(p.map(c=>c.id)).size===p.length?{state:{...empty(),watches:p},error:false,migrated:true}:{state:empty(),error:true};
 if(!obj(p)||p.version!==1||!Array.isArray(p.watches)||!obj(p.seen)||!obj(p.history)||p.watches.length>20||!p.watches.every(validCriterion)||new Set(p.watches.map(c=>c.id)).size!==p.watches.length)return {state:empty(),error:true};
 return {state:p,error:false}
 }catch(e){return {state:empty(),error:true}}
}
function writeState(storage,p){try{const raw=JSON.stringify(p);storage.setItem(KEY,raw);return storage.getItem(KEY)===raw}catch(e){return false}}
function baselineWatch134(opts,c){const out=Object.create(null),basis=Object.create(null);for(const r of rows(opts).filter(r=>match({...c,paused:false},r))){const k='offer:'+r.id+':'+r.room;out[k]=r.price;basis[k]=r.identity||''}return{out,basis}}
function setBaselineWatch134(state,opts,c){const x=baselineWatch134(opts,c);state.seen[c.id]=x.out;if(!obj(state.watchBasis134))state.watchBasis134={};state.watchBasis134[c.id]=x.basis;if(Array.isArray(state.watchAlerts134))state.watchAlerts134=state.watchAlerts134.filter(a=>a.watchId!==c.id)}
function changeWatch(opts,input,id){
 if(g.SafirControl81&&(!g.SafirControl81.fresh()||g.safirRevisionPending50?.()))return false;
 const {state,error}=readState(opts.storage);if(error)return false;
 if(id&&state.watches.some(c=>c.id===id)){const prior=state.watches.find(c=>c.id===id),next=criterion(input,id);if(!next)return false;state.watches=state.watches.map(c=>c.id===id?next:c);if(JSON.stringify({...prior,paused:false})!==JSON.stringify({...next,paused:false}))setBaselineWatch134(state,opts,next);return writeState(opts.storage,state)}
 let fresh='watch_'+nowOf(opts).toString(36)+'_'+Math.random().toString(36).slice(2,9);while(state.watches.some(c=>c.id===fresh))fresh+='x';const c=criterion(input,fresh);if(!c)return false;const fields=x=>JSON.stringify({...x,id:'',paused:false}),prior=state.watches.find(x=>fields(x)===fields(c));if(prior){if(prior.paused&&!c.paused){prior.paused=false;setBaselineWatch134(state,opts,prior);return writeState(opts.storage,state)}return true}if(state.watches.length>=20)return false;state.watches.push(c);setBaselineWatch134(state,opts,c);return writeState(opts.storage,state)
}
function removeWatch(opts,id){const {state,error}=readState(opts.storage);if(error)return false;state.watches=state.watches.filter(c=>c.id!==id);delete state.seen[id];if(obj(state.watchBasis134))delete state.watchBasis134[id];if(Array.isArray(state.watchAlerts134))state.watchAlerts134=state.watchAlerts134.filter(a=>a.watchId!==id);return writeState(opts.storage,state)}
function pauseWatch(opts,id){const {state,error}=readState(opts.storage);if(error)return false;const c=state.watches.find(c=>c.id===id);if(!c)return false;c.paused=!c.paused;if(!c.paused){if(g.SafirControl81&&(!g.SafirControl81.fresh()||g.safirRevisionPending50?.()))return false;setBaselineWatch134(state,opts,c)}else if(Array.isArray(state.watchAlerts134))state.watchAlerts134=state.watchAlerts134.filter(a=>a.watchId!==id);return writeState(opts.storage,state)}
// Local price-change history: compare exact unchanged offer identity, only complete active fares.
// Keep the latest real catalogue change on the device; first view creates a baseline without claiming changes.
const PRICE_KEY66='safir-market-prices66-v1';
function controlDocumented66(r){try{const o=typeof g.activeBooking112==='function'?g.activeBooking112(r.id):g.SafirControl81.getFeed().offers.find(x=>x.id===r.id);return !!o&&!o.paused&&fixedFare66(o)&&!fareRisk95(o).fees&&!g.SafirControl81.hasChanged(o)&&o.prices?.[r.room]===r.price&&r.identity===JSON.stringify([fareIdentity66(o),airportOf(o.airport),seasonOf(o),String(o.currency||'EGP').toUpperCase(),r.room])}catch(_){return false}}
function priceChanges66(opts,rs){
 if(g.SafirControl81&&!g.SafirControl81.fresh())return [];
 if(g.SafirControl81)rs=rs.filter(controlDocumented66);
 const stable=rs.filter(r=>r.start&&r.identity).sort((a,b)=>a.identity.localeCompare(b.identity));
 if(stable.length>5000)return [];
 const current=stable.map(r=>[r.identity,r.price]);let prior;
 try{const raw=opts.storage.getItem(PRICE_KEY66);if(raw&&raw.length>2500000)return [];prior=raw?JSON.parse(raw):null;
 if(prior&&(!Array.isArray(prior.rows)||prior.rows.length>5000||!prior.rows.every(x=>Array.isArray(x)&&x.length===2&&typeof x[0]==='string'&&isPrice(x[1]))||!Array.isArray(prior.changes)||prior.changes.length>500))return [];
 const exact=prior&&JSON.stringify(prior.rows)===JSON.stringify(current),map=new Map(prior?.rows||[]);
 if(exact)return prior.changes.filter(x=>Array.isArray(x)&&x.length===3&&typeof x[0]==='string'&&isPrice(x[1])&&isPrice(x[2])&&x[1]!==x[2]&&stable.some(r=>r.identity===x[0]&&r.price===x[2]));
 // If the data is temporarily unavailable, retain baseline instead of treating an empty feed as changes.
 if(!current.length)return [];
 const changes=stable.filter(r=>map.has(r.identity)&&map.get(r.identity)!==r.price).map(r=>[r.identity,map.get(r.identity),r.price]).slice(0,500);
 opts.storage.setItem(PRICE_KEY66,JSON.stringify({rows:current,changes,date:new Date(nowOf(opts)).toISOString()}));return changes
 }catch{return []}
}
function calendar66(group,month){
 if(!group||!/^\d{4}-\d{2}$/.test(month)||!day(month+'-01'))return [];
 const by=new Map();
 for(const r of group.rows){if(!day(r.start)||!r.start.startsWith(month+'-'))continue;let a=by.get(r.start);if(!a)by.set(r.start,a=[]);a.push(r)}
 return [...by].sort((a,b)=>a[0].localeCompare(b[0])).map(([date,rows])=>({date,rows:rows.sort((a,b)=>a.price-b.price||a.id.localeCompare(b.id)),min:comparableSample222(rows)?Math.min(...rows.map(r=>r.price)):null}));
}
function ackWatch134(opts,watchId){const {state,error}=readState(opts.storage);if(error)return false;const all=Array.isArray(state.watchAlerts134)?state.watchAlerts134:[],ack=new Set(all.filter(a=>a.watchId===watchId).map(a=>a.offerId+'|'+a.room));state.watchAlerts134=all.filter(a=>!ack.has(a.offerId+'|'+a.room));return writeState(opts.storage,state)}
function scan(opts){
 if(g.SafirControl81&&(!g.SafirControl81.fresh()||g.safirRevisionPending50?.()))return {alerts:[],matches:[],changes:[],storageError:false,stale:true};
 const rs=rows(opts),changes=priceChanges66(opts,rs),{state,error}=readState(opts.storage);if(error)return {alerts:[],matches:[],storageError:true};
 const before=JSON.stringify(state),matches=[],current=new Map();if(!obj(state.watchBasis134))state.watchBasis134={};
 let stored=Array.isArray(state.watchAlerts134)?state.watchAlerts134.filter(a=>obj(a)&&validID(a.watchId)&&validID(a.offerId)&&Number.isInteger(a.room)&&a.room>=0&&a.room<3&&isPrice(a.price)&&typeof a.identity==='string'&&a.identity.length<=1500).slice(-100):[];
 for(const c of state.watches){if(c.paused)continue;const hits=rs.filter(r=>match(c,r)).sort((a,b)=>a.price-b.price||a.id.localeCompare(b.id));matches.push({criterion:c,rows:hits});
  const hadBaseline=obj(state.seen[c.id])&&obj(state.watchBasis134[c.id]),seen=hadBaseline?state.seen[c.id]:Object.create(null),basis=hadBaseline?state.watchBasis134[c.id]:Object.create(null);
  for(const r of hits){const k='offer:'+r.id+':'+r.room,ck=c.id+'|'+k;current.set(ck,r);const prior=Object.prototype.hasOwnProperty.call(seen,k)?seen[k]:null,oldBasis=basis[k];
   if(hadBaseline&&(!isPrice(prior)||oldBasis===r.identity&&r.price<prior)){stored=stored.filter(a=>!(a.watchId===c.id&&a.offerId===r.id&&a.room===r.room));stored.push({watchId:c.id,offerId:r.id,room:r.room,price:r.price,identity:r.identity||'',from:isPrice(prior)?prior:null})}
   seen[k]=r.price;basis[k]=r.identity||'';
  }
  if(Object.keys(seen).length>2500||Object.keys(basis).length>2500)return {alerts:[],matches,storageError:true};
  state.seen[c.id]=seen;state.watchBasis134[c.id]=basis;
 }
 state.watchAlerts134=stored.filter(a=>{const r=current.get(a.watchId+'|offer:'+a.offerId+':'+a.room);return r&&r.price===a.price&&(r.identity||'')===a.identity}).slice(-100);
 if(JSON.stringify(state)!==before&&!writeState(opts.storage,state))return {alerts:[],matches,storageError:true};
 const seen=new Set(),alerts=state.watchAlerts134.flatMap(a=>{const r=current.get(a.watchId+'|offer:'+a.offerId+':'+a.room),key=a.offerId+':'+a.room;if(!r||seen.has(key))return [];seen.add(key);return [{watchId:a.watchId,offer:r,from:a.from}]});
 return {alerts,matches,changes,storageError:false}
}
function history(opts,group){
 if(g.SafirControl81&&(!g.SafirControl81.fresh()||group&&!group.rows.every(controlDocumented66)))return {label:'لا توجد مقارنة موثقة حديثًا لهذه الفئة'};
 if(!group||group.comparable!==true||group.stats.count<3||group.stats.providers<2)return {label:'لا توجد مقارنة تاريخية كافية'};
 const {state,error}=readState(opts.storage);if(error)return {label:'لا توجد مقارنة تاريخية كافية؛ الحفظ المحلي غير متاح'};
 const date=new Date(nowOf(opts)).toISOString().slice(0,10),idKey=JSON.stringify(group.rows.map(r=>r.identity).sort());
 const list=Array.isArray(state.history[group.key])?state.history[group.key].filter(x=>day(x.date)&&isPrice(x.median)&&typeof x.ids==='string').slice(-12):[];
 const prior=list.filter(x=>x.date<date&&x.ids===idKey).at(-1);
 const sameDay=list.findIndex(x=>x.date===date);const snap={date,median:group.stats.median,ids:idKey};
 if(sameDay>=0)list[sameDay]=snap;else list.push(snap);state.history[group.key]=list.slice(-12);
 if(Object.keys(state.history).length>200||!writeState(opts.storage,state))return {label:'لا توجد مقارنة تاريخية كافية؛ لم يُحفظ القياس'};
 if(!prior)return {label:'لا توجد مقارنة تاريخية كافية'};
 return {label:'فرق وسيط نفس مجموعة البرامج بين نسختين محليتين محفوظتين (ليس اتجاهًا للسوق)',date:prior.date,delta:group.stats.median-prior.median}
}
function label(group){return ROOMS[group.room]+' · '+group.currency+' · '+group.season+' · '+group.airport+' · '+group.days+' يوم'}
// Separate descriptive advertised-price chart. It never substitutes for the strict comparable market index.
function advertisedSeason242(opts,room=0,duration=15,basis='fixed',airport=''){
 if(g.SafirControl81&&!g.SafirControl81.fresh())return [];
 let offers;try{offers=typeof opts.offers==='function'?opts.offers():opts.offers}catch{return []}
 if(!Array.isArray(offers)||!Number.isInteger(room)||room<0||room>2||!Number.isInteger(duration)||duration<1||duration>99||!['fixed','excluded','variable','unknown'].includes(basis))return [];
 const map=new Map(),ids=new Set(),now=nowOf(opts);
 for(const o of offers){
  if(!o||!validID(o.id)||ids.has(o.id)||o.demo||o.paused||!Number.isFinite(Date.parse(o.until))||Date.parse(o.until)<=now||o.start&&(!day(o.start)||o.start<new Date(now).toISOString().slice(0,10)))continue;
  try{if(opts.eligible(o)!==true)continue}catch{continue}
  if(g.SafirControl81?.hasChanged(o))continue;
  const actual=g.DurationPrice119?.duration(o)??(typeof g.DurationPrice119==='undefined'?o.days:null),season=seasonOf(o),a=airportOf(o.airport),price=o.prices?.[room],r=fareRisk95(o);
  if(actual!==duration||!season||airport&&a!==airport||!isPrice(price)||String(o.currency||opts.defaultCurrency||'').toUpperCase()!=='EGP')continue;
  const fare=o.flightExcluded105?'excluded':r.air||r.fx||r.fees||r.starting?'variable':fixedFare66(o)?'fixed':'unknown';
  if(fare!==basis)continue;
  const provider=norm(o.license||o.company);if(!provider)continue;ids.add(o.id);
  if(!map.has(season))map.set(season,[]);map.get(season).push({price,provider,id:o.id,verified:day(o.verified)?o.verified:''});
 }
 return SEASONS.filter(x=>map.has(x)).map(season=>{const st=statistical(map.get(season));return {season,count:st.count,providers:st.providers,median:st.count>=3&&st.providers>=2?st.median:null}});
}
function seasonChart242(opts,doc){
 const E=(tag,t)=>{const e=doc.createElement(tag);if(t!==undefined)e.textContent=t;return e};
 const block=E('details');block.className='market-season242';block.append(E('summary','أسعار العمرة حسب الموسم'),E('p','وصف للأسعار المعلنة من كتالوج سفير، مش متوسط السوق أو تكلفة نهائية. اختر نفس المدة والتسكين وأساس الطيران. الخدمات والفنادق قد تختلف بين العروض.'));
 const control=E('div');control.className='market-season-controls242';
 const choose=(title,options,value)=>{const l=E('label',title),sel=E('select');for(const [k,t] of options){const x=E('option',t);x.value=k;sel.append(x)}sel.value=String(value);sel.onchange=draw;l.append(sel);control.append(l);return sel};
 const r=choose('الغرفة',ROOMS.map((t,i)=>[String(i),t]),0),duration=choose('المدة',Array.from({length:31},(_,i)=>[String(i+5),(i+5)+' يوم']),15),b=choose('أساس السعر',[['fixed','الطيران مشمول حسب الإعلان'],['excluded','بدون طيران'],['variable','تقديري أو متغير'],['unknown','الشمول غير واضح']],'fixed'),a=choose('مطار السفر',[['','كل المطارات'],...AIRPORTS.map(x=>[x,x])],'');
 const chart=E('div');chart.className='market-season-bars242';chart.setAttribute('aria-live','polite');block.append(control,chart);
 function draw(){chart.replaceChildren();const rows=advertisedSeason242(opts,+r.value,+duration.value,b.value,a.value),known=rows.filter(x=>x.median!==null),max=Math.max(0,...known.map(x=>x.median));
 if(!rows.length){chart.append(E('p','مفيش عروض مطابقة للاختيارات دي. جرّب مدة أو أساس سعر تاني.'));return}
 for(const row of rows){const item=E('div');item.className='market-season-row242';const label=E('div');label.append(E('strong',row.season),E('small',row.count+' عرض · '+row.providers+' جهة'));item.append(label);
 if(row.median===null)item.append(E('p','عينة محدودة: مفيش وسيط موثوق'));
 else{const track=E('div');track.className='market-season-track242';const bar=E('div');bar.className='market-season-bar242';bar.style.width=(row.median/max*100).toFixed(1)+'%';bar.setAttribute('aria-hidden','true');track.append(bar);item.append(E('b',fmt(row.median)+' ج'),track)}
 chart.append(item)}
 chart.append(E('small','الوسيط بيظهر لما فيه ٣ عروض على الأقل من جهتين مختلفتين. لا تعتبره مقارنة متجانسة؛ راجع مؤشر الأسعار الدقيق.'))
 }
 draw();return block;
}
function mount(root,opts){
 if(!root||!root.ownerDocument)return;const doc=root.ownerDocument,elem=(tag,text,attrs={})=>{const e=doc.createElement(tag);if(text!==undefined)e.textContent=text;for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));return e},append=(n,...a)=>{n.append(...a);return n};
 let selected='',selectedCohort='',editID='',msg='',quoteValue='',dateFrom='',dateTo='',budgetValue='',watchSpec=null,calendarMonth='',calendarDate='';
 const makeBtn=(s,f)=>{const b=elem('button',s,{type:'button'});b.onclick=f;return b};
 const section=(title)=>append(elem('section',undefined,{class:'card market117-card'}),elem('h3',title));
 const input=(id,type,placeholder,value)=>elem('input',undefined,{id,type,placeholder,value:value||'',...(type==='number'?{min:1,max:100000000,step:'any'}:{})});
 const field=(labelText,e)=>append(elem('label',labelText),e);
 const select=(id,choices,v)=>{const e=elem('select',undefined,{id});for(const [key,label] of choices){const o=elem('option',label,{value:key});o.selected=String(key)===String(v);e.append(o)}return e};
 function render(){
  if(g.SafirControl81&&!g.SafirControl81.fresh()){if(!root.querySelector('[data-market-control-stale]'))root.prepend(elem('p',g.SafirControl81.staleNote(),{class:'notice',role:'status','data-market-control-stale':''}));return}
  const gs=groups(rows(opts));if(!gs.some(g=>g.key===selected))selected=gs[0]?.key||'';
  const baseGroup=gs.find(g=>g.key===selected),cohorts=cohorts234(baseGroup),result=scan(opts);
  if(!cohorts.some(g=>g.cohortId===selectedCohort))selectedCohort=cohorts[0]?.cohortId||'';
  const current=cohorts.find(g=>g.cohortId===selectedCohort);
  root.replaceChildren(elem('h2','مؤشر أسعار العمرة وصياد الفرص'),elem('p','مقارنة عينة من الأسعار المعلنة للخدمات الموضحة، التي ذكرت شمول الطيران من غير أساس تذكرة متغير، حسب نفس التسكين والعملة والموسم والمطار والمدة. بنعرض المؤشر بس لما بنود الشمول والإضافات والوجبات المعلنة تتطابق. السعر النهائي والتوفر حسب تأكيد الشركة؛ مش تقييم نهائي للجودة.',{class:'sub'}));
  const pick=elem('select',undefined,{id:'market117-group','aria-label':'فئة المقارنة'});for(const x of gs){const o=elem('option',label(x),{value:x.key});o.selected=x.key===selected;pick.append(o)}pick.onchange=()=>{selected=pick.value;selectedCohort='';calendarMonth=calendarDate='';quoteValue='';if(!editID)watchSpec=null;render();root.querySelector('#market117-group')?.focus()};
  const shared=elem('div',undefined,{class:'planning201-shared'});if(!gs.length){const unavailable=elem('option','لا توجد فئات متجانسة حاليًا',{value:''});pick.append(unavailable);pick.disabled=true}shared.append(field('اختر الفئة حسب الموسم والمطار والمدة',pick));
  if(cohorts.length>1){const basisSelect=select('market234-cohort',cohorts.map((g,i)=>[g.cohortId,(g.comparable?'مجموعة شروط معلنة '+(i+1):'المكونات تحتاج تأكيدًا')+' · '+g.stats.count+' عرض']),selectedCohort);basisSelect.onchange=()=>{selectedCohort=basisSelect.value;calendarMonth=calendarDate=quoteValue='';render();root.querySelector('#market234-cohort')?.focus()};shared.append(field('مكونات السعر داخل الفئة',basisSelect),elem('small','قسمنا '+baseGroup.stats.count+' عرض حسب مكونات السعر المعلنة، من غير جمع الشروط المختلفة. اختر المجموعة اللي تناسبك.'))}
  root.append(shared);
  const board=section('لوحة الأسعار المعلنة');if(!gs.length)board.append(elem('p','مفيش حاليًا عينة كافية بأساس تكلفة ثابت وموسم ومطار ومدة محددة. باقي العروض متاحة في الكتالوج بأسعارها المعلنة مع توضيح التكاليف المتغيرة أو الناقصة.'),makeBtn('استعرض كل البرامج',()=>{if(typeof g.go==='function')g.go('home')}));
  if(!current)board.append(elem('small','عدم وجود عينة لا يعني عدم وجود برامج أو أن سعرها صفر.'));
  else{
   const t=current.stats,enough=current.comparable&&t.count>=3&&t.providers>=2;
   board.append(elem('p','عينة من كتالوج سفير: '+t.count+' عرض · '+t.providers+' جهة معلنة'));
   if(enough)board.append(elem('p','الأدنى '+fmt(t.min)+' · الأعلى '+fmt(t.max)+' '+current.currency+' · الوسيط '+fmt(t.median)+' · المتوسط '+fmt(t.mean)));
   else if(current.comparable)board.append(elem('p','العينة محدودة. بنعرض الأسعار الفردية المعلنة فقط؛ مش هنطلع أقل سعر عام أو نطاق أو وسيط من عدد غير كافٍ.'));
   else board.append(elem('p','بنود الشمول أو الإضافات والوجبات ناقصة. مش هنجمع الأسعار في أقل سعر أو نطاق أو وسيط يوحي إنها متساوية؛ تقدر تراجع كل عرض بنفسه.'));
   if(current.basis){try{const terms=JSON.parse(current.basis);if(Array.isArray(terms)&&terms.length===3){const details=elem('details');details.append(elem('summary','مكونات السعر المعلنة في المجموعة'),...terms.map((v,i)=>elem('p',['المشمول','غير المشمول والإضافات','الوجبات'][i]+': '+(typeof g.safePublicText100==='function'?g.safePublicText100(v):String(v).replace(/https?:\/\/\S+|www\.\S+/gi,'').replace(/(?:\+?20|0)[0-9٠-٩]{9,12}/g,'')).trim())));board.append(details)}}catch(_){}}
   board.append(elem('small',t.freshnessKnown?'رصد المصدر بتاريخ بين '+t.oldest+' و'+t.newest+' · '+t.freshnessKnown+' من '+t.count+' عرض لها تاريخ مراجعة':'تواريخ المصادر غير مؤرخة؛ لا يُفترض أنها حديثة'),elem('small','الوسيط يظهر من 3 عروض متوافقة على الأقل ومن جهتين مختلفتين؛ الأرقام ليست متوسط سوق مصر كله.'));
   if(!enough)for(const r of current.rows.slice(0,10)){const row=append(elem('div',undefined,{class:'market117-hit'}),elem('span',r.company+' · '+r.title+' · '+fmt(r.price)+' '+r.currency+' للفرد حسب الإعلان'));if(typeof opts.openOffer==='function')row.append(makeBtn('التفاصيل',()=>opts.openOffer(r.id,r.room)));board.append(row)}
   if(enough){const hist=history(opts,current);board.append(elem('p',hist.label+(hist.date?' · '+hist.date+' · فرق '+fmt(hist.delta)+' '+current.currency:''),{class:'sub'}))}
  }
  if(g.SafirControl81&&g.SafirControl81.getFeed().offers.some(o=>g.SafirControl81.hasChanged(o)))board.append(elem('p','الأسعار التي عدلتها الإدارة تظهر في الكتالوج؛ لا تدخل مؤشر الأسعار الموثقة لحين مراجعة شروط السعر والطيران.',{class:'sub'}));
  board.append(seasonChart242(opts,doc));
  const panels=[['index','مؤشر الأسعار',board]];
  // One shared exact category selector drives the calendar, price indicator and review.
  const cal=section('تقويم أسعار السفر');
  cal.append(elem('p','المواعيد المعلنة في الفئة المختارة؛ الرقم في يوم فيه عرض واحد هو سعره المعلن؛ يظهر أقل سعر في يوم متعدد العروض فقط عند تطابق المكونات المعلنة. اليوم الفاضي لا يعني إن مفيش رحلات، بس مفيش سعر مكتمل مطابق في بياناتنا.',{class:'sub'}));
  const months=[...new Set((current?.rows||[]).filter(r=>day(r.start)).map(r=>r.start.slice(0,7)))].sort();
  if(!months.length)cal.append(elem('p','مفيش مواعيد معلنة بتاريخ محدد في الفئة دي.'));
  else{
   if(!months.includes(calendarMonth)){calendarMonth=months[0];calendarDate=''}
   const monthPick=select('market66Month',months.map(m=>[m,new Intl.DateTimeFormat('ar-EG',{year:'numeric',month:'long',timeZone:'UTC'}).format(new Date(m+'-01T00:00:00Z'))]),calendarMonth);
   monthPick.onchange=()=>{calendarMonth=monthPick.value;calendarDate='';render()};
   cal.append(field('شهر السفر',monthPick));
   const dates=calendar66(current,calendarMonth),by=new Map(dates.map(x=>[x.date,x]));
   const holder=elem('div',undefined,{class:'market66-calendar','aria-label':'تقويم شهر السفر'});
   ['س','ح','ن','ث','ر','خ','ج'].forEach((d,i)=>holder.append(elem('strong',d,{'aria-label':['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'][i]})));
   const first=new Date(calendarMonth+'-01T00:00:00Z'),offset=(first.getUTCDay()+1)%7;
   for(let j=0;j<offset;j++)holder.append(elem('span','',{'aria-hidden':'true'}));
   const days=new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+1,0)).getUTCDate();
   for(let j=1;j<=days;j++){const date=calendarMonth+'-'+String(j).padStart(2,'0'),item=by.get(date);
    if(!item){holder.append(elem('div',String(j),{class:'market66-noDate','aria-label':date+' لا يوجد سعر مطابق معلن'}));continue}
    const b=makeBtn('',()=>{calendarDate=date;render();document.getElementById('market66-date-results')?.scrollIntoView({block:'nearest'});});b.className='market66-date';b.setAttribute('aria-pressed',String(calendarDate===date));b.setAttribute('aria-label',date+' '+(item.min!==null?(item.rows.length===1?'سعر معلن ':'أقل سعر ')+fmt(item.min)+' '+current.currency:item.rows.length+' عرض، راجع التفاصيل')+'، '+item.rows.length+' عرض');
    b.append(elem('b',String(j)),elem('small',item.min!==null?fmt(item.min):item.rows.length+' عرض'));holder.append(b)
   }
   cal.append(holder);
   const chosen=by.get(calendarDate);if(chosen){const hits=elem('div',undefined,{id:'market66-date-results'});hits.append(elem('h4',chosen.date+' · '+chosen.rows.length+' عرض'));for(const r of chosen.rows){const result=append(elem('div',undefined,{class:'market117-hit'}),elem('span',r.company+' · '+r.title+' · '+fmt(r.price)+' '+r.currency));if(typeof opts.openOffer==='function')result.append(makeBtn('التفاصيل',()=>opts.openOffer(r.id,r.room)));hits.append(result)}cal.append(hits)}
  }
  panels.push(['calendar','تقويم السفر',cal]);
  const changed=section('آخر تغيّرات الأسعار عندك');
  changed.append(elem('p','نقارن نفس البرنامج ونفس تفاصيله وتسكينه بين نسختين حقيقيتين شاهدتهما على هذا الجهاز؛ مش سجل يومي للسوق ولا إشعار خارجي.',{class:'sub'}));
  const prior=new Map((result.changes||[]).map(x=>[x[0],x]));const changeRows=(current?.rows||[]).filter(r=>prior.has(r.identity));
  if(!changeRows.length)changed.append(elem('p','مفيش تغيّر سعر موثق لهذه الفئة منذ حفظ آخر مقارنة فعلية، أو دي أول زيارة.'));
  else for(const r of changeRows.slice(0,15)){const [,before,after]=prior.get(r.identity);const row=append(elem('div',undefined,{class:'market117-hit'}),elem('span',r.company+' · '+r.title+' · '+fmt(before)+' ← '+fmt(after)+' '+r.currency+' ('+(after<before?'انخفض':'ارتفع')+' '+fmt(Math.abs(after-before)) +')'));if(typeof opts.openOffer==='function')row.append(makeBtn('التفاصيل',()=>opts.openOffer(r.id,r.room)));changed.append(row)}
  panels.push(['changes','تغير الأسعار',changed]);

  const calc=section('هل السعر ده مناسب؟'),val=input('market117-quote','number','سعر الفرد',quoteValue),out=elem('p','',{role:'status'});
  calc.append(field('سعر الفرد في نفس الفئة والعملة',val),makeBtn('راجع السعر',()=>{quoteValue=val.value;const r=quote(current,Number(quoteValue));out.textContent=r.label+(Number.isFinite(r.deltaMedian)?' فرق الوسيط: '+fmt(r.deltaMedian)+' '+current.currency:'')}),out);panels.push(['review','تقييم عرض',calc]);
  const watch=section('صياد الفرص على جهازك');watch.append(elem('p','تابع شركة أو فندق بتحبه، أو اختار الموسم والمطار والمدة والحد الأقصى للسعر. هنوريك العروض الجديدة المكتملة والسعر الأقل لما تفتح سفير أو تحدّثه. المتابعة على الجهاز ده بس، ومفيش رسائل أو إشعارات في الخلفية.',{class:'sub'}));
  const wspec=watchSpec||current||{room:0,currency:opts.defaultCurrency||'EGP',season:'شعبان',airport:'برج العرب',days:15};
  const wr=select('market117-watchroom',ROOMS.map((v,i)=>[i,v]),wspec.room),wc=select('market117-watchcurrency',[...new Set([opts.defaultCurrency||'EGP',...gs.map(x=>x.currency),wspec.currency])].map(x=>[x,x]),wspec.currency),ws=select('market117-watchseason',[['','أي موسم'],...SEASONS.map(x=>[x,x])],wspec.season),wa=select('market117-watchairport',[['','أي مطار'],...AIRPORTS.map(x=>[x,x])],wspec.airport),wd=input('market117-watchdays','number','عدد الأيام',wspec.days);
  const b=input('market117-budget','number','الميزانية للفرد',budgetValue),df=input('market117-from','date','',dateFrom),dt=input('market117-to','date','',dateTo);
  const choices=watchTargetChoices(opts),targetLabels={companyTarget:'شركة السياحة',makkahTarget:'فندق مكة',madinaTarget:'فندق المدينة'};
  const targetName=(k,v)=>choices[k].get(v)||v;
  const targetSelect=k=>{const list=[...choices[k]].sort((a,b)=>a[1].localeCompare(b[1],'ar'));if(wspec[k]&&!choices[k].has(wspec[k]))list.unshift([wspec[k],wspec[k]+' (محفوظ)']);return select('market117-'+k,[['','أي '+targetLabels[k]],...list],wspec[k]||'')};
  const ts=Object.fromEntries(WATCH_TARGETS.map(k=>[k,targetSelect(k)]));
  const readWatch=()=>({room:Number(wr.value),currency:wc.value,season:ws.value,airport:wa.value,days:wd.value,...Object.fromEntries(WATCH_TARGETS.map(k=>[k,ts[k].value]))});
  const onlyTarget=makeBtn('تابع من غير شروط تانية',()=>{if(!WATCH_TARGETS.some(k=>ts[k].value)){msg='اختار شركة أو فندق الأول.';watch.querySelector('[role=status]').textContent=msg;return}ws.value=wa.value=wd.value=b.value=df.value=dt.value=''});
  const watchLabel=c=>[ROOMS[c.room],c.currency,c.season,c.airport,c.days?c.days+' يوم':'',...WATCH_TARGETS.filter(k=>c[k]).map(k=>targetLabels[k]+': '+targetName(k,c[k]))].filter(Boolean).join(' · ');
  watch.append(...WATCH_TARGETS.map(k=>field(targetLabels[k]+' (اختياري)',ts[k])),onlyTarget,field('التسكين',wr),field('العملة',wc),field('الموسم',ws),field('مطار السفر',wa),field('مدة الرحلة بالأيام',wd),field('الحد الأقصى للفرد',b),field('السفر من (اختياري)',df),field('إلى (اختياري)',dt),makeBtn(editID?'حفظ التعديل':'احفظ معيار البحث',()=>{budgetValue=b.value;dateFrom=df.value;dateTo=dt.value;const wasPaused=!!(editID&&watchSpec?.paused);watchSpec={...readWatch(),paused:wasPaused};const ok=changeWatch(opts,{...watchSpec,budget:budgetValue,from:dateFrom,to:dateTo},editID||undefined);msg=ok?'حفظنالك المتابعة على الجهاز ده.':'اختار شركة أو فندق، أو كمّل الموسم والمطار والمدة والميزانية. راجع التاريخ ومساحة الحفظ.';if(ok){editID='';budgetValue=dateFrom=dateTo='';watchSpec=null}render()}),elem('p',msg,{role:'status'}));
  if(result.alerts.length)watch.append(elem('p',result.alerts.length+' فرصة جديدة أو سعر أقل في أحدث كتالوج محمّل.',{class:'notice',role:'status'}));
  const s=readState(opts.storage);if(s.error||result.storageError)watch.append(elem('p','الحفظ المحلي غير متاح؛ لن نفترض أن التنبيه تم حفظه.'));
  for(const c of s.state.watches){const item=append(elem('div',undefined,{class:'market117-watch'}),elem('b',watchLabel(c)+(c.budget===null?'':' · لحد '+fmt(c.budget))+(c.paused?' · موقوف':'')),elem('small',(c.from||c.to)?'تاريخ السفر: '+(c.from||'أي تاريخ')+' – '+(c.to||'أي تاريخ'):'أي تاريخ سفر معلوم داخل الفئة'));
   const hit=result.matches.find(m=>m.criterion.id===c.id)?.rows||[];
   item.append(elem('p',c.paused?'البحث متوقف':hit.length+' عرض مطابق حاليًا'));
   const notifications=new Map(result.alerts.filter(a=>a.watchId===c.id).map(a=>[a.offer.id+'|'+a.offer.room,a]));
   const ordered=hit.filter(r=>notifications.has(r.id+'|'+r.room)).concat(hit.filter(r=>!notifications.has(r.id+'|'+r.room)));
   const addHit=(container,r)=>{const line=append(elem('div',undefined,{class:'market117-hit'}),elem('span',r.company+' · '+r.title+' · '+fmt(r.price)+' '+r.currency));const update=notifications.get(r.id+'|'+r.room);if(update)line.append(elem('small',Number.isFinite(update.from)&&update.from>r.price?'السعر المعلن انخفض من '+fmt(update.from)+' إلى '+fmt(r.price)+' '+r.currency:'عرض مطابق جديد في آخر بيانات محمّلة',{class:'notice'}));if(typeof opts.openOffer==='function')line.append(makeBtn('التفاصيل',()=>opts.openOffer(r.id,r.room)));container.append(line)};
   for(const r of ordered.slice(0,6))addHit(item,r);
   if(ordered.length>6){const extra=elem('details');extra.append(elem('summary','اعرض باقي النتائج ('+(ordered.length-6)+')'));for(const r of ordered.slice(6))addHit(extra,r);item.append(extra)}
   if((s.state.watchAlerts134||[]).some(a=>a.watchId===c.id))item.append(makeBtn('تمت مراجعة التنبيهات',()=>{msg=ackWatch134(opts,c.id)?'تمت مراجعة التنبيهات المحلية.':'تعذر الحفظ.';render()}));item.append(makeBtn('تعديل',()=>{editID=c.id;watchSpec=c;selected=groupKey(c);selectedCohort='';budgetValue=c.budget===null?'':String(c.budget);dateFrom=c.from;dateTo=c.to;msg='عدّل المعيار ثم احفظ.';render()}),makeBtn(c.paused?'استئناف':'إيقاف',()=>{msg=pauseWatch(opts,c.id)?'تم تحديث البحث محليًا.':'تعذر الحفظ.';render()}),makeBtn('حذف',()=>{if(typeof g.confirm==='function'&&!g.confirm('حذف معيار البحث من هذا الجهاز؟'))return;msg=removeWatch(opts,c.id)?'تم حذف المعيار محليًا.':'تعذر الحذف.';if(editID===c.id){editID='';watchSpec=null;budgetValue=dateFrom=dateTo=''}render()}));watch.append(item)
  }
  panels.push(['watch','صياد الفرص',watch]);
  const box=section('بحث بالمصري');
  if(g.ArabicMarketSearch117&&typeof g.ArabicMarketSearch117.mount==='function'){
   g.ArabicMarketSearch117.mount(box,{defaultCurrency:opts.defaultCurrency||'EGP',onApply:c=>{editID='';watchSpec=c;budgetValue=String(c.budget);dateFrom=c.from||'';dateTo=c.to||'';msg='راجع المعايير المقروءة ثم اضغط حفظ. لم يتم حفظها تلقائيًا.';g.SafirPlanningTabs201?.choose('market','watch');render();g.SafirPlanningTabs201?.choose('market','watch',true)}})
  }else box.append(elem('p','البحث بالكلمات غير متاح حاليًا. يمكنك إدخال المعايير مباشرة في صياد الفرص.'));
  panels.push(['arabic','بحث بالمصري',box]);if(g.SafirPlanningTabs201)g.SafirPlanningTabs201.mount(root,'market',panels);else root.append(...panels.map(x=>x[2]));
 }
 if(!doc.getElementById('market66-calendar-style')){const style=elem('style',undefined,{id:'market66-calendar-style'});style.textContent='.market66-calendar{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;direction:rtl;text-align:center;margin:12px 0;align-items:stretch}.market66-calendar>strong{font-size:12px;color:#96743b}.market66-calendar .market66-date,.market66-noDate{min-width:0;min-height:54px;padding:3px 0!important;margin:0!important;border-radius:8px;text-align:center;font-variant-numeric:tabular-nums}.market66-date{background:#f7edda;color:#60451f;border:1px solid #d7bd88;font-family:inherit}.market66-date[aria-pressed=true]{background:#9c7436;color:#fff}.market66-calendar .market66-date small{display:block;font-size:clamp(9px,1.7vw,13px);line-height:1.45;overflow-wrap:anywhere}.market66-calendar .market66-noDate{color:#8f8572;background:#ece7dc55;font-size:14px;padding-top:6px!important}.market66-calendar .market66-date b{display:block;font-size:15px}';doc.head.append(style)}
 if(g.SafirControl81)root.addEventListener('click',e=>{if(!g.SafirControl81.fresh()&&e.target?.closest?.('button')){e.preventDefault();e.stopImmediatePropagation();if(!root.querySelector('[data-market-control-stale]'))root.prepend(elem('p',g.SafirControl81.staleNote(),{class:'notice',role:'status','data-market-control-stale':''}))}},true);
 root.setAttribute('dir','rtl');root.classList.add('market117');render();return {refresh:render}
}
g.UmrahMarket117=Object.freeze({KEY,PRICE_KEY66,airfareIncluded66,fixedFare66,fareRisk95,fareIdentity66,serviceBasis222,comparableSample222,cohorts234,calendar66,priceChanges66,ROOMS,SEASONS,seasonOf,airportOf,rows,groups,groupKey,statistical,quote,criterion,match,watchTargetChoices,readState,changeWatch,removeWatch,pauseWatch,ackWatch134,scan,history,advertisedSeason242,mount});
if(typeof module==='object'&&module.exports)module.exports=g.UmrahMarket117;
})(typeof window==='object'?window:globalThis);
