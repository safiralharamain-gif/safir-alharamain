'use strict';
(()=>{
const categories=[['all','كل المستلزمات','bag'],['ihram','ملابس الإحرام','cloth'],['quran','المصاحف','book'],['prayer','الصلاة والذكر','mat'],['travel','مستلزمات السفر','bag'],['care','العناية الشخصية','bottle'],['guide','كتب وأدعية','book'],['gift','هدايا المعتمر','gift']];
/* Reference-free catalogue of generic item types; prices, actual brand/specs and stock intentionally unknown. */
const catalogue=[
['i01','ihram','ملابس إحرام للرجال','اختيار الخامة والمقاس المناسبين.','cloth'],
['i02','ihram','ملابس إحرام للأطفال','استفسر عن المقاسات والخامات المتاحة للأطفال.','cloth'],
['i03','ihram','حزام الإحرام','لحفظ احتياجاتك الصغيرة أثناء التنقل.','belt'],
['i04','ihram','صندل مناسب للإحرام','استفسر عن المقاسات والتصميم.','shoe'],
['q01','quran','مصحف للقراءة','اختار الحجم والطباعة المناسبة للقراءة.','book'],
['q02','quran','مصحف جيب','مقاس صغير سهل الحمل في الرحلة.','book'],
['q03','quran','حامل مصحف','استفسر عن الخامة والمقاس.','stand'],
['p01','prayer','سجادة صلاة للسفر','اختار سجادة سهلة الحمل والتخزين.','mat'],
['p02','prayer','سبحة','استفسر عن الخامات والألوان المتوفرة.','beads'],
['p03','prayer','عداد تسبيح','اختار النوع الأنسب لاستخدامك.','counter'],
['p04','prayer','إسدال صلاة','استفسر عن المقاس والخامة المناسبة.','cloth'],
['t01','travel','حقيبة سفر بعجلات','استفسر عن الأحجام المناسبة لرحلتك.','bag'],
['t02','travel','حقيبة ظهر','للاحتياجات اليومية أثناء الرحلة.','backpack'],
['t03','travel','حافظة جواز السفر','لتنظيم جواز السفر والأوراق المهمة.','wallet'],
['t04','travel','بطاقة تعريف الحقيبة','لتسهيل تمييز حقيبتك.','tag'],
['t05','travel','مظلة شمسية','اختار الحجم المناسب للحمل.','umbrella'],
['t06','travel','وسادة رقبة للسفر','للراحة أثناء التنقل.','pillow'],
['t07','travel','كيس لحفظ الأحذية','لحفظ وتنظيم الأحذية داخل الحقيبة.','shoe'],
['t08','travel','عبوة مياه قابلة لإعادة الاستخدام','استفسر عن الحجم والخامة.','bottle'],
['t09','travel','محول كهرباء للسفر','استفسر عن نوع القابس ومدى توافقه مع وجهتك.','plug'],
['c01','care','صابون غير معطر','راجع مكونات المنتج قبل اختيار المستلزمات.','soap'],
['c02','care','شامبو غير معطر','استفسر عن المكونات والحجم المتاح.','bottle'],
['c03','care','مناديل للاستعمال الشخصي','اختار النوع المناسب لاحتياجات السفر.','soap'],
['c04','care','حقيبة أدوات النظافة','لتنظيم مستلزمات العناية الشخصية.','wallet'],
['g01','guide','دليل مناسك العمرة','استفسر عن الإصدار ومحتوى الدليل.','book'],
['g02','guide','دليل مناسك الحج','استفسر عن الإصدار ومحتوى الدليل.','book'],
['g03','guide','كتيب أذكار وأدعية','استفسر عن الإصدار ومصادر الأذكار.','book'],
['f01','gift','طقم هدية للمعتمر','كوّن هدية حسب القطع التي تحتاجها.','gift'],
['f02','gift','شنطة مستلزمات المعتمر','جهّز قائمة المستلزمات التي تحب تجمعها.','backpack'],
['f03','gift','مصحف هدية','اسأل عن التجليد والحجم.','book']
].map(([id,cat,title,description,icon,priceRecord])=>({id,cat,title,description,icon,priceRecord}));
// Optional owner-reviewed bundled pricing record only (never query/localStorage).
// No existing generic item has a documented price. Future admin publishing
// must supply actual evidence for current/previous values; no checkout here.
// Record: {currency:'EGP',current:{amountPiastres,verifiedOn,sourceRef,approved:true},
//          former?:{amountPiastres,verifiedOn,sourceRef,approved:true}}.
function storeVerifiedPrice205(record){
 if(!record||record.currency!=='EGP')return null;
 const date=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v+'T00:00:00Z'))&&new Date(v+'T00:00:00Z').toISOString().slice(0,10)===v&&v<=new Date().toISOString().slice(0,10);
 const valid=x=>!!x&&x.approved===true&&Number.isSafeInteger(x.amountPiastres)&&x.amountPiastres>0&&x.amountPiastres<=1000000000&&date(x.verifiedOn)&&typeof x.sourceRef==='string'&&x.sourceRef.trim().length>0&&x.sourceRef.length<=160;
 if(!valid(record.current))return null;
 const current=record.current.amountPiastres,previous=valid(record.former)&&record.former.verifiedOn<record.current.verifiedOn&&record.former.amountPiastres>current?record.former.amountPiastres:null;
 return {current,previous,percent:previous===null?0:Math.floor((previous-current)*100/previous)};
}
const storePrice205=p=>storeVerifiedPrice205(p?.priceRecord);
const storeMoney205=n=>(n/100).toLocaleString('ar-EG',{minimumFractionDigits:n%100?2:0,maximumFractionDigits:2})+' ج.م';
function storePriceMarkup205(p){
 const info=storePrice205(p);
 if(!info)return '<div class="storePriceBlock205"><b class="storePrice storeQuote205">استفسر عن السعر</b></div>';
 const old=info.previous===null?'':'<div class="storeFormer205"><del aria-label="السعر السابق '+storeMoney205(info.previous)+'">'+storeMoney205(info.previous)+'</del><span class="storeDiscount205">'+(info.percent>0?'خصم '+info.percent.toLocaleString('ar-EG')+'٪':'سعر أقل')+'</span></div>';
 return '<div class="storePriceBlock205" aria-label="السعر المعلن"><span class="storePriceLabel205">السعر الحالي</span><b class="storeCurrent205">'+storeMoney205(info.current)+'</b>'+old+'</div>';
}
function storeTotals205(items,qty){let known=0,unknown=0,total=0;for(const p of items){const price=storePrice205(p),n=qty[p.id];if(price&&Number.isInteger(n)&&n>0){known++;total+=price.current*n}else unknown++}return {known,unknown,total}}
function storeLine205(p,n){const price=storePrice205(p);return price?'الكمية: '+n+' · '+storeMoney205(price.current)+' للقطعة · '+storeMoney205(price.current*n):'الكمية: '+n+' · السعر عند الاستفسار'}
function storeSummary205(items,qty){const t=storeTotals205(items,qty);if(!items.length)return '';if(!t.known)return '<section class="storeCartSummary205"><b>الأسعار عند الاستفسار</b><small>لا يوجد إجمالي معلن لهذه القائمة.</small></section>';return '<section class="storeCartSummary205"><span>'+ (t.unknown?'إجمالي الأسعار المعلنة فقط':'إجمالي الأسعار المعلنة')+'</span><b>'+storeMoney205(t.total)+'</b><small>'+(t.unknown?'سعر '+t.unknown+' من المستلزمات يحتاج استفسارًا. ':'')+'السعر والتوفر النهائيان يُراجعان قبل الطلب.</small></section>'}
function storeCartSignature205(items,qty){return JSON.stringify(items.map(p=>[p.id,qty[p.id],storePrice205(p)?.current??null]))}
const shapes={
cloth:'<path d="M31 27L49 16 62 28 75 16 93 29 108 68 89 77 81 56 81 111 43 111 43 56 34 77 17 67Z"/><path d="M49 16L62 47 75 16M44 90H81"/>',
belt:'<rect x="12" y="42" width="104" height="42" rx="16"/><rect x="48" y="40" width="33" height="46" rx="7"/><path d="M57 62H73M22 62H39M90 62H108"/>',
shoe:'<path d="M28 30Q47 18 61 37L91 72Q112 85 109 104H21Q9 78 28 30Z"/><path d="M29 37L71 82M39 28L82 71M20 94H109"/>',
book:'<path d="M19 25Q48 17 64 31Q81 17 109 25V104Q81 96 64 109Q48 96 19 104Z"/><path d="M64 31V109M32 44L51 47M32 58L51 61M77 47L96 44M77 61L96 58"/>',
stand:'<path d="M18 31L111 104H96L15 55Z"/><path d="M110 31L18 104H33L113 55Z"/><path d="M41 27L64 44 87 27"/>',
mat:'<rect x="29" y="10" width="70" height="105" rx="4"/><path d="M39 94V51L64 30 89 51V94Z M40 115V122M52 115V122M64 115V122M76 115V122M88 115V122"/>',
beads:'<ellipse cx="64" cy="54" rx="34" ry="39" stroke-dasharray="3 13" stroke-width="12"/><path d="M64 94V116M56 117H72"/>',
counter:'<rect x="36" y="19" width="55" height="73" rx="16"/><rect x="47" y="28" width="33" height="22" rx="4"/><circle cx="64" cy="71" r="10"/><path d="M52 92V113H75V92"/>',
bag:'<rect x="27" y="30" width="74" height="83" rx="13"/><path d="M50 30V12H78V30M45 47V93M64 47V93M83 47V93"/><circle cx="43" cy="117" r="4"/><circle cx="87" cy="117" r="4"/>',
backpack:'<path d="M46 28V17Q64 6 82 17V28M27 42Q27 24 48 24H80Q101 24 101 42V102Q101 113 89 113H39Q27 113 27 102Z"/><rect x="40" y="73" width="48" height="29" rx="7"/><path d="M37 53H91"/>',
wallet:'<rect x="19" y="31" width="90" height="66" rx="8"/><path d="M20 43H109M78 57H109V81H78Q66 69 78 57Z"/><circle cx="83" cy="69" r="2"/>',
tag:'<path d="M39 28H91L109 46 62 113 22 79Z"/><circle cx="81" cy="46" r="7"/><path d="M81 39L81 17Q97 8 107 21M41 80L66 55"/>',
umbrella:'<path d="M13 63Q16 24 64 19Q112 24 115 63Q100 49 90 63Q73 49 64 63Q46 49 38 63Q24 49 13 63Z"/><path d="M64 13V105Q64 119 78 110M38 63Q40 31 64 19M90 63Q88 31 64 19"/>',
pillow:'<path d="M64 38Q52 7 28 25Q4 47 14 83Q24 112 50 103Q63 99 55 79Q51 59 64 59Q77 59 73 79Q65 99 78 103Q104 112 114 83Q124 47 100 25Q76 7 64 38Z"/>',
bottle:'<path d="M52 12H76V31L88 45 94 106Q94 115 83 115H45Q34 115 34 106L40 45 52 31Z"/><path d="M49 18H79M40 59H88V88H40Z"/>',
plug:'<rect x="34" y="46" width="60" height="47" rx="9"/><path d="M48 46V23H57V46M71 46V23H80V46M64 93V111M45 70H53M75 70H83"/>',
soap:'<rect x="16" y="37" width="96" height="68" rx="17"/><rect x="26" y="49" width="76" height="44" rx="13"/><circle cx="104" cy="22" r="8"/><circle cx="82" cy="15" r="5"/>',
gift:'<rect x="25" y="51" width="78" height="63" rx="4"/><rect x="20" y="37" width="88" height="19" rx="3"/><path d="M64 37V114M64 37Q20 35 38 16Q52 5 64 37Q76 5 90 16Q108 35 64 37Z"/>'
};
const icon=(kind)=>'<svg viewBox="0 0 128 128" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">'+(shapes[kind]||shapes.bag)+'</svg>';
const $=id=>document.getElementById(id);
const byId=id=>catalogue.find(p=>p.id===id);
const categoryName=cat=>categories.find(c=>c[0]===cat)?.[1]||'مستلزمات';
const countUnits55={product:['مستلزم','مستلزم واحد','مستلزمان','مستلزمات','مستلزمًا'],piece:['قطعة','قطعة واحدة','قطعتان','قطع','قطعةً']};
function countLabel55(n,key){const u=countUnits55[key];if(!u||!Number.isInteger(n)||n<0)return 'غير محدد';if(n===0)return '0 '+u[3];if(n===1)return u[1];if(n===2)return u[2];const rest=n%100;return n+' '+(rest>=3&&rest<=10?u[3]:rest===0?u[0]:u[4])}
const norm=s=>String(s).normalize('NFKC').replace(/[\u064b-\u065f\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/[ىئ]/g,'ي').replace(/ة/g,'ه').toLowerCase().trim();
const key='safir-store55-needs-v1';
function readCart(){let raw,stored;try{raw=localStorage.getItem(key)}catch(_){return null}try{stored=JSON.parse(raw||'{}')}catch(_){stored={}}const next=Object.create(null);for(const p of catalogue)if(Number.isInteger(stored?.[p.id])&&stored[p.id]>0&&stored[p.id]<=99)next[p.id]=stored[p.id];return next}
const initialCart=readCart();let cart=initialCart||Object.create(null),cartReadable=initialCart!==null,selected='all',current=null,timer;
function toast(msg){$('storeToast').textContent=msg;$('storeToast').classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>$('storeToast').classList.remove('visible'),2200)}
function updateCounts(){const n=Object.values(cart).reduce((a,b)=>a+b,0);$('cartCount').textContent=n;$('floatCartCount57').textContent=n;$('storeFloatCart57').setAttribute('aria-label','افتح قائمة احتياجاتي: '+countLabel55(n,'piece'));document.querySelectorAll('.detailCartCount57').forEach(e=>e.textContent=n)}
const photoHost=document.createElement('div');$('draftPanel').append(photoHost);photoHost.hidden=true;function invalidateDraft(){SafirServicePhoto127.clear(photoHost);photoHost.hidden=true;$('draftPanel').hidden=true;$('storePreview').textContent='';$('storeWA').removeAttribute('href')}
function syncCart(){const next=readCart(),wasReadable=cartReadable;cartReadable=next!==null;if(!cartReadable){invalidateDraft();if($('listDialog').open)renderCart();return null}if(catalogue.every(p=>next[p.id]===cart[p.id])){if(!wasReadable&&$('listDialog').open)renderCart();return false}cart=next;updateCounts();invalidateDraft();if($('listDialog').open)renderCart();return true}
function readError(){toast('مش قادرين نقرأ السلة دلوقتي. حاول تاني قبل التعديل أو إرسال الاستفسار.')}
function save(next){try{localStorage.setItem(key,JSON.stringify(next))}catch(_){toast('تعذر حفظ التغيير، جرّب تاني.');return false}cart=next;updateCounts();invalidateDraft();return true}
function add(id){if(!byId(id))return;if(syncCart()===null)return readError();if((cart[id]||0)>=99){toast('وصلت للحد الأقصى للكمية');return}const next=Object.assign(Object.create(null),cart);next[id]=(next[id]||0)+1;if(!save(next))return;const f=$('storeFloatCart57');f.classList.remove('bump57');void f.offsetWidth;f.classList.add('bump57');toast('تمت الإضافة لقائمة احتياجاتك');if($('listDialog').open)renderCart()}
function renderCategories(){ $('categories').innerHTML=categories.map(([id,title,kind])=>'<button type="button" class="storeCat" data-cat="'+id+'" aria-pressed="'+(selected===id)+'">'+icon(kind)+'<span>'+title+'</span></button>').join('')}
function render(){const q=norm($('storeSearch').value);const products=catalogue.filter(p=>(selected==='all'||p.cat===selected)&&(!q||norm(p.title+' '+p.description+' '+categoryName(p.cat)+' '+p.id).includes(q)));$('productHeading').textContent=selected==='all'?'كل المستلزمات':categoryName(selected);$('productCount').textContent=countLabel55(products.length,'product');$('emptyResults').hidden=products.length!==0;$('productGrid').innerHTML=products.map(p=>'<article class="storeProduct"><button type="button" data-detail="'+p.id+'" class="storeProductArt tone-'+p.cat+'" aria-label="تفاصيل '+p.title+'">'+icon(p.icon)+'</button><div class="storeProductText"><span class="storeProductCategory">'+categoryName(p.cat)+'</span><h3>'+p.title+'</h3><p class="storeProductDesc">'+p.description+'</p>'+storePriceMarkup205(p)+'<div class="storeActions"><button type="button" data-detail="'+p.id+'" class="btn light">التفاصيل</button><button type="button" data-add="'+p.id+'" class="btn">'+(storePrice205(p)?'+ أضف للقائمة':'+ أضف للاستفسار')+'</button></div></div></article>').join('')}
function showProduct(id){const p=byId(id);if(!p)return;current=id;$('productDetail').dataset.commentProduct199=id;$('productDetail').innerHTML='<div class="storeProductArt detail tone-'+p.cat+'">'+icon(p.icon)+'</div><p class="storeEyebrow">'+categoryName(p.cat)+'</p><h2>'+p.title+'</h2><p>'+p.description+'</p>'+storePriceMarkup205(p)+'<p>الصورة توضيحية. التوفر والسعر والمواصفات النهائية مع فريق سفير.</p><div class="storeDetailActions57"><button type="button" class="btn" data-add="'+p.id+'">'+(storePrice205(p)?'+ أضف لقائمة احتياجاتي':'+ أضف للاستفسار')+'</button><button type="button" class="btn light" data-cart57="1">افتح القائمة <span class="detailCartCount57"></span></button></div>';updateCounts();$('productDialog').showModal()}
function renderCart(){const items=cartReadable?catalogue.filter(p=>cart[p.id]):[];$('cartList').innerHTML=items.map(p=>'<div class="storeListItem"><div>'+icon(p.icon)+'</div><div><b>'+p.title+'</b><small>'+storeLine205(p,cart[p.id])+'</small></div><div class="storeQty"><button aria-label="زيادة كمية '+p.title+'" type="button" data-add="'+p.id+'">+</button><button aria-label="تقليل كمية '+p.title+'" type="button" data-minus="'+p.id+'">−</button><button aria-label="إزالة '+p.title+'" type="button" data-remove="'+p.id+'">×</button></div></div>').join('')+storeSummary205(items,cart);$('listEmpty').hidden=cartReadable&&items.length>0;$('listEmpty').textContent=cartReadable?'لسه مفيش مستلزمات في قائمتك.':'مش قادرين نقرأ السلة دلوقتي. حاول تاني.';$('prepareInquiry').disabled=!cartReadable||!items.length}
$('heroArt').innerHTML=icon('bag')+icon('book')+icon('mat');
renderCategories();render();updateCounts();invalidateDraft();$('storeSearch').addEventListener('input',render);
function openCart57(){const read=syncCart();if($('productDialog').open)$('productDialog').close();renderCart();if(!$('listDialog').open)$('listDialog').showModal();if(read===null)readError()}
$('cartOpen').addEventListener('click',openCart57);$('storeFloatCart57').addEventListener('click',openCart57);
$('prepareInquiry').addEventListener('click',()=>{if(syncCart()===null)return readError();const items=catalogue.filter(p=>cart[p.id]);if(!items.length)return;const msg=['📩 الرسالة دي جاية من '+((navigator.userAgent||'').split(/\s+/).includes('SafirLiveApp/40')?'تطبيق':'موقع')+' سفير','','السلام عليكم، عندي استفسار عن مستلزمات السفر من متجر سفير:','',...items.map(p=>'• '+p.title+' — '+storeLine205(p,cart[p.id])),'',...(storeTotals205(items,cart).known?['إجمالي الأسعار المعلنة'+(storeTotals205(items,cart).unknown?' فقط':'')+': '+storeMoney205(storeTotals205(items,cart).total),'']:[]),'محتاج أعرف التوفر والسعر والمواصفات وطريقة الاستلام.'].join('\n');$('storePreview').textContent=msg;$('storeWA').hidden=true;$('storeWA').removeAttribute('href');$('draftPanel').hidden=false;const token=storeCartSignature205(items,cart);SafirServicePhoto127.render(photoHost,{brand:'متجر سفير',title:'قائمة مستلزمات السفر',items:items.map(p=>[p.title,storeLine205(p,cart[p.id])]),message:msg,phone:()=>window.SafirBusinessContacts168?.office?.wa||'',selectContact:true,web:true,valid:()=>syncCart()===false&&!$('draftPanel').hidden&&storeCartSignature205(catalogue.filter(p=>cart[p.id]),cart)===token});$('draftPanel').scrollIntoView({block:'nearest',behavior:'instant'})});
$('storeWA').addEventListener('click',e=>{const changed=syncCart();if(changed!==false||$('draftPanel').hidden||!$('storeWA').getAttribute('href')){e.preventDefault();if(changed===null)readError();else toast('القائمة اتغيرت. راجع الرسالة الحالية من جديد.')}});
window.addEventListener('storage',e=>{if(e.key===key||e.key===null)syncCart()});
window.addEventListener('pageshow',syncCart);window.addEventListener('focus',syncCart);document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncCart()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.cat&&categories.some(c=>c[0]===d.cat)){selected=d.cat;renderCategories();render();document.querySelector('[data-cat="'+selected+'"]').focus({preventScroll:true})}
else if(d.cart57)openCart57();
else if(d.detail)showProduct(d.detail);
else if(d.add)add(d.add);
else if(d.minus||d.remove){const id=d.minus||d.remove;if(!byId(id))return;if(syncCart()===null)return readError();if(!cart[id])return;const next=Object.assign(Object.create(null),cart);if(d.remove||next[id]<=1)delete next[id];else next[id]--;if(save(next))renderCart()}
else if(d.close==='productDialog'||d.close==='listDialog')$(d.close).close();
});
})();
