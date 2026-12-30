/* Presentation-only catalogue polish. Existing routes, data and booking handlers stay intact. */
(()=>{
'use strict';
const D=document,mk=(tag,cls,text)=>{const n=D.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
 const route=screen=>()=>go(screen),link=path=>()=>{location.href=path};
 function list(mode){homeReset109();if(mode==='installments')payment154='installments';else if(mode)sortMode=mode;go('home');requestAnimationFrame(()=>goProgramsWebR2())}
 function hotels(city){window.safirExplorerCity205=city;window.safirExplorerTab66='';go('explorer118Page')}
 function activateHeading(node,fn){if(!node||node.dataset.heading205)return;const button=mk('button','catalogHeading205',node.textContent.trim()+' ←');button.type='button';button.onclick=fn;node.dataset.heading205='1';node.replaceChildren(button)}
 const destinations={
  home134Lowest:route('market117Page'),
  home134Newest:()=>list('latest60'),
  home134Install:()=>list('installments'),
  home134Makkah:()=>hotels('مكة المكرمة'),
  home134Madina:()=>hotels('المدينة المنورة'),
  home134Features:link('services/download.html'),
  home134Majlis:route('majlis106Main')
 };
 let pending=false;
 function scan(){pending=false;if(typeof active==='undefined'||active!=='home')return;
  for(const [id,fn] of Object.entries(destinations)){const rail=D.getElementById(id);activateHeading(rail?.parentElement?.querySelector('.home134-head h2'),fn)}
  activateHeading(D.querySelector('.stories121Title h2'),route('companies'));
  activateHeading(D.querySelector('.logoHeadR4 h2'),route('companies'));
  activateHeading(D.querySelector('.serviceHead139 h2'),()=>openPortal47());
  for(const note of D.querySelectorAll('.home134-note'))if(note.querySelector('strong')?.textContent.trim()==='آخر تحديثات الدليل')note.hidden=true;
  const old=D.querySelector('.account60Banner');if(old)old.hidden=true;
 }
 function queue(){if(!pending){pending=true;requestAnimationFrame(scan)}}
 const start=()=>{const p=D.getElementById('page');if(p){new MutationObserver(queue).observe(p,{childList:true,subtree:true});queue()}};
 if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start,{once:true});else start()
})();