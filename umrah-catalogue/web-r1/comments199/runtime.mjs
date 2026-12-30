import {displayName,publicContact206} from './core.mjs?v=comments206';
const SDK='https://www.gstatic.com/firebasejs/13.5.1/';
const CFG={apiKey:'AIzaSyBhA1AZvCnpg8H79_Y1OtAbj3Yeb1XTeYc',authDomain:'safir-accounts.web.app',projectId:'safir-accounts',appId:'1:284116032105:web:fafdbc23628b02eac020f8'};
let init;
async function setup(){
 if(location.origin!=='https://safiralharamain.com' && location.origin!=='https://safir-accounts.web.app')throw Error('origin');
 if(!init)init=(async()=>{const [M,A,F]=await Promise.all(['firebase-app.js','firebase-auth.js','firebase-firestore.js'].map(x=>import(SDK+x)));const guestApp=M.initializeApp(CFG,'safir-comments199-guest'),guestAuth=A.getAuth(guestApp),guestDb=F.getFirestore(guestApp);return {M,A,F,guestAuth,guestDb}})().catch(e=>{init=null;throw e});
 return init;
}
async function memberSession(x){
 const name=location.origin==='https://safir-accounts.web.app'?'[DEFAULT]':'safir-catalog65';
 const existing=x.M.getApps().find(a=>a.name===name);
 if(!existing&&location.origin==='https://safiralharamain.com'&&document.querySelector('script[src*="account65.js"]'))return null;
 const app=existing||(location.origin==='https://safir-accounts.web.app'?x.M.initializeApp(CFG):x.M.initializeApp(CFG,name));
 if(!app)return null;
 const auth=x.A.getAuth(app);if(auth.authStateReady)await auth.authStateReady();const u=auth.currentUser;
 if(!u?.emailVerified||!u.providerData?.some(p=>p.providerId==='google.com'))return null;
 return {u,auth,db:x.F.getFirestore(app)};
}
export const makePublicApi=()=>({enabled:true,instant:true,async listPage(s,cursor=null){
 const x=await setup(),{F,guestDb:db}=x;
 const constraints=[F.orderBy('createdAt','desc'),F.orderBy(F.documentId(),'desc')];
 if(cursor)constraints.push(F.startAfter(cursor));
 const res=await F.getDocsFromServer(F.query(F.collection(db,'commentThreads199',s,'published'),...constraints,F.limit(30)));
 return {comments:res.docs.map(d=>d.data()),next:res.docs.length===30?res.docs[res.docs.length-1]:null};
},async list(s){return (await this.listPage(s)).comments},async submit(s,text,id){
 if(publicContact206(text))throw Error('public contact');
 const x=await setup(),{A,F,guestAuth,guestDb}=x;const registered=await F.getDocFromServer(F.doc(guestDb,'commentSubjects199',s));if(!registered.exists()||registered.data().enabled!==true)throw Error('subject unavailable');let m=await memberSession(x),u=m?.u,db=m?.db,auth=m?.auth;
 if(!u){auth=guestAuth;db=guestDb;if(auth.authStateReady)await auth.authStateReady();u=auth.currentUser;if(!u)u=(await A.signInAnonymously(auth)).user;if(!u.isAnonymous)throw Error('guest auth')}
 if(auth.currentUser?.uid!==u.uid||db.app.name!==auth.app.name)throw Error('identity mismatch');
 const doc=F.doc(db,'commentInbox199',id);try{const r=await F.getDocFromServer(doc);if(r.exists()){const c=r.data();if(c.authorUid===u.uid&&c.subject===s&&c.text===text)return 'saved';throw Error('receipt mismatch')}}catch(e){if(e?.code!=='permission-denied')throw e;}
 let name='زائر';if(m){const token=await u.getIdTokenResult();const claim=token.claims.name;name=typeof claim==='string'&&displayName(claim,true)===claim?claim:'عضو سفير';if(auth.currentUser?.uid!==u.uid)throw Error('identity mismatch')}
 const b=F.writeBatch(db);
 // Atomically create private pending receipt, exact public projection, and
 // existing throttle. Server Rules reject any customer attempt to edit,
 // republish or create a projection without its fresh matching receipt.
 b.set(doc,{subject:s,text,authorUid:u.uid,name,member:!!m,status:'pending',createdAt:F.serverTimestamp(),publicationMode:'instant206'});
 b.set(F.doc(db,'commentThreads199',s,'published',id),{text,name,member:!!m,createdAt:F.serverTimestamp()});
 b.set(F.doc(db,'commentThrottle199',u.uid),{lastAt:F.serverTimestamp(),commentId:id});
 try{await b.commit();return 'saved'}catch(err){
  // An uncertain ack can confirm the same private receipt. Never recreate a
  // missing/hidden public projection or accept another author's receipt.
  try{if(auth.currentUser?.uid===u.uid){const r=await F.getDocFromServer(doc);if(r.exists()){const d=r.data();if(d.authorUid===u.uid&&d.subject===s&&d.text===text)return 'saved'}}}catch(_){}
  throw err;
 }
}});
