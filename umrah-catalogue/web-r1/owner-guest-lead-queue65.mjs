/* PRIVATE owner-only review pane: no automatic calls/messages, no staff role grant.
 The exact existing directoryAdmin() rule is the authority; never rely on UI visibility. */
const normal=x=>typeof x==='string'&&/^\+201[0125]\d{8}$/.test(x)?x:null;
const active=d=>d?.version===1&&d.status==='active'&&d.consent===true&&d.consentVersion==='safir-followup-v1'&&normal(d.phone);
export function createOwnerGuestLeadReader({auth,db,F}){
 let epoch=0;
 function session(){const u=auth.currentUser;if(!u?.uid||u.emailVerified!==true||!u.providerData?.some(p=>p.providerId==='google.com'))throw Error('verified Google required');return u.uid}
 async function valid(uid,t){if(epoch!==t||session()!==uid)throw Error('account changed');const token=await auth.currentUser.getIdTokenResult();if(epoch!==t||session()!==uid||token.signInProvider!=='google.com'||token.claims.email_verified!==true)throw Error('owner identity unavailable')}
 return Object.freeze({
  cancel(){epoch++},
  async list(){const uid=session(),t=++epoch;await valid(uid,t);const snapshot=await F.getDocsFromServer(F.query(F.collection(db,'guestContactLeads'),F.where('status','==','active'),F.where('consent','==',true),F.limit(50)));await valid(uid,t);
   // Return masked rows only; reveal requires fresh individual permission-checked server read.
   return snapshot.docs.flatMap(doc=>{const x=doc.data();if(!active(x)||!/^[A-Za-z0-9_-]{1,128}$/.test(doc.id))return [];const n=normal(x.phone);return [{id:doc.id,masked:n.slice(0,5)+'••••'+n.slice(-4),service:x.service,updatedAt:x.updatedAt?.toMillis?.()??null}]})},
  async reveal(id){if(typeof id!=='string'||!/^[A-Za-z0-9_-]{1,128}$/.test(id))throw Error('invalid id');const uid=session(),t=++epoch;await valid(uid,t);const snap=await F.getDocFromServer(F.doc(db,'guestContactLeads',id));await valid(uid,t);const d=snap.exists()?snap.data():null;if(!active(d))throw Error('consent withdrawn');return normal(d.phone)}
 })
}
export function mountOwnerGuestLeadQueue(root,{auth,db,F,onAssignLead=null}){
 if(!root?.ownerDocument||typeof auth?.onAuthStateChanged!=='function')return()=>{};const d=root.ownerDocument,reader=createOwnerGuestLeadReader({auth,db,F});let disposed=false,uiEpoch=0,initialUid=auth.currentUser?.uid,timers=[],stop=null;
 const make=(tag,text)=>{const n=d.createElement(tag);if(text!==undefined)n.textContent=text;return n};
 const title=make('h2','طلبات متابعة الزوار'),status=make('p','اضغط اعرض الطلبات لو أنت مسؤول مخوّل. الأرقام مقدمة من الزائر نفسه ومش مؤكدة الملكية.'),list=make('div'),refresh=make('button','اعرض طلبات المتابعة'),close=make('button','إغلاق');refresh.type=close.type='button';status.setAttribute('role','status');root.replaceChildren(title,status,refresh,close,list);
 const services={unspecified:'خدمة غير محددة',umrah:'العمرة',hajj:'الحج',domestic:'رحلات داخلية',hotels:'الفنادق',flights:'الطيران',transport:'النقل',visa:'التأشيرات',other:'أخرى'};
 function clear(){uiEpoch++;reader.cancel();for(const timer of timers)clearTimeout(timer);timers=[];list.replaceChildren()}
 function dispose(){if(disposed)return;disposed=true;clear();stop?.();d.removeEventListener('visibilitychange',visibility);root.replaceChildren()}
 function visibility(){if(d.hidden)dispose()}
 stop=auth.onAuthStateChanged(u=>{if(!u||u.uid!==initialUid||u.emailVerified!==true)dispose()});d.addEventListener('visibilitychange',visibility);
 close.onclick=dispose;
 refresh.onclick=async()=>{clear();const t=uiEpoch;refresh.disabled=true;status.textContent='بنراجع الطلبات المصرح بيها…';try{const rows=await reader.list();if(disposed||t!==uiEpoch)return;status.textContent=rows.length?('طلبات متابعة موافق عليها: '+rows.length+' (حد العرض 50). مفيش رسائل تلقائية.'):'مفيش طلبات متابعة متاحة في النتيجة الحالية.';for(const row of rows){const card=make('article');card.append(make('p',(services[row.service]||'خدمة غير محددة')+' · رقم مضاف '+row.masked));const reveal=make('button','اعرض الرقم للتواصل بعد مراجعة الموافقة');reveal.type='button';const shown=make('p','');reveal.onclick=async()=>{reveal.disabled=true;shown.textContent='';try{const phone=await reader.reveal(row.id);if(!disposed&&t===uiEpoch){shown.textContent=phone+' — رقم قدمه الزائر، غير متحقق الملكية.';timers.push(setTimeout(()=>{if(!disposed&&t===uiEpoch)shown.textContent='الرقم مخفي. اضغط لعرضه مرة أخرى.'},30000))}}catch{if(!disposed&&t===uiEpoch)shown.textContent='لم تعد الموافقة متاحة أو تعذر التحقق من الصلاحية.'}finally{if(!disposed&&t===uiEpoch)reveal.disabled=false}};card.append(reveal,shown);if(typeof onAssignLead==='function'){const assign=make('button','عيّن موظف للمتابعة');assign.type='button';assign.onclick=async()=>{if(disposed||t!==uiEpoch)return;assign.disabled=true;try{await onAssignLead({source:'guest',leadUid:row.id})}catch{if(!disposed&&t===uiEpoch)status.textContent='تعذر فتح إجراء التعيين.'}finally{if(!disposed&&t===uiEpoch)assign.disabled=false}};card.append(assign)}list.append(card)}}catch{if(!disposed&&t===uiEpoch)status.textContent='الطلبات غير متاحة للحساب الحالي أو تعذر الاتصال.'}finally{if(!disposed&&t===uiEpoch)refresh.disabled=false}};
 return dispose;
}
