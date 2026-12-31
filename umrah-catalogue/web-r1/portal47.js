/* Safir R47: locally operated service drawer, date tools and first-party contact drafts.
   Live streams link to the broadcaster; no remote frame, tracking or autoplay. */
'use strict';
const P47=Object.freeze({
 quran:'https://aloula.sba.sa/live/quran',sunna:'https://aloula.sba.sa/live/sunna',
 quranYouTube:'https://www.youtube.com/channel/UCos52azQNBgW63_9uDJoPDA/live',
 sunnaYouTube:'https://www.youtube.com/channel/UCROKYPep-UuODNwyipe6JMw/live',
 gov:'https://trans.hajj.gov.eg/Citizenservices/Business/CitizenservicesCompanySearchData.aspx',
 chamber:'https://www.etaa-egypt.org/SitePages/Companies.aspx',umrah:'https://umrah.eg/',
 ownVideo:'https://youtube.com/@safiral-haramain'
});
const icon47={
 umrah:'M3 8 12 4l9 4v12H3z M3 10l9 3 9-3M12 13v7',hajj:'M4 20h16M6 20v-8h12v8M5 12l7-8 7 8M12 4V2M10 16h4v4',
 bus:'M5 4h14l2 4v10H3V8z M3 11h18M7 15h.1M17 15h.1M5 18v2M19 18v2',
 hotel:'M4 21h16M6 21V3h12v18M9 7h1m4 0h1M9 11h1m4 0h1M10 21v-5h4v5',
 visa:'M6 3h12v18H6z M9 3v18M13 8a3 3 0 1 0 0 6a3 3 0 1 0 0-6M13 17h3',
 plane:'M2 12h20M10 12 5 4h4l5 8M10 12 5 20h4l5-8M21 12l-3-3M21 12l-3 3',
 bag:'M4 9h16l1 12H3zM8 9V6a4 4 0 0 1 8 0v3',map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
 compare:'M5 5v14M19 5v14M3 8h8l-3-3m3 3-3 3M21 16h-8l3-3m-3 3 3 3',heart:'M12 21 4 13C-1 6 7 1 12 7c5-6 13-1 8 6z',cart:'M3 3h2l3 12h11l2-8H6M10 20h.1M18 20h.1',
 book:'M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3zM12 7v14',play:'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM10 8l6 4-6 4z',
 shield:'M12 3l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6zM9 12l2 2 4-5',
 chat:'M4 5h16v12H9l-5 4zM8 9h8M8 13h6',brief:'M3 7h18v13H3zM8 7V4h8v3M3 12h18',
 people:'M9 12a4 4 0 1 0 0-8a4 4 0 1 0 0 8M3 21v-3a6 6 0 0 1 12 0v3M17 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5v2',
 check:'M4 4h16v16H4zM7 12l3 3 7-7',clock:'M12 22a10 10 0 1 0 0-20a10 10 0 1 0 0 20M12 6v6l4 2',
 menu:'M4 6h16M4 12h16M4 18h16',spark:'M12 2l3 8 7 2-7 2-3 8-3-8-7-2 7-2z',settings:'M12 3v18M3 12h18M5 5l14 14M19 5 5 19M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8',
 info:'M12 22a10 10 0 1 0 0-20a10 10 0 1 0 0 20M12 11v6M12 7h.1'
};
function p47Icon(key){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+(icon47[key]||icon47.info)+'"/></svg>'}
const p47Num=n=>Number(n).toLocaleString('ar-EG');
let p47CalendarCache=null,p47Focus=null,p47DraftKind='feedback',p47DraftPreset='';
function p47Calendar(now=new Date()){
 const tz='Africa/Cairo',key=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
 if(p47CalendarCache?.key===key)return p47CalendarCache.data;
 let greg=new Intl.DateTimeFormat('en-US',{timeZone:tz,year:'numeric',month:'numeric',day:'numeric'}).formatToParts(now),part=(f,k)=>Number(f.find(x=>x.type===k)?.value);
 const start=Date.UTC(part(greg,'year'),part(greg,'month')-1,part(greg,'day'),12);
 const hij=new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura',{timeZone:tz,year:'numeric',month:'numeric',day:'numeric'});
 const today=hij.formatToParts(new Date(start)),hm=part(today,'month'),hd=part(today,'day');
 const find=(month,day)=>{if(hm===month&&((month===9)||(day===hd)))return 0;for(let i=0;i<=370;i++){const parts=hij.formatToParts(new Date(start+i*86400000));if(part(parts,'month')===month&&part(parts,'day')===day)return i}return null};
 const data={greg:new Intl.DateTimeFormat('ar-EG',{timeZone:tz,weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now),hijri:new Intl.DateTimeFormat('ar-EG-u-ca-islamic-umalqura',{timeZone:tz,day:'numeric',month:'long',year:'numeric'}).format(now),ramadan:start<=Date.UTC(2027,1,8,12)?Math.round((Date.UTC(2027,1,8,12)-start)/86400000):null,arafa:find(12,9)};
 p47CalendarCache={key,data};return data
}
function p47DateCard(compact=false){let d;try{d=p47Calendar()}catch(_){d=null}if(!d)return '';
 const countdown=(n,label)=>'<span class="p47Countdown"><b>'+(n===null?'—':n===0?(label==='رمضان'?'متوقع اليوم':'اليوم'):p47Num(n))+'</b><small>'+(n===0&&label==='رمضان'?'رمضان':label+(n>0?' · يوم':''))+'</small></span>';
 return '<section class="p47DateCard '+(compact?'p47DateCompact':'')+'" aria-label="التقويم الهجري والعد التنازلي"><div class="p47DateText"><small>اليوم مع سفير</small><strong>'+esc(d.hijri)+'</strong><span>'+esc(d.greg)+'</span><small class="p47Estimate">حسب أم القرى؛ رمضان ١٤٤٨ موعد فلكي متوقع، يُحسم بالرؤية الشرعية</small></div><div class="p47Counts">'+countdown(d.ramadan,'رمضان')+countdown(d.arafa,'عرفة')+'</div></section>'
}
function portal47Home(){return '<section class="p47Home" aria-label="يومك وخدماتك">'+p47DateCard(true)+'<div class="p47HomeActions"><button type="button" class="p47Flexible" onclick="go(&quot;custom&quot;)">'+p47Icon('spark')+'<span><b>صمّم عمرتك</b><small>اطلب برنامج يناسب ظروفك</small></span></button><button type="button" class="p47LiveMini" onclick="location.href=&quot;services/video.html&quot;">'+p47Icon('play')+'<span><b>الحرمين مباشر</b><small>القنوات الرسمية</small></span></button></div></section>'}
function p47Route(label,icon,route,desc=''){return '<button type="button" class="p47Tile" onclick="p47Go(&quot;'+route+'&quot;)"><span>'+p47Icon(icon)+'</span><b>'+label+'</b>'+(desc?'<small>'+desc+'</small>':'')+'</button>'}
function p47Link(label,icon,url,desc=''){return '<a class="p47Tile" href="'+esc(url)+'" onclick="closePortal47()"><span>'+p47Icon(icon)+'</span><b>'+label+'</b>'+(desc?'<small>'+desc+'</small>':'')+'</a>'}
function p47Row(label,icon,action,sub=''){return '<button type="button" class="p47Row" onclick="'+action+'"><span class="p47RowIcon">'+p47Icon(icon)+'</span><span><b>'+label+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span><i aria-hidden="true">‹</i></button>'}
function p47RowLink(label,icon,url,sub=''){return '<a class="p47Row" href="'+esc(url)+'" onclick="closePortal47()"><span class="p47RowIcon">'+p47Icon(icon)+'</span><span><b>'+label+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span><i aria-hidden="true">‹</i></a>'}
function p47Go(route){closePortal47();if(route==='media47'){location.href='services/video.html';return}if(route==='programs')goProgramsWebR2();else go(route)}
function p47Join(){closePortal47();allCompanies();requestAnimationFrame(()=>{const e=document.querySelector('.firmPartner45');if(e){e.open=true;e.scrollIntoView({block:'start',behavior:'auto'})}})}
function p47Contact(){closePortal47();openBooking112()}
function openPortal47(){
 if(document.getElementById('portal47')?.open)return;
 if(typeof booking112!=='undefined'&&booking112)return;
 if(!window.SafirServicesHub200){openPortal47Legacy200();return;}
 p47Focus=document.activeElement;
 const d=document.createElement('dialog');d.id='portal47';d.className='p47Drawer hub200-drawer';d.setAttribute('aria-labelledby','p47Title');
 d.innerHTML='<div class="p47Panel"><header class="p47Header"><img src="logowide.png" alt="سفير الحرمين"><div><h2 id="p47Title">خدماتك</h2></div><button type="button" class="p47Close" aria-label="إغلاق القائمة" onclick="closePortal47()">×</button></header><div class="p47Body">'+window.SafirServicesHub200.markup('drawer')+'</div></div>';
 document.body.append(d);d.addEventListener('cancel',e=>{e.preventDefault();closePortal47()});d.addEventListener('click',e=>{if(e.target===d)closePortal47()});
 d.showModal();document.body.classList.add('p47Open');d.querySelector('.p47Close')?.focus({preventScroll:true});requestAnimationFrame(()=>window.SafirServicesHub200?.restore('drawer'));
}
function openPortal47Legacy200(){
 if(document.getElementById('portal47')?.open)return;
 if(typeof booking112!=='undefined'&&booking112)return;
 p47Focus=document.activeElement;
 const d=document.createElement('dialog');d.id='portal47';d.className='p47Drawer';d.setAttribute('aria-labelledby','p47Title');
 d.innerHTML='<div class="p47Panel"><header class="p47Header"><img src="logowide.png" alt="سفير الحرمين"><div><h2 id="p47Title">رحلتك مع سفير</h2><small>رحلة تليق بمقامك</small></div><button type="button" class="p47Close" aria-label="إغلاق القائمة" onclick="closePortal47()">×</button></header><div class="p47Body">'+
 '<section class="p47Personal"><div class="p47PersonalTitle"><span>'+p47Icon('heart')+'</span><div><b>مساحتك الخاصة</b><small>اختياراتك ومتابعة رحلتك</small></div></div><div class="p47PersonalButtons"><a href="services/account.html" onclick="closePortal47()">'+p47Icon('people')+' حسابي</a><button type="button" onclick="p47Go(&quot;trip09&quot;)">'+p47Icon('book')+' رحلتي</button><button type="button" onclick="p47Go(&quot;fav&quot;)">'+p47Icon('heart')+' المفضلة</button><button type="button" onclick="p47Go(&quot;compare&quot;)">'+p47Icon('compare')+' المقارنة</button></div><button type="button" class="p47TextBtn" onclick="p47DraftOpen(&quot;track&quot;)">'+p47Icon('clock')+' استفسر عن طلب حجز سابق <i aria-hidden="true">‹</i></button></section>'+
 '<h3 class="p47Heading">خدمات السفر</h3><div class="p47Grid">'+p47Route('العمرة','umrah','programs')+p47Link('الحج','hajj','services/hajj.html')+p47Link('الرحلات','map','services/travel.html')+p47Link('المتجر','bag','services/store.html')+p47Link('الفنادق','hotel','services/hotels.html')+p47Link('النقل','bus','services/transport.html')+p47Link('التأشيرات','visa','services/visa.html')+p47Link('الطيران','plane','services/flights.html')+'</div>'+
 '<button type="button" class="p47Promo p47Gold" onclick="p47Go(&quot;custom&quot;)"><span>'+p47Icon('spark')+'</span><span><b>عمرة على ذوقك</b><small>اختار الموعد والفندق والميزانية، وجهّز طلبك</small></span><i>‹</i></button>'+
 '<button type="button" class="p47Promo p47Burgundy" onclick="p47Go(&quot;media47&quot;)"><img src="hero-haram-r4.jpg" loading="lazy" alt="المسجد الحرام"><span><b>شاهد الحرمين الشريفين</b><small>البث من القنوات الرسمية</small></span><i>'+p47Icon('play')+'</i></button>'+
 p47DateCard()+'<h3 class="p47Heading">اكتشف وخطط</h3><div class="p47List">'+p47RowLink('من نحن','info','services/about.html')+p47RowLink('مقالات ونصائح','book','services/blog.html')+p47RowLink('أهدي عمرة','info','services/gift.html')+p47RowLink('دليل المناسك','book','services/guides.html')+p47Row('مكتبة الفيديو والبث','play','p47Go(&quot;media47&quot;)')+p47RowLink('الأسئلة الشائعة','chat','services/faq.html')+p47Row('تحقق من شركة أو ترخيص','shield','p47Go(&quot;check47&quot;)')+p47Row('المصادر والتراخيص الرسمية','check','p47Go(&quot;official47&quot;)')+p47Row('الشكاوى والاقتراحات','chat','p47DraftOpen(&quot;feedback&quot;)')+p47Row('الوظائف والتعاون','brief','p47DraftOpen(&quot;jobs&quot;)')+p47RowLink('اربح معنا بالتسويق','people','services/affiliate.html')+p47Row('استفسر عن التوصيل','bus','p47DraftOpen(&quot;shipping&quot;)')+p47Row('استفسر عن طلب سابق','clock','p47DraftOpen(&quot;track&quot;)')+'</div>'+
 '<h3 class="p47Heading">للشركات والوكلاء</h3><div class="p47List">'+p47RowLink('دخول الشركات','hotel','services/company-login.html')+p47Row('سجّل شركتك وبرامجك','hotel','p47Join()','طلب انضمام للمراجعة')+p47Row('دليل شركات مصر','map','p47Go(&quot;national46&quot;)','بحث ومحافظات وتراخيص')+p47Row('كل الأدوات والخدمات','menu','p47Go(&quot;more&quot;)')+p47RowLink('كل خدمات السفر','map','services/')+'</div>'+
 '<h3 class="p47Heading">تفضيلاتك ومساعدتك</h3><div class="p47List">'+p47Row('تفضيلات السفر','map','closePortal47();window.safirLocationOpen52?.()','المحافظة والمطار')+p47Row('راحة القراءة والمظهر','settings','p47Go(&quot;settings09&quot;)')+p47RowLink('الخصوصية وحفظ البيانات','shield','services/privacy.html')+p47Row('تواصل معانا','chat','p47Contact()')+'</div><p class="p47Foot">سفير الحرمين · رحلة تليق بمقامك</p></div></div>';
 const drawerStyle=document.createElement('style');drawerStyle.textContent=`/* Scoped to the service drawer; does not affect catalogue or home cards. */
#portal47{width:min(96vw,430px);border-radius:16px 0 0 16px}
#portal47 .p47Header{min-height:0;padding:8px 10px;gap:8px;border-bottom-width:2px;box-shadow:none;box-sizing:border-box}
#portal47 .p47Header>img{width:58px;height:36px;padding:2px;flex:0 0 auto;border-radius:6px}
#portal47 .p47Header h2{font-size:1rem;line-height:1.35;margin:0}
#portal47 .p47Header small{font-size:.75rem;line-height:1.3}
#portal47 .p47Close{min-width:44px!important;width:44px!important;min-height:44px!important;height:44px!important;flex:0 0 44px}
#portal47 .p47Body{overflow:auto;overflow-x:hidden;min-height:0;padding:8px 10px max(16px,env(safe-area-inset-bottom));scrollbar-width:thin}
#portal47 .p47Personal{background:#f3f6ef;color:#253b31;border:1px solid #cad8ca;border-radius:12px;padding:8px;margin:0;box-shadow:none}
#portal47 .p47PersonalTitle{gap:6px}
#portal47 .p47PersonalTitle>span{width:28px;height:28px;border-radius:8px;background:#dde7db;color:#375444}
#portal47 .p47PersonalTitle svg{width:17px;height:17px}
#portal47 .p47PersonalTitle b{font-size:.9rem;line-height:1.3}
#portal47 .p47PersonalTitle small{font-size:.75rem;color:#506457;line-height:1.35}
#portal47 .p47PersonalButtons{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;margin-top:6px}
#portal47 .p47PersonalButtons :is(button,a){box-sizing:border-box;min-width:0;min-height:44px;border:1px solid #c2d3c4;border-radius:8px;background:#fff;color:#2e4938;display:flex;justify-content:center;align-items:center;text-decoration:none;gap:4px;padding:4px 5px;font-size:.8rem;line-height:1.3;font-weight:700;white-space:normal;box-shadow:none}
#portal47 .p47PersonalButtons svg{width:16px;height:16px;flex:0 0 16px}
#portal47 .p47TextBtn{width:100%;min-height:44px;display:flex;align-items:center;justify-content:flex-start;gap:6px;font-size:.8rem;line-height:1.35;text-align:right;padding:3px 5px;margin:2px 0 0;color:#375444;background:transparent;border:0;box-shadow:none;white-space:normal}
#portal47 .p47TextBtn svg{width:17px;height:17px;flex:0 0 17px}
#portal47 .p47TextBtn i{margin-inline-start:auto}
#portal47 .p47Heading{font-size:.85rem;margin:10px 1px 6px;line-height:1.4}
#portal47 .p47Grid{gap:5px;grid-template-columns:repeat(4,minmax(0,1fr))}
#portal47 .p47Tile{min-height:63px;border-radius:9px;gap:3px;padding:5px 2px;box-sizing:border-box;box-shadow:none}
#portal47 .p47Tile span{width:28px;height:28px;border-radius:7px}
#portal47 .p47Tile svg{width:18px;height:18px}
#portal47 .p47Tile b{font-size:.75rem;line-height:1.3;overflow-wrap:anywhere}
#portal47 .p47Promo{border-radius:9px;min-height:48px;gap:7px;margin:6px 0 0;padding:6px 8px;box-shadow:none}
#portal47 .p47Promo>span:first-child{width:29px;height:29px;flex:0 0 29px;border-radius:8px}
#portal47 .p47Promo>img{width:39px;height:32px;flex:0 0 39px;border-radius:6px}
#portal47 .p47Promo svg{width:18px;height:18px}
#portal47 .p47Promo b{font-size:.84rem;line-height:1.3}
#portal47 .p47Promo small{font-size:.72rem;line-height:1.35}
#portal47 .p47DateCard{margin:8px 0 0;padding:6px 7px;border-radius:9px;gap:6px}
#portal47 .p47DateText strong{font-size:.8rem}
#portal47 .p47DateText span{font-size:.7rem}
#portal47 .p47Countdown{min-height:44px;min-width:42px;padding:4px}
#portal47 .p47Countdown b{font-size:1.05rem}
#portal47 .p47Row{min-height:44px;padding:5px 7px;gap:7px;box-sizing:border-box}
#portal47 .p47RowIcon{width:28px;height:28px;flex:0 0 28px;border-radius:7px}
#portal47 .p47RowIcon svg{width:16px;height:16px}
#portal47 .p47Row b{font-size:.85rem;line-height:1.4}
#portal47 .p47Row small{font-size:.73rem;line-height:1.4}
#portal47 .p47List{border-radius:10px}
.darkType #portal47 .p47Personal{background:#283d32;border-color:#526457;color:#fff6e2}
.darkType #portal47 .p47PersonalTitle small,.darkType #portal47 .p47TextBtn{color:#e2ebdc}
.darkType #portal47 .p47PersonalButtons :is(button,a){background:#31473b;border-color:#637768;color:#fff6e2}
@media(min-width:360px){body:not(.largeType):not(.simple79) #portal47 .p47PersonalButtons{grid-template-columns:repeat(4,minmax(0,1fr))}body:not(.largeType):not(.simple79) #portal47 .p47PersonalButtons :is(button,a){flex-direction:column;gap:2px;min-height:46px;padding:4px 2px}}
body.simple79 #portal47 .p47Grid{grid-template-columns:repeat(2,minmax(0,1fr))}
body.simple79 #portal47 .p47Tile b,body.simple79 #portal47 .p47Row b{font-size:1rem}
@media(max-width:340px){#portal47 .p47Body{padding-inline:7px}#portal47 .p47Header>img{width:48px;height:34px}#portal47 .p47Grid{gap:3px}}
@media(prefers-reduced-motion:reduce){#portal47{animation:none}}
`;d.append(drawerStyle);
 document.body.append(d);d.addEventListener('cancel',e=>{e.preventDefault();closePortal47()});d.addEventListener('click',e=>{if(e.target===d)closePortal47()});
 d.showModal();document.body.classList.add('p47Open');d.querySelector('.p47Close')?.focus({preventScroll:true});
}
function closePortal47(){const d=document.getElementById('portal47');if(!d||!d.open)return false;window.SafirServicesHub200?.capture('drawer');d.close();d.remove();document.body.classList.remove('p47Open');if(p47Focus?.isConnected)try{p47Focus.focus({preventScroll:true})}catch(_){}p47Focus=null;return true}
function p47MediaCard(title,sub,photo,url,fallback){return '<article class="card p47MediaCard"><div class="p47MediaPhoto"><img src="'+photo+'" alt="'+esc(title)+'" loading="lazy"><span>'+p47Icon('play')+'</span></div><div><h3>'+title+'</h3><p>'+sub+'</p><a class="p47Watch" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">شاهد البث الرسمي ↗</a><a class="p47Alt" href="'+esc(fallback)+'" target="_blank" rel="noopener noreferrer">القناة الرسمية على يوتيوب</a></div></article>'}
function media47(){return head('مكتبة الفيديو والحرمين')+'<section class="card"><h3>بث الحرمين وفيديوهات سفير</h3><a class="p47Watch" href="services/video.html">شاهد الفيديوهات</a></section>'+'<p class="sub">مشاهدة مباشرة من البث الرسمي لهيئة الإذاعة والتلفزيون السعودية. الصور للتوضيح، والتشغيل يتم على منصة القناة.</p><div class="p47MediaGrid">'+p47MediaCard('المسجد الحرام','قناة القرآن الكريم من مكة المكرمة','hero31/makkah-original.jpg',P47.quran,P47.quranYouTube)+p47MediaCard('المسجد النبوي','قناة السنة النبوية من المدينة المنورة','hero31/madina-original.jpg',P47.sunna,P47.sunnaYouTube)+'</div><section class="card p47MediaLibrary"><h3>دروس واستعدادات العمرة</h3><p>استكشف شرح المناسك والفيديوهات الموجودة بالفعل في دليل سفير.</p><div class="actions"><a href="services/guides.html" class="p47Watch">مكتبة المناسك والمقالات</a><a href="'+P47.ownVideo+'" class="p47Watch" target="_blank" rel="noopener noreferrer">قناة سفير على يوتيوب ↗</a></div></section>'+navigate('majlis106Main','مجلس سفير الحرمين','full minor')}
const p47Drafts=Object.freeze({
 feedback:{title:'الشكاوى والاقتراحات',subtitle:'احكيلنا المشكلة أو اقتراحك عشان فريقنا يراجعه.',opts:['شكوى','اقتراح','ملاحظة على برنامج','مشكلة في التطبيق','معلومة أو سعر غير صحيح','مشكلة مالية أو استرداد مبلغ'],label:'تفاصيل الرسالة'},
 jobs:{title:'الوظائف والتعاون',subtitle:'عرّفنا بمجال خبرتك والتعاون اللي مهتم بيه. لا يوجد وعد بتوظيف.',opts:['مبيعات السياحة','خدمة العملاء','تسويق وتصميم','إشراف أو تنسيق','تعاون آخر'],label:'خبراتك أو تفاصيل التعاون'},
 agent:{title:'تعاون معنا في التسويق',subtitle:'اطلب من الفريق مناقشة طريقة التعاون والاتفاق عليها قبل أي التزام.',opts:['مندوب برامج','تسويق رقمي','تنسيق مجموعات','شريك شركة سياحة'],label:'نوع التعاون وخبرتك'},
 shipping:{title:'استفسار عن التوصيل',subtitle:'اسأل عن إمكانية التوصيل وتكلفته قبل الطلب. لا توجد خدمة شحن مؤكدة بالموقع حاليًا.',opts:['داخل الإسكندرية','محافظة أخرى','استلام من المكتب','استفسار عام'],label:'المدينة والمستلزمات المطلوبة'},
 track:{title:'استفسار عن طلب سابق',subtitle:'تواصل مع فريق سفير للاستعلام. لا يوجد تتبع آلي للحجوزات أو الشحنات حاليًا.',opts:['حجز عمرة أو حج','رحلة داخلية','فندق أو طيران','مستلزمات أو توصيل','طلب آخر'],label:'رقم الطلب إن وجد أو وصفه'},
 supplies:{title:'مستلزمات الحج والعمرة',subtitle:'جهّز قائمة احتياجاتك واستفسر عن التوفر والسعر. ليس متجر دفع مباشر.',opts:['ملابس الإحرام','حقائب السفر','كتب المناسك','هدايا المعتمر','مستلزمات الصلاة','إكسسوارات السفر','مستلزمات أخرى'],label:'العدد والمواصفات المطلوبة'}
});
function p47DraftOpen(kind,preset=''){if(!Object.hasOwn(p47Drafts,kind))return;closePortal47();p47DraftKind=kind;p47DraftPreset=p47Drafts[kind].opts.includes(preset)?preset:'';go('draft47')}
function p47FeedbackFields(){return '<label>اسمك<input id="p47FeedbackName" autocomplete="name" maxlength="90" required></label><label>رقم الموبايل للتواصل<input type="tel" id="p47FeedbackPhone" autocomplete="tel" inputmode="tel" maxlength="30" required></label><label>الخدمة أو رقم البرنامج أو الطلب (اختياري)<input id="p47FeedbackRef" maxlength="120" placeholder="لو عندك رقم أو اسم للرحلة اكتبه هنا"></label>'}
function p47FeedbackEnd(){return '<label>تحب نساعدك بإيه؟<textarea id="p47FeedbackOutcome" rows="3" maxlength="300" placeholder="اكتب النتيجة اللي بتتمناها" required></textarea></label><label style="display:flex;align-items:flex-start;gap:8px"><input type="checkbox" id="p47FeedbackConsent" style="width:24px;min-width:24px;height:24px;margin:0" required><span>موافق إن فريق سفير يستخدم بيانات التواصل وتفاصيل الطلب علشان يراجع رسالتي.</span></label><p class="notice">هنجهز رسالتك للمراجعة. إرسالها بنفسك على واتساب هو اللي يوصلها للفريق؛ فتح واتساب مش تأكيد استلام. لو طلب مالي أو استرداد، الفريق يراجع التفاصيل بدون وعد باسترداد أو موعد محدد.</p>'}
function draft47(){const r=p47Drafts[p47DraftKind]||p47Drafts.feedback,feedback=r===p47Drafts.feedback;return head(r.title)+'<section class="card p47Form"><p class="sub">'+r.subtitle+'</p><label>نوع الطلب<select id="p47Kind">'+r.opts.map(t=>'<option '+(p47DraftPreset===t?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'+(feedback?p47FeedbackFields():'')+'<label>'+r.label+'<textarea rows="5" id="p47Message" maxlength="750" placeholder="اكتب التفاصيل هنا…"></textarea></label>'+(feedback?p47FeedbackEnd():'')+'<small>الرسالة تتجهز للمراجعة على واتساب. تجنب بيانات البطاقات وكلمات المرور أو المستندات الشخصية.</small><button type="button" class="primary full" onclick="p47DraftPrepare()">جهّز الرسالة للتواصل</button></section>'}
function p47DraftPrepare(){const r=p47Drafts[p47DraftKind]||p47Drafts.feedback,kind=$('p47Kind')?.value,details=$('p47Message')?.value.trim();if(!r.opts.includes(kind)||!details||details.length>750)return notice('اكتب تفاصيل الطلب أولًا.');const lines=['السلام عليكم، عندي '+r.title+' مع سفير الحرمين.','النوع: '+kind,'التفاصيل: '+details];if(r===p47Drafts.feedback){const name=$('p47FeedbackName'),phone=$('p47FeedbackPhone'),ref=$('p47FeedbackRef'),outcome=$('p47FeedbackOutcome'),consent=$('p47FeedbackConsent');if(!name||!phone||!ref||!outcome||!consent)return;let digits=phone.value.normalize('NFKC').trim().replace(/[٠-٩۰-۹]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.includes(c)?'٠١٢٣٤٥٦٧٨٩'.indexOf(c):'۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/[\s().-]/g,'');if(digits.startsWith('00'))digits='+'+digits.slice(2);const valid=(el,ok,msg)=>{if(ok){el.setCustomValidity('');return true}el.setCustomValidity(msg);el.reportValidity();el.focus();return false};if(!valid(name,!!name.value.trim()&&name.value.trim().length<=90,'اكتب اسمك.')||!valid(phone,/^\+?\d{7,15}$/.test(digits),'اكتب رقم موبايل صحيح.')||!valid(ref,ref.value.trim().length<=120,'اختصر مرجع الطلب.')||!valid(outcome,!!outcome.value.trim()&&outcome.value.trim().length<=300,'قولنا تحب نساعدك بإيه.')||!valid(consent,consent.checked,'أكد إننا نقدر نراجع تفاصيل رسالتك.'))return;lines.push('الاسم: '+name.value.trim(),'رقم التواصل: '+digits);if(ref.value.trim())lines.push('مرجع الخدمة: '+ref.value.trim());lines.push('المطلوب: '+outcome.value.trim())}openBooking112('',lines.join('\n'))}
function supplies47(){return head('مستلزمات سفير للسفر')+'<a class="primary full" href="services/store.html">افتح متجر سفير</a>'+'<section class="card"><h3>جهّز شنطة الرحلة براحة</h3><p class="sub">حدد احتياجاتك واطلب من فريق سفير التوفر والسعر. لا توجد أسعار أو مخزون مؤكد هنا حتى الآن.</p><div class="p47SupplyGrid">'+[['ملابس الإحرام','umrah'],['حقائب السفر','bag'],['كتب المناسك','book'],['هدايا المعتمر','heart'],['مستلزمات الصلاة','hajj'],['إكسسوارات السفر','map']].map(([a,k])=>'<button type="button" onclick="p47DraftOpen(&quot;supplies&quot;,&quot;'+a+'&quot;)">'+p47Icon(k)+'<b>'+a+'</b></button>').join('')+'</div><button type="button" class="primary full" onclick="p47DraftOpen(&quot;supplies&quot;)">استفسر عن المستلزمات</button></section><section class="card"><h3>خدمات الطلب والاستلام</h3><div class="actions"><button type="button" onclick="p47DraftOpen(&quot;shipping&quot;)">استفسر عن التوصيل</button><button type="button" onclick="p47DraftOpen(&quot;track&quot;)">استفسر عن طلب سابق</button></div></section>'+navigate('packing','قائمة تجهيز الشنطة','full minor')}
function official47(){return head('المصادر والتراخيص الرسمية')+'<section class="card p47Official"><p>راجع الشركة المنفذة وسريان ترخيصها واعتماد البرنامج من المصادر المختصة قبل التعاقد.</p><a href="'+P47.gov+'" target="_blank" rel="noopener noreferrer">'+p47Icon('shield')+' الاستعلام عن ترخيص شركة من وزارة السياحة ↗</a><a href="'+P47.chamber+'" target="_blank" rel="noopener noreferrer">'+p47Icon('hotel')+' دليل غرفة شركات السياحة ↗</a><a href="'+P47.umrah+'" target="_blank" rel="noopener noreferrer">'+p47Icon('umrah')+' البوابة المصرية للعمرة ↗</a><button type="button" class="primary full" onclick="go(&quot;check47&quot;)">ابحث في الشركات صاحبة البرامج داخل سفير</button></section>'}
// Ephemeral public lookup only; never store telephone-shaped queries or user data.
let p47CheckQuery230='';
function p47CheckResults230(val){
 const plain=digits(val).replace(/[\s()+-]/g,'');
 if(/^\d{9,}$/.test(plain))return '<p class="notice">الرقم ده يبدو رقم هاتف، مش رقم ترخيص. لا يوجد عندنا سجل موثوق لأصحاب الأرقام. استخدم اسم الشركة أو اطلب منها رقم ترخيصها.</p>';
 const q=normalize091(val);if(!q)return '<p class="sub">اكتب اسمًا أو رقم ترخيص واضحًا.</p>';
 const available=national46State.rows;if(!available)return '<p class="notice">تعذر تحميل السجل. يمكنك الاستعلام مباشرة من المصدر الرسمي.</p>';
 const rows=available.filter(r=>/^\d{1,8}$/.test(plain)?r.license===plain:normalize091(r.name).includes(q)).slice(0,10);
 if(!rows.length)return '<p class="notice">مفيش تطابق ضمن الشركات صاحبة البرامج الحالية. ده مش حكم إن الشركة غير مرخصة. راجع الاسم أو المصدر الرسمي.</p>';
 return '<p class="notice">نتائج الدليل المتاح في سفير. حتى بيانات الترخيص المطابقة لا تؤكد سريانه أو اعتماد الرحلة أو توفر الحجز.</p>'+rows.map(r=>{
  const proof=companyRegistryEvidence230(r.name,r.license);
  return '<section class="card" data-verification-result230><strong>'+esc(r.name)+firmBadge115(r.name)+'</strong><p class="sub">رقم الترخيص في السجل: '+esc(r.license)+' · '+esc(r.gov||'المقر غير محدد')+'</p><p>'+ (proof?'بيانات الترخيص تمت مطابقتها مع السجل الرسمي.':'رقم مسجل في دليلنا؛ مراجعة الترخيص لم تكتمل.')+'</p>'+(proof?companyRegistryEvidenceMarkup230(r.name,r.license):'')+'<button type="button" class="minor full" data-license="'+esc(r.license)+'" onclick="p47CheckOpen230(this.dataset.license)">ملف الشركة والبرامج الحالية ‹</button></section>'
 }).join('')
}
function check47(){return head('تحقق من شركة أو رقم ترخيص')+'<section class="card p47Form"><p class="sub">ابحث بالاسم القانوني أو رقم الترخيص عن الشركات صاحبة البرامج الحالية عندنا. اطلب من الجهة الاسم والرقم المكتوبين وقارنهما بالسجل الرسمي؛ تطابق الاسم لا يؤكد وحده اعتماد الرحلة.</p><label>اسم الشركة أو رقم الترخيص<input id="p47Check" maxlength="120" placeholder="مثال: 1719 أو اسم الشركة" value="'+esc(p47CheckQuery230)+'"></label><button type="button" class="primary full" onclick="p47CheckRun()">ابحث في الدليل</button><div id="p47CheckResult" aria-live="polite">'+(p47CheckQuery230?p47CheckResults230(p47CheckQuery230):'')+'</div><small>عدم العثور على اسم لا يعني أن الشركة غير مرخصة.</small></section>'+navigate('official47','الاستعلام الرسمي والتراخيص','full minor')}
function p47CheckOpen230(id){
 if(active!=='check47'||!/^\d{1,8}$/.test(String(id)))return;
 const r=national46State.rows.find(x=>x.license===String(id));
 const g=r&&publicFirms105().find(x=>x.name===r.name&&companyLicense(x.name)===r.license);
 if(!g)return;
 national46State.selected=r.license;national46State.y=scrollY;
 companyTripBack112=null;chosenFirm=g.key;lastFirmTab='check47';go('firm')
}
async function p47CheckRun(){
 const val=$('p47Check')?.value.trim(),el=$('p47CheckResult');if(!el||!val)return notice('اكتب الاسم أو رقم الترخيص.');
 const plain=digits(val).replace(/[\s()+-]/g,'');p47CheckQuery230=/^\d{9,}$/.test(plain)?'':val.slice(0,120);
 if(!p47CheckQuery230){el.innerHTML=p47CheckResults230(val);return}
 el.textContent='براجع سجل الشركات…';national46Load();if(national46State.pending)await national46State.pending;
 if(active!=='check47'||$('p47CheckResult')!==el||$('p47Check')?.value.trim()!==val||p47CheckQuery230!==val.slice(0,120))return;
 el.innerHTML=p47CheckResults230(val)
}

function p47RefreshDate(){if(document.hidden||!p47CalendarCache)return;const prev=p47CalendarCache.key;try{p47Calendar();if(prev===p47CalendarCache.key)return;document.querySelectorAll('.p47DateCard').forEach(e=>{e.outerHTML=p47DateCard(e.classList.contains('p47DateCompact'))})}catch(_){}}
document.addEventListener('visibilitychange',p47RefreshDate);setInterval(p47RefreshDate,60000);
