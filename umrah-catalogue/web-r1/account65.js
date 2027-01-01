/* R65: first-party customer account, explicit Google sign-in, per-UID private
   choices. This script never invokes Google OAuth inside an embedded WebView.
   No analytics, message tracking, or raw searches are uploaded. */
(()=>{'use strict';
const D=document,ROOT='/umrah-catalogue/web-r1/',PORTAL='https://safir-accounts.web.app/?mode=customer';
const NATIVE=/SafirLiveApp\/|; wv\)|\bwv\b/i.test(navigator.userAgent||'');
const CFG={apiKey:'AIzaSyBhA1AZvCnpg8H79_Y1OtAbj3Yeb1XTeYc',authDomain:'safir-accounts.web.app',projectId:'safir-accounts',appId:'1:284116032105:web:fafdbc23628b02eac020f8'};
const SDK='https://www.gstatic.com/firebasejs/13.5.1/',FLAG='safir-account65-remember',PRE='safir-account65-v1:';
const cleanName=n=>{n=typeof n==='string'?n.normalize('NFC').trim().replace(/\s+/g,' '):'';return n.length<=32&&(!n||/^[\p{L}\p{M}][\p{L}\p{M} .’'-]*$/u.test(n))?n:''};
const ids=(v,n,companies=false)=>Array.isArray(v)?[...new Set(v.filter(x=>typeof x==='string'&&(companies?/^[\p{L}\p{N}\p{M} ._’'()-]{1,120}$/u:/^[A-Za-z0-9_-]{1,120}$/).test(x)))].slice(0,n):[];
const str=(x,n)=>typeof x==='string'?x.slice(0,n):'';
const pref=(p={})=>({province:str(p?.province,80),season:str(p?.season,40),partySize:Number.isInteger(p?.partySize)&&p.partySize>=1&&p.partySize<=20?p.partySize:1,room:str(p?.room,40)||'غير محدد',displayName:cleanName(p?.displayName),addressStyle:'neutral'});
const state=v=>({version:1,favorites:ids(v?.favorites,500),compare:ids(v?.compare,50),recent:ids(v?.recent,10),followedCompanies:ids(v?.followedCompanies,500,true),prefs:pref(v?.prefs)});
const FIELDS=['favorites','compare','recent','followedCompanies','prefs'];
const patch=v=>Object.fromEntries(FIELDS.filter(k=>Object.hasOwn(v||{},k)).map(k=>[k,state(v)[k]]));
const local={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);return true}catch{return false}},json(k){try{return JSON.parse(this.get(k)||'null')}catch{return null}}};
let initPromise=null,auth,db,A,F,provider,user=null,ref=null,current=null,pending={},inflight=new Map(),timer=null,serial=0,ready=false,loading=false,guestAction,btn,out,settings,portalLink,sessionMode205,sessionNote205,loginPane,guestUi=null,guestContactR224=null;
const el=(tag,cls,t)=>{const n=D.createElement(tag);if(cls)n.className=cls;if(t!==undefined)n.textContent=t;return n};
const session={get(){try{return sessionStorage.getItem(FLAG)}catch{return null}},set(v){try{v?sessionStorage.setItem(FLAG,v):sessionStorage.removeItem(FLAG)}catch{}}};
let persistLogin=local.get(FLAG)==='1'||!session.get();
const key=(u,s)=>PRE+u.uid+':'+s,validUser=u=>!!u&&u.emailVerified===true&&u.providerData?.some(x=>x.providerId==='google.com');
// Optional owner control: capability grant must be an exact, server-read minimal document.
// Never use public email/UID comparisons, private manifests, cache, or a URL flag as authorization.
// The dedicated rule and doc are staged separately; absent/denied/offline remains hidden.
const OWNER_INLINE_ENABLED81=true;
let ownerGranted81=false,ownerMode81=false,ownerToggle81=null,ownerScanQueued81=false,ownerProbe81=0;
let previewGrant148=false,previewToggle148=null,preview148=null,previewCheckAt148=0;
const ownerValidId81=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,120}$/.test(x);
function ownerSession81(){return OWNER_INLINE_ENABLED81&&!NATIVE&&ready&&!!user&&validUser(auth?.currentUser)&&auth.currentUser.uid===user.uid}
function ownerCurrentOffer81(id){return ownerValidId81(id)&&typeof activeBooking112==='function'&&!!activeBooking112(id)}
function ownerClearGear81(){D.querySelectorAll('[data-owner-gear81]').forEach(n=>n.remove())}
function ownerRevoke81(){ownerContactClearR224();ownerProbe81++;ownerGranted81=false;ownerMode81=false;ownerToggle81?.remove();ownerToggle81=null;ownerClearGear81();previewGrant148=false;previewCheckAt148=0;previewToggle148?.remove();previewToggle148=null;preview148?.dispose()}
function ownerGate81(){return ownerGranted81&&ownerSession81()&&navigator.onLine!==false}
async function ownerCheck81(){
 const check=++ownerProbe81,ticket=serial;
 if(!ownerSession81()||navigator.onLine===false){ownerRevoke81();return false}
 let cap=null;
 try{const snap=await F.getDocFromServer(F.doc(db,'controlCapabilities','owner'));const value=snap.exists()?snap.data():null;if(value&&snap.metadata?.fromCache===false&&Object.keys(value).length===1&&typeof value.enabled==='boolean')cap=value.enabled}catch(_){}
 if(check!==ownerProbe81||ticket!==serial||!ownerSession81())return false;
 if(cap===null){ownerRevoke81();return false}
 // Owner-only read of this exact capability is the visual PREVIEW gate; the separately
 // permissioned edit path still requires enabled===true. No write or private directory read.
 previewGrant148=true;previewCheckAt148=Date.now();
 ownerGranted81=cap===true;if(!ownerGranted81){ownerMode81=false;ownerToggle81?.remove();ownerToggle81=null;ownerClearGear81()}
 ownerScan81();return ownerGranted81
}
function ownerEditURL81(id){return ownerCurrentOffer81(id)?'https://safir-accounts.web.app/admin-directory/?edit='+encodeURIComponent(id):''}
async function ownerEdit81(id,button){
 if(!ownerGate81()||!ownerMode81||!ownerCurrentOffer81(id))return;
 const label=button.textContent;button.disabled=true;button.textContent='جاري التحقق…';
 try{if(!await ownerCheck81()||!ownerGate81()||!ownerMode81)return;const url=ownerEditURL81(id);if(url)location.assign(url)}
 finally{if(button.isConnected){button.disabled=false;button.textContent=label}}
}
function ownerGear81(target,id){
 if(!ownerCurrentOffer81(id)||target.querySelector('[data-owner-gear81]'))return;
 const button=el('button','minor accountOwnerGear81','⚙ تعديل البرنامج');button.type='button';button.dataset.ownerGear81='true';
 button.setAttribute('aria-label','تعديل البرنامج في لوحة الإدارة الآمنة');button.addEventListener('click',()=>ownerEdit81(id,button));target.append(button)
}
function ownerScan81(){
 ownerScanQueued81=false;previewScan148();ownerContactScanR224();if(!ownerGate81()){ownerClearGear81();return}
 const actions=D.querySelector('.personal63-top-actions');
 if(actions&&!ownerToggle81?.isConnected){ownerToggle81=el('button','account65-login','وضع الإدارة');ownerToggle81.type='button';ownerToggle81.setAttribute('aria-pressed','false');ownerToggle81.addEventListener('click',async()=>{
  if(!ownerGate81()){ownerRevoke81();return}if(ownerMode81){ownerMode81=false;ownerToggle81.setAttribute('aria-pressed','false');ownerToggle81.textContent='وضع الإدارة';ownerClearGear81();return}
  const toggle=ownerToggle81;toggle.disabled=true;try{if(!await ownerCheck81()||!ownerGate81()||toggle!==ownerToggle81)return;ownerMode81=true;toggle.setAttribute('aria-pressed','true');toggle.textContent='إنهاء وضع الإدارة';ownerScan81()}finally{if(toggle.isConnected)toggle.disabled=false}
 });actions.append(ownerToggle81)}
 if(!ownerMode81){ownerClearGear81();return}
 const page=D.getElementById('page');if(!page)return;
 if(typeof active==='string'&&active==='details'&&typeof detail==='string')ownerGear81(page.querySelector('.top')||page,detail);
 for(const card of page.querySelectorAll('.shopTrip110,.sharedCatalogCard79')){
  let id='';for(const control of card.querySelectorAll('button[onclick]')){const m=/^go\((['"])details\1,(['"])([A-Za-z0-9_-]{1,120})\2\)$/.exec(control.getAttribute('onclick')||'');if(m){id=m[3];break}}
  if(id)ownerGear81(card,id)
 }
}
// Visual preview only. No data(), render(), storage, account state or supplier data writes.
// The published capability document is still fetched from the server using the existing owner session.
// Its false value authorizes only showing this local preview; the old edit gate remains true-only.
function previewGate148(){return previewGrant148&&ownerSession81()&&!D.hidden&&navigator.onLine!==false&&Date.now()-previewCheckAt148<=30000&&window.SafirControl81?.fresh()===true}
async function previewVerify148(){const expected=ownerProbe81+1,start=Date.now();await ownerCheck81();return ownerProbe81===expected&&previewCheckAt148>=start&&previewGate148()}
function previewScan148(){
 if(preview148){preview148.refresh();return}
 if(!previewGrant148||!ownerSession81()||D.hidden||navigator.onLine===false){previewToggle148?.remove();previewToggle148=null;return}
 const actions=D.querySelector('.account65-options');if(!actions||previewToggle148?.isConnected)return;
 previewToggle148=el('button','account65-login','معاينة التحكم بالموقع');previewToggle148.type='button';previewToggle148.setAttribute('aria-label','معاينة التحكم بالموقع، لا نشر');
 const launch=previewToggle148;launch.addEventListener('click',async()=>{launch.disabled=true;try{if(!await previewVerify148()||launch!==previewToggle148||preview148)return;openVisual148()}finally{if(launch.isConnected)launch.disabled=false}});
 actions.append(launch)
}
function openVisual148(){
 if(!previewGate148()||preview148)return;
 const view=D.body.dataset.view,id=view==='details'&&typeof detail==='string'&&ownerValidId81(detail)?detail:null;
 const baseline=window.SafirControl81.getFeed();const initial=id&&typeof data==='function'?data().find(o=>o.id===id):null;
 let alive=true,order=null,original=null,homeInfo=null,baseTitle=initial?.title||'',draftTitle=null,titleEl=null,applying=false,renewing=false;
 let advisorLabel=null,advisorButton=null,baseAdvisorLabel='',advisorPrefix='مستشار العمرة · ',baseAdvisorSuffix='',draftAdvisorLabel=null,advisorInput=null;
 const priorInert=new Map(),keys={companies:['.logoBandR4','شركات السياحة'],shelves:['#homeShelf73','أقسام العروض والفنادق'],tools:['.webToolPair34','أدوات الاختيار'],account:['.account60Banner','حسابات سفير']};
 const box=el('aside','',undefined);box.id='visualDraft148';box.setAttribute('aria-label','معاينة التحكم بالموقع، لا نشر');
 Object.assign(box.style,{position:'fixed',insetInline:'12px',bottom:'8px',zIndex:'99999',background:'#fffaf0',color:'#22272b',border:'2px solid #896326',borderRadius:'12px',padding:'8px',boxShadow:'0 2px 12px #0002',maxHeight:'48vh',overflow:'auto',font:'inherit',direction:'rtl'});
 const status=el('p','','معاينة محلية للمالك فقط • أي تغيير هنا مؤقت، ولا يوجد حفظ أو نشر');status.setAttribute('role','status');box.append(status);
 const note=el('p','','');note.setAttribute('aria-live','polite');
 const valid=()=>alive&&previewGate148()&&window.SafirControl81.getFeed()===baseline&&D.body.dataset.view===view&&(!id||detail===id);
 function lock(){for(const n of [...D.body.children]){if(n===box||n.matches('script,style,link,meta'))continue;if(!priorInert.has(n))priorInert.set(n,n.inert);n.inert=true}}
 function unlock(){for(const [n,v] of priorInert){if(n.isConnected)n.inert=v}priorInert.clear()}
 function block(e){if(!box.contains(e.target)){e.preventDefault();e.stopImmediatePropagation()}}
 function identify(){const parent=D.querySelector('#homeSecondary73');if(!parent)return null;const nodes=Object.fromEntries(Object.entries(keys).map(([k,[sel]])=>[k,parent.querySelector(':scope > '+sel)]));if(Object.values(nodes).some(n=>!n))return null;const actual=[...parent.children].map(n=>Object.keys(nodes).find(k=>nodes[k]===n)).filter(Boolean);return actual.length===Object.keys(keys).length?{parent,nodes,actual}:null}
 function reorder(info,target){if(!info||!target||target.length!==info.actual.length||new Set(target).size!==target.length||!target.every(k=>info.actual.includes(k)))return false;if(target.every((k,i)=>k===info.actual[i]))return true;const placeholders=info.actual.map(k=>{const marker=D.createComment('visual section position');info.nodes[k].before(marker);return marker});for(let i=0;i<target.length;i++)placeholders[i].replaceWith(info.nodes[target[i]]);return true}
 function sameHome(h){return !!h&&!!homeInfo&&h.parent===homeInfo.parent&&Object.keys(keys).every(k=>h.nodes[k]===homeInfo.nodes[k])}
 function restore(){const h=identify();if(view==='home'&&original&&sameHome(h))reorder(h,original);if(view==='details'&&titleEl?.isConnected&&draftTitle!==null&&titleEl.textContent===draftTitle)titleEl.textContent=baseTitle;if(advisorLabel?.isConnected&&advisorLabel.parentElement===advisorButton&&draftAdvisorLabel!==null&&advisorLabel.textContent===draftAdvisorLabel)advisorLabel.textContent=baseAdvisorLabel}
 function dispose(){if(!alive)return;alive=false;clearInterval(timer);restore();for(const type of ['click','submit','change','input','keydown','auxclick','contextmenu','dragstart'])D.removeEventListener(type,block,true);unlock();box.remove();if(preview148===controller)preview148=null;previewToggle148?.focus({preventScroll:true})}
 function button(t,fn){const b=el('button','minor',t);b.type='button';b.style.margin='3px';b.onclick=async()=>{if(!valid()){dispose();return}b.disabled=true;try{if(await previewVerify148()&&valid())fn();else dispose()}finally{if(b.isConnected)b.disabled=false}};return b}
 const close=el('button','minor','إنهاء المعاينة');close.type='button';close.onclick=dispose;box.append(close);
 const reset=button('تراجع عن التعديلات',()=>{restore();draftTitle=null;draftAdvisorLabel=null;order=original?.slice()||null;if(titleInput)titleInput.value=baseTitle;if(advisorInput)advisorInput.value=baseAdvisorSuffix;if(section)drawOptions(section.value);note.textContent='تم الرجوع للعرض الأصلي.'});box.append(reset);
 let section=null,titleInput=null;
 function drawOptions(selected){if(!section||!order)return;section.replaceChildren(...order.map(k=>{const op=el('option','',keys[k][1]);op.value=k;return op}));section.value=selected||order[0]}
 if(view==='home'){homeInfo=identify();if(homeInfo){original=homeInfo.actual.slice();order=original.slice();section=el('select','');section.setAttribute('aria-label','اختر قسمًا لترتيبه في المعاينة');drawOptions();const focusSection=()=>{const h=identify();if(!sameHome(h)){dispose();return}h.nodes[section.value]?.scrollIntoView({block:'center',behavior:'auto'})};const move=d=>{const h=identify();if(!sameHome(h)){dispose();return}const i=order.indexOf(section.value),j=i+d;if(i<0||j<0||j>=order.length)return;[order[i],order[j]]=[order[j],order[i]];if(!reorder(h,order)){dispose();return}drawOptions(order[j]);note.textContent='الترتيب تغيّر في المعاينة فقط.';focusSection()};box.append(section,button('تحريك لأعلى',()=>move(-1)),button('تحريك لأسفل',()=>move(1)),button('اعرض القسم في المعاينة',focusSection),el('small','','شريط خدمات سفير العلوي ثابت في مكانه. المعاينة ترتب الأقسام الأربعة تحت البرامج فقط.'))}}
 if(view==='home'&&homeInfo){const b=homeInfo.nodes.tools.querySelector(':scope > button.advEntry117:not(.marketEntry117)');const h=b?.querySelector(':scope > b');if(h&&h.childElementCount===0&&h.textContent==='مستشار العمرة · خلينا نساعدك'){advisorButton=b;advisorLabel=h;baseAdvisorLabel=h.textContent;baseAdvisorSuffix=baseAdvisorLabel.slice(advisorPrefix.length);advisorInput=el('input','');advisorInput.maxLength=80;advisorInput.value=baseAdvisorSuffix;advisorInput.setAttribute('aria-label','نص زر مستشار العمرة بعد العنوان الثابت');box.append(el('label','','نص زر مستشار العمرة بعد العنوان الثابت'),advisorInput,button('عاين نص الزر',()=>{const value=advisorInput.value.trim();if(!value||value.length>80)return;if(!advisorLabel.isConnected||advisorLabel.parentElement!==advisorButton||!sameHome(identify())){dispose();return}draftAdvisorLabel=advisorPrefix+value;advisorLabel.textContent=draftAdvisorLabel;note.textContent='عنوان الزر تغيّر في المعاينة فقط؛ لم يُحفظ أو يُنشر.';advisorButton.scrollIntoView({block:'center',behavior:'auto'})}))}} if(view==='details'&&initial&&typeof baseTitle==='string'){titleEl=D.querySelector('#page .top h2');if(titleEl&&titleEl.textContent===baseTitle){titleInput=el('input','');titleInput.maxLength=160;titleInput.value=baseTitle;titleInput.setAttribute('aria-label','اسم البرنامج في المعاينة');box.append(el('label','','اسم البرنامج في المعاينة'),titleInput,button('معاينة اسم الرحلة',()=>{const v=titleInput.value.trim();if(!v||v.length>160)return;draftTitle=v;titleEl.textContent=v;note.textContent='اسم الرحلة تغيّر محليًا للمعاينة فقط.'}));}}
 if((view==='home'&&!homeInfo)||(view==='details'&&!titleInput)||!['home','details'].includes(view))note.textContent='افتح الرئيسية أو تفاصيل رحلة ثم اضغط المعاينة لتجربة التحريك أو تعديل الاسم.';
 box.append(note);D.body.append(box);lock();for(const type of ['click','submit','change','input','keydown','auxclick','contextmenu','dragstart'])D.addEventListener(type,block,true);
 function refresh(){if(applying||!alive)return;if(!valid()){dispose();return}applying=true;try{lock();if(view==='home'&&homeInfo){const next=identify();if(!sameHome(next)){dispose();return}reorder(next,order);if(advisorLabel&&(!advisorLabel.isConnected||advisorLabel.parentElement!==advisorButton||!next.nodes.tools.contains(advisorButton))){dispose();return}}if(view==='details'&&titleInput){const next=D.querySelector('#page .top h2');if(!next||next!==titleEl){dispose();return}if(draftTitle!==null&&titleEl.textContent===baseTitle)titleEl.textContent=draftTitle}}finally{applying=false}}
 const controller={refresh,dispose};preview148=controller;
 const timer=setInterval(async()=>{if(!valid()){dispose();return}if(renewing)return;renewing=true;try{if(!await previewVerify148()||!valid())dispose()}catch(_){dispose()}finally{renewing=false}},15000);
 close.focus({preventScroll:true})
}

/* PRIVATE owner queue gate off; requires reviewed contact rules and explicit owner approval. */
const OWNER_CONTACT_QUEUE_R224_ENABLED=false;
let ownerContactButtonR224=null,ownerContactHostR224=null,ownerContactDisposeR224=null;
function ownerContactClearR224(){ownerContactDisposeR224?.();ownerContactDisposeR224=null;ownerContactHostR224?.remove();ownerContactHostR224=null;ownerContactButtonR224?.remove();ownerContactButtonR224=null}
function ownerContactScanR224(){
 if(!OWNER_CONTACT_QUEUE_R224_ENABLED||!previewGrant148||!ownerSession81()){ownerContactClearR224();return}
 const actions=D.querySelector('.personal63-top-actions');if(!actions||ownerContactButtonR224?.isConnected)return;
 const b=el('button','account65-login','طلبات متابعة الزوار');b.type='button';ownerContactButtonR224=b;
 b.onclick=async()=>{if(!ownerSession81())return;const u=user?.uid,ticket=serial;b.disabled=true;try{
  await ownerCheck81();if(ticket!==serial||user?.uid!==u||!previewGrant148||!ownerSession81()||b!==ownerContactButtonR224)return;
  const m=await import('./owner-guest-lead-queue65.mjs');if(ticket!==serial||user?.uid!==u||!previewGrant148||!ownerSession81())return;
  ownerContactDisposeR224?.();ownerContactHostR224?.remove();ownerContactHostR224=el('section','account65-options');actions.closest('.personal63')?.append(ownerContactHostR224);const queueRoot=el('div');ownerContactHostR224.append(queueRoot);let assignmentControl=null,onAssignLead=null;
  const ownerGate=()=>ticket===serial&&user?.uid===u&&previewGrant148&&ownerSession81();
  if(CONTACT_ASSIGNMENT_R225_ENABLED){const ui=await import('./assigned-contact-ui.mjs');if(!ownerGate())return;const assignmentRoot=el('div');ownerContactHostR224.append(assignmentRoot);assignmentControl=ui.createOwnerAssignmentControl({root:assignmentRoot,enabled:CONTACT_ASSIGNMENT_R225_ENABLED,auth,db,F,ownerGate});if(assignmentControl)onAssignLead=({source,leadUid})=>assignmentControl.open({source,leadUid})}
  const disposeQueue=m.mountOwnerGuestLeadQueue(queueRoot,{auth,db,F,...(onAssignLead?{onAssignLead}:{})});ownerContactDisposeR224=()=>{disposeQueue();assignmentControl?.destroy()}
 }catch{status('تعذر فتح طلبات المتابعة للحساب الحالي.')}finally{if(b.isConnected)b.disabled=false}};
 actions.append(b)
}



/* PRIVATE separate assignment and employee entry gates. False means no role read or UI. */
const CONTACT_ASSIGNMENT_R225_ENABLED=false;
const EMPLOYEE_CONTACT_R225_ENABLED=true;
let staffContactButtonR225=null,staffContactHostR225=null,staffContactViewR225=null,staffContactTicketR225=0,staffContactAllowedR225=false;
function staffContactClearR225(){staffContactTicketR225++;staffContactAllowedR225=false;staffContactViewR225?.clear();staffContactViewR225=null;staffContactHostR225?.remove();staffContactHostR225=null;staffContactButtonR225?.remove();staffContactButtonR225=null}
const staffContactCurrentR225=(uid,s)=>EMPLOYEE_CONTACT_R225_ENABLED&&staffContactAllowedR225&&ready&&user?.uid===uid&&serial===s&&currentAccount65(user,s)&&navigator.onLine!==false;
async function staffContactProbeR225(){
 if(!EMPLOYEE_CONTACT_R225_ENABLED||NATIVE||!ready||!currentAccount65()||navigator.onLine===false)return;const uid=user.uid,s=serial,t=++staffContactTicketR225;
 try{const snap=await F.getDocFromServer(F.doc(db,'contactFollowupStaff',uid));if(t!==staffContactTicketR225||serial!==s||user?.uid!==uid||!currentAccount65())return;
  const role=snap.exists()?snap.data():null;if(!role||snap.metadata?.fromCache!==false||role.version!==1||role.scope!=='assigned_contact_followup'||role.active!==true){staffContactClearR225();return}
  staffContactAllowedR225=true;const actions=D.querySelector('.personal63-top-actions');if(!actions||staffContactButtonR225?.isConnected)return;
  const b=el('button','account65-login','استفساراتي المعيّنة');b.type='button';staffContactButtonR225=b;
  b.onclick=async()=>{if(!staffContactCurrentR225(uid,s))return;b.disabled=true;try{const check=await F.getDocFromServer(F.doc(db,'contactFollowupStaff',uid));if(!staffContactCurrentR225(uid,s)||!check.exists()||check.metadata?.fromCache!==false||check.data().active!==true||check.data().scope!=='assigned_contact_followup'){staffContactClearR225();return}
   const mod=await import('./assigned-contact-ui.mjs');if(!staffContactCurrentR225(uid,s))return;staffContactViewR225?.clear();staffContactHostR225?.remove();staffContactHostR225=el('section','account65-options');actions.closest('.personal63')?.append(staffContactHostR225);const view=await mod.mountEmployeeAssignmentInbox({root:staffContactHostR225,enabled:EMPLOYEE_CONTACT_R225_ENABLED,auth,db,F,staffGate:()=>staffContactCurrentR225(uid,s)});
   if(!staffContactCurrentR225(uid,s)){view?.clear();return}staffContactViewR225=view
  }catch{staffContactClearR225();status('تعذر فتح التعيينات المصرح بها.')}finally{if(b.isConnected)b.disabled=false}};
  actions.append(b)
 }catch{if(t===staffContactTicketR225&&serial===s&&user?.uid===uid)staffContactClearR225()}
}

function ownerQueue81(){if(!ownerScanQueued81){ownerScanQueued81=true;requestAnimationFrame(ownerScan81)}}
function status(t){if(out&&out.textContent!==t)out.textContent=t}
// R206: expose only the existing local account entry state, never credentials.
window.SafirEntryState206=()=>NATIVE?'native':validUser(auth?.currentUser)||ready?'account':loading||!btn&&(local.get(FLAG)==='1'||session.get()==='1')?'pending':'guest';
window.SafirAccountFirstName231=()=>ready&&currentAccount65()?cleanName(String(auth.currentUser.displayName||'').trim().split(/\s+/)[0]):'';
/* R222 candidate: transfer one explicit saved guest choice into verified Google account only. */
let transferBoxR222=null,transferR222=null,lastChoiceR222=null,privateModuleR222=null;
const privateLoadR222=()=>privateModuleR222||(privateModuleR222=import('./account-choice-handoff65.mjs?site=release223').catch(e=>{privateModuleR222=null;throw e}));
const verifiedSessionR222=()=>ready&&currentAccount65()?{uid:user.uid,serial,ready:true}:null;
const exactPublicR222=id=>ownerValidId81(id)&&typeof data==='function'&&data().some(o=>o.id===id&&publicEligibleOffer105(o)&&!isHidden102(o));
function transferCurrentR222(s){return !!s&&ready&&s.serial===serial&&user?.uid===s.uid&&currentAccount65(user,s.serial)}
async function initTransferR222(){
 if(transferR222)return transferR222;const m=await privateLoadR222();
 if(transferR222)return transferR222;
 transferR222=m.createChoiceHandoff({
  getSession:verifiedSessionR222,isPublic:exactPublicR222,
  apply:async(a,s)=>{if(!transferCurrentR222(s)||!current||!exactPublicR222(a.ref))return 'invalid';
   const k=a.type==='favorite'?'favorites':'compare';const rows=current[k];if(rows.includes(a.ref))return 'already';
   if(rows.length>=(k==='compare'?4:500))return 'full';
   setField(k,[...rows,a.ref]);if(!transferCurrentR222(s))return 'invalid';display(current);return 'applied'},
  flush:s=>transferCurrentR222(s)?flush():Promise.resolve(false)
 });return transferR222
}
function transferPaintR222(){
 if(!transferBoxR222)return;const h=transferR222?.state(),box=transferBoxR222;box.replaceChildren();box.hidden=true;
 const b=(label,work)=>{const n=el('button','account65-out',label);n.type='button';n.onclick=work;box.append(n);return n};
 const info=t=>box.append(el('p','account65-status',t));
 if(h?.phase==='saved'){box.hidden=false;info('اتحفظ الاختيار في حسابك.');b('إغلاق',()=>{transferR222.cancel();lastChoiceR222=null;transferPaintR222()});return}
 if(h?.phase==='await-auth'){box.hidden=false;info('بعد دخول Google هنتأكد معاك من الحساب والاختيار قبل الحفظ، مش هننقل أي حاجة تلقائي.');b('إلغاء النقل',()=>{transferR222.cancel();lastChoiceR222=null;transferPaintR222()});return}
 if(h&&['confirm-account','retry','compare-full'].includes(h.phase)){
  box.hidden=false;const o=data().find(x=>x.id===h.action?.ref),name=cleanName(user?.displayName)||'الحساب الحالي';
  info((h.phase==='retry'?'المزامنة لسه ما تمتّش. تقدر تحاول تاني. ':h.phase==='compare-full'?'المقارنة أو المفضلة وصلت للحد. شيل اختيار بنفسك من حسابك الأول. ':'')+'الحساب: '+name+' · '+(o?.title||'البرنامج المحدد')+'.');
  b(h.phase==='retry'||h.phase==='compare-full'?'أعد محاولة الحفظ':'احفظ الاختيار في الحساب ده',async()=>{await transferR222.confirm();transferPaintR222()});
  b('إلغاء وعدم نقل الاختيار',()=>{transferR222.cancel();lastChoiceR222=null;transferPaintR222()});return
 }
 if(!ready&&!loading&&lastChoiceR222&&exactPublicR222(lastChoiceR222.ref)){
  box.hidden=false;info('اختيارك محفوظ كزائر على الجهاز. تقدر تحفظ البرنامج نفسه في حسابك بعد تسجيل الدخول.');
  b('احفظ الاختيار في حسابي',async()=>{const a=lastChoiceR222;if(!a||ready||loading)return;try{const t=await initTransferR222();if(ready||!lastChoiceR222||lastChoiceR222.ref!==a.ref||lastChoiceR222.type!==a.type)return;t.start(a);transferPaintR222();await login()}catch{status('تعذر تجهيز نقل الاختيار؛ يفضل محفوظ على الجهاز.') }});
 }
}
window.SafirAccountChoicePromptR222=(id,heart,added)=>{
 if(NATIVE||ready||!ownerValidId81(id))return;
 const type=heart?'favorite':'compare';
 if(!added){if(lastChoiceR222?.ref===id&&lastChoiceR222.type===type){lastChoiceR222=null;transferR222?.cancel()}transferPaintR222();return}
 if(!exactPublicR222(id))return;lastChoiceR222={type,ref:id};transferPaintR222()
};

/* PRIVATE candidate. Enable only after separately approved customerContacts rule deployment+verification.
   No SMS, phone-based auth, role changes, or unsupported controls when off. */
const CUSTOMER_CONTACT_R224_ENABLED=true;
let contactPaneR224=null,contactControllerR224=null,contactImportR224=null,contactGenerationR224=0;
const contactSessionR224=()=>ready&&currentAccount65()?{uid:user.uid,serial,ready:true}:null;
const contactCurrentR224=s=>!!s&&ready&&s.serial===serial&&user?.uid===s.uid&&currentAccount65(user,s.serial);
function contactPaintR224(s){
 const pane=contactPaneR224;if(!pane)return;pane.replaceChildren();pane.hidden=s.phase==='idle'||!!settings?.hidden;
 if(s.phase==='idle')return;
 const label=(t)=>pane.append(el('p','account65-status',t));
 const button=(text,fn)=>{const b=el('button','account65-out',text);b.type='button';b.disabled=s.busy;b.onclick=fn;pane.append(b);return b};
 pane.append(el('h3','','رقم الموبايل (اختياري)'));
 if(s.notice){const status=el('p','account65-status',s.notice);status.setAttribute('role','status');pane.append(status)}
 if(s.phase==='loading'||s.phase==='saving'){if(!s.notice)label('بنراجع بيانات التواصل…');return}
 if(s.phase==='error'){button('راجع بيانات التواصل',()=>contactControllerR224?.refresh());return}
 if(s.phase==='saved'){
  const n=s.record?.phone||'';const masked=n.slice(0,5)+'••••'+n.slice(-4);
  label('رقمك: '+masked+' (للتواصل فقط، غير متحقق منه).');
  label(s.record?.followUp?'التواصل بخصوص طلباتك فقط.':'محفوظ في حسابك فقط.');
  button('عدّل الرقم',()=>contactControllerR224?.edit());button('امسح الرقم',()=>contactControllerR224?.remove());return;
 }
 if(s.phase==='skipped'){label('مفيش رقم تواصل مضاف. تقدر تكمّل بحسابك عادي.');button('إضافة رقم تواصل (اختياري)',()=>contactControllerR224?.edit());return}
 if(['offer','edit','retry'].includes(s.phase)){
  label('لو حابب نتواصل معاك بخصوص طلباتك، سيب رقمك هنا. مش لازم، ومفيش كود تحقق.');
  const l=el('label','','رقم موبايل مصري (اختياري)');l.htmlFor='contactMobileR224';const phone=el('input');phone.type='tel';phone.id='contactMobileR224';phone.inputMode='tel';phone.maxLength=32;phone.autocomplete='tel';phone.dir='ltr';phone.placeholder='01xxxxxxxxx';phone.value=s.draft?.phone||'';pane.append(l,phone);
  button('احفظ الرقم للتواصل معايا بخصوص طلباتي',()=>contactControllerR224?.save(phone.value,true));
  button('احفظ الرقم في حسابي فقط',()=>contactControllerR224?.save(phone.value,false));
  if(s.record?.status==='provided')button('إلغاء التعديل',()=>contactControllerR224?.cancelEdit());
  else button('كمّل من غير رقم',()=>contactControllerR224?.skip());return;
 }
}
function contactClearR224(){contactGenerationR224++;contactControllerR224?.clear();contactControllerR224=null;if(contactPaneR224){contactPaneR224.replaceChildren();contactPaneR224.hidden=true}}
async function contactStartR224(){
 if(!CUSTOMER_CONTACT_R224_ENABLED||NATIVE||!contactPaneR224)return;
 const session=contactSessionR224();if(!session){contactClearR224();return}
 const generation=++contactGenerationR224;
 try{
  if(!contactImportR224)contactImportR224=import('./customer-contact65.mjs').catch(e=>{contactImportR224=null;throw e});
  const api=await contactImportR224;if(generation!==contactGenerationR224||!contactCurrentR224(session))return;
  contactControllerR224?.clear();
  const controller=api.createCustomerContact({
    session:contactSessionR224,
    read:async s=>{if(!contactCurrentR224(s))throw Error('session changed');const snap=await F.getDocFromServer(F.doc(db,'customerContacts',s.uid));if(!contactCurrentR224(s))throw Error('session changed');return snap.exists()?snap.data():null},
    write:async(s,v)=>{if(!contactCurrentR224(s))throw Error('session changed');await F.setDoc(F.doc(db,'customerContacts',s.uid),{...v,updatedAt:F.serverTimestamp()});if(!contactCurrentR224(s))throw Error('session changed')},
    onChange:s=>{if(generation===contactGenerationR224&&contactCurrentR224(session))contactPaintR224(s)}
  });contactControllerR224=controller;await controller.refresh();
 }catch{if(generation===contactGenerationR224&&contactCurrentR224(session)){contactPaneR224.replaceChildren();contactPaneR224.hidden=false;const p=el('p','account65-status','تعذر مراجعة بيانات التواصل. حاول تاني.');const b=el('button','account65-out','حاول تاني');b.type='button';b.onclick=contactStartR224;contactPaneR224.append(p,b)}}
}


function buttons(){
 if(!btn)return;
 const identity=settings?.querySelector('.accountIdentity231');if(identity){const u=validUser(auth?.currentUser)&&ready?auth.currentUser:null;identity.textContent=u&&typeof u.email==='string'?u.email:'';identity.hidden=!identity.textContent;}
 if(guestContactR224)guestContactR224.hidden=ready;
 transferPaintR222();
 window.dispatchEvent(new Event('safir-entry-state206'));
 btn.disabled=loading;btn.textContent=ready?'حسابي':loading?'بنجهّز دخولك…':'ادخل بحساب Google';if(ready&&portalLink)portalLink.hidden=true;
 if(settings&&!ready)settings.hidden=true;
 if(loginPane)loginPane.hidden=ready;if(sessionMode205){sessionMode205.disabled=loading;sessionMode205.textContent=persistLogin?'جهاز مشترك؟ احفظ الدخول للجلسة دي بس':'خلّي دخولي محفوظ على الجهاز'}if(sessionNote205)sessionNote205.textContent=persistLogin?'دخولك يفضل محفوظ على الجهاز لحد ما تسجّل خروج، طالما الجلسة صالحة.':'دخولك محفوظ في الجلسة دي بس. لو قفلتها هتحتاج تسجّل دخول تاني.';if(ready){btn.setAttribute('aria-expanded',String(!settings.hidden))}else btn.removeAttribute('aria-expanded')
}
// A verified UID and epoch own every active choice/cache operation.
function currentAccount65(u=user,ticket=serial){return ticket===serial&&!!u&&user?.uid===u.uid&&validUser(auth?.currentUser)&&auth.currentUser.uid===u.uid}
function persist(){if(!currentAccount65()||!current)return;local.set(key(user,'cache'),JSON.stringify(current));local.set(key(user,'queue'),Object.keys(pending).length?JSON.stringify(pending):null)}
function display(s,cb){
 if(!currentAccount65())return;const u=user,ticket=serial;
 window.safirAccountStore65.enter({fav:s.favorites,liveCart:s.compare,pair:s.compare,r27RecentPublicOfferIds:s.recent,companyFav09:s.followedCompanies});if(user&&auth?.currentUser?.uid===user.uid)window.SafirFavorites128?.account(user.uid);
 fav=s.favorites.slice();pair=s.compare.slice();companyFavorites=s.followedCompanies.slice();
 if(!guestUi)guestUi={room,persons,chip,payment154};
 if(['رباعي','ثلاثي','ثنائي'].includes(s.prefs.room))room=rooms.indexOf(s.prefs.room);
 if(s.prefs.partySize>0)persons=s.prefs.partySize;
 window.safirPersonal65?.enter({name:s.prefs.displayName,style:'neutral'},x=>{if(currentAccount65(u,ticket)&&current)setField('prefs',{...current.prefs,displayName:x.name,addressStyle:'neutral'})});
 window.safirAccountLocation65?.enter(s.prefs.province,g=>{if(currentAccount65(u,ticket)&&current)setField('prefs',{...current.prefs,province:g})});
 const y=scrollY;try{render();scrollTo(0,y)}catch{}if(cb)cb();
}
function guest(){
 if(!window.safirAccountStore65.active())return;
 // Fail closed even if a guest render or optional personalization component throws:
 // the old account's scoped variables/DOM must never stay active for a new UID.
 window.safirAccountStore65.leave();fav=[];pair=[];companyFavorites=[];
 let failed=false;try{window.SafirFavorites128?.resetGuest();fav=read('fav',[]);pair=getCart();companyFavorites=read('companyFav09',[])}catch{failed=true}
 if(guestUi){const prior=guestUi;guestUi=null;room=prior.room;persons=prior.persons;try{setSeasonPayment154(prior.chip,prior.payment154)}catch{failed=true}}
 try{window.safirPersonal65?.leave()}catch{failed=true;for(const el of D.querySelectorAll('.personal63-title,.personal63-context'))el.textContent='أهلًا بيك في سفير'}
 try{window.safirAccountLocation65?.leave()}catch{failed=true}
 try{render()}catch{failed=true}
 if(failed){const page=D.getElementById('page');if(page)page.replaceChildren(el('p','sub','تعذر عرض الاختيارات دلوقتي؛ جرّب تحديث الصفحة.'))}
}
function setField(k,v){
 if(!ready||!currentAccount65()||!current||!FIELDS.includes(k))return;
 const next=state({...current,[k]:v})[k];if(JSON.stringify(next)===JSON.stringify(current[k]))return;
 current[k]=next;pending[k]=next;persist();status('اختياراتك محفوظة على جهازك، بنزامنها مع حسابك…');
 clearTimeout(timer);timer=setTimeout(()=>flush().catch(()=>{}),350);
}
async function flush(){
 if(!ready||!currentAccount65()||!ref)return false;
 clearTimeout(timer);timer=null;
 const stamp=serial,u=user,r=ref;
 const previous=inflight.get(u.uid);if(previous){if(previous.stamp===stamp)return previous.promise;await previous.promise;if(!currentAccount65(u,stamp))return false;return flush()}
 if(!Object.keys(pending).length)return true;
 const sent={...pending},job={stamp,uid:u.uid,promise:null};persist();
 inflight.set(u.uid,job);
 job.promise=(async()=>{try{
  if(!currentAccount65(u,stamp))return false;
  await F.setDoc(r,{...sent,updatedAt:F.serverTimestamp()},{merge:true});
  if(!currentAccount65(u,stamp))return false;
  for(const k of Object.keys(sent))if(JSON.stringify(pending[k])===JSON.stringify(sent[k]))delete pending[k];persist();status(Object.keys(pending).length?'بنحفظ اختياراتك…':'اختياراتك محفوظة في حسابك ✓');return true
 }catch(e){if(currentAccount65(u,stamp)){persist();status('اختياراتك محفوظة مؤقتًا على الجهاز؛ المزامنة لسه ما تمتّش.')}return false}
 finally{if(inflight.get(u.uid)===job)inflight.delete(u.uid);if(currentAccount65(u,stamp)&&Object.keys(pending).length&&navigator.onLine&&JSON.stringify(pending)!==JSON.stringify(sent))timer=setTimeout(()=>flush().catch(()=>{}),600)}})();
 return job.promise;
}
async function accept(u){
 // Ignore callbacks that are already stale relative to Firebase's current identity.
 const actual=auth?.currentUser;
 if(!!validUser(u)!==!!validUser(actual)||validUser(u)&&u.uid!==actual.uid)return;
 const same=validUser(u)&&user?.uid===u.uid,prior=same?current:null;
 const ticket=++serial;contactClearR224();staffContactClearR225();clearTimeout(timer);timer=null;ownerRevoke81();loading=true;ready=false;
 // Detach the previous account synchronously, before any server read. Keep its device
 // queue/cache unchanged; guest() uses the existing scope restoration and invalidates
 // the richer favorite snapshots. New UID never reads or displays the previous UID.
 if(!same){if(user||transferR222?.state().targetUid){transferR222?.cancel();lastChoiceR222=null;}guest();user=null;ref=null;current=null;pending={};status('');}
 buttons();if(!validUser(u)){loading=false;local.set(FLAG,null);session.set(null);buttons();return}
 user=u;ref=F.doc(db,'customerState',u.uid);const target=ref;
 let next,online=true;
 try{const snap=await F.getDocFromServer(target);if(!currentAccount65(u,ticket))return;
  if(snap.exists())next=state(snap.data());
  else{const first=cleanName(String(u.displayName||'').trim().split(/\s+/)[0]);next=state({prefs:{displayName:first}});if(!currentAccount65(u,ticket))return;await F.setDoc(target,{...next,updatedAt:F.serverTimestamp()});}
 }catch(err){online=false;if(!currentAccount65(u,ticket))return;const cache=local.json(key(u,'cache'));if(cache?.version===1)next=state(cache);
  else if(same&&prior?.version===1)next=state(prior);
  else{loading=false;status('دخلت Google، لكن تعذر فتح اختيارات حسابك. جرّب تاني من حسابي.');buttons();return}}
 if(!currentAccount65(u,ticket))return;
 // Pending changes already belong to the captured UID. Do not inherit another account's in-memory queue.
 pending=patch(local.json(key(u,'queue'))||(same?pending:{}));current=state({...next,...pending});ready=true;loading=false;if(persistLogin){local.set(FLAG,'1');session.set(null)}else{local.set(FLAG,null);session.set('1')}persist();display(current);if(!currentAccount65(u,ticket))return;buttons();if(!currentAccount65(u,ticket))return;
 const first=cleanName(String(u.displayName||'').trim().split(/\s+/)[0]);const hello=first?'أهلًا بيك يا '+first+'!':'أهلًا بيك في سفير!';status(online?(Object.keys(pending).length?hello+' بنزامن اختياراتك…':hello):hello+' اختياراتك من آخر نسخة على الجهاز.');
 transferR222?.accountChanged();transferR222?.bind();transferPaintR222();if(online){contactStartR224();staffContactProbeR225()}if(Object.keys(pending).length&&online)flush().catch(()=>{});if(online)ownerCheck81().catch(()=>{if(currentAccount65(u,ticket))ownerRevoke81()});
}
/* R231: opening the explicit sign-in menu may fetch SDK modules only; no auth init, state read, or OAuth until login click. */
let sdkModules231=null;
function loadSdk231(){if(!sdkModules231)sdkModules231=Promise.all([import(SDK+'firebase-app.js'),import(SDK+'firebase-auth.js'),import(SDK+'firebase-firestore.js')]).catch(e=>{sdkModules231=null;throw e});return sdkModules231}
if(!NATIVE)window.SafirPrewarmLoginSdk231=()=>{if(location.protocol==='https:'&&location.hostname==='safiralharamain.com'&&!ready&&!loading)loadSdk231().catch(()=>{})};
async function init(){
 if(initPromise)return initPromise;
 initPromise=(async()=>{
  if(location.protocol!=='https:'||location.hostname!=='safiralharamain.com')throw Error('origin');
  const [appSDK,authSDK,fireSDK]=await loadSdk231();
  A=authSDK;F=fireSDK;const app=appSDK.initializeApp(CFG,'safir-catalog65');auth=A.getAuth(app);db=F.initializeFirestore(app,{localCache:F.memoryLocalCache()});provider=new A.GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});
  await A.setPersistence(auth,persistLogin?A.browserLocalPersistence:A.browserSessionPersistence);
  A.onAuthStateChanged(auth,u=>{const before=serial,task=accept(u),stamp=serial;task.catch(()=>{if(stamp!==before&&stamp===serial&&currentAccount65(u,stamp)){loading=false;buttons();status('تعذر فتح حسابك. حاول تاني.');}})});
  if(auth.authStateReady)await auth.authStateReady();
 })().catch(e=>{initPromise=null;throw e});
 return initPromise
}
async function login(){
 if(loading||ready)return;loading=true;status('بنفتح تسجيل دخول Google الرسمي…');buttons();
 try{await init();if(validUser(auth.currentUser)){if(!ready)await accept(auth.currentUser);return}
  loading=true;buttons();await A.setPersistence(auth,persistLogin?A.browserLocalPersistence:A.browserSessionPersistence);
  const credential=await A.signInWithPopup(auth,provider);try{if(A.getAdditionalUserInfo?.(credential)?.isNewUser===true&&validUser(credential.user)&&auth.currentUser?.uid===credential.user.uid)window.dispatchEvent(new Event('safir-new-member240'))}catch(_){}
 }catch(e){loading=false;buttons();status('ما قدرناش نفتح نافذة Google. اضغط تسجيل الدخول مرة تانية، أو افتح بوابة الحساب.');if(portalLink)portalLink.hidden=false}
}
/* R205: persistent by default; explicit shared-device choice stays in account settings.
 * Firebase manages the credential. Existing flags only describe the chosen persistence mode. */
async function changeSessionMode205(){
 if(loading||!ready||!validUser(auth?.currentUser)||!user||user.uid!==auth.currentUser.uid)return;
 const next=!persistLogin,uid=user.uid,ticket=serial;loading=true;buttons();
 try{
   await A.setPersistence(auth,next?A.browserLocalPersistence:A.browserSessionPersistence);
   if(ticket!==serial||!ready||auth.currentUser?.uid!==uid)return;
   persistLogin=next;
   if(next){local.set(FLAG,'1');session.set(null)}else{local.set(FLAG,null);session.set('1')}
   status(next?'دخولك محفوظ على الجهاز.':'دخولك محفوظ للجلسة الحالية بس.');
 }catch{if(ticket===serial&&auth.currentUser?.uid===uid)status('تعذر تغيير طريقة حفظ الدخول. جرّب مرة تانية.')}
 finally{if(ticket===serial){loading=false;buttons()}}
}
async function logout(){
 if(!ready||!currentAccount65())return;const u=user,ticket=serial;loading=true;buttons();const ok=await flush();
 if(!currentAccount65(u,ticket))return;
 if((!ok||Object.keys(pending).length)&&!confirm('في اختيارات لسه ما اتزامنتش. تخرج من الحساب من غير حفظها على الإنترنت؟')){loading=false;buttons();return}
 if(!currentAccount65(u,ticket))return;contactClearR224();staffContactClearR225();transferR222?.cancel();lastChoiceR222=null;ownerRevoke81();try{await A.signOut(auth);
  // Explicit logout retains prior cache cleanup, but a concurrent new session must not
  // lose its flags or fresh same-UID cache. accept(null) handles the usual flag reset.
  if(auth.currentUser?.uid!==u.uid){local.set(key(u,'cache'),null);local.set(key(u,'queue'),null)}
  if(!validUser(auth.currentUser)){local.set(FLAG,null);session.set(null)}
 }catch{if(currentAccount65(u,ticket)){loading=false;buttons();status('تعذر تسجيل الخروج، حاول تاني.')}}
}
/* R66: existing private request schema, one outstanding request per verified UID. */
window.SafirAccountRequest66={
 available:()=>!!(ready&&user&&ref&&validUser(auth?.currentUser)&&auth.currentUser.uid===user.uid),
 // Same verified site session and existing private document; no query, guessed ID,
 // storage, provider change or writes. Expose only an opaque in-page epoch and safe fields.
 viewScope:()=>ready&&ref&&currentAccount65()?serial:null,
 async readOwn(){
  const u=user,ticket=serial;if(!ready||!ref||!currentAccount65(u,ticket))return {status:'login-required'};
  try{
   const snap=await F.getDocFromServer(F.doc(db,'customerRequests',u.uid));
   if(!ready||!currentAccount65(u,ticket))return {status:'session-changed'};
   if(snap.metadata?.fromCache!==false)return {status:'unavailable'};
   if(!snap.exists())return {status:'empty'};
   const r=snap.data()||{},allowed=(v,list)=>list.includes(v)?v:null;
   let createdAt=null;try{const ms=r.createdAt?.toMillis?.();if(Number.isFinite(ms)&&ms>=Date.UTC(2020,0,1)&&ms<=Date.now()+86400000)createdAt=new Date(ms).toISOString()}catch{}
   return {status:'record',request:{
    status:allowed(r.status,['submitted','withdrawn','closed','declined'])||'unknown',
    season:allowed(r.season,['رجب','شعبان','رمضان','شوال','الحج','أخرى']),
    room:allowed(r.room,['غير محدد','ثنائي','ثلاثي','رباعي','خماسي أو أكثر']),
    partySize:Number.isInteger(r.partySize)&&r.partySize>=1&&r.partySize<=20?r.partySize:null,
    budget:Number.isInteger(r.budget)&&r.budget>=0&&r.budget<=1e8?r.budget:null,
    createdAt
   }};
  }catch(e){return ready&&currentAccount65(u,ticket)?{status:'unavailable'}:{status:'session-changed'}}
 },
 async submit(r){
  if(!this.available()||!r||!['رجب','شعبان','رمضان','شوال','الحج','أخرى'].includes(r.season)||!['غير محدد','ثنائي','ثلاثي','رباعي','خماسي أو أكثر'].includes(r.room)||!Number.isInteger(r.partySize)||r.partySize<1||r.partySize>20||!Number.isInteger(r.budget)||r.budget<0||r.budget>1e8||r.consentSafir!==true)return 'invalid';
  const uid=user.uid,ticket=serial,doc=F.doc(db,'customerRequests',uid),snap=await F.getDocFromServer(doc);
  if(ticket!==serial||!this.available()||auth.currentUser.uid!==uid)return 'invalid';
  if(snap.exists()&&!['withdrawn','closed','declined'].includes(snap.data()?.status))return 'active';
  await F.setDoc(doc,{season:r.season,partySize:r.partySize,room:r.room,budget:r.budget,consentSafir:true,status:'submitted',createdAt:F.serverTimestamp()});
  if(ticket!==serial||auth.currentUser?.uid!==uid)return 'invalid';
  return 'saved';
 }
};

window.addEventListener('safir-account-choice65',e=>{
 if(!ready||!current)return;
 const k=e.detail?.key;try{
 if(k==='fav')setField('favorites',read('fav',[]));
 else if(k==='liveCart'||k==='pair')setField('compare',read('liveCart',read('pair',[])));
 else if(k==='r27RecentPublicOfferIds')setField('recent',read(k,[]));
 else if(k==='companyFav09')setField('followedCompanies',read(k,[]));
 }catch{}
});
D.addEventListener('change',e=>{if(!ready||!current)return;const v=e.target;
 if(!v?.matches('input,select'))return;
 if(v.id==='kind'||v.id==='season'||v.closest('#filterForm')){const r=D.getElementById('kind')?.value,s=D.getElementById('season')?.value;setField('prefs',{...current.prefs,room:rooms.includes(r)?r:current.prefs.room,season:typeof s==='string'&&s!=='الكل'?s:current.prefs.season})}
 else if(v.matches('select')&&v.closest('#page')&&rooms.includes(v.value))setField('prefs',{...current.prefs,room:v.value});
 else if(v.type==='number'&&v.closest('#page')&&D.body.dataset.view==='calc'&&Number.isInteger(persons)&&persons>=1&&persons<=20)setField('prefs',{...current.prefs,partySize:persons});
});
addEventListener('online',()=>{flush().catch(()=>{});if(ready)staffContactProbeR225();if(ownerSession81())ownerCheck81().catch(()=>ownerRevoke81())});addEventListener('offline',()=>{ownerRevoke81();staffContactClearR225()});addEventListener('pageshow',e=>{if(e.persisted){ownerRevoke81();staffContactClearR225();if(ready)staffContactProbeR225();if(ownerSession81())ownerCheck81().catch(()=>ownerRevoke81())}});D.addEventListener('visibilitychange',()=>{if(D.hidden){ownerRevoke81();staffContactClearR225();if(ready)flush().catch(()=>{})}else{if(ready)staffContactProbeR225();if(ownerSession81())ownerCheck81().catch(()=>ownerRevoke81())}});
/* First visit onboarding: a compact, non-blocking choice, no automatic OAuth. */
const WELCOME187='safir-account65-onboarding-dismissed-v1';
let welcome187=null,welcomeDismissed187=false;
function firstHome187(){
 if(location.protocol!=='https:'||location.hostname!=='safiralharamain.com'||![ROOT,ROOT+'index.html'].includes(location.pathname))return false;
 const allowed=/^(?:site|live|fresh|utm_(?:source|medium|campaign|content|term))$/;
 return [...new URLSearchParams(location.search).keys()].every(k=>allowed.test(k));
}
function dismissWelcome187(){
 welcomeDismissed187=true;local.set(WELCOME187,'1');welcome187?.remove();welcome187=null;
}
function welcomeAllowed187(){
 return !window.safirConsentPrompt195&&!welcomeDismissed187&&!local.get(WELCOME187)&&!local.get(FLAG)&&!session.get()&&!user&&!ready&&!loading&&firstHome187();
}
function mountWelcome187(bar){
 if(!welcomeAllowed187())return;
 const aside=el('aside','account65-welcome187');welcome187=aside;aside.setAttribute('aria-label','ابدأ حساب سفير المجاني');
 const words=el('p','','سجّل حساب مجاني عشان تحفظ المفضلة واختيارات السفر. تقدر تكمل من غير حساب.');
 const actions=el('div','account65-welcomeActions187');
 const next=NATIVE?el('a','personal63-link account65-native','سجّل بحساب Google'):el('button','account65-login','سجّل بحساب Google');
 if(NATIVE){next.href=PORTAL;next.addEventListener('click',dismissWelcome187)}
 else{next.type='button';next.addEventListener('click',()=>{dismissWelcome187();if(ready||loading)return;login()})}
 const later=el('button','minor','كمل كزائر');later.type='button';later.addEventListener('click',dismissWelcome187);const contact=el('a','personal63-link','سيب رقمك للتواصل من غير حساب');contact.href=ROOT+'services/account.html#guest-contact';contact.addEventListener('click',dismissWelcome187);actions.append(next,later,contact);aside.append(words,actions);bar.append(aside);
 const update=()=>{if(!aside.isConnected){observer.disconnect();return}if(!welcomeAllowed187()||D.body.dataset.view&&D.body.dataset.view!=='home'){aside.remove();welcome187=null;observer.disconnect()}};
 const observer=new MutationObserver(update);observer.observe(D.body,{attributes:true,attributeFilter:['data-view']});
 update();
}
function mount(){
 const bar=D.querySelector('.personal63'),actions=bar?.querySelector('.personal63-top-actions');if(!actions)return;
 const prev=actions.querySelector('a.personal63-link');if(prev)prev.remove();
 if(NATIVE){const a=el('a','personal63-link account65-native','ادخل بحساب Google');a.href=PORTAL;actions.append(a);return}
 btn=el('button','account65-login','ادخل بحساب Google');btn.type='button';btn.addEventListener('click',()=>{if(ready){settings.hidden=!settings.hidden;btn.setAttribute('aria-expanded',String(!settings.hidden));if(contactControllerR224){const cs=contactControllerR224.state();contactPaintR224(settings.hidden&&['saved','skipped'].includes(cs.phase)?{...cs,notice:''}:cs)}return}if(loading)return;dismissWelcome187();login()});
 actions.append(btn);
 const box=el('div','account65-box');transferBoxR222=el('section','account65-transferR222');if(CUSTOMER_CONTACT_R224_ENABLED){contactPaneR224=el('section','account65-contactR224');contactPaneR224.hidden=true;}out=el('p','account65-status','');out.setAttribute('role','status');
 sessionNote205=el('p','account65-status','');sessionMode205=el('button','account65-out','جهاز مشترك؟ احفظ الدخول للجلسة دي بس');sessionMode205.type='button';sessionMode205.addEventListener('click',changeSessionMode205);
 portalLink=el('a','personal63-link','بوابة الحساب');portalLink.href=PORTAL;portalLink.hidden=true;
 settings=el('div','account65-options');settings.hidden=true;
 const account=el('a','personal63-link','بيانات حسابي واستفساراتي');account.href=PORTAL;
 const signout=el('button','account65-out','تسجيل الخروج');signout.type='button';signout.addEventListener('click',logout);
 const retry=el('button','account65-out','مزامنة اختياراتي');retry.type='button';retry.addEventListener('click',()=>flush().catch(()=>{}));
 const identity=el('p','account65-status accountIdentity231','');identity.hidden=true;settings.append(identity,account,retry,sessionNote205,sessionMode205,signout);settings.hidden=true;box.append(out,portalLink,transferBoxR222,settings);if(contactPaneR224)box.insertBefore(contactPaneR224,settings);bar.append(box);transferPaintR222();const ownerPage=D.getElementById('page');if(ownerPage)new MutationObserver(ownerQueue81).observe(ownerPage,{childList:true,subtree:true});
 if(local.get(FLAG)==='1'||session.get()==='1'){loading=true;buttons();status('بنتأكد من جلسة حسابك…');init().catch(()=>{loading=false;buttons();status('تعذر فتح جلسة حسابك، جرّب تسجيل الدخول.')})}
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
