/* Public business contacts approved by Safir's owner. One closed registry for
   all catalogue selectors, web dialing/copying and the public contact page. */
(()=>{'use strict';
 const source=[
  ['office','المكتب','01155011636',true],
  ['janna','جنى','01200207235',false],
  ['norhan','نورهان','01040558052',true],
  ['mai','مي','01200208245',false],
  ['ahmed','أحمد الشريف','01150337383',true],
  ['nesma','نسمة','01206858005',true],
  ['amira','أميرة','01121024354',false]
 ];
 const list=Object.freeze(source.map(([id,label,phone,legacyNativeDial])=>{
  if(!/^01[0125]\d{8}$/.test(phone))throw Error('Invalid public number');
  const international='+20'+phone.slice(1);
  return Object.freeze({id,label,phone,international,wa:international.slice(1),legacyNativeDial});
 }));
 if(new Set(list.map(x=>x.international)).size!==list.length)throw Error('Duplicate public number');
 const find=n=>list.find(c=>c.international===n)||null;
 const office=list.find(c=>c.id==='office'),owner=list.find(c=>c.id==='ahmed');
 const native=()=>String(navigator.userAgent||'').split(/\s+/).includes('SafirLiveApp/40');
 // The existing signed APK's native tel policy knows four numbers. Don't bypass
 // this policy or promise direct dialing for the added contacts in that version.
 const canDial=(number)=>!!find(number)&&(!native()||find(number).legacyNativeDial);
 window.SafirBusinessContacts168=Object.freeze({list,office,owner,find,native,canDial});
 const make=(tag,text,cls)=>{const el=document.createElement(tag);if(text)el.textContent=text;if(cls)el.className=cls;return el};
 async function copyNumber(c,host){
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(c.phone);host.textContent='تم نسخ الرقم';return}}catch(_){}
  const input=make('input');input.value=c.phone;input.readOnly=true;input.dir='ltr';input.setAttribute('aria-label','رقم الهاتف للنسخ اليدوي');host.replaceChildren(input);input.focus();input.select();
 }
 function renderContactPage(){
  const grid=document.querySelector('[data-business-contact-grid168]');if(!grid)return;
  grid.replaceChildren(...list.map(c=>{
   const article=make('article','','card'),name=make('h3',c.label+(c.id==='office'?' · الاختيار الافتراضي':'')),number=make('p',c.phone),actions=make('div','','actions'),status=make('p','','note');
   number.dir='ltr';status.setAttribute('role','status');article.dataset.contactId=c.id;
   let dial;if(canDial(c.international)){dial=make('a','اتصال','btn light');dial.href='tel:'+c.international}
   else{dial=make('button','انسخ الرقم للاتصال','btn light');dial.type='button';dial.addEventListener('click',()=>copyNumber(c,status))}
   const wa=make('a','واتساب','btn red');wa.href='https://wa.me/'+c.wa;
   const copy=make('button','نسخ الرقم','btn light');copy.type='button';copy.addEventListener('click',()=>copyNumber(c,status));
   actions.append(dial,wa,copy);article.append(name,number,actions,status);return article;
  }));
  const footerTel=document.querySelector('[data-business-office-tel168]'),footerWa=document.querySelector('[data-business-office-wa168]');
  if(footerTel){footerTel.href='tel:'+office.international;footerTel.textContent=office.phone}
  if(footerWa)footerWa.href='https://wa.me/'+office.wa;
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',renderContactPage,{once:true});else renderContactPage();
})();
