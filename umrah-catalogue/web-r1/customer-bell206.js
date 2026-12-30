/* R206 local in-Safir inbox. No push, external messages, auth access, or network calls.
 * Uses only the current verified public catalogue and existing explicit watch criteria. */
(()=>{'use strict';
const D=document,ROOT='/umrah-catalogue/web-r1/',KEY='safir-customer-bell206-v1',ID=/^[A-Za-z0-9_-]{1,120}$/,main=[ROOT,ROOT+'index.html'].includes(location.pathname);
if(!location.pathname.startsWith(ROOT)||window.SafirBell206)return;window.SafirBell206=true;
const E=(t,c,txt)=>{const e=D.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e},B=(txt,cb,cls='')=>{const b=E('button',cls,txt);b.type='button';b.addEventListener('click',cb);return b};
const allKeys=(a,max)=>Array.isArray(a)?[...new Set(a.filter(v=>typeof v==='string'&&v.length>0&&v.length<=400))].slice(-max):[];
function state(){try{const raw=localStorage.getItem(KEY);if(!raw)return {enabled:true,seeded:false,seen:[],newIds:[],read:[],count:0};if(raw.length>600000)return null;const v=JSON.parse(raw);if(v?.v!==1)return null;return{enabled:v.enabled!==false,seeded:v.seeded===true,seen:allKeys(v.seen,6000).filter(x=>ID.test(x)),newIds:allKeys(v.newIds,200).filter(x=>ID.test(x)),read:allKeys(v.read,600),count:Number.isInteger(v.count)&&v.count>=0&&v.count<=300?v.count:0}}catch(_){return null}}
function save(s){try{const raw=JSON.stringify({v:1,...s});if(raw.length>600000)return false;if(localStorage.getItem(KEY)!==raw)localStorage.setItem(KEY,raw);return true}catch(_){return false}}
function fresh(){try{return main&&window.safirReady83===true&&window.SafirControl81?.fresh()===true&&!window.safirRevisionPending50?.()&&!viewLocal&&typeof data==='function'&&typeof activeBooking112==='function'}catch(_){return false}}
function active(id){try{return activeBooking112(id)}catch(_){return null}}
let trigger,badge,dialog,list,note,opt,items=[],confirmed=false,timer,queued=false,lastFresh=false;
function mark(s,ids){s.read=allKeys([...s.read,...ids],600);return save(s)}
function scan(){
 const s=state();confirmed=fresh();if(!s||!confirmed){items=[];return s}
 const rs=data();if(!Array.isArray(rs)||!rs.length){confirmed=false;items=[];return s}
 const ids=[...new Set(rs.filter(o=>o&&ID.test(o.id)).map(o=>o.id))];
 if(s.enabled&&ids.length){
   const seen=new Set(s.seen);if(s.seeded){for(const id of ids){if(!seen.has(id)&&active(id))s.newIds.push(id)}}
   if(seen.size+ids.filter(id=>!seen.has(id)).length>6000){s.enabled=false;s.seeded=false;s.seen=[];s.newIds=[]}
   else{s.seeded=true;s.seen=[...new Set([...s.seen,...ids])];s.newIds=[...new Set(s.newIds)].filter(id=>!!active(id)).slice(-200)}
 }
 const watch=(window.SafirWatch134?.bellSnapshot206?.()||[]).filter(x=>active(x.id)&&typeof x.key==='string'&&x.key.length<=400).slice(0,100);
 const matched=new Set(watch.map(x=>x.id));
 const general=s.enabled?s.newIds.filter(id=>!matched.has(id)).map(id=>{const o=active(id);return o?{key:'new:'+id,id,title:String(o.title||''),kind:'new'}:null}).filter(Boolean):[];
 items=[...watch,...general];const unread=items.filter(x=>!s.read.includes(x.key));s.count=unread.length;save(s);return s;
}
function displayBadge(s){let n=main?(confirmed?(s?.count||0):0):(s?.count||0);badge.hidden=!n;badge.textContent=n>99?'99+':String(n);trigger.setAttribute('aria-label',(main?'إشعارات سفير':'إشعارات سفير · آخر عدد معروف')+(n?' · '+n+' غير مقروء':'') )}
function render(s){
 if(!dialog?.open)return;list.replaceChildren();note.textContent=!s?'الحفظ المحلي غير متاح على الجهاز.':!confirmed?'بننتظر التحقق من أحدث البرامج. مش هنعرض إشعار سعر أو توفر قديم.':'التحديثات من البرامج المتحقق منها والمتابعات المحفوظة على هذا الجهاز فقط؛ مش تأكيد حجز أو رسائل خارج سفير.';
 opt.disabled=!s||!confirmed;opt.textContent=s?.enabled?'أوقف إشعارات البرامج الجديدة':'فعّل إشعارات البرامج الجديدة';
 if(!confirmed||!s)return;
 if(!items.length)list.append(E('p','bell206Empty','مفيش تحديثات جديدة دلوقتي.'));
 for(const x of items){
   const row=E('article','bell206Item'+(s.read.includes(x.key)?'':' bell206Unread'));const heading=x.kind==='price'?'انخفاض سعر معلن قابل للمقارنة':x.kind==='match'?'برنامج مطابق لمتابعتك':'برنامج ظهر حديثًا في الكتالوج';
   row.append(E('strong','bell206Kind',heading),E('p','bell206Title',x.title||'برنامج عمرة'));
   if(x.kind==='price'&&Number.isFinite(x.from)&&Number.isFinite(x.to)&&x.from>x.to)row.append(E('small','bell206Price',x.from.toLocaleString('ar-EG')+' ← '+x.to.toLocaleString('ar-EG')+' '+x.currency+' · '+x.roomLabel));
   const tools=E('div','bell206RowActions');tools.append(B('شوف البرنامج',()=>{const current=scan();if(!confirmed||!active(x.id))return refresh();mark(current,[x.key,'new:'+x.id]);close();if(typeof window.SafirWatch134?.openBellOffer206==='function')window.SafirWatch134.openBellOffer206(x.id,x.room);else go('details',x.id)}));
   if(!s.read.includes(x.key))tools.append(B('تمت القراءة',()=>{const c=state();if(c){mark(c,[x.key,'new:'+x.id]);refresh()}}));row.append(tools);list.append(row);
 }
}
function refresh(){if(!trigger)return;const s=main?scan():state();displayBadge(s);render(s)}
function queue(){if(queued)return;queued=true;clearTimeout(timer);timer=setTimeout(()=>{queued=false;refresh()},350)}
function close(){if(dialog?.open)dialog.close();trigger?.focus()}
function open(){
 if(!main){location.assign(ROOT+'?bell=1');return}
 if(!dialog){dialog=E('dialog','bell206Dialog');dialog.setAttribute('aria-labelledby','bell206Heading');
 const heading=E('h2','','إشعارات سفير');heading.id='bell206Heading';const head=E('div','bell206Head');head.append(heading,B('إغلاق',close));
 note=E('p','bell206Note');note.setAttribute('role','status');
 const actions=E('div','bell206Actions');actions.append(B('علّم الكل كمقروء',()=>{const s=scan();if(s&&confirmed){mark(s,items.flatMap(x=>[x.key,'new:'+x.id]));refresh()}}));
 opt=B('إشعارات البرامج الجديدة',()=>{const s=state();if(!s||!fresh())return;s.enabled=!s.enabled;s.seeded=false;s.seen=[];s.newIds=[];s.read=s.read.filter(k=>!k.startsWith('new:'));if(save(s))refresh()});actions.append(opt);
 list=E('div','bell206List');
 const manage=E('div','bell206Manage');manage.append(B('المفضلة ومتابعات الأسعار',()=>{close();go('fav')}),B('مقارناتي',()=>{close();go('compare')}),B('صياد الفرص',()=>{close();go('market117Page')}));
 const account=E('a','','حسابي على سفير');account.href=ROOT+'services/account.html';const track=E('a','','تابع استفسارك السابق');track.href='https://safir-accounts.web.app/?mode=customer';manage.append(account,track);
 dialog.append(head,note,actions,list,E('h3','bell206Shortcuts','حاجات تهمّك'),E('p','bell206Note','ارجع لاختياراتك ومتابعاتك، وشوف استفساراتك من حسابك.'),manage);
 dialog.addEventListener('close',()=>trigger?.focus());D.body.append(dialog)
 }
 try{dialog.showModal()}catch(_){dialog.setAttribute('open','')}refresh()
}
function mount(){
 const host=D.querySelector('.webHeaderR2 .appearanceHead122')||D.querySelector('.serviceHeader37 .serviceUtility37')||D.querySelector('.webHeaderInnerR2')||D.querySelector('.serviceHeader37,.hotelHeader95,header');if(!host)return;
 if(trigger){if(trigger.parentElement!==host)host.append(trigger);return}
 if(!D.querySelector('link[data-bell206]')){const l=E('link');l.rel='stylesheet';l.href=ROOT+'customer-bell206.css?v=1';l.dataset.bell206='1';D.head.append(l)}
 trigger=B('',open,'bell206Trigger');trigger.id='safirBell206';trigger.title='إشعارات سفير';
 const svg=D.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
 for(const d of ['M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9','M10 21h4']){const p=D.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',d);svg.append(p)}
 badge=E('span','bell206Badge');badge.hidden=true;trigger.append(svg,badge);host.append(trigger);refresh();
 if(main&&new URLSearchParams(location.search).get('bell')==='1')open();
}
function start(){mount();const header=D.querySelector('header');if(header)new MutationObserver(mount).observe(header,{childList:true,subtree:true});
 if(main){addEventListener('safir-bell-refresh206',queue);setInterval(()=>{const f=fresh();if(f!==lastFresh){lastFresh=f;queue()}},1500)}
 addEventListener('storage',queue);addEventListener('pageshow',queue);addEventListener('online',queue);D.addEventListener('visibilitychange',()=>{if(!D.hidden)queue()});
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();