/* Safir R52 — local-only province preference and first-party consent.
 * No analytics, tracking pixels, coordinates, account identifiers or external IP geolocation. */
'use strict';
(()=>{
 const D=document,ROOT='/umrah-catalogue/web-r1/',CK='safir_consent52',PK='safir-privacy52',GK='safir-province52',DAYS=180,now=()=>Date.now();
 if(!location.pathname.startsWith(ROOT)||window.safirLocationGov52)return;
 const PROVINCES=['الإسكندرية','القاهرة','البحيرة','الجيزة','مطروح','الغربية','الدقهلية','الشرقية','القليوبية','المنوفية','كفر الشيخ','دمياط','بورسعيد','الإسماعيلية','السويس','الفيوم','بني سويف','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','الوادي الجديد','شمال سيناء','جنوب سيناء'];
 const EN={
 'North Sinai Governorate':'شمال سيناء','South Sinai Governorate':'جنوب سيناء','Aswan Governorate':'أسوان','Red Sea Governorate':'البحر الأحمر','Matrouh Governorate':'مطروح','New Valley Governorate':'الوادي الجديد','Alexandria Governorate':'الإسكندرية','Ismailia Governorate':'الإسماعيلية','Suez Governorate':'السويس','Gharbiyya Governorate':'الغربية','Faiyum Governorate':'الفيوم','Beni Suef Governorate':'بني سويف','Minya Governate':'المنيا','Asyut Governorate':'أسيوط','Sohag Governorate':'سوهاج','Qena Governorate':'قنا','Luxor Governate':'الأقصر','Giza Governorate':'الجيزة','Monufia Governorate':'المنوفية','Beheira Governorate':'البحيرة','Cairo Governorate':'القاهرة','Qalyubia Governorate':'القليوبية','Dakahlia Governorate':'الدقهلية','Damietta Governorate':'دمياط','Kafr el-Sheikh Governorate':'كفر الشيخ','Port Said Governorate':'بورسعيد','Al Sharqia Governorate':'الشرقية'};
 const native=(navigator.userAgent||'').split(/\s+/).includes('SafirLiveApp/40'),main=location.pathname===ROOT||location.pathname===ROOT+'index.html';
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
 if(!mode||mode==='essential')set(GK,null);
 let panel=null,select,status,saveBtn,geoBtn,loading=false,queued=false,boundaries=null;
 const localBorg=new Set(['الإسكندرية','البحيرة','مطروح','كفر الشيخ']);
 const preferred=()=>province?(localBorg.has(province)?'برج العرب':'القاهرة'):'';
 const air=o=>{let a=String(o?.airport||'').trim();return a==='مطار برج العرب'?'برج العرب':a==='مطار القاهرة'?'القاهرة':a};
 function currentRows(){try{return typeof data==='function'?data():[]}catch(_){return []}}
 function countAirport(a){return currentRows().filter(o=>air(o)===a).length}
 function save(m,g=''){
   if(!modeOK(m)||m==='personal'&&!PROVINCES.includes(g))return;
   mode=m;province=m==='personal'?g:'';
   set(PK,JSON.stringify({mode:m,expires:now()+DAYS*86400000}));set(GK,province||null);
   writeCookie(m);
   close();refresh();
   if(main&&typeof active==='string'){
    if(active==='home'&&typeof showResults==='function'){shopPage110=1;showResults()}
    if(active==='national46'&&typeof national46Draw==='function'){national46State.page=1;national46Draw()}
    if(active==='companies'&&typeof showFirms==='function'){firmPage=1;showFirms()}
   }
 }
 function close(){if(panel){panel.remove();panel=null;select=status=saveBtn=geoBtn=null}}
 function button(txt,cls,cb){let x=E('button',cls,txt);x.type='button';x.addEventListener('click',cb);return x}
 function choose(prefill=''){
   if(panel){if(prefill&&select)select.value=prefill;return}
   panel=E('aside','loc52Consent');panel.id='location52Consent';panel.setAttribute('aria-label','تفضيلات الخصوصية والمحافظة');
   const title=E('h2','', 'نخصص عروضك من محافظتك؟');panel.append(title,E('p','','بنستخدم الكوكيز الضرورية لتشغيل الموقع. لو حابب، اختار محافظتك عشان نعرض لك الرحلات الأقرب. تقدر تكمل من غير تخصيص.'));
   const row=E('div','loc52Entry');const lab=E('label','', 'محافظتك');select=E('select','');select.setAttribute('aria-label','اختار محافظتك');select.append(new Option('اختار المحافظة',''));for(const g of PROVINCES)select.append(new Option(g,g));select.value=PROVINCES.includes(prefill)?prefill:province;lab.append(select);row.append(lab);
   if(!native&&navigator.geolocation&&window.isSecureContext){geoBtn=button('📍 حدد محافظتي','loc52Geo',detect);row.append(geoBtn)}
   panel.append(row);
   status=E('p','loc52Status',native?'اختيار المحافظة يدويًا على التطبيق.':'لو سمحت بتحديد الموقع، المعالجة بتتم على جهازك، ومش هنحفظ إحداثياتك.');status.setAttribute('role','status');panel.append(status);
   const actions=E('div','loc52Actions');const essential=button('الضرورية فقط','loc52Secondary',()=>save('essential'));saveBtn=button('حفظ المحافظة وتخصيص العروض','loc52Primary',()=>save('personal',select.value));saveBtn.disabled=!PROVINCES.includes(select.value);
   select.addEventListener('change',()=>{if(saveBtn)saveBtn.disabled=!PROVINCES.includes(select.value)});
   actions.append(essential,saveBtn);panel.append(actions);
   const foot=E('div','loc52Small');const privacy=E('a','','الخصوصية وإدارة التفضيلات');privacy.href=ROOT+'services/privacy.html';foot.append(privacy);
   if(!native){const ref=E('a','','خرائط: geoBoundaries · © OpenStreetMap');ref.href='https://www.geoboundaries.org/';ref.target='_blank';ref.rel='noopener';foot.append(ref)}
   panel.append(foot);D.body.append(panel)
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
 async function detect(){
   if(native||!navigator.geolocation||loading||!panel)return;
   loading=true;const ownPanel=panel;geoBtn.disabled=true;status.textContent='بنحدد المحافظة فقط…';
   try{
    const position=new Promise((ok,no)=>navigator.geolocation.getCurrentPosition(ok,no,{enableHighAccuracy:false,timeout:8500,maximumAge:300000}));position.catch(()=>{});
    if(!boundaries){
      const u=new URL(ROOT+'egypt-governorates52.geojson',location.origin);
      const r=await fetch(u,{credentials:'omit',cache:'force-cache',redirect:'error'});
      if(!r.ok||r.url!==u.href)throw Error('map');
      const d=await r.json();if(d?.type!=='FeatureCollection'||d.features?.length!==27||!d.features.every(f=>PROVINCES.includes(EN[f.properties?.shapeName])))throw Error('map');
      boundaries=d
    }
    if(panel!==ownPanel)return;
    // Explicit click only. The position object stays transient in this closure; no logging, storage or requests with coordinates.
    const pos=await position;
    if(panel!==ownPanel)return;
    const c=pos.coords,g=resolve(boundaries,c.latitude,c.longitude,c.accuracy);
    if(g){select.value=g;saveBtn.disabled=false;status.textContent='المحافظة المقترحة: '+g+'، راجع الاختيار واضغط حفظ.'}
    else status.textContent='مش قادرين نحدد المحافظة بثقة. اختارها بنفسك من القائمة.'
   }catch(_){if(panel===ownPanel)status.textContent='تحديد الموقع مش متاح حاليًا. اختار المحافظة بنفسك.'}
   finally{loading=false;if(panel===ownPanel&&geoBtn)geoBtn.disabled=false}
 }
 function mountFooter(){
   const f=D.querySelector('footer');if(!f||f.querySelector('.loc52Footer'))return;
   const p=E('div','loc52Footer');p.append(button('إعدادات الخصوصية والمحافظة','loc52Link',()=>choose()));f.append(p)
 }
 function makeSpot(){
   const p=E('section','loc52Spot');p.setAttribute('aria-label','ترشيحات حسب المحافظة');
   const title=E('div','loc52SpotText');title.append(E('strong','','أنت من '+(province||'أنهي محافظة؟')),E('small','',''));p.append(title);
   const c=button(province?'تغيير المحافظة':'اختار محافظتك','loc52Link',()=>choose());p.append(c);return p
 }
 function refresh(){
   mountFooter();const airportCard=D.getElementById('r25AirportChooser'),onHome=main&&D.body?.dataset?.view==='home';
   if(onHome&&airportCard){
     let spot=airportCard.querySelector('.loc52Spot');if(!spot){spot=makeSpot();airportCard.prepend(spot)}
     const a=preferred(),n=a?countAirport(a):0;const text=spot.querySelector('strong'),desc=spot.querySelector('small'),ctl=spot.querySelector('button');
     const heading=province?'محافظتك: '+province:'أنت من أنهي محافظة؟',subtitle=province?(n?'نرشح لك '+n.toLocaleString('ar-EG')+' برنامج من '+a+'، وكل العروض متاحة.':'لا توجد رحلات مؤكدة من المطار المقترح حاليًا؛ شوف كل العروض.'):'اختار محافظتك علشان نرتب لك رحلات السفر الأنسب.';
     if(text.textContent!==heading)text.textContent=heading;if(desc.textContent!==subtitle)desc.textContent=subtitle;if(ctl.textContent!==(province?'تغيير المحافظة':'اختار محافظتك'))ctl.textContent=province?'تغيير المحافظة':'اختار محافظتك';
   }else if(!main){let spot=D.getElementById('loc52ServiceSpot');const header=D.querySelector('header');if(!spot&&header){spot=makeSpot();spot.id='loc52ServiceSpot';header.after(spot)}if(spot){const h=spot.querySelector('strong'),s=spot.querySelector('small'),b=spot.querySelector('button');const ht=province?'محافظتك: '+province:'اختار محافظتك',st=province?'تفضيلك محفوظ على جهازك.':'اعرف العروض الأنسب لمكانك.';if(h.textContent!==ht)h.textContent=ht;if(s.textContent!==st)s.textContent=st;if(b.textContent!==(province?'تغيير المحافظة':'اختار محافظتك'))b.textContent=province?'تغيير المحافظة':'اختار محافظتك'}}
 }
 window.safirLocationGov52=()=>province;
 window.safirLocationSortLabel52=()=>province?'رحلات أقرب للمحافظة أولًا':'الإسكندرية أولًا';
 window.safirLocationOpen52=()=>choose();
 if(main&&typeof window.sortOffers==='function'){
   const original=window.sortOffers;
   window.sortOffers=function(a){const r=original.apply(this,arguments);if(province&&typeof sortMode==='string'&&sortMode==='default'&&Array.isArray(r)){
     const pref=preferred(),rank=o=>{const airportMatch=Number(air(o)!==pref),hq=Number(areaFor(o)!==province);return airportMatch*2+hq};
     r.sort((a,b)=>rank(a)-rank(b));
   }return r}
 }
 if(main&&typeof window.priority==='function'){
   const orig=window.priority;window.priority=function(g){return province?g===province?0:g?1:2:orig.call(this,g)}
 }
 function init(){
   if(!D.getElementById('loc52Style')){const link=E('link');link.id='loc52Style';link.rel='stylesheet';link.href=ROOT+'location52.css?site=r52';D.head.append(link)}
   refresh();if(!mode||mode==='personal'&&!province)setTimeout(()=>{if(!mode||mode==='personal'&&!province)choose()},main?2200:450);
   const root=D.getElementById('page')||D.body;const o=new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;refresh()})});o.observe(root,{childList:true,subtree:true});
   if(main&&province&&typeof active==='string'&&active==='home'){shopPage110=1;showResults()}
 }
 if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',init,{once:true});else init()
})();
