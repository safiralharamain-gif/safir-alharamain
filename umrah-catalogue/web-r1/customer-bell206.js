/* R207 in-Safir inbox. Device-local read markers and verified general public announcements.
 * No push, external messages, auth access, credentials or private records. */
(()=>{'use strict';
const D=document,ROOT='/umrah-catalogue/web-r1/',KEY='safir-customer-bell206-v1',ID=/^[A-Za-z0-9_-]{1,120}$/,main=[ROOT,ROOT+'index.html'].includes(location.pathname);
if(!location.pathname.startsWith(ROOT)||window.SafirBell206)return;window.SafirBell206=true;
const E=(t,c,txt)=>{const e=D.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e},B=(txt,cb,cls='')=>{const b=E('button',cls,txt);b.type='button';b.addEventListener('click',cb);return b};
const allKeys=(a,max)=>Array.isArray(a)?[...new Set(a.filter(v=>typeof v==='string'&&v.length>0&&v.length<=400))].slice(-max):[];
function state(){try{const raw=localStorage.getItem(KEY);if(!raw)return {enabled:true,seeded:false,seen:[],newIds:[],read:[],count:0,offerCount:0,announcementCount:0};if(raw.length>600000)return null;const v=JSON.parse(raw);if(v?.v!==1)return null;return{enabled:v.enabled!==false,seeded:v.seeded===true,seen:allKeys(v.seen,6000).filter(x=>ID.test(x)),newIds:allKeys(v.newIds,200).filter(x=>ID.test(x)),read:allKeys(v.read,600),count:Number.isInteger(v.count)&&v.count>=0&&v.count<=350?v.count:0,offerCount:Number.isInteger(v.offerCount)&&v.offerCount>=0&&v.offerCount<=300?v.offerCount:Number.isInteger(v.count)&&v.count>=0&&v.count<=300?v.count:0,announcementCount:Number.isInteger(v.announcementCount)&&v.announcementCount>=0&&v.announcementCount<=50?v.announcementCount:0}}catch(_){return null}}
function save(s){try{const raw=JSON.stringify({v:1,...s});if(raw.length>600000)return false;if(localStorage.getItem(KEY)!==raw)localStorage.setItem(KEY,raw);return true}catch(_){return false}}
function fresh(){try{return main&&window.safirReady83===true&&window.SafirControl81?.fresh()===true&&!window.safirRevisionPending50?.()&&!viewLocal&&typeof data==='function'&&typeof activeBooking112==='function'}catch(_){return false}}
function active(id){try{return activeBooking112(id)}catch(_){return null}}
let trigger,badge,dialog,list,note,opt,items=[],confirmed=false,timer,queued=false,lastFresh=false;
const ANN_ENDPOINT='https://firestore.googleapis.com/v1/projects/safir-accounts/databases/(default)/documents:runQuery';
const ANN_PREFIX='projects/safir-accounts/databases/(default)/documents/customerAnnouncements/';
const TARGETS=Object.freeze({none:'',home:ROOT,programs:ROOT+'?section=programs',companies:ROOT+'?section=companies',travel:ROOT+'services/travel.html',hajj:ROOT+'services/hajj.html',hotels:ROOT+'hotels/',contact:ROOT+'services/contact.html',account:ROOT+'services/account.html'});
const ANN_ID=/^ann_[0-9]{13}_[a-f0-9]{24}$/;
let announcements=[],annVerified=false,annBusy=false,annCheckedAt=0;
function annTimestamp(v){return typeof v==='string'&&/^20\d\d-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,9})?Z$/.test(v)&&Number.isFinite(Date.parse(v))?Date.parse(v):NaN}
function parseAnnouncement(doc){
 if(!doc||typeof doc.name!=='string'||!doc.name.startsWith(ANN_PREFIX))return null;
 const id=doc.name.slice(ANN_PREFIX.length),f=doc.fields,keys=['title','body','target','status','publishedAt','expiresAt','archivedAt'];
 if(!ANN_ID.test(id)||!f||Object.keys(f).length!==keys.length||!keys.every(k=>Object.hasOwn(f,k)))return null;
 const title=f.title?.stringValue,body=f.body?.stringValue,target=f.target?.stringValue,published=annTimestamp(f.publishedAt?.timestampValue),expires=annTimestamp(f.expiresAt?.timestampValue);
 if(typeof title!=='string'||!title.trim()||title.length>120||typeof body!=='string'||!body.trim()||body.length>700||!Object.hasOwn(TARGETS,target)||f.status?.stringValue!=='published'||!(f.archivedAt&&Object.hasOwn(f.archivedAt,'nullValue')&&[null,'NULL_VALUE'].includes(f.archivedAt.nullValue))||!Number.isFinite(published)||!Number.isFinite(expires)||expires<=published||expires-published>31*86400000||published>Date.now()+300000||expires<=Date.now())return null;
 return{key:'admin:'+id,id,title,body,target,published,expires,kind:'admin'};
}
function currentAnnouncements(){return annVerified?announcements.filter(a=>a.expires>Date.now()):[]}
async function pullAnnouncements(force=false){
 if(annBusy||D.hidden||!force&&Date.now()-annCheckedAt<60000)return;annBusy=true;annCheckedAt=Date.now();
 const c=new AbortController(),timeout=setTimeout(()=>c.abort(),8000);
 try{
  // A bounded, unauthenticated query of intentional general publications only.
  const q={structuredQuery:{from:[{collectionId:'customerAnnouncements'}],where:{fieldFilter:{field:{fieldPath:'status'},op:'EQUAL',value:{stringValue:'published'}}},orderBy:[{field:{fieldPath:'__name__'},direction:'DESCENDING'}],limit:50}};
  const r=await fetch(ANN_ENDPOINT,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(q),credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal:c.signal});
  if(!r.ok)throw Error('read');const raw=await r.text();if(raw.length>250000)throw Error('size');const records=JSON.parse(raw);if(!Array.isArray(records)||records.length>51)throw Error('format');
  const seen=new Set();announcements=records.flatMap(x=>{const a=parseAnnouncement(x?.document);if(!a||seen.has(a.id))return [];seen.add(a.id);return [a]}).sort((a,b)=>b.published-a.published);annVerified=true;
 }catch(_){announcements=[];annVerified=false}
 finally{clearTimeout(timeout);annBusy=false;refresh()}
}
function markKeys(x){return x.kind==='admin'?[x.key]:[x.key,'new:'+x.id]}
function mark(s,ids){s.read=allKeys([...s.read,...ids],600);return save(s)}
function scan(){
 const s=state();confirmed=fresh();const ann=currentAnnouncements();if(!s){items=ann;return s}const finish=offers=>{items=[...ann,...offers];s.announcementCount=ann.filter(x=>!s?.read.includes(x.key)).length;if(confirmed)s.offerCount=offers.filter(x=>!s.read.includes(x.key)).length;s.count=s.offerCount+s.announcementCount;save(s);return s};if(!confirmed)return finish([]);
 const rs=data();if(!Array.isArray(rs)||!rs.length){confirmed=false;return finish([])}
 const ids=[...new Set(rs.filter(o=>o&&ID.test(o.id)).map(o=>o.id))];
 if(s.enabled&&ids.length){
   const seen=new Set(s.seen);if(s.seeded){for(const id of ids){if(!seen.has(id)&&active(id))s.newIds.push(id)}}
   if(seen.size+ids.filter(id=>!seen.has(id)).length>6000){s.enabled=false;s.seeded=false;s.seen=[];s.newIds=[]}
   else{s.seeded=true;s.seen=[...new Set([...s.seen,...ids])];s.newIds=[...new Set(s.newIds)].filter(id=>!!active(id)).slice(-200)}
 }
 const watch=(window.SafirWatch134?.bellSnapshot206?.()||[]).filter(x=>active(x.id)&&typeof x.key==='string'&&x.key.length<=400).slice(0,100);
 const matched=new Set(watch.map(x=>x.id));
 const general=s.enabled?s.newIds.filter(id=>!matched.has(id)).map(id=>{const o=active(id);return o?{key:'new:'+id,id,title:String(o.title||''),kind:'new'}:null}).filter(Boolean):[];
 return finish([...watch,...general]);
}
function displayBadge(s){let n=main?((confirmed?(s?.offerCount||0):0)+(s?.announcementCount||0)):(s?.count||0);badge.hidden=!n;badge.textContent=n>99?'99+':String(n);trigger.setAttribute('aria-label',(main?'إشعارات سفير':'إشعارات سفير · آخر عدد معروف')+(n?' · '+n+' غير مقروء':'') )}
function render(s){
 if(!dialog?.open)return;list.replaceChildren();note.textContent=(!s?'الحفظ المحلي غير متاح على الجهاز.':!confirmed?'بننتظر التحقق من أحدث البرامج؛ مش هنعرض إشعار سعر أو توفر قديم.':'تحديثات البرامج والمتابعات محفوظة على الجهاز ده فقط، ومش تأكيد حجز.')+' '+(annVerified?'الرسائل العامة من فريق سفير بتظهر هنا.':annBusy?'بنراجع رسائل سفير…':'تعذر التحقق من رسائل سفير حاليًا.');
 opt.disabled=!s||!confirmed;opt.textContent=s?.enabled?'أوقف إشعارات البرامج الجديدة':'فعّل إشعارات البرامج الجديدة';
 if(!s&&!items.length)return;
 if(!items.length)list.append(E('p','bell206Empty','مفيش تحديثات جديدة دلوقتي.'));
 for(const x of items){
   const row=E('article','bell206Item'+(s.read.includes(x.key)?'':' bell206Unread'));const heading=x.kind==='admin'?'رسالة من سفير الحرمين':x.kind==='price'?'انخفاض سعر معلن قابل للمقارنة':x.kind==='match'?'برنامج مطابق لمتابعتك':'برنامج ظهر حديثًا في الكتالوج';
   row.append(E('strong','bell206Kind',heading),E('p','bell206Title',x.title||'برنامج عمرة'));
   if(x.kind==='admin'){row.append(E('p','bell207Announcement',x.body),E('small','bell206Price',new Date(x.published).toLocaleString('ar-EG')));const tools=E('div','bell206RowActions');if(TARGETS[x.target]){const link=E('a','','شوف التفاصيل');link.href=TARGETS[x.target];link.addEventListener('click',()=>{const c=state();if(c)mark(c,[x.key])});tools.append(link)}if(s&&!s.read.includes(x.key))tools.append(B('تمت القراءة',()=>{const c=state();if(c){mark(c,[x.key]);refresh()}}));row.append(tools);list.append(row);continue}
   if(x.kind==='price'&&Number.isFinite(x.from)&&Number.isFinite(x.to)&&x.from>x.to)row.append(E('small','bell206Price',x.from.toLocaleString('ar-EG')+' ← '+x.to.toLocaleString('ar-EG')+' '+x.currency+' · '+x.roomLabel));
   const tools=E('div','bell206RowActions');tools.append(B('شوف البرنامج',()=>{const current=scan();if(!confirmed||!active(x.id))return refresh();if(current)mark(current,[x.key,'new:'+x.id]);close();if(typeof window.SafirWatch134?.openBellOffer206==='function')window.SafirWatch134.openBellOffer206(x.id,x.room);else go('details',x.id)}));
   if(!s.read.includes(x.key))tools.append(B('تمت القراءة',()=>{const c=state();if(c){mark(c,markKeys(x));refresh()}}));row.append(tools);list.append(row);
 }
}
function refresh(){if(!trigger)return;const s=scan();displayBadge(s);render(s)}
function queue(){if(queued)return;queued=true;clearTimeout(timer);timer=setTimeout(()=>{queued=false;refresh()},350)}
function close(){if(dialog?.open)dialog.close();trigger?.focus()}
function open(){
 if(!main){location.assign(ROOT+'?bell=1');return}
 if(!dialog){dialog=E('dialog','bell206Dialog');dialog.setAttribute('aria-labelledby','bell206Heading');
 const heading=E('h2','','إشعارات سفير');heading.id='bell206Heading';const head=E('div','bell206Head');head.append(heading,B('إغلاق',close));
 note=E('p','bell206Note');note.setAttribute('role','status');
 const actions=E('div','bell206Actions');actions.append(B('علّم الكل كمقروء',()=>{const s=scan();if(s&&items.length){mark(s,items.flatMap(markKeys));refresh()}}));
 opt=B('إشعارات البرامج الجديدة',()=>{const s=state();if(!s||!fresh())return;s.enabled=!s.enabled;s.seeded=false;s.seen=[];s.newIds=[];s.read=s.read.filter(k=>!k.startsWith('new:'));if(save(s))refresh()});actions.append(opt);
 list=E('div','bell206List');
 const manage=E('div','bell206Manage');manage.append(B('المفضلة ومتابعات الأسعار',()=>{close();go('fav')}),B('مقارناتي',()=>{close();go('compare')}),B('صياد الفرص',()=>{close();go('market117Page')}));
 const account=E('a','','حسابي على سفير');account.href=ROOT+'services/account.html';const track=E('a','','تابع استفسارك السابق');track.href='https://safir-accounts.web.app/?mode=customer';manage.append(account,track);
 dialog.append(head,note,actions,list,E('h3','bell206Shortcuts','حاجات تهمّك'),E('p','bell206Note','ارجع لاختياراتك ومتابعاتك، وشوف استفساراتك من حسابك.'),manage);
 dialog.addEventListener('close',()=>trigger?.focus());D.body.append(dialog)
 }
 try{dialog.showModal()}catch(_){dialog.setAttribute('open','')}refresh();void pullAnnouncements(true)
}
function mount(){
 const host=D.querySelector('.v1HomeControlRow.appearanceHead122')||D.querySelector('.webHeaderR2 .appearanceHead122')||D.querySelector('.serviceHeader37 .serviceUtility37')||D.querySelector('.webHeaderInnerR2')||D.querySelector('.serviceHeader37,.hotelHeader95,header');if(!host)return;
 if(trigger){if(trigger.parentElement!==host)host.append(trigger);return}
 if(!D.querySelector('link[data-bell206]')){const l=E('link');l.rel='stylesheet';l.href=ROOT+'customer-bell206.css?v=207';l.dataset.bell206='1';D.head.append(l)}
 trigger=B('',open,'bell206Trigger');trigger.id='safirBell206';trigger.title='إشعارات سفير';
 const svg=D.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
 for(const d of ['M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9','M10 21h4']){const p=D.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',d);svg.append(p)}
 badge=E('span','bell206Badge');badge.hidden=true;trigger.append(svg,badge);host.append(trigger);refresh();
 if(main&&new URLSearchParams(location.search).get('bell')==='1')open();
}
function start(){mount();void pullAnnouncements();setInterval(()=>{if(!D.hidden){refresh();void pullAnnouncements()}},300000);const header=D.querySelector('header');if(header)new MutationObserver(mount).observe(header,{childList:true,subtree:true});
 setInterval(()=>{if(!D.hidden&&annVerified&&announcements.some(a=>a.expires<=Date.now())){announcements=currentAnnouncements();refresh()}},30000);if(main){addEventListener('safir-bell-refresh206',queue);setInterval(()=>{const f=fresh();if(f!==lastFresh){lastFresh=f;queue()}},1500)}
 addEventListener('storage',queue);addEventListener('pageshow',()=>{queue();void pullAnnouncements()});addEventListener('online',()=>{queue();void pullAnnouncements(true)});D.addEventListener('visibilitychange',()=>{if(!D.hidden){queue();void pullAnnouncements()}});
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();