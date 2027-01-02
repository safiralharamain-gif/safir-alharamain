/* Restore only missing long-preview pages from existing exact short-page bytes and immutable pins. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {missingLegacyPage,shortRef}=require('./generate-trip-previews.cjs'),root=path.resolve(__dirname,'..'),base='umrah-catalogue/web-r1/';
const raw=fs.readFileSync(path.join(root,base,'trip-preview-index204.js'),'utf8'),m=raw.match(/const entries=Object.freeze\((\{.*?\})\);/s);if(!m)throw Error('Missing pins');const pins=JSON.parse(m[1]);const pending=[];
for(const [id,entry] of Object.entries(pins)){
 const name=base+'trip/'+id+'/index.html',dest=path.join(root,name);if(fs.existsSync(dest))continue;
 if(!/^[A-Za-z0-9_-]{1,120}$/.test(id)||entry[0]!==shortRef(id)||!entry[2])throw Error('Invalid pin '+id);
 const img=path.join(root,entry[2].replace(/^\//,'')),hash=crypto.createHash('sha256').update(fs.readFileSync(img)).digest('hex');if(!path.basename(img).includes(hash.slice(0,16)))throw Error('Image does not match '+id);
 const short=fs.readFileSync(path.join(root,'p',entry[0],'index.html'),'utf8');if(!short.includes('name="safir-preview-id" content="'+id+'"')||!short.includes('https://safiralharamain.com'+entry[2]))throw Error('Short page mismatch '+id);
 const page=missingLegacyPage(root,{id},short,fs,path);if(!page)throw Error('Missing safe template');pending.push({name,dest,page,id});
}
if(process.argv.includes('--write'))for(const x of pending){fs.mkdirSync(path.dirname(x.dest),{recursive:true});fs.writeFileSync(x.dest,x.page,{flag:'wx'});}
console.log(JSON.stringify({missing:pending.length,ids:pending.map(x=>x.id),written:process.argv.includes('--write')}));
