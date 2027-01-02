/* Read-only public catalogue snapshot verifier. No sign-in, writes, contacts or user state. */
const ROOT=new URL('../../../',import.meta.url), SNAP=new URL('catalogue.json',import.meta.url);
const DATA=new URL('data.js',ROOT), LEDGER=new URL('program-number-ledger206.js',ROOT);
const CONTROL=new URL('https://firestore.googleapis.com/v1/projects/safir-accounts/databases/(default)/documents/controlManifest/current');
const SNAP_SHA='e76ae4c472bdc60c50b737701e6398a3e2d519cfc390a81f4efe5af8b7a75bed';
const MAX=2_000_000, ID=/^[A-Za-z0-9_-]{1,120}$/, SHA=/^[a-f0-9]{64}$/, DAY=/^\d{4}-\d{2}-\d{2}$/;
const fail=()=>{throw new Error('SAFIR_CATALOGUE_NOT_CURRENT')};
function exact(o,keys){return o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k))}
async function get(url){
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),15000);
 try{const r=await fetch(url,{credentials:'omit',cache:'no-store',redirect:'error',signal:ctrl.signal});if(!r.ok||r.redirected||r.url!==url.href)fail();
 const length=Number(r.headers.get('content-length')||0);if(length>MAX)fail();const bytes=await r.arrayBuffer();if(bytes.byteLength>MAX)fail();return bytes}
 finally{clearTimeout(timeout)}
}
const json=buf=>JSON.parse(new TextDecoder().decode(buf));
async function hash(buf){if(!globalThis.crypto?.subtle)fail();return [...new Uint8Array(await crypto.subtle.digest('SHA-256',buf))].map(b=>b.toString(16).padStart(2,'0')).join('')}
function manifest(buf){
 const f=json(buf)?.fields;if(!exact(f,['revision','programId','auditId','updatedAt']))fail();
 if(f.revision?.integerValue!=='0'||f.programId?.stringValue!==''||f.auditId?.stringValue!==''||typeof f.updatedAt?.timestampValue!=='string'||!Number.isFinite(Date.parse(f.updatedAt.timestampValue)))fail();
 return f.updatedAt.timestampValue
}
const publicKeys=['number','id','url','title','company','license','period','departureDate','returnDate','durationDays','airport','hotels','priceEGPPerPerson','priceCaption','conditions','installment','sourceReviewDate','offerValidUntil'];
const rooms=['quad','triple','double'];
function safeRow(o){
 if(!exact(o,publicKeys)||!ID.test(o.id)||!Number.isSafeInteger(o.number)||o.number<300||o.url!==ROOT.href+'?trip='+encodeURIComponent(o.id)||!Number.isFinite(Date.parse(o.offerValidUntil)))return false;
 if(!exact(o.hotels,['makkah','madina'])||!exact(o.priceEGPPerPerson,rooms)||!exact(o.priceCaption,rooms)||!exact(o.installment,['announced','termsByRoom'])||typeof o.installment.announced!=='boolean'||!o.installment.termsByRoom||typeof o.installment.termsByRoom!=='object'||Array.isArray(o.installment.termsByRoom))return false;
 if(!rooms.every(k=>o.priceEGPPerPerson[k]===null||Number.isFinite(o.priceEGPPerPerson[k])&&o.priceEGPPerPerson[k]>0)||!rooms.some(k=>o.priceEGPPerPerson[k]>0))return false;
 for(const [k,v] of Object.entries(o.installment.termsByRoom)){if(!o.installment.announced||!rooms.includes(k)||!exact(v,['downEGP','monthlyEGP','lastEGP','months','subjectToCompanyConfirmation'])||v.subjectToCompanyConfirmation!==true||!['downEGP','monthlyEGP','lastEGP'].every(x=>Number.isFinite(v[x])&&v[x]>=0)||!Number.isInteger(v.months)||v.months<1||v.months>240)return false}
 for(const v of [o.departureDate,o.returnDate,o.sourceReviewDate])if(v!==null&&(!DAY.test(v)||!Number.isFinite(Date.parse(v+'T00:00:00Z'))))return false;
 const fields=[o.title,o.company,o.period,o.airport,o.hotels.makkah,o.hotels.madina,o.conditions,...rooms.map(k=>o.priceCaption[k])];
 if(fields.some(v=>v!==null&&(typeof v!=='string'||v.length>180||/(?:https?:\/\/|www\.|[\w.+-]+@[\w.-]+\.\w+|(?:\+?20[\s-]*)?0?1[0125](?:[\s().-]*\d){8}(?!\d))/i.test(v))))return false;
 return typeof o.title==='string'&&typeof o.company==='string'&&typeof o.period==='string'&&(o.license===null||/^\d{1,8}$/.test(String(o.license)))&&(o.durationDays===null||Number.isInteger(o.durationDays)&&o.durationDays>0&&o.durationDays<100)
}
/** Returns a verified current public snapshot, or throws. Never returns stale cached data. */
export async function readPublicCatalogue(){
 try{
  const before=manifest(await get(CONTROL));
  const [rawSnapshot,rawData,rawLedger]=await Promise.all([get(SNAP),get(DATA),get(LEDGER)]);
  if(await hash(rawSnapshot)!==SNAP_SHA)fail();const s=json(rawSnapshot);
  if(s.schema!=='safir.public.umrah.v1'||s.currency!=='EGP'||!s.source||s.source.controlRevision!==0||s.source.controlUpdatedAt!==before||s.source.dataUrl!==DATA.href||s.source.ledgerUrl!==LEDGER.href||s.source.controlManifestUrl!==CONTROL.href||!SHA.test(s.source.dataSha256)||!SHA.test(s.source.numberLedgerSha256)||!Array.isArray(s.programs)||s.programs.length!==s.programCount||s.programs.length>1000||!s.programs.length)fail();
  const [a,b]=await Promise.all([hash(rawData),hash(rawLedger)]);
  if(a!==s.source.dataSha256||b!==s.source.numberLedgerSha256||manifest(await get(CONTROL))!==before)fail();
  const ids=new Set(),nums=new Set();for(const o of s.programs){if(!safeRow(o)||ids.has(o.id)||nums.has(o.number))fail();ids.add(o.id);nums.add(o.number)}
  const now=Date.now(),day=new Date(now).toISOString().slice(0,10);const rows=s.programs.filter(o=>Date.parse(o.offerValidUntil)>now&&(!o.departureDate||o.departureDate>=day));
  return {schema:s.schema,currency:s.currency,scope:s.scope,snapshotAtUTC:s.snapshotAtUTC,checkedAtUTC:new Date(now).toISOString(),source:s.source,availability:'Published programme data, not confirmed seats or booking. Confirm final price and conditions with the company.',programCount:rows.length,programs:rows};
 }catch(_){fail()}
}
