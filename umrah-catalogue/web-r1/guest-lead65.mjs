/* PRIVATE guest lead candidate. Only explicit consented request; never phone ownership verification or login. */
export const CONSENT_VERSION='safir-followup-v1';
export const CONSENT_TEXT='موافق إن فريق سفير يتواصل معايا بخصوص الطلب ده فقط. ده مش اشتراك تسويقي، ورقم الموبايل لم يتم التحقق من ملكيته.';
export function normalizeGuestLead(v){const s=String(v??'').replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).trim().replace(/[\s().-]/g,'');return /^01[0125]\d{8}$/.test(s)?'+20'+s.slice(1):/^\+201[0125]\d{8}$/.test(s)?s:/^00201[0125]\d{8}$/.test(s)?'+'+s.slice(2):null}
const services=new Set(['unspecified','umrah','hajj','domestic','hotels','flights','transport','visa','other']);
const safe=r=>r&&r.version===1&&r.consentVersion===CONSENT_VERSION&&services.has(r.service)&&(r.status==='active'&&r.consent===true&&typeof r.phone==='string'&&/^\+201[0125]\d{8}$/.test(r.phone)||r.status==='withdrawn'&&r.phone===null&&r.consent===false&&r.service==='unspecified')?{status:r.status,phone:r.phone,consent:r.consent,service:r.service,consentVersion:r.consentVersion,createdAt:r.createdAt,updatedAt:r.updatedAt}:null;
const message=e=>e?.code==='permission-denied'?'طلب المتابعة غير متاح حاليًا أو اتغيرت صلاحية الجلسة. ممكن تراجع رسالة واتساب بنفسك.':e?.code==='resource-exhausted'?'خدمة المتابعة مش متاحة مؤقتًا. جرّب بعدين أو جهّز رسالة واتساب.':'لم نتأكد من حفظ طلب المتابعة. حاول تراجع حالة الطلب في الجلسة الحالية.';
export function createGuestLead({enabled,adapter,now=Date.now,onChange=()=>{}}){
 let phase='idle',notice='',busy=false,record=null,epoch=0,uid=null;
 const state=()=>({phase,notice,busy,record:record?{status:record.status,phone:record.phone,consent:record.consent,service:record.service}:null});
 const emit=()=>{let s=state();onChange(s);return s};
 const valid=(n,u)=>epoch===n&&adapter.currentUid()===u&&uid===u;
 function clear(){epoch++;phase='idle';notice='';busy=false;record=null;uid=null;return emit()}
 async function readExisting(){
  if(!enabled)return emit();const token=++epoch;record=null;phase='loading';notice='';busy=true;emit();
  try{const u=await adapter.existingUid();if(token!==epoch)return state();if(!u){phase='idle';notice='مفيش طلب مرتبط بالجلسة دي.';busy=false;return state()}uid=u;const raw=await adapter.read(u);if(!valid(token,u))return state();if(raw===null){phase='idle';notice='مفيش طلب مرتبط بالجلسة دي.'}else{const checked=safe(raw);if(!checked)throw Error('invalid lead');record=checked;phase=checked.status;notice=''}}
  catch(e){if(token===epoch){phase='error';notice=message(e)}}
  finally{if(token===epoch){busy=false;emit()}}return state()
 }
 async function save(raw,consent,service='unspecified'){
  if(!enabled||busy)return state();const phone=normalizeGuestLead(raw);if(!phone||consent!==true||!services.has(service)){phase='error';notice=!phone?'راجع رقم الموبايل المصري.':!consent?'اختار موافقة التواصل بخصوص الطلب فقط قبل حفظ الرقم.':'راجع نوع الخدمة.';return emit()}
  const token=++epoch;phase='saving';notice='بنراجع إتاحة حفظ طلب المتابعة…';busy=true;emit();
  try{
   if(!await adapter.available())throw Object.assign(Error('disabled'),{code:'permission-denied'});
   if(token!==epoch)return state();
   // Anonymous session is created ONLY after explicit click + number + consent + backend switch.
   const u=await adapter.ensureAnonymous();if(token!==epoch)return state();if(!u||adapter.currentUid()!==u)throw Error('guest identity changed');uid=u;
   const rawRecord=await adapter.read(u);if(!valid(token,u))return state();const old=rawRecord===null?null:safe(rawRecord);if(rawRecord!==null&&!old)throw Error('unknown record');
   if(old?.status==='active'&&old.phone===phone&&old.service===service){record=old;phase='active';notice='الطلب ده محفوظ بالفعل في الجلسة دي. ملكية الرقم مش مؤكدة.';busy=false;return state()}
   const at=old?.updatedAt?.toMillis?.();if(Number.isFinite(at)&&now()-at<60000){record=old;phase=old.status;notice='استنى دقيقة قبل تعديل الطلب مرة تانية. تقدر تسحب الموافقة فورًا.';busy=false;return state()}
   await adapter.write(u,{version:1,status:'active',phone,consent:true,consentVersion:CONSENT_VERSION,consentAt:adapter.timestamp(),createdAt:old?.createdAt||adapter.timestamp(),updatedAt:adapter.timestamp(),service});
   if(!valid(token,u))return state();const saved=safe(await adapter.read(u));if(!valid(token,u))return state();if(!saved||saved.status!=='active'||saved.phone!==phone||saved.service!==service)throw Error('readback mismatch');
   record=saved;phase='active';notice='اتحفظ طلب متابعة في الجلسة دي. الرقم للتواصل فقط؛ ملكيته مش مؤكدة. ده مش حجز أو دخول لحساب سابق.';
  }catch(e){if(token===epoch){phase='error';notice=message(e)}}
  finally{if(token===epoch){busy=false;emit()}}return state()
 }
 async function withdraw(){
  if(!enabled||busy||!uid||adapter.currentUid()!==uid)return state();const token=++epoch,u=uid;phase='saving';notice='بنلغي الموافقة ونمسح الرقم…';busy=true;emit();
  try{const old=safe(await adapter.read(u));if(!valid(token,u))return state();if(!old||old.status!=='active')throw Error('no active contact');await adapter.write(u,{version:1,status:'withdrawn',phone:null,consent:false,consentVersion:CONSENT_VERSION,consentAt:null,createdAt:old.createdAt,updatedAt:adapter.timestamp(),service:'unspecified'});if(!valid(token,u))return state();const changed=safe(await adapter.read(u));if(!valid(token,u))return state();if(!changed||changed.status!=='withdrawn'||changed.phone!==null)throw Error('readback mismatch');record=changed;phase='withdrawn';notice='اتلغت الموافقة واتشال رقم الموبايل من الطلب.'}
  catch(e){if(token===epoch){phase='error';notice=message(e)}}finally{if(token===epoch){busy=false;emit()}}return state()
 }
 return Object.freeze({state,save,withdraw,readExisting,clear})
}
/* Official SDK adapter. A separate named app/session prevents modifying existing
 verified Google login or comments identity. Anonymous capability must already be
 allowed by production; no SMS, no billing, no phone as UID. */
export function guestLeadAdapter({M,A,F,config,expectedOrigin='https://safiralharamain.com'}){
 if(location.origin!==expectedOrigin)throw Error('origin');
 const app=M.initializeApp(config,'safir-guest-leads65'),auth=A.getAuth(app),db=F.initializeFirestore(app,{localCache:F.memoryLocalCache()});
 let ready=null;
 async function init(){if(!ready)ready=(async()=>{await A.setPersistence(auth,A.browserSessionPersistence);if(auth.authStateReady)await auth.authStateReady();if(auth.currentUser&&!auth.currentUser.isAnonymous)throw Error('unexpected non-guest identity')})();return ready}
 const currentUid=()=>auth.currentUser?.isAnonymous?auth.currentUser.uid:null;
 const check=u=>{if(!u||currentUid()!==u)throw Error('guest session mismatch')};
 return Object.freeze({currentUid,async available(){await init();const s=await F.getDocFromServer(F.doc(db,'guestContactCapture','config'));const d=s.exists()?s.data():null;return !!d&&Object.keys(d).length===1&&d.enabled===true},async existingUid(){await init();return currentUid()},async ensureAnonymous(){await init();if(auth.currentUser&&!auth.currentUser.isAnonymous)throw Error('not anonymous');const u=auth.currentUser||(await A.signInAnonymously(auth)).user;if(!u.isAnonymous||currentUid()!==u.uid)throw Error('guest mismatch');return u.uid},async read(u){check(u);const s=await F.getDocFromServer(F.doc(db,'guestContactLeads',u));check(u);return s.exists()?s.data():null},async write(u,d){check(u);await F.setDoc(F.doc(db,'guestContactLeads',u),d);check(u)},timestamp:()=>F.serverTimestamp()})
}
