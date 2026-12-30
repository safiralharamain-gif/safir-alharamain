#!/usr/bin/env node
/* Only prepares an append-only registry file; never writes feed, deploys or signs. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),{validate,reconcile}=require('../umrah-catalogue/web-r1/program-number206.js');
const PREFIX='globalThis.SafirNumberLedger206=Object.freeze(',SUFFIX=');';
function readLedger(p){const source=fs.readFileSync(p,'utf8').trim(),line=source.split('\n').filter(x=>x.startsWith(PREFIX));if(line.length!==1||!line[0].endsWith(SUFFIX))throw Error('invalid ledger source');return JSON.parse(line[0].slice(PREFIX.length,-SUFFIX.length))}
function readFeed(p){
 const text=fs.readFileSync(p,'utf8').trim();
 if(text.startsWith('{'))return JSON.parse(text);
 const prefix='const bundledFeed=';if(!text.startsWith(prefix))throw Error('input must be feed JSON or bundled data.js');
 let level=0,quoted=false,escaped=false,end=-1;for(let i=prefix.length;i<text.length;i++){const ch=text[i];if(quoted){if(escaped)escaped=false;else if(ch==='\\')escaped=true;else if(ch==='"')quoted=false;continue}if(ch==='"')quoted=true;else if(ch==='{')level++;else if(ch==='}'&&--level===0){end=i+1;break}}
 if(end<0)throw Error('invalid bundled feed');return JSON.parse(text.slice(prefix.length,end));
}
const format=x=>'/* Safir append-only public program numbers; generate only with reconcile-program-numbers206.cjs. */\n'+PREFIX+JSON.stringify(x)+SUFFIX+'\n';
function main(){
 const [oldPath,feedPath,output]=process.argv.slice(2);
 if(!oldPath||!feedPath||!output||process.argv.length!==5)throw Error('usage: node tools/reconcile-program-numbers206.cjs <existing-ledger.js> <feed.json|data.js> <new-ledger.js|--check>');
 const old=readLedger(oldPath);validate(old);const f=readFeed(feedPath),next=reconcile(old,f.offers);
 if(output==='--check'){console.log(JSON.stringify({known:old.entries.length,missing:next.entries.length-old.entries.length,next:old.next}));if(next.entries.length!==old.entries.length)process.exitCode=2;return}
 if(path.resolve(output)===path.resolve(oldPath)||path.resolve(output)===path.resolve(feedPath))throw Error('output must be a separate new file');
 // Verify that the old registry prefix including deleted and archived items is identical.
 if(JSON.stringify(next.entries.slice(0,old.entries.length))!==JSON.stringify(old.entries))throw Error('registry is not append-only');
 fs.writeFileSync(output,format(next),{flag:'wx'});console.log(JSON.stringify({prior:old.entries.length,added:next.entries.length-old.entries.length,total:next.entries.length,next:next.next}));
}
if(require.main===module){try{main()}catch(e){console.error(e.message);process.exitCode=1}}
module.exports={readLedger,readFeed,format};
