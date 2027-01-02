/* Navigation recovery only: no Cache Storage, no URL persistence, no customer data. */
'use strict';
const ROOT='/umrah-catalogue/web-r1/';
const PARAMS=new Set(['trip','ask','room','adults','season','compare','localcompare','catalog','results','children','infants','ca','ia','cb','pay','fifth','quote','diff','live','fresh','utm_source','utm_medium','utm_campaign','utm_content','utm_term','section','firm','site','q','budget','area','airport','region','company','from','to','min','max','sort','priceDays','cost','month','hotel','madina']);
const NATIVE=/(?:SafirLiveApp\/|(?:^|[;\s(])wv(?:[;\s)]|$))/i;
function eligible(request){
 if(request.method!=='GET'||request.mode!=='navigate'||NATIVE.test(self.navigator.userAgent||'')||NATIVE.test(request.headers.get('user-agent')||''))return false;
 const u=new URL(request.url);if(u.origin!==self.location.origin||![ROOT,ROOT+'index.html'].includes(u.pathname))return false;
 // Unknown/sensitive/authentication query names are deliberately outside recovery.
 for(const name of u.searchParams.keys())if(!PARAMS.has(name))return false;
 // The guide inquiry link is a public, single-use UI flag, not a booking.
 // Only recover its exact recognized form. Never handle private or unknown query names.
 if(u.searchParams.has('ask')&&(u.searchParams.getAll('ask').length!==1||u.searchParams.get('ask')!=='1'||u.searchParams.getAll('trip').length!==1||!/^[-A-Za-z0-9_]{1,120}$/.test(u.searchParams.get('trip')||'')||u.searchParams.has('compare')||u.searchParams.has('catalog')))return false;
 return true;
}
function fallback(){return new Response(HTML,{status:503,statusText:'Service Unavailable',headers:{
 'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store, max-age=0','Pragma':'no-cache',
 'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff',
 'Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; script-src 'sha256-A9CX4QlSqyB1GVk9l09AGanndVz8GvBqUl8tV8ex7UQ='; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
 'X-Robots-Tag':'noindex, nofollow'
}})}
// Once active, control the initial public visit before a subsequent offline reload.
// Browser scope matching still protects any more-specific registration; fetch checks below ignore all other routes.
// The owned, network-only recovery worker has no cached document state to migrate.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim().catch(()=>{})));
self.addEventListener('fetch',event=>{
 if(!eligible(event.request))return;
 // Real network for document navigations; preserve responses including redirects, 4xx and 5xx.
 // Do not cache the response or intercept live manifest/fetch/XHR/assets, other paths or native.
 event.respondWith(fetch(event.request,{cache:'no-store'}).catch(()=>fallback()));
});
const HTML=`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>الاتصال غير متاح | سفير الحرمين</title><style>body{margin:0;background:#f8f4ea;color:#28231d;font:17px/1.8 system-ui,Arial,sans-serif;display:grid;place-items:center;min-height:100vh;padding:22px;box-sizing:border-box}main{box-sizing:border-box;width:min(100%,480px);background:white;border:1px solid #d7be85;border-radius:18px;padding:28px;text-align:center;box-shadow:0 8px 30px #3025100d}b{color:#795b26;font-size:18px}h1{font-size:24px;margin:16px 0 6px}p{margin:12px 0}button{border:0;border-radius:10px;min-height:48px;padding:10px 22px;background:#775a28;color:white;font:inherit;font-weight:bold;cursor:pointer}button:focus-visible{outline:3px solid #28231d;outline-offset:4px}small{display:block;margin-top:12px;color:#50483e}</style></head><body><main><b>سفير الحرمين</b><h1>الاتصال غير متاح حاليًا</h1><p>اتأكد من اتصال الإنترنت وحاول مرة تانية. هنرجع لنفس الصفحة.</p><p>مش هنعرض سعر أو توافر قديم على إنه مؤكد. لم نغيّر اختياراتك المحفوظة على الجهاز.</p><button type="button" id="retry">حاول مرة تانية</button><small>لن يتم إرسال أي طلب من هذه الصفحة.</small></main><script>document.getElementById('retry').addEventListener('click',()=>location.reload());</script></body></html>`;
