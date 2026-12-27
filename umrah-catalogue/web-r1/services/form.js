'use strict';
document.querySelectorAll('form[data-service]').forEach(form=>{
 const preview=form.querySelector('#preview'),send=form.querySelector('#send-wa');
 form.addEventListener('input',()=>{preview.hidden=true;send.hidden=true;send.removeAttribute('href')});
 form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;let entries=[...new FormData(form)].filter(([k,v])=>String(v).trim());let lines=['السلام عليكم، استفسار من موقع سفير الحرمين',form.dataset.service,...entries.map(([k,v])=>k+': '+String(v).trim())];let message=lines.join('\n');preview.textContent=message;preview.hidden=false;send.href='https://wa.me/201150337383?text='+encodeURIComponent(message);send.hidden=false;preview.scrollIntoView({block:'nearest',behavior:'auto'});});
 form.addEventListener('reset',()=>{preview.hidden=true;send.hidden=true;send.removeAttribute('href')});
});
const search=document.getElementById('archive-search');
if(search){let cards=[...document.querySelectorAll('[data-archive-card]')],count=document.getElementById('archive-count');const norm=s=>String(s).normalize('NFKC').replace(/[\u064b-\u065f\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').toLowerCase();search.addEventListener('input',()=>{let q=norm(search.value.trim());let n=0;for(const c of cards){c.hidden=q&&!norm(c.textContent+" "+(c.dataset.search||"")).includes(q);if(!c.hidden)n++}count.textContent=n+' رحلة سابقة';})}

/* Same revision watcher, also on individual service pages. */
(()=>{const script=document.createElement("script");script.src="/umrah-catalogue/web-r1/live-update-r41.js?site=r41";script.defer=true;document.head.appendChild(script)})();
