/* Desktop service visual overlay. Existing actions, real catalogue and user choices unchanged. */
(()=>{'use strict';if(!matchMedia('(min-width:1280px)').matches)return;
const D=document,root=D.documentElement,name=location.pathname.split('/').pop().replace('.html','');
root.classList.add('safirServiceRef332');root.dataset.refService332=name;
const meta={
 travel:{title:'تحب تغيّر جو فين؟',sub:'اختار رحلتك، وإحنا معاك من أول الطريق.',art:'assets/img/inside-trip-imgs/matrouh.jpg'},
 hajj:{title:'ناوي تحج؟',sub:'ربنا يكتبها لك. شوف مستويات الحج، وقولنا إيه اللي يناسبك.',art:'assets/img/perf207/hajj-trips-960.webp'},
 hotels:{title:'عاوز تقعد فين؟',sub:'اختار مكان إقامتك، وقولنا إيه اللي محتاجه.',art:'assets/img/perf207/hotel-960.webp'},
 store:{title:'بتجهّز للسفر؟',sub:'شوف المستلزمات اللي ممكن تحتاجها في رحلتك.'},
 'haramain-guide':{title:'رحلتك خطوة بخطوة',sub:'شوف الأماكن اللي تهمك، وجهّز رحلتك قبل ما تسافر.',art:'assets/img/perf207/kaaba-1-960.webp'}
}[name];if(!meta)return;
function apply(){
 const hero=D.querySelector('main.wrap>.sf234Frame,main.wrap>section.hero:not([hidden]),main.wrap>section.storeHero:not([hidden])');if(!hero)return;
 if(!hero.querySelector('.refServiceIntro332')){
   const n=D.createElement('div');n.className='refServiceIntro332';n.innerHTML='<h2></h2><p></p>';n.querySelector('h2').textContent=meta.title;n.querySelector('p').textContent=meta.sub;
   hero.prepend(n);if(meta.art)hero.style.setProperty('--refServiceArt332','url("'+new URL(meta.art,location.href).pathname+'")');
 }
 if(name==='travel') for(const card of D.querySelectorAll('[data-dx-card]')){const summary=card.querySelector('.dxArtSummary235');if(summary&&!summary.querySelector('.refDestinationLabel333')){const label=D.createElement('span');label.className='refDestinationLabel333';label.textContent=card.dataset.destination||'';if(label.textContent)summary.prepend(label)}}
 if(name==='store'){const caption=hero.querySelector('.sf238Caption');if(caption&&caption.textContent!=='صورة توضيحية لمستلزمات السفر')caption.textContent='صورة توضيحية لمستلزمات السفر'}
 if(name==='travel'&&!D.querySelector('.refDestinationRail333')){
   const choices=[...D.querySelectorAll('.destinationChoice223')],sets=[['مرسى مطروح','مرسى مطروح','matrouh.jpg'],['بورسعيد','بورسعيد','port-said.jpg'],['الإسكندرية · اليخت','يوم على اليخت','yacht.jpg']];
   if(sets.every(x=>choices.some(b=>b.textContent.trim()===x[0]))){
    const rail=D.createElement('section');rail.className='refDestinationRail333';rail.setAttribute('aria-label','أفكار لرحلتك');const heading=D.createElement('h2');heading.textContent='رايح فين المرة الجاية؟';rail.append(heading);
    const row=D.createElement('div');row.className='refDestinationRow333';
    for(const [key,label,img] of sets){const b=D.createElement('button');b.type='button';b.className='refDestinationTile333';const pic=D.createElement('img');pic.src='assets/img/inside-trip-imgs/'+img;pic.loading='lazy';pic.alt='صورة للوجهة: '+label;const cap=D.createElement('span');cap.textContent=label;const sub=D.createElement('small');sub.textContent='شوف الوجهة';b.append(pic,cap,sub);b.onclick=()=>{const target=[...D.querySelectorAll('.destinationChoice223')].find(n=>n.textContent.trim()===key);if(!target)return;target.click();D.querySelector('.destinationPreview223')?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});target.focus({preventScroll:true})};row.append(b)}rail.append(row);hero.after(rail)
   }
 }
 if(name==='travel'&&!D.querySelector('.refIslamic332')){
   const sel=D.querySelector('#dx-islamic282');if(sel){const b=D.createElement('button');b.type='button';b.className='refIslamic332';b.setAttribute('aria-pressed',String(sel.value==='approved'));b.innerHTML='<span aria-hidden="true" class="refToggle332"></span><span>رحلات بالضوابط الإسلامية</span>';b.onclick=()=>{sel.value=sel.value==='approved'?'':'approved';if(sel.selectedIndex<0)sel.selectedIndex=0;sel.dispatchEvent(new Event('change',{bubbles:true}));b.setAttribute('aria-pressed',String(sel.value==='approved'));};sel.addEventListener('change',()=>b.setAttribute('aria-pressed',String(sel.value==='approved')));hero.append(b);}
 }
}
apply();let pending=false;new MutationObserver(()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;apply()})}}).observe(D.body,{childList:true,subtree:true});
})();
