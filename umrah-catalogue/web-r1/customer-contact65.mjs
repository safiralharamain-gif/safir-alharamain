/* PRIVATE no-SMS candidate; no ownership verification or phone-based authentication.
 Stored only in the dedicated consented customerContacts doc. Never cache a phone. */
export function normalizeEgyptContact(value){
 const s=String(value??'').replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).trim().replace(/[\s()-]/g,'');
 return /^01[0125]\d{8}$/.test(s)?'+20'+s.slice(1):/^\+201[0125]\d{8}$/.test(s)?s:/^00201[0125]\d{8}$/.test(s)?'+'+s.slice(2):null;
}
const safeRecord=r=>r&&r.version===1&&['provided','skipped'].includes(r.status)&&typeof r.followUp==='boolean'&&(r.status==='provided'&&typeof r.phone==='string'&&/^\+201[0125]\d{8}$/.test(r.phone)||r.status==='skipped'&&r.phone===null&&r.followUp===false)?{version:1,status:r.status,phone:r.phone,followUp:r.followUp}:null;
const same=(x,y)=>!!x&&!!y&&x.uid===y.uid&&x.serial===y.serial;
const eq=(a,b)=>!!a&&!!b&&a.status===b.status&&a.phone===b.phone&&a.followUp===b.followUp;
export function createCustomerContact({session,read,write,onChange=()=>{}}){
 let owner=null,epoch=0,phase='idle',record=null,notice='',draft=null,busy=false;
 const get=()=>{const s=session();return s&&s.ready===true&&typeof s.uid==='string'&&Number.isSafeInteger(s.serial)?{uid:s.uid,serial:s.serial}:null};
 const state=()=>({phase,notice,busy,record:record?{...record}:null,draft:draft?{...draft}:null});
 const emit=()=>{const s=state();onChange(s);return s};
 const active=(ticket,expected=owner)=>epoch===ticket&&same(get(),expected)&&same(owner,expected);
 function clear(){epoch++;owner=null;phase='idle';record=draft=null;notice='';busy=false;return emit()}
 async function refresh(){
  const expected=get();if(!expected)return clear();
  epoch++;const ticket=epoch;owner=expected;phase='loading';record=draft=null;notice='';busy=true;emit();
  try{
   const raw=await read(expected);if(!active(ticket,expected))return state();
   if(raw===null){phase='offer';record=null;notice='';}
   else{const checked=safeRecord(raw);if(!checked){phase='error';notice='بيانات التواصل محتاجة مراجعة؛ مش هنغيرها تلقائيًا.'}else{record=checked;phase=checked.status==='provided'?'saved':'skipped';notice=''}}
  }catch{if(active(ticket,expected)){phase='error';notice='تعذر فتح بيانات التواصل. حاول تاني؛ مش هنطلب رقمك أو نخزنه مؤقتًا.'}}
  finally{if(active(ticket,expected)){busy=false;emit()}}
  return state()
 }
 function edit(){if(!same(get(),owner)||busy||!['saved','skipped','offer','edit','retry'].includes(phase))return state();draft={phone:record?.phone||'',followUp:record?.followUp===true};phase='edit';notice='';return emit()}
 function cancelEdit(){if(!same(get(),owner)||busy)return state();draft=null;phase=record?.status==='provided'?'saved':record?.status==='skipped'?'skipped':'offer';notice='';return emit()}
 async function commit(raw,followUp,skip=false){
  if(!same(get(),owner)||busy||!['offer','edit','saved','skipped','retry'].includes(phase))return state();
  const phone=skip?null:normalizeEgyptContact(raw);
  if(!skip&&!phone){draft={phone:String(raw??'').slice(0,32),followUp:followUp===true};phase='edit';notice='راجع رقم الموبايل المصري. الرقم هنا للتواصل فقط.';return emit()}
  const value={version:1,status:skip?'skipped':'provided',phone,followUp:skip?false:followUp===true},expected=owner,ticket=++epoch;
  busy=true;phase='saving';draft=null;notice='بنحفظ اختيارك…';emit();
  let wrote=false;
  try{
   await write(expected,value);wrote=true;if(!active(ticket,expected))return state();
   const raw=await read(expected);if(!active(ticket,expected))return state();const actual=safeRecord(raw);
   if(!actual)throw Error('readback missing');
   record=actual;phase=actual.status==='provided'?'saved':'skipped';
   notice=!eq(value,actual)?'البيانات اتغيرت من جلسة تانية؛ راجع الحالة الحالية.':skip?'اتشال الرقم، ومفيش موافقة تواصل محفوظة.':'اتحفظ رقم التواصل في حسابك. ملكية الرقم لم يتم التحقق منها.';
  }catch{if(active(ticket,expected)){if(wrote){record=null;phase='error';notice='طلب الحفظ تم، لكن لسه ما اتأكدناش من النتيجة. حدّث بيانات التواصل.'}else{draft=skip?null:{phone,followUp:value.followUp};phase='retry';notice='الحفظ لم يكتمل. حاول تاني؛ مفيش بيانات جديدة اتخزنت محليًا.'}}}
  finally{if(active(ticket,expected)){busy=false;emit()}}
  return state()
 }
 return Object.freeze({state,refresh,edit,cancelEdit,save:(n,c)=>commit(n,c),skip:()=>commit(null,false,true),remove:()=>commit(null,false,true),clear})
}
