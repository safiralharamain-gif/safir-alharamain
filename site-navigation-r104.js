'use strict';
(() => {
 const base='/umrah-catalogue/web-r1/', path=location.pathname, hash=location.hash;
 const domestic=Object.freeze({"7T95JxWMAzZOSHdAVycY":"/umrah-catalogue/web-r1/services/trip-fb-7T95JxWMAzZOSHdAVycY.html","9vrHOgxtnndo4G2IPRxn":"/umrah-catalogue/web-r1/services/trip-fb-9vrHOgxtnndo4G2IPRxn.html","FAUnfkagePaZEK84gPyQ":"/umrah-catalogue/web-r1/services/trip-fb-FAUnfkagePaZEK84gPyQ.html","Irt3pUbiHqSWpQpeNwPh":"/umrah-catalogue/web-r1/services/trip-fb-Irt3pUbiHqSWpQpeNwPh.html","OS3VtRED1BGHrj1DUQoa":"/umrah-catalogue/web-r1/services/trip-fb-OS3VtRED1BGHrj1DUQoa.html","Pa2P4hJ4ayO5CVClPgKp":"/umrah-catalogue/web-r1/services/trip-fb-Pa2P4hJ4ayO5CVClPgKp.html","RKOznlPTK2OAMZ5qkh9F":"/umrah-catalogue/web-r1/services/trip-fb-RKOznlPTK2OAMZ5qkh9F.html","SDCioIKeodJvyCsbbajf":"/umrah-catalogue/web-r1/services/trip-fb-SDCioIKeodJvyCsbbajf.html","UOQGCKKqMfkuJG2iyEi1":"/umrah-catalogue/web-r1/services/trip-fb-UOQGCKKqMfkuJG2iyEi1.html","WeoJCTQueK8IpyzUeYHr":"/umrah-catalogue/web-r1/services/trip-fb-WeoJCTQueK8IpyzUeYHr.html","X6ukMnwcyZNfsK53z10W":"/umrah-catalogue/web-r1/services/trip-fb-X6ukMnwcyZNfsK53z10W.html","YP4VgzapMi88i5k8XrD1":"/umrah-catalogue/web-r1/services/trip-fb-YP4VgzapMi88i5k8XrD1.html","fmIlxXeqcxGKqQb7uzCR":"/umrah-catalogue/web-r1/services/trip-fb-fmIlxXeqcxGKqQb7uzCR.html","ihsodLsxRvsOz2nobxsz":"/umrah-catalogue/web-r1/services/trip-fb-ihsodLsxRvsOz2nobxsz.html","nC56R65jbkoxVA8IDKNn":"/umrah-catalogue/web-r1/services/trip-fb-nC56R65jbkoxVA8IDKNn.html","qzeqaA5qbFuH0ocFhyzS":"/umrah-catalogue/web-r1/services/trip-fb-qzeqaA5qbFuH0ocFhyzS.html","trebbtcwQgd6mRb0jZii":"/umrah-catalogue/web-r1/services/trip-fb-trebbtcwQgd6mRb0jZii.html","xJNu45QjFemdv46Sh3U3":"/umrah-catalogue/web-r1/services/trip-fb-xJNu45QjFemdv46Sh3U3.html","yfMKg1HQDL1sO6OeJ3Vk":"/umrah-catalogue/web-r1/services/trip-fb-yfMKg1HQDL1sO6OeJ3Vk.html","wtTR0lgltuBwGkS9Yb6w":"/umrah-catalogue/web-r1/services/trip-fb-wtTR0lgltuBwGkS9Yb6w.html","51":"/umrah-catalogue/web-r1/services/trip-legacy-51.html","52":"/umrah-catalogue/web-r1/services/trip-legacy-52.html","53":"/umrah-catalogue/web-r1/services/trip-legacy-53.html","54":"/umrah-catalogue/web-r1/services/trip-legacy-54.html"});
 const anchors=Object.freeze({'#footer':base+'services/contact.html','#contact-umrah':base+'services/contact.html','#booking':base+'services/umrah-enquiry.html','#umrah-guide':base+'services/guides.html#umrah','#past-trips':base+'services/gallery.html','#current-umrah':base+'?section=programs'});
 let target=base;
 const q=new URLSearchParams(location.search);
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 if(path==='/details.html'){
  const id=q.get('id');target=id&&own(domestic,id)?domestic[id]:base+'?section=programs';
 }else if(own(anchors,hash)){target=anchors[hash]}
 else if(path==='/umrah-trips.html'||path==='/umrah-programs.html'||path==='/umrah-trips-old.html'){target=base+'?section=programs'}
 const dest=new URL(target,location.origin);
 const id=v=>/^[A-Za-z0-9_-]{1,120}$/.test(v);
 const ids=(v,n)=>v.length<=6050&&v.split(',').length<=n&&v.split(',').every(id);
 const integer=(v,min,max)=>/^\d{1,3}$/.test(v)&&+v>=min&&+v<=max;
 const seq=(v,re,n)=>v.length<=200&&v.split(',').length<=n&&v.split(',').every(x=>re.test(x));
 const publicText=v=>v.length<=120&&/^[-\p{L}\p{N}\p{M} .،()/_]+$/u.test(v)&&!(/\d{7,}/.test(v.replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)%16))))&&!/[\d]+[ -]+[\d]+[ -]+[\d]+/.test(v);
 const date=v=>/^\d{4}-\d{2}-\d{2}$/.test(v)&&v>='2020-01-01'&&v<='2100-12-31';
 const exact=(v,x)=>x.includes(v);
 const valid={trip:id,compare:v=>ids(v,50),catalog:v=>ids(v,30),section:v=>exact(v,['programs','companies','compare','favorites','tools']),room:v=>/^[012]$/.test(v),adults:v=>integer(v,1,100),children:v=>integer(v,0,20),infants:v=>integer(v,0,20),ca:v=>seq(v,/^(?:x|[0-9]|1[0-7])$/,20),cb:v=>seq(v,/^(?:x|yes|no)$/,20),ia:v=>seq(v,/^(?:x|[0-9]|1[0-9]|2[0-3])$/,20),quote:v=>/^\d{1,9}(?:\.\d{1,2})?$/.test(v)&&+v>0,pay:v=>exact(v,['ask','cash','installment']),diff:v=>/^[01]$/.test(v),localcompare:v=>v==='1',results:v=>v==='1',q:publicText,season:v=>exact(v,['الكل','رجب','شعبان','رمضان','العشر الأواخر','تقسيط','شوال']),budget:v=>/^\d{1,8}(?:\.\d{1,2})?$/.test(v)&&+v<=10000000,area:publicText,airport:publicText,region:publicText,company:publicText,from:date,to:date,min:v=>integer(v,1,60),max:v=>integer(v,1,60),sort:v=>exact(v,['default','price','date','latest60','days','dayPrice']),priceDays:v=>integer(v,0,100),cost:v=>exact(v,['all','complete','variable','verify','request']),site:v=>/^r\d{1,4}$/.test(v)};
 // Only public navigation/selection keys. Never copy unknown, duplicate or auth/PII fields.
 const samePortal=dest.pathname===base;
 const legacySection=dest.searchParams.has('section');
 if(samePortal&&q.toString().length<=24000){
  for(const [k,v] of q){if(q.getAll(k).length!==1)continue;
   if(own(valid,k)&&valid[k](v)&&!(legacySection&&k==='section'))dest.searchParams.set(k,v);
   else if(/^utm_(?:source|medium|campaign|content|term|id)$/.test(k)&&/^[A-Za-z0-9_.-]{1,100}$/.test(v)&&!/^\d{7,}$/.test(v))dest.searchParams.set(k,v);
  }
  // A single public inquiry-preview flag may accompany a valid single programme.
  // It never creates a real booking or carries a private token.
  if(q.getAll('ask').length===1&&q.get('ask')==='1'&&dest.searchParams.has('trip')&&!q.has('compare')&&!q.has('catalog')&&!q.has('results'))dest.searchParams.set('ask','1');
 }
 // Account personal fragments contain private payloads and must never be forwarded here.
 const gateway=document.getElementById('rootGateway235');
 const nav=performance.getEntriesByType('navigation')[0]?.type;
 let seen=false,internal=false;try{seen=sessionStorage.getItem('safir-gateway-seen250')==='1';internal=!!document.referrer&&new URL(document.referrer).origin===location.origin}catch(_){}
 if(gateway&&['/','/index.html'].includes(path)&&!location.search&&!hash&&nav==='navigate'&&!history.state&&!seen&&!internal){
  document.documentElement.dataset.rootGateway235='1';
  let timer=0,paused=false;
  try{sessionStorage.setItem('safir-gateway-seen250','1')}catch(_){}
  const mark=()=>{try{sessionStorage.setItem('safir-gateway-seen250','1');sessionStorage.setItem('safir-gateway-handoff235','1')}catch(_){}};
  const enter=()=>{if(paused||document.hidden)return;mark();location.replace(dest.pathname+dest.search+dest.hash)};
  const schedule=()=>{clearTimeout(timer);if(!paused&&!document.hidden)timer=setTimeout(enter,2000)};
  gateway.addEventListener('pointerdown',()=>{paused=true;clearTimeout(timer)},{once:true});
  gateway.addEventListener('focusin',()=>{paused=true;clearTimeout(timer)},{once:true});
  gateway.addEventListener('click',e=>{if(e.target.closest('a[href]')){paused=true;clearTimeout(timer);mark()}});
  document.addEventListener('visibilitychange',schedule);
  schedule();return;
 }
 // Reload/back from a plain root entry goes straight through without offering
 // a second chooser during the catalogue's real load.
 if(gateway&&['/','/index.html'].includes(path)&&!location.search&&!hash)try{sessionStorage.setItem('safir-gateway-seen250','1');sessionStorage.setItem('safir-gateway-handoff235','1')}catch(_){}
 location.replace(dest.pathname+dest.search+dest.hash);
})();
