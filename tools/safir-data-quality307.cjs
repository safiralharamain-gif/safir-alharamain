// Read-only review of Safir's own published catalogue. No inferred dates,
// external scrapes, price writes, or changes to existing IDs.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict'),crypto=require('crypto');
const root=path.resolve(__dirname,'../umrah-catalogue/web-r1'),raw=fs.readFileSync(path.join(root,'data.js'));
const ctx={};vm.createContext(ctx);vm.runInContext(String(raw)+'\n;globalThis.reviewData307=bundledFeed;',ctx);
const rows=ctx.reviewData307.offers,api=require(path.join(root,'duration119.js')),old=api.dates;
const base={start:'2027-02-02',period:'2–16 فبراير 2027 · استقبال رمضان',days:15,sourceLabel:'إعلان موثق',verified:'2026-12-26'};
assert.equal(old(base).end,'2027-02-16');assert.equal(old(base).source,'period');
for(const o of [
 {...base,period:'2–16 فبراير'},
 {...base,period:'2–16 شعبان 1448'},
 {...base,start:'2027-02-03'},
 {...base,days:14},
 {...base,period:'2–31 فبراير 2027',days:30},
 {...base,period:'2–3 فبراير 2027',days:2},
 {...base,period:'2–16 فبراير 2027 أو 3–17 فبراير 2027'},
 {...base,sourceLabel:''},
 {...base,verified:'invalid'},
 {...base,period:'2 فبراير 2027',days:15},
 ])assert.equal(old(o).end,'',JSON.stringify(o));
const conflict=old({...base,returnDate:'2027-02-15'});
assert.equal(conflict.end,'');assert.equal(conflict.conflict,true);
const known=rows.filter(o=>!o.returnDate&&!o.end&&old(o).end),missing=rows.filter(o=>!old(o).end),conflicts=rows.filter(o=>api.dateDurationIssue(o));
const result={dataSha256:crypto.createHash('sha256').update(raw).digest('hex'),count:rows.length,fields:{startMissing:rows.filter(o=>!o.start).length,directReturnMissing:rows.filter(o=>!o.returnDate&&!o.end).length,airportMissing:rows.filter(o=>!o.airport).length,airportEmptyOrExplicitlyUnknown:rows.filter(o=>!o.airport||/^(?:غير مذكور بالإعلان|غير محدد)$/.test(o.airport)).length,airportQualifiedNeedsReview:rows.filter(o=>typeof o.airport==='string'&&/يحتاج تأكيد/.test(o.airport)).length,durationMissing:rows.filter(o=>!o.days).length,quadPriceMissing:rows.filter(o=>!(o.prices?.[0]>0)).length,triplePriceMissing:rows.filter(o=>!(o.prices?.[1]>0)).length,doublePriceMissing:rows.filter(o=>!(o.prices?.[2]>0)).length},effective:{dateInRecordedAd:known.map(o=>({id:o.id,sourceLabel:o.sourceLabel,period:o.period,start:old(o).start,return:old(o).end,duration:api.duration(o)})),returnStillMissing:missing.length,conflicts:conflicts.map(o=>({id:o.id,period:o.period,days:o.days,issue:api.dateDurationIssue(o)}))}};
for(const id of ['beh2297_101_0','beh2297_101_1']){const o=rows.find(o=>o.id===id);assert.ok(o);assert.equal(old(o).end,'2027-02-16');assert.equal(api.duration(o),15)}
const silver=rows.find(o=>o.id==='branch525_107_0');assert.ok(silver);assert.equal(api.duration(silver),null);assert.match(api.dateDurationIssue(silver),/11/);
console.log(JSON.stringify(result,null,2));
