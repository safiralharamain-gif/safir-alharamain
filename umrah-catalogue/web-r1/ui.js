const $=s=>document.getElementById(s),esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),fmt=n=>localFmt(n),read=(k,d)=>JSON.parse(webStore.getItem(k)||JSON.stringify(d)),save=(k,v)=>webStore.setItem(k,JSON.stringify(v))
const demo=[['شعبان واستقبال رمضان','صفوة البيت','أجياد',56000,59000,68000],['رمضان كامل','قصر العليان','أجياد',83500,95500,116500],['العشر الأواخر','صفوة البيت','مكة المكرمة',74000,81900,97800]].map((a,i)=>({id:'demo'+i,title:a[0],hotel:a[1],area:a[2],prices:a.slice(3),madina:i===2?'مجموعة أمجاد':'غير محدد',period:['٢٢ شعبان – ٧ رمضان','٧ رمضان – ٧ شوال','١٧ رمضان – ٤ شوال'][i],installments:i===0,plan:i===0?'متاح وفق الشروط':''}))
let feed=null,active='home',prev='home',detail='',fav=read('fav',[]),pair=[],q='',chip='الكل',room=0,limit='',sort=false,online=false,preview=!feed||feed.preview===true&&!feed.offers.length,persons=4
const rooms=['رباعي','ثلاثي','ثنائي'],tabs={home:'البرامج',compare:'المقارنة',fav:'المفضلة',calc:'التكلفة'},paths=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M9 4H3V20H9ZM15 4H21V20H15Z','M12 21L3 12C-3 4 8 0 12 7C16 0 27 4 21 12Z','M5 2H19V22H5ZM8 6H16M8 10H10M14 10H16M8 14H10M14 14H16M8 18H10M14 18H16']
const btn=(label,action,cls='')=>'<button class="'+cls+'" onclick="'+action+'">'+label+'</button>',back=()=>btn('→ رجوع','goBack()'),line=(k,v)=>'<div class="row line"><span>'+k+'</span><b>'+esc(v||'غير محدد')+'</b></div>',wa=(m,label='استفسر على واتساب')=>'<a class="primary" href="https://wa.me/201155011636?text='+encodeURIComponent(m)+'">'+label+'</a>'

function norm(s){return s.replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').trim().toLowerCase()}
function roomSelect(fn){return `<select aria-label="تسكين" onchange="room=+this.value;${fn}">${rooms.map((r,i)=>`<option value="${i}" ${room===i?'selected':''}>غرفة ${r}</option>`).join('')}</select>`}
// Compact customer landing: discovery/search and the genuine catalogue take priority.
function home(){
 const controls=[['all','الكل'],['price','الأقل سعرًا'],['borg','برج العرب'],['installments','تقسيط'],['ramadan','رمضان'],['date','أقرب سفر']];
 const selected=()=>airport==='برج العرب'||airport==='مطار برج العرب'?'borg':chip==='تقسيط'?'installments':chip==='رمضان'?'ramadan':sortMode==='price'?'price':sortMode==='date'?'date':'all';
 return `<section class="webHeroR2"><div class="webHeroTextR2"><div class="webEyebrowR2">سفير الحرمين · دليل برامج العمرة</div><h1>اختار عمرتك، وقارن قبل الحجز</h1><p>اكتشف البرامج والفنادق والأسعار المعلنة لشركات السياحة، واختار الرحلة المناسبة لميزانيتك.</p><div class="webHeroActionsR2"><button class="primary" onclick="go('matcher')">اختار عمرتك حسب ميزانيتك</button><button onclick="go('companies')">استكشف الشركات</button></div></div><div class="webHeroStatsR2"><span><b>${data().length}</b><small>اختيار منشور حاليًا</small></span><span><b>${directoryRecords102.length}</b><small>شركة في الدليل</small></span></div></section>
 <div class="webModeR2">كتالوج برامج منشورة · الأسعار والتوفر يحتاجوا مراجعة الشركة</div><div class="webSearchWrapR2"> <div class="searchBox shopSearch110"><input aria-label="بحث في البرامج والشركات والفنادق" type="search" placeholder="ابحث عن برنامج أو فندق أو شركة" value="${esc(q)}" oninput="q=this.value;shopPage110=1;showResults()"><button onclick="go('filter')" aria-label="فلاتر البحث">☷ فلترة${[area,airport,limit,chip!=='الكل',room!==0,region,dateFrom,dateTo,durationMin,durationMax,searchCompany].some(Boolean)?' •':''}</button></div></div>
 <div class="webLayoutR2"><aside class="webSidebarR2"><h2>تصنيف البرامج</h2><p>اختار اللي يناسبك</p><div class="shopChips110" role="group" aria-label="تصنيف البرامج">${controls.map(([k,v])=>'<button aria-pressed="'+(selected()===k)+'" onclick="shopChip110(\''+k+'\')">'+v+'</button>').join('')}</div>
 </aside><section class="webCatalogueR2" aria-label="برامج العمرة"><div id="shopDiscovery110">${discovery101()}</div><div id="results"></div></section></div>`;
}
let shopPage110=1;
function shopChip110(k){
 q=limit=area=airport=region='';chip='الكل';clearExtraFilters();shopPage110=1;
 if(k==='price'||k==='date')sortMode=k;
 if(k==='borg')airport='برج العرب';if(k==='installments')chip='تقسيط';if(k==='ramadan')chip='رمضان';go('home')
}
