'use strict';
(() => {
 const portal='/umrah-catalogue/web-r1/', services=portal+'services/';
 const routes=Object.freeze({
  '/go.html':{target:portal,umrah:false},
  '/umrah-booking.html':{target:services+'umrah-enquiry.html',umrah:true},
  '/preview-v2/umrah-booking.html':{target:services+'umrah-enquiry.html',umrah:true},
  '/flight-booking.html':{target:services+'flights.html',umrah:false}
 });
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 if(!own(routes,location.pathname))return;
 const route=routes[location.pathname],dest=new URL(route.target,location.origin);
 const int=(value,min,max)=>/^\d{1,4}$/.test(value)&&+value>=min&&+value<=max;
 const allowed=Object.freeze({
  trip:v=>/^[A-Za-z0-9_-]{1,120}$/.test(v)&&!/^\d{7,}$/.test(v),
  adults:v=>int(v,1,1000),
  room:v=>/^[012]$/.test(v),
  children:v=>int(v,0,20),
  infants:v=>int(v,0,20),
  pay:v=>/^(?:cash|installment)$/.test(v)
 });
 // Preserve only known, unique public programme choices and safe UTM attribution.
 // Never forward names, phones, addresses, authentication fragments, unknown/duplicate inputs.
 if(location.search.length<=4000){
  const q=new URLSearchParams(location.search);
  for(const [k,v] of q){
   if(q.getAll(k).length!==1)continue;
   if(route.umrah&&own(allowed,k)&&allowed[k](v))dest.searchParams.set(k,v);
   else if(/^utm_(?:source|medium|campaign|content|term|id)$/.test(k)&&/^[A-Za-z0-9_.-]{1,100}$/.test(v)&&!/^\d{7,}$/.test(v))dest.searchParams.set(k,v);
  }
 }
 location.replace(dest.pathname+dest.search);
})();

