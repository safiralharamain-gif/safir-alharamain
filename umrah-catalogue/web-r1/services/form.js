'use strict';
document.querySelectorAll('form[data-service]').forEach(form=>{
 const preview=form.querySelector('#preview'),send=form.querySelector('#send-wa');
 const activityBrand111=['سفير الحج','سفير الرحلات','سفير الطيران','سفير النقل','سفير التأشيرات'].includes(form.dataset.serviceBrand)?form.dataset.serviceBrand:null;
 form.addEventListener('input',()=>{preview.hidden=true;send.hidden=true;send.removeAttribute('href')});
 form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;let entries=[...new FormData(form)].filter(([k,v])=>String(v).trim());let lines=['📩 الرسالة دي جاية من '+((navigator.userAgent||'').split(/\s+/).includes('SafirLiveApp/40')?'تطبيق':'موقع')+' سفير','',(activityBrand111?'السلام عليكم، عندي استفسار من خلال '+activityBrand111:'السلام عليكم، استفسار من سفير الحرمين'),form.dataset.service,...entries.map(([k,v])=>k+': '+String(v).trim())];let message=lines.join('\n');preview.textContent=message;preview.hidden=false;send.href='https://wa.me/201150337383?text='+encodeURIComponent(message);send.hidden=false;preview.scrollIntoView({block:'nearest',behavior:'auto'});});
 form.addEventListener('reset',()=>{preview.hidden=true;send.hidden=true;send.removeAttribute('href')});
});
const search=document.getElementById('archive-search');
if(search){let cards=[...document.querySelectorAll('[data-archive-card]')],count=document.getElementById('archive-count');const norm=s=>String(s).normalize('NFKC').replace(/[\u064b-\u065f\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').toLowerCase();search.addEventListener('input',()=>{let q=norm(search.value.trim());let n=0;for(const c of cards){c.hidden=q&&!norm(c.textContent+" "+(c.dataset.search||"")).includes(q);if(!c.hidden)n++}count.textContent=n+' رحلة سابقة';})}

/* Same revision watcher, also on individual service pages. */
(()=>{if([...document.scripts].some(s=>s.src.includes("/live-update-r41.js")))return;const script=document.createElement("script");script.src="/umrah-catalogue/web-r1/live-update-r41.js?site=r111";script.defer=true;document.head.appendChild(script)})();

/* R43: app-only chrome shared by all public service pages. */
(()=>{if(!(navigator.userAgent||'').split(/\s+/).includes('SafirLiveApp/40'))return;
document.documentElement.classList.add('safirService43');

const n=document.createElement('nav');n.className='safirServiceNav43';n.setAttribute('aria-label','التنقل في سفير');
const base='/umrah-catalogue/web-r1/',tabs=[['الرئيسية','','M3 10L12 3L21 10V21H15V14H9V21H3Z'],['الشركات','?section=companies','M3 21H21M5 21V3H15V21M15 10H20V21M8 7H12M8 11H12'],['المقارنة','?section=compare','M2 4H5L8 16H19L22 7H6M11 20A1 1 0 1 1 9 20A1 1 0 1 1 11 20M19 20A1 1 0 1 1 17 20A1 1 0 1 1 19 20'],['المفضلة','?section=favorites','M12 21L3 12C-3 4 8 0 12 7C16 0 27 4 21 12Z'],['خدماتك','?section=tools','M4 6H20M4 12H20M4 18H20']];
for(const [label,path,d]of tabs){const a=document.createElement('a');a.href=base+path;a.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg><span>'+label+'</span>';if(label==='خدماتك')a.className='sel';n.append(a)}
document.body.append(n)
})();
