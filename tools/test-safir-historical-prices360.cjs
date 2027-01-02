const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {readArchives,build,compare}=require('./safir-historical-prices360.cjs');
const all=readArchives(),report=build(all.slice(0,4));assert.equal(report.sources.length,4);assert.equal(build(all).sources.length,all.length);
assert.deepEqual(report.sources.map(x=>x.records),[396,396,396,396]);
assert.equal(report.whole.termsSame,368);assert.equal(report.whole.knownRoomPairs,1097);assert.equal(report.whole.changedRoomPairs,0);assert.equal(report.whole.groups.length,0);
let n=5;
const make=(id,company,price)=>({id,company,title:'عمرة شعبان',period:'شعبان',days:15,start:'2027-02-01',until:'2027-02-01T00:00:00Z',airport:'برج العرب',hotel:'فندق أ',madina:'فندق ب',prices:[price,price+5000,price+10000],currency:'EGP',included:'الطيران مشمول والإقامة',excluded:'الوجبات الإضافية',meals:'إفطار',sourceLabel:'إعلان الشركة',verified:'2026-12-29',flightIncluded:true});
const A={version:1,issuedAt:'2026-12-29T20:00:00.000Z',offers:[make('a','أ',40000),make('b','ب',45000),make('c','ب',50000)]};
const B={version:2,issuedAt:'2026-12-30T20:00:00.000Z',offers:[make('a','أ',41000),make('b','ب',46000),make('c','ب',51000)]};
let p=compare(A,B);assert.equal(p.knownRoomPairs,9);assert.equal(p.changedRoomPairs,9);assert.equal(p.groups.length,3);assert.equal(p.groups.find(g=>g.room===0).previousMedian,45000);assert.equal(p.groups.find(g=>g.room===0).nextMedian,46000);n++;
function altered(fn){let x=structuredClone(B);fn(x);return compare(A,x)}
assert.equal(altered(x=>x.offers[1].meals='عشاء').groups.length,0);n++;
assert.equal(altered(x=>x.offers[0].airport='القاهرة').groups.length,0);n++;
assert.equal(altered(x=>x.offers[0].days=14).groups.length,0);n++;
assert.equal(altered(x=>x.offers[0].prices[0]=null).groups.filter(g=>g.room===0).length,0);n++;
assert.equal(altered(x=>x.offers[0].paused=true).groups.length,0);n++;
assert.equal(altered(x=>x.offers[0].until='2026-12-30T00:00:00Z').groups.length,0);n++;
assert.equal(altered(x=>x.offers[0].notes='فرق سعر الطيران').groups.length,0);n++;
assert.equal(altered(x=>x.offers[0].company='ب').groups.length,0);n++;
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'safir-history-'));
try{
 const source=path.resolve(__dirname,'../umrah-catalogue/web-r1/catalogue-live'),file=fs.readdirSync(source).find(f=>/^1-[a-f0-9]{64}\.json$/.test(f)),att=file.replace(/\.json$/,'.attestation.json');fs.copyFileSync(path.join(source,file),path.join(dir,file));fs.copyFileSync(path.join(source,att),path.join(dir,att));assert.equal(readArchives(dir).length,1);n++;
 fs.appendFileSync(path.join(dir,file),' ');assert.throws(()=>readArchives(dir));n++;fs.copyFileSync(path.join(source,file),path.join(dir,file));
 const a=JSON.parse(fs.readFileSync(path.join(dir,att)));a.signature='A'+a.signature.slice(1);fs.writeFileSync(path.join(dir,att),JSON.stringify(a));assert.throws(()=>readArchives(dir));n++;
}finally{fs.rmSync(dir,{recursive:true,force:true})}
console.log(n+' historical evidence/aggregation tests PASS');
