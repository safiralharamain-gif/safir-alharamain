/* R95 presentation-only formatting. Never edit source data, prices, URLs or input values. */
;(()=>{'use strict';
 const doc=document, digitMap='٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹';
 const western=s=>String(s).replace(/[٠-٩۰-۹]/g,c=>String(digitMap.indexOf(c)%10));
 const pref=()=>typeof prefs!=='undefined'&&prefs.arabic?'ar-EG':'en-US';
 const displayNum=n=>Number(n).toLocaleString(pref(),{useGrouping:false});
 const norm=s=>western(s).replace(/\s+/g,' ').trim();
 const strictDate=s=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return '';const v=new Date(s+'T00:00:00Z');if(!Number.isFinite(v.valueOf())||v.toISOString().slice(0,10)!==s)return '';return new Intl.DateTimeFormat(pref()==='ar-EG'?'ar-EG-u-nu-arab':'ar-EG-u-nu-latn',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC',calendar:'gregory'}).format(v)};
 const monthRx=/^(\d{1,2})\s+(يناير|فبراير|مارس|أبريل|ابريل|مايو|يونيو|يوليو|أغسطس|اغسطس|سبتمبر|أكتوبر|اكتوبر|نوفمبر|ديسمبر)\s+(\d{4})$/u;
 const set=(e,v)=>{if(e&&e.textContent!==v)e.textContent=v};
 function dayText(v){const m=norm(v).match(/^(\d{1,3})\s+يوم(?:ًا|ا|ان|ين)?$|^(\d{1,3})\s+أيام$/u);if(!m)return '';const n=Number(m[1]||m[2]);if(n<1||n>365)return '';return displayNum(n)+' '+(n===2?'يومان':n>=3&&n<=10?'أيام':n>=11?'يومًا':'يوم')}
 function dateText(v){let s=norm(v),d=strictDate(s);if(d)return d;let m=s.match(monthRx);return m?displayNum(m[1])+' '+m[2]+' '+displayNum(m[3]):''}
 // Keep source-specific titles/notes. Only exact, redundant detail labels are hidden.
 function formatView(){
  const page=doc.getElementById('page');if(!page)return;
  for(const e of page.querySelectorAll('.program106meta>span')){
   if(e.children.length)continue;
   const raw=e.dataset.design95Original||e.textContent, val=dayText(raw)||dateText(raw);
   if(val){e.dataset.design95Original=raw;set(e,val)}
  }
  for(const e of page.querySelectorAll('.status60Tab>small,.status60Month>small')){
   if(e.children.length)continue;const m=norm(e.textContent).match(/^(\d+)\s+برنامج(?:ًا|ا|ان|ين)?$|^(\d+)\s+برامج$/u);
   if(m){const n=Number(m[1]||m[2]);set(e,displayNum(n)+' '+(n===0?'برامج':n>=3&&n<=10?'برامج':n>=11?'برنامجًا':'برنامج'))}
  }
  if(doc.body.dataset.view!=='details')return;
  const title=page.querySelector('.top h2'),visual=page.querySelector('.offerVisual.programCard106'),first=visual?.closest('section.card');
  if(!title||!visual||!first)return;
  const duplicate=(e,yes)=>{if(!e)return;if(yes){if(!e.hasAttribute('data-design95-duplicate'))e.setAttribute('data-design95-duplicate','')}else e.removeAttribute('data-design95-duplicate')};
  const cardTitle=visual.querySelector('.program106title'),meta=[...visual.querySelectorAll('.program106meta>span')],tag=first.querySelector(':scope>.tag');
  duplicate(cardTitle,!!cardTitle&&norm(cardTitle.textContent)===norm(title.textContent));
  const period=meta[0]?.dataset.design95Original||meta[0]?.textContent||'';
  duplicate(tag,!!tag&&norm(tag.textContent)===norm(period));
  const days=norm(meta[1]?.dataset.design95Original||meta[1]?.textContent||'').match(/^(\d{1,3})\s+يوم(?:ًا|ا|ان|ين)?$|^(\d{1,3})\s+أيام$/u);
  const n=days?.[1]||days?.[2];
  duplicate(meta[1],!!n&&new RegExp('(?:^|[^0-9])'+n+'\\s+(?:يوم|أيام)','u').test(norm(period)));
  const source=first.querySelector(':scope>.sourceLine');if(source&&!source.children.length){const raw=source.dataset.design95Original||source.textContent,m=raw.match(/^(.*? · )(\d{4}-\d{2}-\d{2})$/u);if(m){const d=strictDate(m[2]);if(d){source.dataset.design95Original=raw;set(source,m[1]+d)}}}
  for(const row of first.querySelectorAll(':scope>.row.line')){
   const label=row.querySelector('span'),value=row.querySelector('b');if(!label||!value||value.children.length)continue;
   if(!['سعر الطفل','سعر الرضيع'].includes(label.textContent.trim()))continue;
   const original=value.dataset.design95Original||norm(value.textContent);
   if(!/^\d{1,9}(?:\.\d{1,2})?$/.test(original)||Number(original)<=0)continue;
   const v=Number(original);value.dataset.design95Original=original;set(value,Number(v).toLocaleString(pref())+' ج');
  }
 }
 let busy=false;
 function schedule(){if(!busy){busy=true;requestAnimationFrame(()=>{busy=false;formatView()})}}
 function boot(){const page=doc.getElementById('page');if(!page)return;new MutationObserver(schedule).observe(page,{childList:true,subtree:true});new MutationObserver(schedule).observe(doc.body,{attributes:true,attributeFilter:['data-view']});schedule()}
 if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
