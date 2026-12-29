/* Safir R62: one clearly labelled, non-tracking first-party advertising enquiry. */
;(()=>{
  'use strict';
  if(window.safirAdSlot62)return;
  window.safirAdSlot62=true;
  const ID='advertiseSlot62';
  let scheduled=false;
  const E=(tag,cls,copy)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(copy!==undefined)el.textContent=copy;return el};
  function isFiltered(){
    if(document.querySelector('.r25SearchActive'))return true;
    // Read existing catalogue state without writing it.
    return !!((typeof q!=='undefined'&&String(q).trim())||
      (typeof area!=='undefined'&&area)||(typeof airport!=='undefined'&&airport)||
      (typeof limit!=='undefined'&&limit)||(typeof region!=='undefined'&&region)||
      (typeof chip!=='undefined'&&chip&&chip!=='الكل')||(typeof payment154!=='undefined'&&payment154!=='all')||(typeof room!=='undefined'&&room!==0)||
      (typeof dateFrom!=='undefined'&&dateFrom)||(typeof dateTo!=='undefined'&&dateTo)||
      (typeof durationMin!=='undefined'&&durationMin)||(typeof durationMax!=='undefined'&&durationMax)||
      (typeof searchCompany!=='undefined'&&searchCompany));
  }
  function create(){
    const section=E('aside','advertiseSlot62');section.id=ID;section.setAttribute('aria-labelledby','advTitle62');
    const icon=E('div','advertiseIcon62','✦');icon.setAttribute('aria-hidden','true');
    const copy=E('div','advertiseText62');
    copy.append(E('span','advertiseLabel62','مساحة إعلانية'),E('h2','advertiseTitle62','أعلن عن شركتك هنا'),E('p','','عرّف جمهور سفير بخدمات شركتك السياحية.'));
    copy.querySelector('h2').id='advTitle62';
    const link=E('a','advertiseCta62','احجز مساحة إعلانية');link.href='/umrah-catalogue/web-r1/services/advertise.html';
    section.append(icon,copy,link);
    return section;
  }
  function arrange(){
    scheduled=false;
    const page=document.getElementById('page'),home=document.body.dataset.view==='home';
    const current=document.getElementById(ID);
    if(!page||!home){current?.remove();return}
    const anchor=page.querySelector('.webToolPair34');
    if(!anchor){current?.remove();return}
    if(isFiltered()){current?.remove();return}
    if(!current){anchor.after(create());return}
    if(anchor.nextElementSibling!==current)anchor.after(current);
  }
  function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(arrange)}}
  function start(){const page=document.getElementById('page');if(!page)return;new MutationObserver(queue).observe(page,{childList:true,subtree:true});page.addEventListener('input',queue,{passive:true});page.addEventListener('change',queue,{passive:true});queue()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
