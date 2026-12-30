/* Stable public numeric references; legacy SF/internal IDs stay unchanged. */
(function(g){
 'use strict';
 const START=300,MAX=999999999,ID=/^[A-Za-z0-9_-]{1,120}$/,ASCII=/^[1-9][0-9]{2,8}$/;
 function digits(x){return String(x??'').replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776))}
 function validate(ledger){
  if(!ledger||ledger.schema!==1||ledger.start!==START||!Array.isArray(ledger.entries)||ledger.entries.length>MAX-START+1||ledger.next!==START+ledger.entries.length)throw Error('invalid number ledger');
  const byId=new Map,byNumber=new Map;for(let i=0;i<ledger.entries.length;i++){const entry=ledger.entries[i];if(!Array.isArray(entry)||entry.length!==2)throw Error('invalid entry');const [id,n]=entry;if(typeof id!=='string'||!ID.test(id)||/^\d+$/.test(id)||n!==START+i||n>MAX||byId.has(id)||byNumber.has(n))throw Error('invalid or duplicate program number');byId.set(id,n);byNumber.set(n,id)}
  return {byId,byNumber};
 }
 function reconcile(ledger,offers){
  const {byId}=validate(ledger);if(!Array.isArray(offers))throw Error('invalid offers');const ids=new Set;
  for(const o of offers){const id=o?.id;if(typeof id!=='string'||!ID.test(id)||/^\d+$/.test(id)||ids.has(id))throw Error('duplicate, invalid or reserved numeric internal ID');ids.add(id)}
  const added=[...ids].filter(id=>!byId.has(id)).sort();if(ledger.next+added.length>MAX+1)throw Error('number registry exhausted');
  const next={schema:1,start:START,next:ledger.next+added.length,entries:[...ledger.entries.map(x=>x.slice()),...added.map((id,i)=>[id,ledger.next+i])]};
  validate(next);return next;
 }
 function numberIndex(ledger){
  const {byId,byNumber}=validate(ledger),getId=o=>typeof o==='string'?o:o?.id;
  const parse=q=>{const x=digits(q).trim(),m=x.match(/^رقم(?:\s+البرنامج)?\s*:?\s*([1-9][0-9]{2,8})$/);if(m)return {n:Number(m[1]),explicit:true};return ASCII.test(x)?{n:Number(x),explicit:false}:null};
  return Object.freeze({
   number:o=>byId.get(getId(o))||null,
   isQuery:q=>{const x=parse(q);return !!x&&(x.explicit||byNumber.has(x.n))},
   resolve:q=>{const x=parse(q);return x?byNumber.get(x.n)||null:null},
   license:q=>{const m=digits(q).trim().match(/^ترخيص\s*:?\s*(\d{1,8})$/);return m?m[1]:null}
  });
 }
 if(typeof module!=='undefined'&&module.exports)module.exports={validate,reconcile,numberIndex,digits,START,MAX};
 const legacy=g.SafirProgramReference173;
 if(!legacy||!g.SafirNumberLedger206)return;
 try{
  const idx=numberIndex(g.SafirNumberLedger206);
  g.SafirProgramNumber206=idx;
  g.SafirProgramReference173=Object.freeze({
   label:legacy.label,
   display:o=>{const n=idx.number(o);return n?String(n):legacy.label(o)},
   number:idx.number,
   isQuery:q=>idx.isQuery(q)||legacy.isQuery(q),
   resolve:q=>idx.isQuery(q)?idx.resolve(q):legacy.resolve(q)
  });
 }catch(_){/* Invalid registry: preserve the existing SF/internal reference and never assign numbers at runtime. */}
})(globalThis);
