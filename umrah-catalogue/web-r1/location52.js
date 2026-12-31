/* Safir R52 — local-only province preference and first-party consent.
 * No analytics, tracking pixels, coordinates, account identifiers or external IP geolocation. */
'use strict';
(()=>{
 const D=document,ROOT='/umrah-catalogue/web-r1/',CK='safir_consent52',PK='safir-privacy52',GK='safir-province52',COUNTRY='safir-country54',DAYS=180,now=()=>Date.now();
 if(!location.pathname.startsWith(ROOT)||window.safirLocationGov52)return;
 const PROVINCES=['الإسكندرية','القاهرة','البحيرة','الجيزة','مطروح','الغربية','الدقهلية','الشرقية','القليوبية','المنوفية','كفر الشيخ','دمياط','بورسعيد','الإسماعيلية','السويس','الفيوم','بني سويف','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','الوادي الجديد','شمال سيناء','جنوب سيناء'];
 const EN={
 'North Sinai Governorate':'شمال سيناء','South Sinai Governorate':'جنوب سيناء','Aswan Governorate':'أسوان','Red Sea Governorate':'البحر الأحمر','Matrouh Governorate':'مطروح','New Valley Governorate':'الوادي الجديد','Alexandria Governorate':'الإسكندرية','Ismailia Governorate':'الإسماعيلية','Suez Governorate':'السويس','Gharbiyya Governorate':'الغربية','Faiyum Governorate':'الفيوم','Beni Suef Governorate':'بني سويف','Minya Governate':'المنيا','Asyut Governorate':'أسيوط','Sohag Governorate':'سوهاج','Qena Governorate':'قنا','Luxor Governate':'الأقصر','Giza Governorate':'الجيزة','Monufia Governorate':'المنوفية','Beheira Governorate':'البحيرة','Cairo Governorate':'القاهرة','Qalyubia Governorate':'القليوبية','Dakahlia Governorate':'الدقهلية','Damietta Governorate':'دمياط','Kafr el-Sheikh Governorate':'كفر الشيخ','Port Said Governorate':'بورسعيد','Al Sharqia Governorate':'الشرقية'};
 const native=(navigator.userAgent||'').split(/\s+/).includes('SafirLiveApp/40'),nativeGeo=native&&(navigator.userAgent||'').split(/\s+/).includes('SafirGeo/1'),geoOK=()=>!!navigator.geolocation&&window.isSecureContext&&!native,main=location.pathname===ROOT||location.pathname===ROOT+'index.html';
 const E=(t,cls,txt)=>{let e=D.createElement(t);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
 const storage=(k)=>{try{return localStorage.getItem(k)}catch(_){return null}};
 const set=(k,v)=>{try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);return true}catch(_){return false}};
 const writeCookie=mode=>{try{D.cookie=CK+'='+mode+'; Max-Age='+DAYS*86400+'; Path='+ROOT+'; SameSite=Lax; Secure'}catch(_){}};
 const readCookie=()=>{try{return D.cookie.split(';').map(x=>x.trim()).find(x=>x.startsWith(CK+'='))?.split('=')[1]||''}catch(_){return ''}};
 let stored=null;try{stored=JSON.parse(storage(PK)||'null')}catch(_){}
 const modeOK=m=>m==='essential'||m==='personal';
 const savedMode=modeOK(stored?.mode)&&Number.isFinite(stored?.expires)&&stored.expires>now()?stored.mode:'';
 // A cookie by itself may remember the choice; coordinates and province are never stored in it.
 let mode=modeOK(readCookie())?readCookie():savedMode;
 let province=mode==='personal'&&PROVINCES.includes(storage(GK))?storage(GK):'';
 const validCountry=c=>!!c&&typeof c.code==='string'&&/^[A-Z]{2}$/.test(c.code)&&c.code!=='EG'&&typeof c.name==='string'&&c.name.trim().length>0&&c.name.length<=90;
 let country=null;try{const c=JSON.parse(storage(COUNTRY)||'null');if(mode==='personal'&&!province&&validCountry(c))country={code:c.code,name:c.name}}catch(_){}
 if(!mode||mode==='essential'){set(GK,null);set(COUNTRY,null)}
 let panel=null,select,status,geoBtn,loading=false,queued=false,boundaries=null,world=null,stageTicket=0,pendingSort=false;
 // Airport evidence and the visitor's province are different from a company's HQ.
 // Exact source airport labels only; a qualified/unknown label never ranks as a confirmed departure.
 const localBorg=new Set(['الإسكندرية','البحيرة','مطروح','كفر الشيخ']);
 const localAirports={
  'القاهرة':['القاهرة'],'الإسكندرية':['برج العرب'],'البحيرة':['برج العرب'],'مطروح':['مرسى مطروح','العلمين','برج العرب'],'كفر الشيخ':['برج العرب'],
  'الجيزة':['سفنكس','القاهرة'],'الأقصر':['الأقصر'],'أسوان':['أسوان'],'سوهاج':['سوهاج'],'أسيوط':['أسيوط'],'البحر الأحمر':['الغردقة','مرسى علم'],'جنوب سيناء':['شرم الشيخ','طابا']
 };
 const air=o=>String(o?.airport||'').trim().replace(/^مطار\s+/,'');
 function currentRows(){try{return typeof visibleOffers102==='function'?visibleOffers102():typeof data==='function'?data():[]}catch(_){return []}}
 function countAirport(a){return currentRows().filter(o=>air(o)===a).length}
 const preferred=()=>{const aliases=localAirports[province]||(localBorg.has(province)?['برج العرب']:[]);return aliases.find(a=>countAirport(a))||'القاهرة'};
 const rankingAirport=()=>typeof airport==='string'&&['القاهرة','برج العرب'].includes(airport)?airport:preferred();
 const govOrder=(list)=>{const first=province||'القاهرة';return [...list].sort((a,b)=>Number(b===first)-Number(a===first))};
 function rerankHome(scroll=false){
   if(!main||typeof active!=='string'||active!=='home'||typeof airport!=='string'||typeof showResults!=='function'||!D.getElementById('results'))return false;
   // A preference is only a sorting hint. Never change airport, company governorate, dates, budget or group.
   pendingSort=false;shopPage110=1;showResults();
   if(scroll){requestAnimationFrame(()=>requestAnimationFrame(()=>{const results=D.getElementById('results');if(active==='home'&&results)results.scrollIntoView({block:'start',behavior:'auto'})}))}
   return true;
 }
 let accountLocation65=null;
 function save(m,g='',c=null,scroll=true,explicitConsentOnly=false){
   // Personalisation permission is not a location. Accepting the described cookies
   // without deliberately selecting a province never invents or requests a location.
   const consentOnly=m==='personal'&&explicitConsentOnly===true&&g===''&&c===null;
   if(!modeOK(m)||m==='personal'&&!PROVINCES.includes(g)&&!validCountry(c)&&!consentOnly)return;
   mode=m;if(!consentOnly||!accountLocation65){province=m==='personal'&&PROVINCES.includes(g)?g:'';
   country=m==='personal'&&!province&&validCountry(c)?{code:c.code,name:c.name}:null;}
   set(PK,JSON.stringify({mode:m,expires:now()+DAYS*86400000}));if(accountLocation65){if(!consentOnly)accountLocation65.change(province);if(m==='essential'){set(GK,null);set(COUNTRY,null)}}else{set(GK,province||null);set(COUNTRY,country?JSON.stringify(country):null);}
   writeCookie(m);
   close();refresh();
   if(main&&typeof active==='string'){
    if(active==='home'&&typeof showResults==='function'){pendingSort=true;rerankHome(scroll)}else pendingSort=true;
    if(active==='national46'&&typeof national46Draw==='function'){national46State.page=1;national46Draw()}
    if(active==='companies'&&typeof showFirms==='function'){firmPage=1;showFirms()}
   }
 }
 function close(){stageTicket++;if(panel){panel.remove();panel=null;select=status=geoBtn=null}}
 function button(txt,cls,cb){let x=E('button',cls,txt);x.type='button';x.addEventListener('click',cb);return x}
 function clearPanel(title,desc){stageTicket++;
   if(!panel){panel=E('aside','loc52Consent loc53Compact');panel.id='location52Consent';panel.setAttribute('aria-label','تفضيلات الخصوصية والمحافظة');const content=D.getElementById('page'),header=D.querySelector('header');if(content){if(main&&typeof active==='string'&&active!=='home')content.after(panel);else content.before(panel)}else if(header)header.after(panel);else D.body.prepend(panel)}
   panel.classList.remove('loc195First','loc201Welcome');panel.replaceChildren();select=status=geoBtn=null;
   panel.append(E('h2','loc53Heading',title),E('p','loc53Description',desc));
 }
 function smallFooter(showMap=false){
   const foot=E('div','loc52Small loc53Foot');
   const skip=button('كمّل من غير تخصيص','loc53TextBtn',()=>save('essential'));skip.setAttribute('aria-label','تصفح جميع الرحلات بدون تخصيص اختياري');
   const privacy=E('a','','الخصوصية');privacy.href=ROOT+'services/privacy.html';
   foot.append(skip,privacy);if(showMap){
     const details=E('details','loc53Sources');details.append(E('summary','','مصادر الخرائط'));const source=E('a','','geoBoundaries · © OpenStreetMap');source.href='https://www.geoboundaries.org/';source.target='_blank';source.rel='noopener';const ne=E('a','','Natural Earth');ne.href='https://www.naturalearthdata.com/about/terms-of-use/';ne.target='_blank';ne.rel='noopener';details.append(source,ne);foot.append(details)
   }panel.append(foot);
 }
 function confirmProvince(g){
   if(!PROVINCES.includes(g))return manual();
   clearPanel('هل أنت من '+g+'؟','ده هيسهل علينا نلاقي لك الرحلة المناسبة بسرعة.');
   const row=E('div','loc52Actions loc53Confirm');
   const yes=button('أيوه','loc52Primary',()=>save('personal',g));yes.setAttribute('aria-label','أيوه، احفظ محافظتي للتخصيص');
   const no=button('لا، محافظة تانية','loc52Secondary',()=>manual(''));row.append(yes,no);panel.append(row,E('small','loc53Note','هنحفظ اسم المحافظة بس بعد موافقتك.'));smallFooter(!native);
 }
 function confirmCountry(c){
   if(!validCountry(c))return manual('','اختار محافظة السفر في مصر.');
   clearPanel('هل أنت موجود في '+c.name+'؟','الرحلات المتاحة حاليًا بتنطلق من مصر. تقدر تختار مطار السفر أو تتصفح كل العروض.');
   const row=E('div','loc52Actions loc53Confirm');row.append(button('أيوه','loc52Primary',()=>save('personal','',c)),button('اختار محافظة السفر','loc52Secondary',()=>manual('')));panel.append(row,E('small','loc53Note','هنحفظ اسم البلد بس بعد موافقتك.'));smallFooter(true);
 }
 function manual(prefill='',message=''){
   clearPanel('أنت من أنهي محافظة؟','اختار محافظتك علشان نرتب رحلات المطار المقترح الأول من غير ما نخفي أي عروض. هنحفظ اسم المحافظة فقط بعد موافقتك.');
   const row=E('div','loc52Entry');const lab=E('label','', 'المحافظة');
   select=E('select','');select.setAttribute('aria-label','اختار محافظتك');select.append(new Option('اختار المحافظة',''));for(const g of govOrder(PROVINCES))select.append(new Option(g,g));select.value='';
   lab.append(select);row.append(lab);panel.append(row);
   if(message){status=E('p','loc52Status',message);status.setAttribute('role','status');panel.append(status)}
   select.addEventListener('change',()=>{const g=select.value;if(PROVINCES.includes(g))save('personal',g)});
   smallFooter(false);
 }
 function choose(prefill=''){
   if(panel)return;
   if(PROVINCES.includes(prefill))return manual(prefill);
   if(!geoOK())return manual(province,native?'اختار محافظتك يدويًا دلوقتي. التحديد التلقائي داخل التطبيق متوقف مؤقتًا.':'');
   clearPanel('تفضيلات السفر','اختار المحافظة بنفسك أو اسمح بتحديدها التقريبي، علشان نرشّح لك مطار السفر من غير ما نخفي باقي الرحلات.');
   const actions=E('div','loc52Actions loc53Confirm');
   geoBtn=button('استخدم موقعي التقريبي','loc52Primary',()=>detect(false));
   actions.append(geoBtn,button('اختار بنفسي','loc52Secondary',()=>manual(province)));panel.append(actions);
   status=E('p','loc52Status','تخصيص العروض اختياري. بنحفظ اسم المحافظة فقط لو اخترته أو وافقت عليه.');status.setAttribute('role','status');panel.append(status);smallFooter(true)
 }
 function pointInRing(x,y,r){let inside=false;for(let i=0,j=r.length-1;i<r.length;j=i++){let a=r[i],b=r[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside}return inside}
 function match(f,x,y){
   const g=f.geometry;if(!g)return false;
   const polys=g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[];
   return polys.some(p=>Array.isArray(p)&&p.length&&pointInRing(x,y,p[0])&&!p.slice(1).some(r=>pointInRing(x,y,r)))
 }
 function resolve(d,lat,lon,accuracy){
   if(!Number.isFinite(lat)||!Number.isFinite(lon)||!Number.isFinite(accuracy)||accuracy<0||accuracy>75000||!d?.features||lat<21||lat>32.2||lon<24||lon>37)return '';
   const matches=d.features.filter(f=>match(f,lon,lat));if(matches.length!==1)return '';
   const g=EN[matches[0].properties?.shapeName];return PROVINCES.includes(g)?g:''
 }
 async function geoFile(name,check){
   const u=new URL(ROOT+name,location.origin);const r=await fetch(u,{credentials:'omit',cache:'force-cache',redirect:'error'});
   if(!r.ok||r.url!==u.href)throw Error('map');const d=await r.json();if(!check(d))throw Error('map');return d;
 }
 async function detect(auto=false){
   if(!geoOK()||loading||!panel||!geoBtn||!status)return;
   loading=true;const ownPanel=panel,ticket=stageTicket;geoBtn.disabled=true;status.textContent='بنحدد مكانك بشكل تقريبي فقط…';
   const still=()=>panel===ownPanel&&ticket===stageTicket;
   try{
    // In automatic mode an existing, explicitly granted browser permission is required.
    // New visitors are asked only after their own button click; opt-out never queries location.
    if(auto){const perm=await navigator.permissions.query({name:'geolocation'});if(!still()||mode||perm.state!=='granted')return;}
    const pos=await new Promise((ok,no)=>navigator.geolocation.getCurrentPosition(ok,no,{enableHighAccuracy:false,timeout:nativeGeo?30000:8500,maximumAge:300000}));
    if(!still())return;
    // The position stays transient in this closure. It is never saved, logged, or sent in a URL/request.
    const c=pos.coords,lat=c.latitude,lon=c.longitude,acc=c.accuracy;
    if(!Number.isFinite(lat)||!Number.isFinite(lon)||!Number.isFinite(acc)||acc<0||acc>75000){manual('','الموقع التقريبي مش واضح، اختار محافظتك بنفسك.');return}
    if(lat>=21&&lat<=32.2&&lon>=24&&lon<=37){
      if(!boundaries)boundaries=await geoFile('egypt-governorates52.geojson',d=>d?.type==='FeatureCollection'&&d.features?.length===27&&d.features.every(f=>PROVINCES.includes(EN[f.properties?.shapeName])));
      if(!still())return;const g=resolve(boundaries,lat,lon,acc);if(g){confirmProvince(g);return}
    }
    if(!world)world=await geoFile('countries54.geojson',d=>d?.type==='FeatureCollection'&&d.features?.length>=160&&d.features.length<=200&&d.features.every(f=>typeof f.properties?.code==='string'&&f.properties.code.length===2&&typeof f.properties.nameAr==='string'));
    if(!still())return;const found=world.features.filter(f=>match(f,lon,lat));
    if(found.length===1){const p=found[0].properties,q={code:p.code,name:p.nameAr};if(validCountry(q)){confirmCountry(q);return}}
    manual('','مش قادرين نحدد المحافظة بثقة. اختار محافظة السفر بنفسك.')
   }catch(_){if(still())manual('','تحديد الموقع مش متاح حاليًا. اختار محافظتك بنفسك.')}
   finally{loading=false;if(still()&&geoBtn)geoBtn.disabled=false}
 }
 function mountFooter(){
   const f=D.querySelector('footer');if(!f||f.querySelector('.loc52Footer'))return;
   const p=E('div','loc52Footer'),privacy=E('a','loc52Link','الخصوصية');privacy.href=ROOT+'services/privacy.html';p.append(button('تفضيلات السفر','loc52Link',()=>choose()),privacy);f.append(p)
 }
 function makeSpot(){
   const p=E('section','loc52Spot');p.setAttribute('aria-label','ترشيحات حسب المحافظة');
   const title=E('div','loc52SpotText');title.append(E('strong','',country?'مكانك: '+country.name:'أنت من '+(province||'أنهي محافظة؟')),E('small','',''));p.append(title);
   const c=button(province||country?'تغيير المكان':'اختار محافظتك','loc52Link',()=>choose());p.append(c);return p
 }
 function placePanel(content=D.getElementById('page')){
   if(!panel||!main||!content||typeof active!=='string')return;
   // First-home account invitation is a small in-flow strip before content. During
   // active search it follows the actual results rather than interrupting them.
   if(panel.classList.contains('loc201Welcome')&&active==='home'){
     const results=content.querySelector(':scope > #r25SearchHost');
     if(results){if(results.nextElementSibling!==panel)results.after(panel)}
     else if(panel.nextElementSibling!==content)content.before(panel);
   }else if(active==='home'){if(panel.nextElementSibling!==content)content.before(panel)}
   else if(content.nextElementSibling!==panel)content.after(panel);
 }
 function refresh(){placePanel();
   mountFooter();const airportCard=D.getElementById('r25AirportChooser'),onHome=main&&D.body?.dataset?.view==='home';
   if(onHome&&pendingSort)rerankHome(false);
   if(onHome&&airportCard){
     let spot=airportCard.querySelector('.loc52Spot');if(!province&&!country){spot?.remove();return;}if(!spot){spot=makeSpot();airportCard.prepend(spot)}
     const a=preferred(),n=a?countAirport(a):0;const text=spot.querySelector('strong'),desc=spot.querySelector('small'),ctl=spot.querySelector('button');
     const heading=province?'محافظتك: '+province:country?'مكانك: '+country.name:'أنت من أنهي محافظة؟',subtitle=province?(n?'ترتيبنا الافتراضي يبدأ برحلات '+a+' ('+programsLabel122(n)+')، وباقي المطارات متاحة.':'رحلات المطار المقترح غير متاحة حاليًا؛ شوف كل العروض.'):country?'البرامج الحالية من مصر. اختار مطار السفر المناسب ليك.':'اختار محافظتك علشان نرتب لك رحلات السفر الأنسب.';
     if(text.textContent!==heading)text.textContent=heading;if(desc.textContent!==subtitle)desc.textContent=subtitle;if(ctl.textContent!==(province||country?'تغيير المكان':'اختار محافظتك'))ctl.textContent=province||country?'تغيير المكان':'اختار محافظتك';
   }else if(!main){let spot=D.getElementById('loc52ServiceSpot');const header=D.querySelector('header');if(!province&&!country){spot?.remove();return;}if(!spot&&header){spot=makeSpot();spot.id='loc52ServiceSpot';header.after(spot)}if(spot){const h=spot.querySelector('strong'),s=spot.querySelector('small'),b=spot.querySelector('button');const ht=province?'محافظتك: '+province:country?'مكانك: '+country.name:'اختار محافظتك',st=province||country?'تفضيلك محفوظ على جهازك.':'اعرف العروض الأنسب لمكانك.';if(h.textContent!==ht)h.textContent=ht;if(s.textContent!==st)s.textContent=st;if(b.textContent!==(province||country?'تغيير المكان':'اختار محافظتك'))b.textContent=province||country?'تغيير المكان':'اختار محافظتك'}}
 }
 window.safirAccountLocation65={enter(g,change){if(!main||native)return;if(!accountLocation65)accountLocation65={guest:province,guestCountry:country,change};else accountLocation65.change=change;province=PROVINCES.includes(g)?g:'';country=null;pendingSort=true;refresh()},leave(){if(!accountLocation65)return;const a=accountLocation65;accountLocation65=null;province=mode==='personal'?a.guest:'';country=mode==='personal'?a.guestCountry:null;pendingSort=true;refresh();if(typeof active==='string'&&active==='home')rerankHome(false)}};
 window.safirLocationGov52=()=>province;window.safirLocationCountry54=()=>country?.code||'';
 window.safirLocationGovOrder52=govOrder;
 window.safirLocationSortLabel52=()=>typeof airport==='string'&&airport&&!['القاهرة','برج العرب'].includes(airport)?'حسب المطار المختار':'رحلات مطار '+rankingAirport()+' أولًا';
 window.safirLocationOpen52=()=>choose();
 if(main&&typeof window.sortOffers==='function'){
   const original=window.sortOffers;
   window.sortOffers=function(a){
     if(typeof sortMode==='string'&&sortMode==='default'&&Array.isArray(a)){
       if(typeof airport==='string'&&airport&&!['القاهرة','برج العرب'].includes(airport))return a;
       const pref=rankingAirport(),rank=o=>{const raw=air(o),c=typeof airportClass77==='function'?airportClass77(o?.airport):raw;
        if(raw===pref)return 0;
        if(c==='أكثر من مطار'&&['القاهرة','برج العرب'].includes(pref))return 1;
        return c&&c!=='المطار يحتاج تحقق'?2:3;
       };
       // Stable ties stay in source order; company HQ is not evidence of departure.
       return a.sort((a,b)=>rank(a)-rank(b));
     }
     return original.apply(this,arguments);
   }
 }
 if(main&&typeof window.priority==='function'){
   // This is the separate company-HQ directory rank, not the trip airport rank.
   window.priority=function(g){return g===(province||'القاهرة')?0:g?1:2}
 }
 /* R195: first-home cookie choices reuse existing location consent/storage. No auto GPS or login. */
 window.safirConsentPrompt195=true;
 let firstShown195=false;
 const firstKey195='safir-privacyPrompt195-seen', welcomeKey201='safir-account65-onboarding-dismissed-v1';
 function firstHome195(){
   if(!main||mode||panel||firstShown195||location.protocol!=='https:'||location.hostname!=='safiralharamain.com')return false;
   try{if(sessionStorage.getItem(firstKey195)==='1')return false}catch(_){}
   const allowed=/^(?:site|live|fresh|utm_(?:source|medium|campaign|content|term))$/;
   if(![...new URLSearchParams(location.search).keys()].every(k=>allowed.test(k)))return false;
   if(typeof active==='string'&&active!=='home')return false;
   return !D.body?.dataset?.view||D.body.dataset.view==='home';
 }
 function firstPrompt195(){
   if(!firstHome195())return;
   firstShown195=true;try{sessionStorage.setItem(firstKey195,'1')}catch(_){}
   clearPanel('اختيارك بإيدك','قبول الكل هنا يعني الملفات اللازمة وتفضيلات السفر الاختيارية فقط. مش هنطلب موقعك تلقائيًا؛ اختار محافظتك بنفسك لو حابب. تسجيل Google منفصل، وموافقة الزيارات أو الفيديو ليها اختياراتها الخاصة.');
   panel.classList.add('loc195First','loc201Welcome');placePanel();
   const actions=E('div','loc201Join locConsentActions220'),choices=E('div','locCookieChoices220');
   const google=E('a','loc201Google locCookieGoogle220','سجّل بـ Google');google.setAttribute('aria-label','سجّل حسابًا مجانيًا بجوجل، إجراء منفصل عن ملفات تعريف الارتباط');
   google.href='https://safir-accounts.web.app/?mode=customer';
   // Use the existing account entry point (popup on web, account portal on native).
   // This click does not grant cookie consent, geolocation or account access.
   google.addEventListener('click',e=>{
     const c=D.querySelector('.personal63-top-actions :is(button.account65-login,a.account65-native)');
     if(c?.tagName==='BUTTON'&&c.disabled){e.preventDefault();return}
     // Account entry never grants or dismisses the independent cookie choice.
     set(welcomeKey201,'1');
     if(c?.tagName==='BUTTON'&&c.textContent.includes('سجّل')){e.preventDefault();c.click()}
     else if(c?.tagName==='A'){e.preventDefault();c.click()}
   });
   const accept=button('قبول الكل','locCookieAccept220',()=>save('personal','',null,false,true));
   accept.setAttribute('aria-label','قبول ملفات تعريف الارتباط اللازمة وتفضيلات السفر الاختيارية من غير طلب الموقع تلقائيًا');
   const guest=button('كمّل كزائر','loc201Guest',()=>{set(welcomeKey201,'1');save('essential','',null,false)});
   guest.setAttribute('aria-label','كمّل كزائر بالملفات اللازمة فقط من غير تخصيص اختياري');
   const contact=E('a','loc201Guest locGuestContactR224','سيب رقمك للتواصل من غير حساب');contact.href=ROOT+'services/account.html#guest-contact';contact.style.gridColumn='1 / -1';contact.addEventListener('click',()=>set(welcomeKey201,'1'));choices.append(accept,guest);actions.append(choices,google,contact);panel.append(actions);
   const prefs=E('details','loc201Prefs locCookieInfo220'),summary=E('summary','locCookieSummary220');
   summary.append(E('span','locCookiePurpose220','بنستخدم ملفات تعريف الارتباط عشان نرشّح لك أفضل البرامج من منطقتك وأقرب مطار لو اخترت محافظتك.'),E('span','locCookieMore220','مزيد من المعلومات'));
   prefs.append(summary);
   const explanation=E('p','loc201Explain','هنحفظ اسم المحافظة فقط على جهازك بعد موافقتك. تقدر تغيّره أو تلغيه في أي وقت.');
   const row=E('div','loc52Entry');const lab=E('label','', 'المحافظة');select=E('select','');select.id='loc195Province';select.setAttribute('aria-label','اختار محافظتك');select.append(new Option('اختار المحافظة',''));for(const g of govOrder(PROVINCES))select.append(new Option(g,g));lab.append(select);row.append(lab);
   const saveGov=button('احفظ محافظتي وكمّل','loc52Primary',()=>{const g=select?.value;if(PROVINCES.includes(g)){set(welcomeKey201,'1');save('personal',g,null,false)}});
   saveGov.disabled=true;select.addEventListener('change',()=>{saveGov.disabled=!PROVINCES.includes(select.value)});
   prefs.append(explanation,row,saveGov);panel.prepend(prefs);
   const footer=E('div','loc195Links');
   const privacy=E('a','','الخصوصية');privacy.href=ROOT+'services/privacy.html';
   footer.append(privacy);prefs.append(footer);
   // Keep optional information accessible in the existing disclosure while only
   // the two account/guest choices and preferences trigger occupy the strip.
   const heading=panel.querySelector('.loc53Heading'),description=panel.querySelector('.loc53Description');
   if(heading&&description)summary.after(heading,description);
   // App download remains in the dedicated existing entry rail and footer; don't
   // repeat it as a competing action in this small, optional account invitation.
   const esc=e=>{if(e.key==='Escape'&&panel?.classList.contains('loc201Welcome')){e.preventDefault();close()}};
   panel.addEventListener('keydown',esc);
 }
 window.safirLocationBoot83=()=>firstPrompt195(); // First-home choice only; never automatic geolocation.
 function init(){
   if(!D.getElementById('loc52Style')){const link=E('link');link.id='loc52Style';link.rel='stylesheet';link.href=ROOT+'location52.css?site=consent220';D.head.append(link)}
   refresh();firstPrompt195(); // Existing preferences restore; show only for first-home undecided visitors.
   const root=D.getElementById('page')||D.body;const o=new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;refresh();if(panel?.classList.contains('loc195First')&&typeof active==='string'&&active!=='home')close();else firstPrompt195()})});o.observe(root,{childList:true,subtree:true});
   if(main&&typeof active==='string'&&active==='home'){pendingSort=true;rerankHome(false)}
 }
 if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',init,{once:true});else init()
})();
