const fields={title:'اسم البرنامج',period:'موعد السفر والعودة',company:'الشركة المنظمة',start:'تاريخ السفر الميلادي',days:'مدة الرحلة بالأيام',airport:'مطار السفر',flight:'شركة الطيران',first:'بداية الرحلة',hotel:'فندق مكة',area:'منطقة السكن',mekkaDays:'أيام مكة',distance:'الوصول للحرم والمسافة',madina:'فندق المدينة',madinaDays:'أيام المدينة',meals:'الوجبات',p0:'رباعي',p1:'ثلاثي',p2:'ثنائي',kid:'سعر الطفل',baby:'سعر الرضيع',plan:'تفاصيل وشروط السداد',deposit:'المقدم %',months:'عدد الشهور',included:'السعر يشمل',excluded:'السعر لا يشمل',notes:'ملاحظات إضافية',until:'إيقاف تلقائي بتوقيت جهازك'};
function digits(s){return s.replace(/[٠-٩۰-۹]/g,d=>String(d.charCodeAt(0)&15)).replace(/[\u200e\u200f\u061c]/g,'')}
function notice(s){clearTimeout(toastTime);$('toast').textContent=s;toastTime=setTimeout(()=>$('toast').textContent='',4500)}
let toastTime;function stopScan(){}function ocr103Reset(){}function ocr103Publishable(o){return true}function ocr103Evidence(o){return ''}
function normalize091(s){return digits(String(s||'')).normalize('NFKC').toLowerCase().replace(/[\u0640\u064b-\u065f\u0670]/g,'').replace(/[آأإٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
function priceTrust091(o){
 if(o.priceState==='confirmed_owner')return 'أكدها المالك مع الشركة';
 if(o.priceState==='needs_check')return 'السعر يحتاج مراجعة';
 if(o.sourceLabel||o.id.startsWith('asl1448_'))return 'سعر منشور يحتاج تأكيد التوفر';
 return 'السعر يحتاج مراجعة';
}
function status091(o){return Date.parse(o.until)<=Date.now()?'expired':o.paused?'draft':'active'}


// Stable public reference: a display/search alias, never a new program ID or quote token.
(function(g){
 'use strict';
 const ID=/^[A-Za-z0-9_-]{1,120}$/, alphabet='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
 const canonical=s=>{const raw=String(s||'').normalize('NFKC').trim();if(raw.length>30)return '';const compact=raw.toUpperCase().replace(/[ -]/g,'');return /^SF[0-9ABCDEFGHJKMNPQRSTVWXYZ]{10}$/.test(compact)?'SF-'+compact.slice(2):''};
 function key(id){
  if(typeof id!=='string'||!ID.test(id))return '';
  let h=14695981039346656037n;for(let i=0;i<id.length;i++)h=BigInt.asUintN(64,(h^BigInt(id.charCodeAt(i)))*1099511628211n);
  let v=h&((1n<<50n)-1n),chars='';for(let i=0;i<10;i++){chars=alphabet[Number(v&31n)]+chars;v>>=5n}return 'SF-'+chars
 }
 function build(ids,hash=key){
  const all=new Set(ids.filter(id=>typeof id==='string'&&ID.test(id))),aliases=new Map,reserved=new Map;
  for(const id of all){const a=canonical(id);if(a){const prior=reserved.get(a);reserved.set(a,prior&&prior!==id?null:reserved.has(a)?prior:id)}}
  for(const id of all){const a=hash(id);if(!a)continue;if(aliases.has(a)&&aliases.get(a)!==id)aliases.set(a,null);else if(reserved.has(a)&&reserved.get(a)!==id)aliases.set(a,null);else aliases.set(a,id)}
  return {
   isQuery:q=>{const t=String(q||'').trim(),m=t.match(/^ID:([A-Za-z0-9_-]{1,120})$/i);return !!(canonical(t)||m||all.has(t))},
   resolve:q=>{const t=String(q||'').trim(),m=t.match(/^ID:([A-Za-z0-9_-]{1,120})$/i);if(m)return all.has(m[1])?m[1]:null;const a=canonical(t);return a?aliases.get(a)||null:all.has(t)?t:null},
   label:id=>{if(!all.has(id))return '';const a=hash(id);return a&&aliases.get(a)===id?a:'ID:'+id}
  }
 }
 let previousBase=null,previousLive=null,baseCount=-1,liveCount=-1,idx=null;
 function index(){
  const b=typeof bundledFeed!=='undefined'&&Array.isArray(bundledFeed.offers)?bundledFeed.offers:[],f=typeof effectiveFeed==='function'?effectiveFeed():null,l=Array.isArray(f?.offers)?f.offers:b;
  if(!idx||b!==previousBase||l!==previousLive||b.length!==baseCount||l.length!==liveCount){previousBase=b;previousLive=l;baseCount=b.length;liveCount=l.length;idx=build([...b,...l].map(o=>o?.id))}
  return idx
 }
 g.SafirProgramReference173=Object.freeze({label:o=>index().label(typeof o==='string'?o:o?.id),isQuery:q=>index().isQuery(q),resolve:q=>index().resolve(q)});
 if(typeof module!=='undefined'&&module.exports)module.exports={key,canonical,build}
})(globalThis);
