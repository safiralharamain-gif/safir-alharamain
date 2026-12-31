/* Transfer exactly one explicitly chosen public offer. Account UID and epoch guard every operation. */
export function createChoiceHandoff({getSession,isPublic,apply,flush}){
 let action=null,target=null,epoch=0,busy=false,phase='idle';
 const valid=a=>a&&['favorite','compare'].includes(a.type)&&typeof a.ref==='string'&&/^[A-Za-z0-9_-]{1,120}$/.test(a.ref)&&isPublic(a.ref);
 const state=()=>({phase,busy,action:action?{type:action.type,ref:action.ref}:null,targetUid:target?.uid??null});
 const session=()=>{const x=getSession();return x&&typeof x.uid==='string'&&Number.isSafeInteger(x.serial)&&x.ready===true?{uid:x.uid,serial:x.serial}:null};
 const same=(a,b)=>!!(a&&b&&a.uid===b.uid&&a.serial===b.serial);
 const cancel=()=>{epoch++;action=target=null;busy=false;phase='idle';return state()};
 function start(a){if(!valid(a)||session())return state();cancel();action={type:a.type,ref:a.ref};phase='await-auth';return state()}
 function bind(){if(phase!=='await-auth'||!action)return state();const s=session();if(!s)return state();target=s;phase='confirm-account';return state()}
 function accountChanged(){const s=session();if(target&&!same(s,target))cancel();return state()}
 async function confirm(){if(!action||!target||busy||!['confirm-account','retry','compare-full'].includes(phase))return state();const s=session();if(!same(s,target)||!valid(action))return cancel();const a={...action},t=epoch;busy=true;try{const outcome=await apply(a,s);if(t!==epoch||!same(session(),s))return cancel();if(outcome==='full'){phase='compare-full'}else if(outcome!=='applied'&&outcome!=='already'){phase='retry'}else{const ok=await flush(s);if(t!==epoch||!same(session(),s))return cancel();phase=ok?'saved':'retry';if(ok){action=target=null}}}catch{if(t===epoch&&same(session(),s))phase='retry';else cancel()}finally{if(t===epoch)busy=false}return state()}
 return Object.freeze({state,start,bind,confirm,cancel,accountChanged})
}
