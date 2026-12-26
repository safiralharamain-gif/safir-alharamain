const $=s=>document.getElementById(s),esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),fmt=n=>localFmt(n),read=(k,d)=>JSON.parse(webStore.getItem(k)||JSON.stringify(d)),save=(k,v)=>webStore.setItem(k,JSON.stringify(v))
const demo=[['شعبان واستقبال رمضان','صفوة البيت','أجياد',56000,59000,68000],['رمضان كامل','قصر العليان','أجياد',83500,95500,116500],['العشر الأواخر','صفوة البيت','مكة المكرمة',74000,81900,97800]].map((a,i)=>({id:'demo'+i,title:a[0],hotel:a[1],area:a[2],prices:a.slice(3),madina:i===2?'مجموعة أمجاد':'غير محدد',period:['٢٢ شعبان – ٧ رمضان','٧ رمضان – ٧ شوال','١٧ رمضان – ٤ شوال'][i],installments:i===0,plan:i===0?'متاح وفق الشروط':''}))
let feed=null,active='home',prev='home',detail='',fav=read('fav',[]),pair=[],q='',chip='الكل',room=0,limit='',sort=false,online=false,preview=!feed||feed.preview===true&&!feed.offers.length,persons=4
const rooms=['رباعي','ثلاثي','ثنائي'],tabs={home:'البرامج',compare:'المقارنة',fav:'المفضلة',calc:'التكلفة'},paths=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M9 4H3V20H9ZM15 4H21V20H15Z','M12 21L3 12C-3 4 8 0 12 7C16 0 27 4 21 12Z','M5 2H19V22H5ZM8 6H16M8 10H10M14 10H16M8 14H10M14 14H16M8 18H10M14 18H16']
const btn=(label,action,cls='')=>'<button class="'+cls+'" onclick="'+action+'">'+label+'</button>',back=()=>btn('→ رجوع','goBack()'),line=(k,v)=>'<div class="row line"><span>'+k+'</span><b>'+esc(v||'غير محدد')+'</b></div>',wa=(m,label='استفسر على واتساب')=>'<a class="primary" href="https://wa.me/201155011636?text='+encodeURIComponent(m)+'">'+label+'</a>'

function norm(s){return s.replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').trim().toLowerCase()}
function roomSelect(fn){return `<select aria-label="تسكين" onchange="room=+this.value;${fn}">${rooms.map((r,i)=>`<option value="${i}" ${room===i?'selected':''}>غرفة ${r}</option>`).join('')}</select>`}
// Compact customer landing: discovery/search and the genuine catalogue take priority.
let heroIndexR4=0,heroPausedR4=read('heroPausedR4',false),heroHoldR4=0;
const heroSlidesR4=[
 {eyebrow:'أصل المقام · سفير الحرمين',title:'رحلة تليق بمقامك',text:'كل برامج العمرة في مكان واحد. قارن الفنادق والأسعار، واختار الرحلة اللي تناسبك.',action:'تصفّح برامج العمرة',fn:'goProgramsWebR2()',secondary:'اختار عمرتك',secondFn:"go('matcher')"},
 {eyebrow:'دليل برامج العمرة',title:'عمرتك تبدأ من هنا',text:'من الإسكندرية وبرج العرب ومن مطارات تانية، استعرض الرحلات وخدمات المعتمر بسهولة.',action:'رحلات برج العرب',fn:"go('borg102')",secondary:'كل الخدمات',secondFn:"go('more')"}
];
function heroR4(){const v=heroSlidesR4[heroIndexR4];return '<section class="heroR4" id="heroR4" data-slide="'+heroIndexR4+'" aria-label="واجهة سفير الحرمين" onpointerenter="heroHoldR4=Date.now()+15000" onfocusin="heroHoldR4=Date.now()+15000"><div class="heroArtR4">'+(heroIndexR4===0?'<img src="hero-ahmed-r4.webp" alt="أحمد شريف – سفير الحرمين"><span>أحمد شريف · سفير الحرمين</span>':'')+'</div><div class="heroTextR4"><small>'+esc(v.eyebrow)+'</small><h1>'+esc(v.title)+'</h1><p>'+esc(v.text)+'</p><div class="heroButtonsR4"><button class="heroPrimaryR4" onclick="'+esc(v.fn)+'">'+esc(v.action)+'</button><button class="heroSecondaryR4" onclick="'+esc(v.secondFn)+'">'+esc(v.secondary)+'</button></div></div><div class="heroControlsR4"><button aria-label="السابق" onclick="changeHeroR4(-1)">‹</button>'+heroSlidesR4.map((_,i)=>'<button class="heroDotR4" aria-label="عرض '+(i+1)+'" aria-pressed="'+(i===heroIndexR4)+'" onclick="pickHeroR4('+i+')">●</button>').join('')+'<button aria-label="التالي" onclick="changeHeroR4(1)">›</button><button aria-label="إيقاف أو تشغيل حركة الواجهة" aria-pressed="'+heroPausedR4+'" onclick="pauseHeroR4()">'+(heroPausedR4?'▶':'Ⅱ')+'</button></div></section>'}
function pickHeroR4(i,manual=true){heroIndexR4=(i+heroSlidesR4.length)%heroSlidesR4.length;if(manual)heroHoldR4=Date.now()+20000;const el=$('heroR4');if(el){const idx=[...el.querySelectorAll('button')].indexOf(document.activeElement);el.outerHTML=heroR4();if(manual&&idx>=0)$('heroR4').querySelectorAll('button')[idx]?.focus({preventScroll:true})}}
function changeHeroR4(d){pickHeroR4(heroIndexR4+d)}
function pauseHeroR4(){heroPausedR4=!heroPausedR4;save('heroPausedR4',heroPausedR4);pickHeroR4(heroIndexR4)}
setInterval(()=>{if(active==='home'&&!document.hidden&&!heroPausedR4&&Date.now()>=heroHoldR4&&!(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)&&!$('heroR4')?.contains(document.activeElement))pickHeroR4(heroIndexR4+1,false)},12000)
function logoRailR4(){
 const firms=publicFirms105().map(g=>({g,logo:verifiedLogo105(g.name,companyLicense(g.name))})).filter(x=>x.logo).sort((a,b)=>Number(!!b.g.offers.length)-Number(!!a.g.offers.length)||a.g.name.localeCompare(b.g.name,'ar'));
 return '<section class="logoBandR4" aria-label="جهات في دليل برامج العمرة"><div class="logoHeadR4"><h2>شركات السياحة</h2><button onclick="go(\'companies\')">كل الشركات ←</button></div><div class="logoSwipeR4"><button aria-label="الشعارات السابقة" onclick="scrollLogosR4(-1)">‹</button><div class="logoRailR4" id="logoRailR4" tabindex="0">'+firms.map(({g,logo})=>'<button class="logoTileR4" aria-label="'+esc(g.name)+'" data-key="'+esc(g.key)+'" onclick="openFirm(this)"><img src="'+esc(logo)+'" alt="" loading="lazy"><small>'+esc(g.name)+'</small></button>').join('')+'</div><button aria-label="الشعارات التالية" onclick="scrollLogosR4(1)">›</button></div></section>'
}
function scrollLogosR4(d){const el=$('logoRailR4');el?.scrollBy?.({left:-d*Math.max(160,el.clientWidth*.75),behavior:typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
function home(){
 const controls=[['all','الكل'],['price','الأقل سعرًا'],['borg','برج العرب'],['installments','تقسيط'],['ramadan','رمضان'],['date','أقرب سفر']];
 const selected=()=>airport==='برج العرب'||airport==='مطار برج العرب'?'borg':chip==='تقسيط'?'installments':chip==='رمضان'?'ramadan':sortMode==='price'?'price':sortMode==='date'?'date':'all';
 const stats='<div class="statsR4"><span><b>'+data().length+'</b> برنامج عمرة</span><span><b>'+firmCount105()+'</b> جهة في الدليل</span><span><b>'+(logoCount100()+1)+'</b> شعار موثق</span></div>';
 return `${heroR4()}<div class="quickR4"><button onclick="go('matcher')">اختار عمرتك حسب ميزانيتك</button><button onclick="go('borg102')">رحلات برج العرب</button><button onclick="go('compare')">قارن البرامج</button><button onclick="go('more')">كل الخدمات</button>${stats}</div>${logoRailR4()}${advisor117Button()}${market117Button()}
 <div class="webSearchWrapR2"> <div class="searchBox shopSearch110"><input aria-label="بحث في البرامج والشركات والفنادق" type="search" placeholder="ابحث عن برنامج أو فندق أو شركة" value="${esc(q)}" oninput="q=this.value;shopPage110=1;showResults()"><button onclick="go('filter')" aria-label="فلاتر البحث">☷ فلترة${[area,airport,limit,chip!=='الكل',room!==0,region,dateFrom,dateTo,durationMin,durationMax,searchCompany].some(Boolean)?' •':''}</button></div></div>
 <div class="webLayoutR2"><aside class="webSidebarR2"><h2>اختار نوع الرحلة</h2><div class="shopChips110" role="group" aria-label="تصنيف البرامج">${controls.map(([k,v])=>'<button aria-pressed="'+(selected()===k)+'" onclick="shopChip110(\''+k+'\')">'+v+'</button>').join('')}</div>
 </aside><section class="webCatalogueR2" aria-label="برامج العمرة"><div id="shopDiscovery110">${discovery101()}</div><div id="results"></div></section></div>`;
}
let shopPage110=1;
function shopChip110(k){
 q=limit=area=airport=region='';chip='الكل';clearExtraFilters();shopPage110=1;
 if(k==='price'||k==='date')sortMode=k;
 if(k==='borg')airport='برج العرب';if(k==='installments')chip='تقسيط';if(k==='ramadan')chip='رمضان';go('home')
}
