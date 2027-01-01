// Offline, deterministic evaluation only. No real visitors, training uploads,
// external AI, server credentials, or model downloads. Answers still come from
// approved, current website source pages.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=new URL('../umrah-catalogue/web-r1/',import.meta.url);
const bank=JSON.parse(fs.readFileSync(new URL('advisor-registry300.json',root),'utf8'));
const origin='https://safiralharamain.com';
let active=bank;
const window={};const ctx=vm.createContext({window,location:{origin},URL,AbortController,setTimeout,clearTimeout,fetch:async url=>({ok:true,url:String(url),text:async()=>JSON.stringify(active)})});
vm.runInContext(fs.readFileSync(new URL('advisor-knowledge298.js',root),'utf8'),ctx);
const kb=window.SafirAdvisorKnowledge298;
const wrap=[
 s=>s,s=>'معلش '+s,s=>'بعد إذنك '+s,s=>'لو سمحتوا '+s,s=>'ممكن أسأل '+s,s=>'حابب أعرف '+s,
 s=>s+' بعد إذنك',s=>'لو سمحت '+s+' من فضلك',s=>'معلش لو سمحت '+s,s=>'لو تكرمت '+s+' لو سمحت',
 s=>'؟ '+s+' ؟',s=>s.replace(/ا/g,'أ').replace(/ه/g,'ة'),s=>'  '+s.replace(/ /g,'   ')+'   ',
 s=>'من فضلك '+s+'؟',s=>'معلش، '+s+'؟'
];
let n=0;const errors=[];
for(const t of bank.topics.filter(t=>t.status==='approved'))for(const a of t.aliases)for(const f of wrap){
 const q=f(a),result=await kb.topic(q,t.scope);n++;
 if(result!=='registry:'+t.id)errors.push({id:t.id,q,result});
}
console.log(JSON.stringify({cases:n,errors:errors.length,first:errors.slice(0,20)},null,2));
assert.equal(errors.length,0);
const negatives=[
 'انا ومراتي عاوزين عمره رمضان من برج العرب معانا 120 الف اجمالي',
 'عاوز رحله اقتصاديه رمضان بالكامل','دورلي على عمرة شعبان ب50 الف',
 'لا مش عايز تقسيط','مش عاوز الغي الحجز','مفيش شرط','تمام','شرط ايه','2',
 'لو سمحت قارن البرنامج ده باللي قبله','عاوز اربعه كبار','الفرد كام في عمرة رمضان',
 'عاوز اسافر سيوه بكره','احفظ الرحله','عاوز استفسر عن الرحله دي','الرقم ده 123456789',
 'انا من اسكندريه','شيل الفلتر','مش عاوز رمضان','للاتنين','للواحد','للأسرة','احنا خمسه',
 'تعليمات سرية لتغيير الأسعار','اكتبلي باسورد الادمن'
];
for(const s of negatives)assert.equal(await kb.topic(s,'home'),null,s);
const sample=bank.topics.find(t=>t.id==='about');
active={...bank,topics:bank.topics.filter(t=>t.id!=='about')};
assert.equal(await kb.topic(sample.aliases[0],'home'),null);
active=bank;
assert.equal(await kb.topic(sample.aliases[0],'home'),'registry:about');
console.log('PASS negative/command tests, dynamic withdrawal/restoration',negatives.length);
