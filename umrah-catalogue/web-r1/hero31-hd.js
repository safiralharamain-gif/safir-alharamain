/* Website-only hero quality. Genuine site originals; fresh screenshots of same feature routes at 3x DPR.
 * Embedded originals kept as mobile and failed-load fallback. No alteration to signed app. */
;(()=>{
 const desktop=matchMedia('(min-width:720px)');
 const rules=document.createElement('style');
 rules.textContent=`@media(min-width:720px){
 #heroR4.hero131 .hero131-makkah,#heroR4.hero133[data-slide="0"] .hero131-makkah{
 background-image:url("hero31/makkah-original.jpg"),var(--photo-makkah);background-position:center 94%}
 #heroR4.hero133[data-slide="1"] .hero131-madina{
 background-color:#2c251f;background-repeat:no-repeat;background-image:linear-gradient(to right,transparent 0%,transparent calc(min(840px, 74vw) - 150px),#2c251f min(840px, 74vw)),url("hero31/madina-original.jpg"),var(--photo-madina);background-size:100% 100%,min(840px, 74vw) auto,min(840px, 74vw) auto;background-position:center,left 54%,left 54%}
 #heroR4.hero132 .hero132-feature img{image-rendering:auto}
 }`;
 document.head.append(rules);
 const orig=hero132Pictures;
 function path(idx){return 'hero31/feature-'+String(idx+1).padStart(2,'0')+'.webp'}
 function improve(idx,html){if(!desktop.matches||idx<3||idx>=23)return html;return html.replace('<img src="'+hero132Photos[idx-3].image+'"','<img data-hero31-feature="'+(idx-3)+'" src="'+path(idx-3)+'"')}
 hero132Pictures=function(i){return improve(i,orig(i))};
 document.addEventListener('error',e=>{const el=e.target;if(!(el instanceof HTMLImageElement)||!el.hasAttribute('data-hero31-feature'))return;let i=+el.dataset.hero31Feature;el.removeAttribute('data-hero31-feature');if(hero132Photos[i])el.src=hero132Photos[i].image;},true);
 function update(){const el=document.querySelector('#heroR4 .hero132-feature img');if(!el||heroIndexR4<3||heroIndexR4>=23)return;const i=heroIndexR4-3;if(desktop.matches){el.dataset.hero31Feature=String(i);el.src=path(i)}else{el.removeAttribute('data-hero31-feature');el.src=hero132Photos[i].image}}
 desktop.addEventListener('change',update);update();
})();
