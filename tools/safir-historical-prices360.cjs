#!/usr/bin/env node
/* Historical aggregates only. Sources are existing signed archive payloads; no live/administrative writes. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const web=path.resolve(__dirname,'../umrah-catalogue/web-r1'),market=require(path.join(web,'advisorMarket117.js')),duration=require(path.join(web,'duration119.js'));
const F=['schema','catalogueVersion','baseBuild','baseRevision','baseSha256','issuedAt','expiresAt','dataSha256','dataBytes'];
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const stamp=x=>typeof x==='string'&&/^20\d\d-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(x)&&new Date(x).toISOString()===x;
const price=p=>Number.isFinite(p)&&p>0&&p<=100000000;
function readArchives(dir=path.join(web,'catalogue-live')){
 // Trust exactly the existing public catalogue verification key, not a key supplied by an archive.
 const verifier=fs.readFileSync(path.join(web,'catalogue-live/read-check-r189.html'),'utf8');
 const key=crypto.createPublicKey({key:JSON.parse(verifier.match(/const jwk=(\{[^\n]+\});/)[1]),format:'jwk'});
 const files=fs.readdirSync(dir).filter(n=>/^\d+-[a-f0-9]{64}\.json$/.test(n)).sort((a,b)=>parseInt(a)-parseInt(b));
 assert(files.length>0,'no archives');
 return files.map((name,i)=>{
  const bytes=fs.readFileSync(path.join(dir,name)),a=JSON.parse(fs.readFileSync(path.join(dir,name.replace(/\.json$/,'.attestation.json')),'utf8')),d=JSON.parse(bytes);
  assert.deepEqual(Object.keys(a).sort(),[...F,'signature'].sort());
  assert.equal(a.schema,1);assert.equal(a.catalogueVersion,parseInt(name));assert.equal(a.baseBuild,151);assert.match(a.baseRevision,/^[a-f0-9]{64}$/);assert.match(a.baseSha256,/^[a-f0-9]{64}$/);
  assert(stamp(a.issuedAt)&&stamp(a.expiresAt)&&Date.parse(a.expiresAt)>Date.parse(a.issuedAt)&&Date.parse(a.expiresAt)-Date.parse(a.issuedAt)<=86400000);
  assert.equal(a.dataBytes,bytes.length);assert.equal(a.dataSha256,sha(bytes));assert.equal(name,a.catalogueVersion+'-'+a.dataSha256+'.json');
  assert(crypto.verify('RSA-SHA256',Buffer.from(JSON.stringify(['safir-catalogue-attestation/v1',...F.map(f=>a[f])])),key,Buffer.from(a.signature,'base64url')),'archive signature invalid');
  assert.equal(d.schema,1);assert.equal(d.catalogueVersion,a.catalogueVersion);assert.equal(d.baseSha256,a.baseSha256);assert(Array.isArray(d.offers));assert(d.offers.every(o=>typeof o.id==='string'&&/^[\w-]{1,80}$/.test(o.id)));
  assert.equal(new Set(d.offers.map(o=>o.id)).size,d.offers.length,'duplicate archived ID');
  return {version:a.catalogueVersion,issuedAt:a.issuedAt,digest:a.dataSha256,offers:d.offers};
 }).map((a,i,all)=>{if(i){assert(a.version>all[i-1].version);assert(a.issuedAt>all[i-1].issuedAt)}return a});
}
function active(o,at){
 return !!o&&!o.paused&&!o.demo&&Number.isFinite(Date.parse(o.until))&&Date.parse(o.until)>Date.parse(at)&&(!o.start||(/^\d{4}-\d\d-\d\d$/.test(o.start)&&o.start>=at.slice(0,10)))&&Array.isArray(o.prices)&&o.prices.length===3&&o.prices.some(price);
}
function strictRows(a){
 const eligible=o=>active(o,a.issuedAt)&&!!String(o.sourceLabel||'').trim()&&!!String(o.period||'').trim()&&!!duration.duration(o)&&duration.currency(o)==='EGP';
 const partial=o=>!!(o.airfareUnknown108||o.estimateOnly106||o.flightExcluded105||/تذكرة الطيران غير مشمول|غير شامل[ة]? (?:تذكرة )?الطيران|بدون (?:تذكرة )?طيران/.test(String(o.excluded||'')+' '+String(o.title||'')));
 return market.rows({offers:a.offers,now:()=>Date.parse(a.issuedAt),eligible,partial,defaultCurrency:'EGP',ownerSource:()=>false}).filter(r=>r.serviceBasis222);
}
function compare(a,b){
 const first=new Map(a.offers.filter(o=>active(o,a.issuedAt)).map(o=>[o.id,o])),second=new Map(b.offers.filter(o=>active(o,b.issuedAt)).map(o=>[o.id,o]));
 let matched=0,termsSame=0,knownRoomPairs=0,changedRoomPairs=0,changedOffers=0;
 for(const [id,old] of first){
  const cur=second.get(id);if(!cur)continue;matched++;
  if(market.fareIdentity66(old)!==market.fareIdentity66(cur))continue;termsSame++;let changed=false;
  for(let r=0;r<3;r++){const x=old.prices[r],y=cur.prices[r];if(!price(x)||!price(y))continue;knownRoomPairs++;if(x!==y){changedRoomPairs++;changed=true}}
  if(changed)changedOffers++;
 }
 const oldStrict=new Map(strictRows(a).map(r=>[r.identity,r])),pairs=strictRows(b).filter(r=>oldStrict.has(r.identity)&&oldStrict.get(r.identity).serviceBasis222===r.serviceBasis222);
 const groups=[];
 for(const g of market.groups(pairs))for(const c of market.cohorts234(g)){
  if(!c.comparable||c.stats.count<3||c.stats.providers<2)continue;
  const before=market.statistical(c.rows.map(r=>oldStrict.get(r.identity))),after=c.stats;
  // If several different service cohorts share a category, keep them separate; never pool their medians.
  groups.push({season:c.season,airport:c.airport,days:c.days,room:c.room,count:after.count,providers:after.providers,previousMedian:before.median,nextMedian:after.median});
 }
 return {from:a.version,to:b.version,activeBefore:first.size,activeAfter:second.size,matched,termsSame,knownRoomPairs,changedRoomPairs,changedOffers,strictRoomPairs:pairs.length,groups};
}
function build(archives=readArchives()){
 return {schema:1,sources:archives.map(a=>({version:a.version,issuedAt:a.issuedAt,digest:a.digest,records:a.offers.length,activeRecords:a.offers.filter(o=>active(o,a.issuedAt)).length})),intervals:archives.slice(1).map((a,i)=>compare(archives[i],a)),whole:archives.length>1?compare(archives[0],archives.at(-1)):null};
}
if(require.main===module){
 const file=path.join(web,'advisorMarket117.js'),original=fs.readFileSync(file,'utf8'),report=build();
 const line='const ARCHIVE_HISTORY360='+JSON.stringify(report)+'; // generated by tools/safir-historical-prices360.cjs';
 const re=/^const ARCHIVE_HISTORY360=.*; \/\/ generated by tools\/safir-historical-prices360\.cjs$/m;
 assert(re.test(original),'missing archive history sentinel');
 const next=original.replace(re,line);
 if(process.argv.includes('--check'))assert.equal(next,original,'archived history changed: regenerate with tools/safir-historical-prices360.cjs');
 else fs.writeFileSync(file,next);
 console.log(JSON.stringify(report,null,2));
}
module.exports={readArchives,active,strictRows,compare,build};
