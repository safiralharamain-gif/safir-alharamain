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
let initPromise=null,auth,db,A,F,provider,user=null,ref=null,current=null,pending={},inflight=null,timer=null,serial=0,ready=false,loading=false,guestAction,btn,out,settings,portalLink,remember,loginPane,guestUi=null;
const el=(tag,cls,t)=>{const n=D.createElement(tag);if(cls)n.className=cls;if(t!==undefined)n.textContent=t;return n};
const session={get(){try{return sessionStorage.getItem(FLAG)}catch{return null}},set(v){try{v?sessionStorage.setItem(FLAG,v):sessionStorage.removeItem(FLAG)}catch{}}};
let persistLogin=local.get(FLAG)==='1'||!session.get();
const key=(u,s)=>PRE+u.uid+':'+s,validUser=u=>!!u&&u.emailVerified===true&&u.providerData?.some(x=>x.providerId==='google.com');
// Optional owner control: capability grant must be an exact, server-read minimal document.
// Never use public email/UID comparisons, private manifests, cache, or a URL flag as authorization.
// The dedicated rule and doc are staged separately; absent/denied/offline remains hidden.
const OWNER_INLINE_ENABLED81=true;
let ownerGranted81=false,ownerMode81=false,ownerToggle81=null,ownerScanQueued81=false,ownerProbe81=0;
const ownerValidId81=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{1,120}$/.test(x);
function ownerSession81(){return OWNER_INLINE_ENABLED81&&!NATIVE&&ready&&!!user&&validUser(auth?.currentUser)&&auth.currentUser.uid===user.uid}
function ownerCurrentOffer81(id){return ownerValidId81(id)&&typeof activeBooking112==='function'&&!!activeBooking112(id)}
function ownerClearGear81(){D.querySelectorAll('[data-owner-gear81]').forEach(n=>n.remove())}
function ownerRevoke81(){ownerProbe81++;ownerGranted81=false;ownerMode81=false;ownerToggle81?.remove();ownerToggle81=null;ownerClearGear81()}
function ownerGate81(){return ownerGranted81&&ownerSession81()&&navigator.onLine!==false}
async function ownerCheck81(){
 const check=++ownerProbe81,ticket=serial;
 if(!ownerSession81()||navigator.onLine===false){ownerRevoke81();return false}
 let allowed=false;
 try{const snap=await F.getDocFromServer(F.doc(db,'controlCapabilities','owner'));const value=snap.exists()?snap.data():null;allowed=!!value&&snap.metadata?.fromCache===false&&Object.keys(value).length===1&&value.enabled===true}catch(_){}
 if(check!==ownerProbe81||ticket!==serial||!ownerSession81())return false;
 if(!allowed){ownerRevoke81();return false}
 ownerGranted81=true;ownerScan81();return true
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
 ownerScanQueued81=false;if(!ownerGate81()){ownerClearGear81();return}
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
function ownerQueue81(){if(!ownerScanQueued81){ownerScanQueued81=true;requestAnimationFrame(ownerScan81)}}
function status(t){if(out&&out.textContent!==t)out.textContent=t}
function buttons(){
 if(!btn)return;
 btn.disabled=loading;btn.textContent=ready?'حسابي · Google':loading?'لحظة بنجهّز دخولك…':'سجّل حسابك المجاني في سفير';
 if(settings&&!ready)settings.hidden=true;
 if(ready&&loginPane){loginPane.hidden=true;btn.setAttribute('aria-expanded','false')}if(loginPane){const c=loginPane.querySelector('button');if(c)c.disabled=loading}
}
function persist(){if(!user||!current)return;local.set(key(user,'cache'),JSON.stringify(current));local.set(key(user,'queue'),Object.keys(pending).length?JSON.stringify(pending):null)}
function display(s,cb){
 window.safirAccountStore65.enter({fav:s.favorites,liveCart:s.compare,pair:s.compare,r27RecentPublicOfferIds:s.recent,companyFav09:s.followedCompanies});if(user&&auth?.currentUser?.uid===user.uid)window.SafirFavorites128?.account(user.uid);
 fav=s.favorites.slice();pair=s.compare.slice();companyFavorites=s.followedCompanies.slice();
 if(!guestUi)guestUi={room,persons,chip};
 if(['رباعي','ثلاثي','ثنائي'].includes(s.prefs.room))room=rooms.indexOf(s.prefs.room);
 if(s.prefs.partySize>0)persons=s.prefs.partySize;
 window.safirPersonal65?.enter({name:s.prefs.displayName,style:'neutral'},x=>setField('prefs',{...current.prefs,displayName:x.name,addressStyle:'neutral'}));
 window.safirAccountLocation65?.enter(s.prefs.province,g=>setField('prefs',{...current.prefs,province:g}));
 const y=scrollY;try{render();scrollTo(0,y)}catch{}if(cb)cb();
}
function guest(){
 if(!window.safirAccountStore65.active())return;
 window.safirAccountStore65.leave();window.SafirFavorites128?.resetGuest();fav=read('fav',[]);pair=getCart();companyFavorites=read('companyFav09',[]);
 if(guestUi){room=guestUi.room;persons=guestUi.persons;chip=guestUi.chip;guestUi=null}
 window.safirPersonal65?.leave();window.safirAccountLocation65?.leave();try{render()}catch{}
}
function setField(k,v){
 if(!ready||!current||!FIELDS.includes(k))return;
 const next=state({...current,[k]:v})[k];if(JSON.stringify(next)===JSON.stringify(current[k]))return;
 current[k]=next;pending[k]=next;persist();status('اختياراتك محفوظة على جهازك، بنزامنها مع حسابك…');
 clearTimeout(timer);timer=setTimeout(()=>flush().catch(()=>{}),350);
}
async function flush(){
 clearTimeout(timer);if(inflight)return inflight;
 if(!ready||!user||!ref||!Object.keys(pending).length)return true;
 const stamp=serial,u=user,r=ref,sent={...pending};persist();
 inflight=(async()=>{try{
  await F.setDoc(r,{...sent,updatedAt:F.serverTimestamp()},{merge:true});
  if(stamp!==serial||user?.uid!==u.uid)return false;
  for(const k of Object.keys(sent))if(JSON.stringify(pending[k])===JSON.stringify(sent[k]))delete pending[k];persist();status(Object.keys(pending).length?'بنحفظ اختياراتك…':'اختياراتك محفوظة في حسابك ✓');return true
 }catch(e){if(stamp===serial&&user?.uid===u.uid){persist();status('اختياراتك محفوظة مؤقتًا على الجهاز؛ المزامنة لسه ما تمتّش.')}return false}
 finally{inflight=null;if(stamp===serial&&Object.keys(pending).length&&navigator.onLine&&JSON.stringify(pending)!==JSON.stringify(sent))timer=setTimeout(()=>flush().catch(()=>{}),600)}})();
 return inflight;
}
async function accept(u){
 const ticket=++serial;ownerRevoke81();loading=true;ready=false;buttons();
 if(!validUser(u)){guest();user=null;ref=null;current=null;pending={};loading=false;local.set(FLAG,null);session.set(null);status('');buttons();return}
 user=u;ref=F.doc(db,'customerState',u.uid);
 let next,online=true;
 try{const snap=await F.getDocFromServer(ref);if(ticket!==serial)return;
  if(snap.exists())next=state(snap.data());
  else{const first=cleanName(String(u.displayName||'').trim().split(/\s+/)[0]);next=state({prefs:{displayName:first}});await F.setDoc(ref,{...next,updatedAt:F.serverTimestamp()});}
 }catch(err){online=false;const cache=local.json(key(u,'cache'));if(!cache||cache.version!==1){if(ticket!==serial)return;loading=false;status('دخلت Google، لكن تعذر فتح اختيارات حسابك. جرّب تاني من حسابي.');buttons();return}next=state(cache)}
 if(ticket!==serial)return;
 pending=patch(local.json(key(u,'queue'))||{});current=state({...next,...pending});ready=true;loading=false;if(persistLogin){local.set(FLAG,'1');session.set(null)}else{local.set(FLAG,null);session.set('1')}persist();display(current);buttons();
 status(online?'اختياراتك محفوظة في حسابك ✓':'اختياراتك من آخر نسخة محفوظة على الجهاز؛ المزامنة عند الاتصال.');
 if(Object.keys(pending).length&&online)flush().catch(()=>{});if(online)ownerCheck81().catch(()=>ownerRevoke81());
}
async function init(){
 if(initPromise)return initPromise;
 initPromise=(async()=>{
  if(location.protocol!=='https:'||location.hostname!=='safiralharamain.com')throw Error('origin');
  const [appSDK,authSDK,fireSDK]=await Promise.all([import(SDK+'firebase-app.js'),import(SDK+'firebase-auth.js'),import(SDK+'firebase-firestore.js')]);
  A=authSDK;F=fireSDK;const app=appSDK.initializeApp(CFG,'safir-catalog65');auth=A.getAuth(app);db=F.initializeFirestore(app,{localCache:F.memoryLocalCache()});provider=new A.GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});
  await A.setPersistence(auth,persistLogin?A.browserLocalPersistence:A.browserSessionPersistence);
  A.onAuthStateChanged(auth,u=>accept(u).catch(()=>{loading=false;buttons();status('تعذر فتح حسابك. حاول تاني.');}));
  if(auth.authStateReady)await auth.authStateReady();
 })().catch(e=>{initPromise=null;throw e});
 return initPromise
}
async function login(){
 if(loading||ready)return;loading=true;status('بنفتح تسجيل دخول Google الرسمي…');buttons();
 try{await init();if(validUser(auth.currentUser)){if(!ready)await accept(auth.currentUser);return}
  loading=true;buttons();persistLogin=remember?.checked!==false;await A.setPersistence(auth,persistLogin?A.browserLocalPersistence:A.browserSessionPersistence);
  await A.signInWithPopup(auth,provider);
 }catch(e){loading=false;buttons();status('ما قدرناش نفتح نافذة Google. اضغط تسجيل الدخول مرة تانية، أو افتح بوابة الحساب.');if(portalLink)portalLink.hidden=false}
}
async function logout(){
 if(!user||!auth)return;loading=true;buttons();const ok=await flush();
 if((!ok||Object.keys(pending).length)&&!confirm('في اختيارات لسه ما اتزامنتش. تخرج من الحساب من غير حفظها على الإنترنت؟')){loading=false;buttons();return}
 const u=user;ownerRevoke81();try{await A.signOut(auth);local.set(key(u,'cache'),null);local.set(key(u,'queue'),null);local.set(FLAG,null);session.set(null)}catch{loading=false;buttons();status('تعذر تسجيل الخروج، حاول تاني.')}
}
/* R66: existing private request schema, one outstanding request per verified UID. */
window.SafirAccountRequest66={
 available:()=>!!(ready&&user&&ref&&validUser(auth?.currentUser)&&auth.currentUser.uid===user.uid),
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
addEventListener('online',()=>{flush().catch(()=>{});if(ownerSession81())ownerCheck81().catch(()=>ownerRevoke81())});addEventListener('offline',ownerRevoke81);addEventListener('pageshow',e=>{if(e.persisted){ownerRevoke81();if(ownerSession81())ownerCheck81().catch(()=>ownerRevoke81())}});D.addEventListener('visibilitychange',()=>{if(D.hidden){ownerRevoke81();if(ready)flush().catch(()=>{})}else if(ownerSession81())ownerCheck81().catch(()=>ownerRevoke81())});
function mount(){
 const bar=D.querySelector('.personal63'),actions=bar?.querySelector('.personal63-top-actions');if(!actions)return;
 const prev=actions.querySelector('a.personal63-link');if(prev)prev.remove();
 if(NATIVE){const a=el('a','personal63-link account65-native','سجّل حسابك المجاني في سفير');a.href=PORTAL;actions.append(a);return}
 btn=el('button','account65-login','سجّل حسابك المجاني في سفير');btn.type='button';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','account65-loginPane117');btn.addEventListener('click',()=>{if(ready){settings.hidden=!settings.hidden;return}if(!loginPane)return;loginPane.hidden=!loginPane.hidden;btn.setAttribute('aria-expanded',String(!loginPane.hidden));if(!loginPane.hidden)loginPane.querySelector('button')?.focus({preventScroll:true})});
 actions.append(btn);
 const box=el('div','account65-box');out=el('p','account65-status','');out.setAttribute('role','status');
 const lab=el('label','account65-remember');remember=el('input');remember.type='checkbox';remember.checked=true;lab.append(remember,D.createTextNode(' تذكر دخولي'));
 portalLink=el('a','personal63-link','بوابة الحساب');portalLink.href=PORTAL;portalLink.hidden=true;
 settings=el('div','account65-options');settings.hidden=true;
 const account=el('a','personal63-link','بيانات حسابي واستفساراتي');account.href=PORTAL;
 const signout=el('button','account65-out','تسجيل الخروج');signout.type='button';signout.addEventListener('click',logout);
 const retry=el('button','account65-out','مزامنة اختياراتي');retry.type='button';retry.addEventListener('click',()=>flush().catch(()=>{}));
 settings.append(account,retry,signout);settings.hidden=true;loginPane=el('div','account65-loginPane117');loginPane.id='account65-loginPane117';loginPane.hidden=true;const continueLogin=el('button','account65-login','متابعة بحساب Google');continueLogin.type='button';continueLogin.addEventListener('click',login);loginPane.append(lab,continueLogin);box.append(loginPane,out,portalLink,settings);bar.append(box);const ownerPage=D.getElementById('page');if(ownerPage)new MutationObserver(ownerQueue81).observe(ownerPage,{childList:true,subtree:true});
 if(local.get(FLAG)==='1'||session.get()==='1'){loading=true;buttons();status('بنتأكد من جلسة حسابك…');init().catch(()=>{loading=false;buttons();status('تعذر فتح جلسة حسابك، جرّب تسجيل الدخول.')})}
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
