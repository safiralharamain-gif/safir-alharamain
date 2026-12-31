// Private free-compatible Firestore client. Requires proposed rules, explicit
// owner-controlled staff role provision, existing verified Google session.
// No token, phone, contact text or role data in logs or persistent storage.
const idPattern=/^[A-Za-z0-9_-]{1,128}$/;
const phonePattern=/^[+]201[0125][0-9]{8}$/;
const sources=new Set(['guest','customer']);
const err=c=>Object.assign(new Error(c),{code:c});
const assert=(v,c)=>{if(!v)throw err(c)};
const id=x=>{assert(typeof x==='string'&&idPattern.test(x),'invalid-id');return x};
const src=x=>{assert(sources.has(x),'invalid-source');return x};
const timestamp=x=>x&&Number.isSafeInteger(x.seconds)&&Number.isSafeInteger(x.nanoseconds);
const exact=(o,keys)=>o&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k));
const record=x=>exact(x,['staffUid','active','revision','createdAt','assignedAt','updatedAt','updatedBy','auditId'])&&idPattern.test(x.staffUid)&&idPattern.test(x.updatedBy)&&typeof x.active==='boolean'&&Number.isSafeInteger(x.revision)&&x.revision>=1&&timestamp(x.createdAt)&&timestamp(x.assignedAt)&&timestamp(x.updatedAt)&&/^[a-f0-9]{32}$/.test(x.auditId);
const role=x=>exact(x,['version','scope','active','verifiedAt','label'])&&x.version===1&&x.scope==='assigned_contact_followup'&&x.active===true&&timestamp(x.verifiedAt)&&typeof x.label==='string'&&x.label.length>=1&&x.label.length<=80;
const contact=(source,x)=>phonePattern.test(x?.phone??'')&&x.version===1&&timestamp(x.updatedAt)&&(
 source==='guest'&&exact(x,['version','status','phone','consent','consentVersion','consentAt','createdAt','updatedAt','service'])&&x.status==='active'&&x.consent===true&&x.consentVersion==='safir-followup-v1'&&timestamp(x.consentAt)&&timestamp(x.createdAt)&&['unspecified','umrah','hajj','domestic','hotels','flights','transport','visa','other'].includes(x.service)||
 source==='customer'&&exact(x,['version','status','phone','followUp','updatedAt'])&&x.status==='provided'&&x.followUp===true
);
function auditId(){const bytes=new Uint8Array(16);crypto.getRandomValues(bytes);return Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')}
function base({auth,db,F,hostGate}){
 assert(auth&&db&&F&&typeof hostGate==='function','inactive');let bound=null,epoch=0;
 function clear(){bound=null;epoch++}
 async function session(){
  assert(hostGate(),'forbidden');const u=auth.currentUser;assert(u&&idPattern.test(u.uid??'')&&typeof u.getIdTokenResult==='function','auth-required');
  if(bound!==null&&bound!==u.uid)clear();bound=u.uid;const turn=epoch;
  const tok=await u.getIdTokenResult().catch(()=>{throw err('auth-required')});
  assert(tok?.claims?.email_verified===true&&tok.signInProvider==='google.com','auth-required');
  current({uid:u.uid,turn});return {uid:u.uid,turn};
 }
 function current(s){assert(bound===s.uid&&epoch===s.turn&&auth.currentUser?.uid===s.uid&&hostGate(),'session-changed')}
 const doc=(...p)=>F.doc(db,...p),collection=(...p)=>F.collection(db,...p);
 const read=async(...p)=>{const d=await F.getDocFromServer(doc(...p));return d.exists()?d.data():null};
 const assignmentRef=(source,leadUid)=>doc('contactAssignments',src(source),'leads',id(leadUid));
 const leadRef=(source,uid)=>doc(src(source)==='guest'?'guestContactLeads':'customerContacts',id(uid));
 return {session,current,clear,doc,collection,read,assignmentRef,leadRef};
}
export function createOwnerContactAssignment({enabled=false,auth,db,F,ownerGate}={}){
 if(enabled!==true)return null;
 const b=base({auth,db,F,hostGate:ownerGate});let roster=new Set();
 async function listStaff(){
  const s=await b.session(),q=F.query(b.collection('contactFollowupStaff'),F.where('active','==',true),F.limit(50)),result=await F.getDocsFromServer(q);b.current(s);
  const rows=result.docs.filter(x=>idPattern.test(x.id)&&role(x.data())).map(x=>({uid:x.id,label:x.data().label}));
  roster=new Set(rows.map(x=>x.uid));return rows;
 }
 async function currentAssignment(source,leadUid){
  const s=await b.session(),d=await F.getDocFromServer(b.assignmentRef(source,leadUid));b.current(s);
  if(!d.exists())return null;const x=d.data();assert(record(x),'unsafe-assignment');return {staffUid:x.staffUid,active:x.active,revision:x.revision,updatedAt:x.updatedAt};
 }
 // Google contact has NO list/range/search. Exact known UID from an already
 // authorized owner case only; a caller cannot enumerate all contacts.
 async function revealKnownCustomer(leadUid){
  const s=await b.session(),d=await F.getDocFromServer(b.leadRef('customer',id(leadUid)));b.current(s);
  assert(d.exists()&&contact('customer',d.data()),'not-consented');
  return {source:'customer',leadUid,phone:d.data().phone,updatedAt:d.data().updatedAt,warning:'رقم للتواصل أدخله العميل بنفسه؛ ملكيته غير مؤكدة.'};
 }
 async function change({source,leadUid,staffUid,active,expectedRevision}){
  const s=await b.session();src(source);id(leadUid);id(staffUid);
  assert(typeof active==='boolean'&&Number.isSafeInteger(expectedRevision)&&expectedRevision>=0,'invalid-revision');
  if(active)assert(roster.has(staffUid),'staff-selection-required');
  const aid=auditId(),ref=b.assignmentRef(source,leadUid),audit=b.doc('contactAssignmentAudit',aid);
  const result=await F.runTransaction(db,async tx=>{
   b.current(s);const before=await tx.get(ref),old=before.exists()?before.data():null;
   assert(old===null||record(old),'unsafe-assignment');assert((old?.revision??0)===expectedRevision,'assignment-conflict');
   if(active){
    assert(old===null||!old.active||old.staffUid!==staffUid,'assignment-conflict');
    const staff=await tx.get(b.doc('contactFollowupStaff',staffUid)),lead=await tx.get(b.leadRef(source,leadUid));
    assert(staff.exists()&&role(staff.data()),'unapproved-staff');assert(lead.exists()&&contact(source,lead.data()),'not-consented');
   }else assert(old?.active===true&&old.staffUid===staffUid,'assignment-conflict');
   b.current(s);const now=F.serverTimestamp(),revision=expectedRevision+1;
   const next={staffUid,active,revision,createdAt:old?.createdAt??now,assignedAt:active?now:old.assignedAt,updatedAt:now,updatedBy:s.uid,auditId:aid};
   const changeLog={source,leadUid,staffUid,previousStaffUid:old?.staffUid??null,active,previousActive:old?.active??false,revision,action:old===null?'assign':!active?'revoke':!old.active?'reactivate':'reassign',updatedAt:now,updatedBy:s.uid};
   tx.set(ref,next);tx.set(audit,changeLog);return {active,staffUid,revision};
  });b.current(s);return result;
 }
 return Object.freeze({listStaff,currentAssignment,revealKnownCustomer,change,clear(){roster.clear();b.clear()}});
}
export function createEmployeeContactInbox({enabled=false,auth,db,F,staffGate}={}){
 if(enabled!==true)return null;
 const b=base({auth,db,F,hostGate:staffGate});let allowed=new Set(),subscriptions=new Set();
 async function verifyRole(){
  const s=await b.session(),d=await F.getDocFromServer(b.doc('contactFollowupStaff',s.uid));b.current(s);assert(d.exists()&&role(d.data()),'forbidden');return true;
 }
 async function listOwn(source){
  src(source);const s=await b.session();
  const q=F.query(b.collection('contactAssignments',source,'leads'),F.where('staffUid','==',s.uid),F.where('active','==',true),F.limit(25));
  const result=await F.getDocsFromServer(q);b.current(s);const rows=result.docs.filter(x=>idPattern.test(x.id)&&record(x.data())&&x.data().staffUid===s.uid&&x.data().active).map(x=>({source,leadUid:x.id,revision:x.data().revision,updatedAt:x.data().updatedAt}));
  for(const k of [...allowed])if(k.startsWith(source+':'))allowed.delete(k);for(const row of rows)allowed.add(source+':'+row.leadUid);return rows;
 }
 // Read actual lead only after employee picked an opaque assignment. Re-read
 // assignment then consent/phone then assignment again; server rules are final.
 async function reveal(source,leadUid){
  src(source);id(leadUid);const s=await b.session();assert(allowed.has(source+':'+leadUid),'not-assigned');
  const a=await F.getDocFromServer(b.assignmentRef(source,leadUid));b.current(s);
  assert(a.exists()&&record(a.data())&&a.data().staffUid===s.uid&&a.data().active,'not-assigned');
  const d=await F.getDocFromServer(b.leadRef(source,leadUid));b.current(s);assert(d.exists()&&contact(source,d.data()),'not-consented');
  const after=await F.getDocFromServer(b.assignmentRef(source,leadUid));b.current(s);assert(after.exists()&&record(after.data())&&after.data().active===true&&after.data().staffUid===s.uid&&after.data().revision===a.data().revision,'assignment-conflict');
  const latest=await F.getDocFromServer(b.leadRef(source,leadUid));b.current(s);assert(latest.exists()&&contact(source,latest.data()),'not-consented');const value=latest.data();return {source,leadUid,phone:value.phone,service:source==='guest'?value.service:null,updatedAt:value.updatedAt,warning:'رقم للتواصل أدخله العميل بنفسه؛ ملكيته غير مؤكدة.'};
 }
 // Clear selection on assignment or role changes. Never stream phone/contact
 // fields as part of assignment query. Cached snapshots never authorize reveal.
 async function watchAssignments(source,onChange,onError=()=>{}){
  src(source);const s=await b.session(),q=F.query(b.collection('contactAssignments',source,'leads'),F.where('staffUid','==',s.uid),F.where('active','==',true),F.limit(25));
  const unsub=F.onSnapshot(q,{includeMetadataChanges:true},snap=>{try{b.current(s);if(snap.metadata.fromCache){onChange([]);return}const ids=snap.docs.filter(x=>record(x.data())&&x.data().active&&x.data().staffUid===s.uid).map(x=>x.id);for(const k of [...allowed])if(k.startsWith(source+':')&&!ids.includes(k.slice(source.length+1)))allowed.delete(k);onChange(ids)}catch{onError()}},()=>{allowed.clear();onError()});
  subscriptions.add(unsub);return ()=>{subscriptions.delete(unsub);unsub()};
 }
 async function watchRevealed(source,leadUid,updatedAt,onInvalid){
  src(source);id(leadUid);const s=await b.session();assert(allowed.has(source+':'+leadUid)&&timestamp(updatedAt),'not-assigned');
  const unsubscribe=F.onSnapshot(b.leadRef(source,leadUid),{includeMetadataChanges:true},snap=>{try{b.current(s);if(snap.metadata.fromCache)return;if(!snap.exists()||!contact(source,snap.data())||snap.data().updatedAt.seconds!==updatedAt.seconds||snap.data().updatedAt.nanoseconds!==updatedAt.nanoseconds)onInvalid()}catch{onInvalid()}},()=>onInvalid());
  subscriptions.add(unsubscribe);return ()=>{subscriptions.delete(unsubscribe);unsubscribe()};
 }
 async function watchRole(onInvalid){
  const s=await b.session();const unsub=F.onSnapshot(b.doc('contactFollowupStaff',s.uid),{includeMetadataChanges:true},snap=>{try{b.current(s);if(!snap.metadata.fromCache&&(!snap.exists()||!role(snap.data()))){allowed.clear();onInvalid()}}catch{allowed.clear();onInvalid()}},()=>{allowed.clear();onInvalid()});subscriptions.add(unsub);return ()=>{subscriptions.delete(unsub);unsub()};
 }
 return Object.freeze({verifyRole,listOwn,reveal,watchAssignments,watchRevealed,watchRole,clear(){for(const stop of subscriptions)stop();subscriptions.clear();allowed.clear();b.clear()}});
}
export function manualContactURL(phone,kind,text=''){
 assert(typeof phone==='string'&&phonePattern.test(phone),'invalid-phone');assert(typeof text==='string'&&text.length<=600,'invalid-text');
 if(kind==='call')return 'tel:'+phone;
 if(kind==='whatsapp')return 'https://wa.me/'+phone.slice(1)+(text?'?text='+encodeURIComponent(text):'');
 throw err('invalid-action');
}
export const contactUIError=e=>['permission-denied','forbidden','not-assigned','not-consented','unapproved-staff','auth-required','session-changed'].includes(e?.code)?'الرقم ده مش متاح لحسابك أو الموافقة اتغيّرت.':'تعذر تحميل الحالة أو تسجيل التعيين. حدّث البيانات وراجعها.';
