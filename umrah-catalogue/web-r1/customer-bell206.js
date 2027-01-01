/* R207 in-Safir inbox. Device-local read markers and verified general public announcements.
 * No push, external messages, auth access, credentials or private records. */
(()=>{'use strict';
const D=document,ROOT='/umrah-catalogue/web-r1/',KEY='safir-customer-bell206-v1',ID=/^[A-Za-z0-9_-]{1,120}$/,main=[ROOT,ROOT+'index.html'].includes(location.pathname);
if(!location.pathname.startsWith(ROOT)||window.SafirBell206)return;window.SafirBell206=true;
const E=(t,c,txt)=>{const e=D.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e},B=(txt,cb,cls='')=>{const b=E('button',cls,txt);b.type='button';b.addEventListener('click',cb);return b};
const allKeys=(a,max)=>Array.isArray(a)?[...new Set(a.filter(v=>typeof v==='string'&&v.length>0&&v.length<=400))].slice(-max):[];
function state(){try{const raw=localStorage.getItem(KEY);if(!raw)return {enabled:true,watchEnabled:true,localEnabled:true,seeded:false,seen:[],newIds:[],read:[],count:0,offerCount:0,announcementCount:0};if(raw.length>600000)return null;const v=JSON.parse(raw);if(v?.v!==1)return null;return{enabled:v.enabled!==false,watchEnabled:v.watchEnabled!==false,localEnabled:v.localEnabled!==false,seeded:v.seeded===true,seen:allKeys(v.seen,6000).filter(x=>ID.test(x)),newIds:allKeys(v.newIds,200).filter(x=>ID.test(x)),read:allKeys(v.read,600),count:Number.isInteger(v.count)&&v.count>=0&&v.count<=350?v.count:0,offerCount:Number.isInteger(v.offerCount)&&v.offerCount>=0&&v.offerCount<=300?v.offerCount:Number.isInteger(v.count)&&v.count>=0&&v.count<=300?v.count:0,announcementCount:Number.isInteger(v.announcementCount)&&v.announcementCount>=0&&v.announcementCount<=50?v.announcementCount:0}}catch(_){return null}}
function save(s){try{const raw=JSON.stringify({v:1,...s});if(raw.length>600000)return false;if(localStorage.getItem(KEY)!==raw)localStorage.setItem(KEY,raw);return true}catch(_){return false}}
function fresh(){try{return main&&window.safirReady83===true&&window.SafirControl81?.fresh()===true&&!window.safirRevisionPending50?.()&&!viewLocal&&typeof data==='function'&&typeof activeBooking112==='function'}catch(_){return false}}
function active(id){try{return activeBooking112(id)}catch(_){return null}}
let trigger,badge,dialog,list,note,opt,watchOpt,localOpt,filter235='all',tabs235,items=[],confirmed=false,timer,queued=false,lastFresh=false;
// Local, non-personal activity reminders. No identifiers, account data, network telemetry or push.
const LOCAL_KEY='safir-local-bell206-v1',GUEST_TAB='safir-local-bell252-guest-tab',ACCOUNT_FLAG='safir-account65-remember',DAY=86400000;
const LOCAL_TYPES=Object.freeze({favorite:{text:'حفظنالك الرحلة في مفضلاتك.',target:'fav'},compare:{text:'ضفناه للمقارنة. تقدر تكمل اختيارك.',target:'compare'},ready:{text:'مقارنتك جاهزة للمراجعة.',target:'compare'},return:{text:'تحب تكمل آخر اختياراتك؟',target:''},welcome:{text:'نورت عيلة سفير ❤️',target:''},empty:{text:'ملقيناش رحلة بنفس اختياراتك، خلينا نساعدك تلاقي بديل.',target:'advisor'},draft:{text:'مسودة استفسارك اتحفظت. محتاج مساعدة تكملها؟',target:''}});
const EMPTY=()=>({v:1,items:[],lastChoice:0,returnedFor:0,readyDone:false,reminded:false});
let sessionLocal=EMPTY(),prevLocalScope='',observedView='',guestLocalStorageOK=true,returnEligible=true,hiddenSince=0,welcomePending240=0;
// A cross-section reminder is only for an already confirmed guest in this
// same tab. Never persist signed-in session reminders or carry them to services.
function guestTab(on){try{if(on){if(sessionStorage.getItem(GUEST_TAB)!=='1')sessionStorage.setItem(GUEST_TAB,'1')}else sessionStorage.removeItem(GUEST_TAB)}catch(_){}}
function localScope(){try{
 const a=window.SafirEntryState206?.(),account=!!window.safirAccountStore65?.active(),remembered=localStorage.getItem(ACCOUNT_FLAG)==='1'||sessionStorage.getItem(ACCOUNT_FLAG)==='1',enabled=state()?.localEnabled!==false;
 if(account||a==='account'||a==='pending'||remembered){guestTab(false);return main&&account&&enabled?'session':'off'}
 if(main){if(a==='guest'){guestTab(true);return enabled?'guest':'off'}guestTab(false);return a==='native'&&enabled?'guest':'off'}
 if(a==='native'){guestTab(false);return 'off'}
 return enabled&&sessionStorage.getItem(GUEST_TAB)==='1'?'guest':'off'
 }catch(_){guestTab(false);return 'off'}}
function localState(){const scope=localScope();if(scope!==prevLocalScope){sessionLocal=EMPTY();prevLocalScope=scope}
 if(scope==='off')return EMPTY();if(scope==='session'||!guestLocalStorageOK)return sessionLocal;
 try{const raw=localStorage.getItem(LOCAL_KEY);if(!raw)return EMPTY();if(raw.length>8000)return EMPTY();const x=JSON.parse(raw);if(x?.v!==1||!Array.isArray(x.items))return EMPTY();const now=Date.now(),validTime=t=>Number.isFinite(t)&&t>=0&&t<=now+300000;return{v:1,items:x.items.filter(a=>a&&Object.hasOwn(LOCAL_TYPES,a.type)&&validTime(a.at)&&typeof a.read==='boolean'&&(!a.target||['fav','compare','advisor'].includes(a.target))).slice(-8),lastChoice:validTime(x.lastChoice)?x.lastChoice:0,returnedFor:validTime(x.returnedFor)?x.returnedFor:0,readyDone:x.readyDone===true,reminded:x.reminded===true}}catch(_){guestLocalStorageOK=false;return sessionLocal}}
function localSave(x){const scope=localScope();if(scope==='off')return false;if(scope==='session'||!guestLocalStorageOK){sessionLocal=x;return true}try{localStorage.setItem(LOCAL_KEY,JSON.stringify(x));return true}catch(_){guestLocalStorageOK=false;sessionLocal=x;return true}}
function localCounts(){try{const chosen=Array.isArray(pair)?pair:[];return{fav:Array.isArray(fav)?fav.length:0,compare:chosen.length,ready:fresh()?chosen.filter(id=>!!active(id)).length:0}}catch(_){return{fav:0,compare:0,ready:0}}}
function localPrune(x){const now=Date.now();if(!main){x.items=x.items.filter(a=>now-a.at<DAY);return x}const n=localCounts(),view=D.body?.dataset.view||'';x.items=x.items.filter(a=>now-a.at<DAY&&(!(a.target==='fav'||a.type==='favorite')||n.fav>0)&&(!(a.target==='compare'||a.type==='compare'||a.type==='ready')||n.compare>0)&&!(a.type==='ready'&&n.compare<2));if(n.compare<2){x.readyDone=false;x.reminded=false}if(view==='compare'&&n.compare>=2){x.readyDone=true;x.items=x.items.filter(a=>a.type!=='ready'&&a.type!=='compare'&&!(a.type==='return'&&a.target==='compare'))}if(view==='fav')x.items=x.items.filter(a=>a.type!=='favorite'&&!(a.type==='return'&&a.target==='fav'));return x}
function localPut(x,type,target=LOCAL_TYPES[type].target){x.items=x.items.filter(a=>a.type!==type);x.items.push({type,target,at:Date.now(),read:false})}
function localChoice(v){if(!main||localScope()==='off'||!v||typeof v.heart!=='boolean'||typeof v.had!=='boolean'||!Number.isInteger(v.count)||v.count<0||!Number.isInteger(v.previous))return;
 const n=localCounts(),k=v.heart?'fav':'compare';if(n[k]!==v.count)return;const x=localState();x.lastChoice=Date.now();x.returnedFor=0;x.items=x.items.filter(a=>a.type!=='return');
 if(!v.had)localPut(x,v.heart?'favorite':'compare');
 if(!v.heart){if(v.count<2){x.readyDone=false;x.reminded=false;x.items=x.items.filter(a=>a.type!=='ready')}else if(!x.readyDone&&n.ready>=2&&!v.had){localPut(x,'ready');x.readyDone=true;x.reminded=false}}
 localSave(localPrune(x));queue()
}
function localSnapshot(){if(localScope()==='off')return [];const x=localPrune(localState()),now=Date.now(),n=localCounts();if(welcomePending240&&localScope()==='session'){if(now<welcomePending240)localPut(x,'welcome');welcomePending240=0}const target=n.compare>=2?'compare':n.fav?'fav':'';if(returnEligible&&fresh()){returnEligible=false;if(target&&x.lastChoice&&x.returnedFor!==x.lastChoice&&now-x.lastChoice>=30*60000&&now-x.lastChoice<7*DAY&&D.body?.dataset.view!==target){localPut(x,'return',target);x.returnedFor=x.lastChoice}}
 localSave(x);return x.items.slice().reverse().filter(a=>!main||a.type!=='ready'||n.ready>=2).map(a=>({kind:'local',key:'local:'+a.type,type:a.type,read:a.read,title:a.type==='ready'&&x.reminded?'مقارنتك محفوظة، تقدر ترجع لها.':LOCAL_TYPES[a.type].text,target:a.target||LOCAL_TYPES[a.type].target,at:a.at}))
}
function localMark(keys){if(localScope()==='off')return;const x=localState();x.items=x.items.map(a=>keys.includes('local:'+a.type)?{...a,read:true}:a);if(keys.includes('local:ready'))x.reminded=true;localSave(x)}
function localDismiss(type){if(localScope()==='off')return;const x=localState();x.items=x.items.filter(a=>a.type!==type);if(type==='ready'){x.readyDone=true;x.reminded=true}localSave(x);queue()}
function localView(){if(!main)return;const view=D.body?.dataset.view||'',old=observedView;observedView=view;if(!view||view===old)return;mount();if(localScope()==='off')return;const x=localPrune(localState()),n=localCounts();if(old&&view!=='compare'&&n.ready>=2&&!x.reminded&&x.items.some(a=>a.type==='ready'&&!a.read)){x.reminded=true}localSave(x);queue()}
function localAction240(type){if(!main||localScope()==='off'||!['empty','draft'].includes(type))return;const x=localState();if(x.items.some(a=>a.type===type&&Date.now()-a.at<DAY))return;localPut(x,type);localSave(localPrune(x));queue()}
function localDraftOpened240(){if(localScope()==='off')return;const x=localState();x.items=x.items.filter(a=>a.type!=='draft');localSave(x);queue()}
window.SafirLocalBell206=Object.freeze({choice:localChoice,empty:()=>localAction240('empty'),draft:()=>localAction240('draft'),draftOpened:localDraftOpened240});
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
function markKeys(x){return x.kind==='local'?[]:x.kind==='admin'?[x.key]:[x.key,'new:'+x.id]}
function mark(s,ids){s.read=allKeys([...s.read,...ids],600);return save(s)}
function scan(){
 const s=state();confirmed=fresh();const ann=currentAnnouncements(),local=localSnapshot();if(!s){items=[...local,...ann];return s}const finish=offers=>{items=[...local,...ann,...offers];s.announcementCount=ann.filter(x=>!s?.read.includes(x.key)).length;if(confirmed)s.offerCount=offers.filter(x=>!s.read.includes(x.key)).length;s.count=s.offerCount+s.announcementCount;save(s);return s};if(!confirmed)return finish([]);
 const rs=data();if(!Array.isArray(rs)||!rs.length){confirmed=false;return finish([])}
 const ids=[...new Set(rs.filter(o=>o&&ID.test(o.id)).map(o=>o.id))];
 if(s.enabled&&ids.length){
   const seen=new Set(s.seen);if(s.seeded){for(const id of ids){if(!seen.has(id)&&active(id))s.newIds.push(id)}}
   if(seen.size+ids.filter(id=>!seen.has(id)).length>6000){s.enabled=false;s.seeded=false;s.seen=[];s.newIds=[]}
   else{s.seeded=true;s.seen=[...new Set([...s.seen,...ids])];s.newIds=[...new Set(s.newIds)].filter(id=>!!active(id)).slice(-200)}
 }
 const watch=(s.watchEnabled?window.SafirWatch134?.bellSnapshot206?.()||[]:[]).filter(x=>active(x.id)&&typeof x.key==='string'&&x.key.length<=400).slice(0,100);
 const matched=new Set(watch.map(x=>x.id));
 const general=s.enabled?s.newIds.filter(id=>!matched.has(id)).map(id=>{const o=active(id);return o?{key:'new:'+id,id,title:String(o.title||''),kind:'new'}:null}).filter(Boolean):[];
 return finish([...watch,...general]);
}
function displayBadge(s){const local=items.filter(x=>x.kind==='local'&&!x.read).length;const n=local+(main&&confirmed?(s?.offerCount||0):0)+(annVerified?(s?.announcementCount||0):0);badge.hidden=!n;badge.textContent=n>99?'99+':String(n);trigger.setAttribute('aria-label','إشعارات سفير'+(n?' · '+n+' غير مقروء':'') )}
function render(s){
 if(!dialog||dialog.hidden)return;list.replaceChildren();note.textContent=!s?'مش قادرين نحفظ التنبيهات على جهازك.':annBusy?'بنراجع التنبيهات…':!annVerified?'مش قادرين نراجع رسائل سفير دلوقتي.':main&&!confirmed?'بنراجع أحدث البرامج.':'';note.hidden=!note.textContent;
 opt.disabled=!s||!confirmed;opt.textContent=s?.enabled?'أوقف تحديثات العروض الجديدة':'فعّل تحديثات العروض الجديدة';watchOpt.disabled=!s;watchOpt.textContent=s?.watchEnabled?'أوقف تنبيهات الأسعار والمتابعات':'فعّل تنبيهات الأسعار والمتابعات';localOpt.disabled=!s;localOpt.textContent=s?.localEnabled?'أوقف تذكيرات اختياراتي':'فعّل تذكيرات اختياراتي';
 if(tabs235){for(const b of tabs235.children)b.setAttribute('aria-pressed',String(b.dataset.filter235===filter235))}
 const chosen=filter235==='unread'?items.filter(x=>!(x.kind==='local'?x.read:s?.read.includes(x.key))):items;
 if(!chosen.length)list.append(E('p','bell206Empty',filter235==='unread'?'مفيش تنبيهات جديدة غير مقروءة.':'مفيش تحديثات جديدة دلوقتي.'));
 for(const x of chosen){
   const row=E('article','bell206Item'+((x.kind==='local'?x.read:s?.read.includes(x.key))?'':' bell206Unread'));const heading=x.kind==='local'?'مساعد سفير · على الجهاز':x.kind==='admin'?'رسالة من سفير الحرمين':x.kind==='price'?'انخفاض سعر معلن قابل للمقارنة':x.kind==='match'?'برنامج مطابق لمتابعتك':'برنامج ظهر حديثًا في الكتالوج';
   const icon=E('span','bell235Icon',x.kind==='local'?'♡':x.kind==='admin'?'✦':x.kind==='price'?'↓':'✈');icon.setAttribute('aria-hidden','true');row.append(icon,E('strong','bell206Kind',heading),E('p','bell206Title',x.title||'برنامج عمرة'));
   if(x.kind==='local'){row.append(E('small','bell206Price',new Date(x.at).toLocaleString('ar-EG')));const tools=E('div','bell206RowActions');if(x.target==='advisor')tools.append(B(main?'خلّينا نساعدك':'ارجع لبحث العمرة',()=>{if(localScope()==='off')return refresh();localDismiss(x.type);close();if(main&&typeof advisor117!=='undefined')advisor117.start();else location.href=ROOT+'?section=programs'}));if(['fav','compare'].includes(x.target))tools.append(B(x.target==='fav'?'افتح المفضلة':'افتح المقارنة',()=>{if(localScope()==='off')return refresh();localDismiss(x.type);close();if(main&&typeof go==='function')go(x.target);else location.href=ROOT+'?section='+(x.target==='fav'?'favorites':'compare')}));if(!x.read)tools.append(B('تمت القراءة',()=>{localMark([x.key]);refresh()}));tools.append(B('مش دلوقتي',()=>{localDismiss(x.type);refresh()}));row.append(tools);list.append(row);continue}
   if(x.kind==='admin'){row.append(E('p','bell207Announcement',x.body),E('small','bell206Price',new Date(x.published).toLocaleString('ar-EG')));const tools=E('div','bell206RowActions');if(TARGETS[x.target]){const link=E('a','','شوف التفاصيل');link.href=TARGETS[x.target];link.addEventListener('click',()=>{const c=state();if(c)mark(c,[x.key])});tools.append(link)}if(s&&!s.read.includes(x.key))tools.append(B('تمت القراءة',()=>{const c=state();if(c){mark(c,[x.key]);refresh()}}));row.append(tools);list.append(row);continue}
   if(x.kind==='price'&&Number.isFinite(x.from)&&Number.isFinite(x.to)&&x.from>x.to)row.append(E('small','bell206Price',x.from.toLocaleString('ar-EG')+' ← '+x.to.toLocaleString('ar-EG')+' '+x.currency+' · '+x.roomLabel));
   const tools=E('div','bell206RowActions');tools.append(B('شوف البرنامج',()=>{const current=scan();if(!confirmed||!active(x.id))return refresh();if(current)mark(current,[x.key,'new:'+x.id]);close();if(typeof window.SafirWatch134?.openBellOffer206==='function')window.SafirWatch134.openBellOffer206(x.id,x.room);else go('details',x.id)}));
   if(s&&!s.read.includes(x.key))tools.append(B('تمت القراءة',()=>{const c=state();if(c){mark(c,markKeys(x));refresh()}}));row.append(tools);list.append(row);
 }
}
function refresh(){if(!trigger)return;const s=scan();displayBadge(s);render(s)}
function queue(){if(queued)return;queued=true;clearTimeout(timer);timer=setTimeout(()=>{queued=false;refresh()},350)}
function position(){if(!dialog||dialog.hidden||!trigger)return;const r=trigger.getBoundingClientRect(),w=Math.min(390,innerWidth-16);dialog.style.width=w+'px';dialog.style.left=Math.max(8,Math.min(innerWidth-w-8,r.right-w))+'px';dialog.style.top=Math.min(innerHeight-100,r.bottom+6)+'px';dialog.style.maxHeight=Math.max(96,innerHeight-r.bottom-14)+'px'}
function close(focus=true){if(dialog&&!dialog.hidden){dialog.hidden=true;trigger?.setAttribute('aria-expanded','false');if(focus)trigger?.focus({preventScroll:true})}}
function open(){
 if(dialog&&!dialog.hidden){close();return}
 if(!dialog){dialog=E('section','bell206Dialog bell234Popover');dialog.id='safirBellPopover234';dialog.hidden=true;dialog.setAttribute('role','region');dialog.setAttribute('aria-labelledby','bell206Heading');
 const heading=E('h2','','تنبيهاتك');heading.id='bell206Heading';const head=E('div','bell206Head');head.append(heading,B('اقفل',()=>close()));
 note=E('p','bell206Note');note.setAttribute('role','status');
 const actions=E('div','bell206Actions');actions.append(B('اقرأ الكل',()=>{const s=scan();if(items.length){localMark(items.filter(x=>x.kind==='local').map(x=>x.key));if(s)mark(s,items.flatMap(markKeys));refresh()}}));
 opt=B('إشعارات البرامج الجديدة',()=>{const s=state();if(!s||!fresh())return;s.enabled=!s.enabled;s.seeded=false;s.seen=[];s.newIds=[];s.read=s.read.filter(k=>!k.startsWith('new:'));if(save(s))refresh()});
 watchOpt=B('تنبيهات الأسعار والمتابعات',()=>{const s=state();if(!s)return;s.watchEnabled=!s.watchEnabled;if(save(s))refresh()});
 localOpt=B('تذكيرات اختياراتي',()=>{const s=state();if(!s)return;s.localEnabled=!s.localEnabled;if(save(s)){if(!s.localEnabled){sessionLocal=EMPTY();welcomePending240=0;try{localStorage.removeItem(LOCAL_KEY)}catch(_){}}refresh()}});
 const settings=E('details','bell234Settings');settings.append(E('summary','','إعدادات التنبيهات'),opt,watchOpt,localOpt);if(main){const manage=E('div','bell206Manage');manage.append(B('المفضلة',()=>{close();go('fav')}),B('مقارناتي',()=>{close();go('compare')}),B('صياد الفرص',()=>{close();go('market117Page')}));settings.append(manage)}else{const a=E('a','','تنبيهات برامج العمرة');a.href=ROOT+'?bell=1';settings.append(a)}
 const account=E('a','','حسابي على سفير');account.href=ROOT+'services/account.html';const track=E('a','','تابع استفسار سابق');track.href='https://safir-accounts.web.app/?mode=customer';settings.append(account,track);
 tabs235=E('div','bell235Tabs');for(const [key,label] of [['all','الكل'],['unread','غير المقروءة']]){const b=B(label,()=>{filter235=key;refresh()});b.dataset.filter235=key;b.setAttribute('aria-pressed',String(key===filter235));tabs235.append(b)}
 list=E('div','bell206List');dialog.append(head,note,tabs235,actions,list,settings);D.body.append(dialog);
 D.addEventListener('pointerdown',e=>{if(!dialog.hidden&&!dialog.contains(e.target)&&!trigger.contains(e.target))close(false)},true);
 D.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.hidden){e.preventDefault();close()}});
 addEventListener('resize',position);D.addEventListener('scroll',position,true)
 }
 dialog.hidden=false;trigger.setAttribute('aria-expanded','true');position();refresh();void pullAnnouncements(true)
}

function mount(){
 const hosts=['.webHeaderR2 .appearanceHead122','.entryBar231','.serviceHeader37 .serviceUtility37','.webHeaderInnerR2','.serviceHeader37','.hotelHeader95','header'];const nodes=hosts.flatMap(q=>Array.from(D.querySelectorAll(q)));const host=nodes.find(n=>n.getClientRects().length&&getComputedStyle(n).visibility!=='hidden')||nodes[0];if(!host)return;
 if(trigger){if(trigger.parentElement!==host)host.append(trigger);return}
 if(!D.querySelector('link[data-bell206]')){const l=E('link');l.rel='stylesheet';l.href=ROOT+'customer-bell206.css?v=header235';l.dataset.bell206='1';D.head.append(l)}
 trigger=B('',open,'bell206Trigger');trigger.id='safirBell206';trigger.title='تنبيهاتك';trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls','safirBellPopover234');
 const svg=D.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
 for(const d of ['M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9','M10 21h4']){const p=D.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',d);svg.append(p)}
 badge=E('span','bell206Badge');badge.hidden=true;trigger.append(svg,badge);host.append(trigger);refresh();
 if(main&&new URLSearchParams(location.search).get('bell')==='1')open();
}
function start(){mount();if(main){observedView=D.body?.dataset.view||'';new MutationObserver(localView).observe(D.body,{attributes:true,attributeFilter:['data-view']});addEventListener('safir-entry-state206',()=>{localState();queue()});addEventListener('safir-new-member240',()=>{if(state()?.localEnabled!==false){welcomePending240=Date.now()+30000;queue()}})}void pullAnnouncements();setInterval(()=>{if(!D.hidden){refresh();void pullAnnouncements()}},300000);const header=D.querySelector('header');if(header)new MutationObserver(mount).observe(header,{childList:true,subtree:true});if(!main){let tries=0;const t=setInterval(()=>{mount();if(D.querySelector('.entryBar231')||++tries>30)clearInterval(t)},200)}
 setInterval(()=>{if(!D.hidden&&annVerified&&announcements.some(a=>a.expires<=Date.now())){announcements=currentAnnouncements();refresh()}},30000);if(main){addEventListener('safir-bell-refresh206',queue);setInterval(()=>{const f=fresh();if(f!==lastFresh){lastFresh=f;queue()}},1500)}
 addEventListener('storage',queue);if(!main)addEventListener('safir-entry-state206',()=>{localState();queue()});addEventListener('pageshow',e=>{if(e.persisted)returnEligible=true;mount();queue();void pullAnnouncements()});addEventListener('online',()=>{queue();void pullAnnouncements(true)});D.addEventListener('visibilitychange',()=>{if(D.hidden){hiddenSince=Date.now();return}if(hiddenSince&&Date.now()-hiddenSince>=30*60000)returnEligible=true;hiddenSince=0;mount();queue();void pullAnnouncements()});addEventListener('resize',()=>mount());
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();