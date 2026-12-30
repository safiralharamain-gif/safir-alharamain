// Future APK SafirComments/1 only. No token, arbitrary request URL, credential,
// private member identity, or cross-origin network access exists in this adapter.
const origin='https://safiralharamain.com';
const validNative=window===window.top&&location.origin===origin&&/(?:^|\s)SafirLiveApp\/\d+(?:\s|$)/i.test(navigator.userAgent||'')&&/(?:^|\s)SafirComments\/1(?:\s|$)/.test(navigator.userAgent||'');
const pending=new Map(),waiters=new Set();let port;
const isReceipt=x=>typeof x==='string'&&/^[a-f0-9]{32}$/.test(x);
const isSubject=x=>typeof x==='string'&&/^(trip|service|domestic|hotel|product)_[A-Za-z0-9_-]{1,120}$/.test(x);
const unavailable=()=>Object.assign(new Error('تعذر الاتصال بخدمة التعليقات'),{code:'unavailable'});
function clear(reason){for(const [id,p] of pending){clearTimeout(p.timer);p.reject(reason);pending.delete(id)}}
function message(event){
 let r;try{r=JSON.parse(event.data)}catch{return}
 if(!r||r.type!=='safir-comments-response1'||!isReceipt(r.id)||typeof r.ok!=='boolean')return;
 const p=pending.get(r.id);if(!p)return;pending.delete(r.id);clearTimeout(p.timer);
 if(r.ok)p.resolve(r.data);else p.reject(Object.assign(new Error('تعذر تسجيل التعليق'),{code:r.code==='permission-denied'?'permission-denied':'unavailable'}));
}
function receive(e){
 if(!validNative||e.data!=='safir-comments-port1'||e.ports?.length!==1||(e.origin&&e.origin!==origin))return;
 // Android targets the current trusted main origin. A same-origin script can
 // supply a port, but the actual Android receiver still independently gates
 // every op and never exposes credentials or privileged API calls.
 if(port){try{port.close()}catch{}clear(unavailable())}
 port=e.ports[0];port.onmessage=message;port.start?.();for(const f of waiters)f();waiters.clear();
}
if(validNative){
 addEventListener('message',receive);
 window.SafirCommentsReady1=1;
 addEventListener('pagehide',()=>{if(port){try{port.close()}catch{}port=null}clear(unavailable())});
}
async function channel(){
 if(port)return port;
 if(!validNative)throw unavailable();
 await new Promise((resolve,reject)=>{let t;const done=()=>{clearTimeout(t);waiters.delete(done);resolve()};waiters.add(done);t=setTimeout(()=>{waiters.delete(done);reject(unavailable())},12000)});
 if(!port)throw unavailable();return port;
}
async function rpc(op,subject,args){
 if(!validNative||!isSubject(subject)||pending.size>=3)throw unavailable();
 const p=await channel();if(pending.size>=3)throw unavailable();
 const id=crypto.randomUUID().replace(/-/g,'');
 return new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>{pending.delete(id);reject(unavailable())},90000);
  pending.set(id,{resolve,reject,timer});
  try{p.postMessage(JSON.stringify({op,id,subject,...args}))}catch{clearTimeout(timer);pending.delete(id);reject(unavailable())}
 });
}
function validCursor(c){return c===null||!!c&&typeof c==='object'&&Object.keys(c).length===2&&typeof c.id==='string'&&/^[A-Za-z0-9_-]{1,120}$/.test(c.id)&&typeof c.at==='string'&&/^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}(\.[0-9]{1,9})?Z$/.test(c.at)&&Number.isFinite(Date.parse(c.at))}
export function makeNativeApi1(){
 if(!validNative)return null;
 return {enabled:true,identity:'guest',instant:/(?:^|\s)SafirCommentsInstant\/1(?:\s|$)/.test(navigator.userAgent||''),async listPage(subject,cursor=null){
  if(!validCursor(cursor))throw unavailable();const d=await rpc('list',subject,{cursor});
  if(!d||!Array.isArray(d.comments)||d.comments.length>30||!validCursor(d.next)||d.comments.some(c=>!c||typeof c.name!=='string'||c.name.length>40||typeof c.text!=='string'||c.text.length<3||c.text.length>600))throw unavailable();
  return d;
 },async submit(subject,text,receipt){
  if(typeof text!=='string'||text.length<3||text.length>600||!isReceipt(receipt))throw unavailable();
  const result=await rpc('submit',subject,{text,receipt,consent:true});if(result!=='saved')throw unavailable();return result;
 }};
}
