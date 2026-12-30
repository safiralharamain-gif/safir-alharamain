/* Safir-owned catalogue display: use existing city art and generic service illustrations instead of obsolete UI screenshots.
   Feature routes, text, CTA, swipe, automatic rotation and system reduced-motion settings remain in ui.js. */
;(()=>{
 const rules=document.createElement('style');
 rules.textContent=`@media(min-width:720px){
 #heroR4.hero131 .hero131-makkah,#heroR4.hero133[data-slide="0"] .hero131-makkah{
 background-image:url("hero31/makkah-original.jpg"),var(--photo-makkah);background-position:center 94%}
 #heroR4.hero133[data-slide="1"] .hero131-madina{
 background-color:#2c251f;background-repeat:no-repeat;background-image:linear-gradient(to right,transparent 0%,transparent calc(min(840px, 74vw) - 150px),#2c251f min(840px, 74vw)),url("hero31/madina-original.jpg"),var(--photo-madina);background-size:100% 100%,min(840px, 74vw) auto,min(840px, 74vw) auto;background-position:center,left 54%,left 54%}
 }
 #heroR4.hero132 .hero205-feature{max-width:640px;width:100%;min-width:0;overflow:hidden;box-sizing:border-box;display:grid!important;grid-template-rows:minmax(0,1fr) auto;aspect-ratio:3/2;max-height:100%;background:#f3ebd9;border:1px solid #dfcba4;border-radius:15px}
 #heroR4.hero132 .hero205-frame{width:100%;height:100%;min-width:0;min-height:0;aspect-ratio:auto;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr);gap:3px;background:#e0d2b5}
 #heroR4.hero132 .hero205-frame.hero205-double{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
 #heroR4.hero132 .hero205-frame picture{display:block;min-width:0;min-height:0;width:100%;height:100%;overflow:hidden}
 #heroR4.hero132 .hero205-frame picture img{display:block;width:100%!important;height:100%!important;min-height:0!important;max-height:none!important;aspect-ratio:auto!important;object-fit:cover!important;image-rendering:auto;background:#f4eddb}
 #heroR4.hero132 .hero205-frame picture[data-art="brand"] img{object-fit:contain!important}
 #heroR4.hero132 .hero205-frame picture[data-art="bus"] img{object-position:32% center}
 #heroR4.hero132 .hero205-feature figcaption{font-size:clamp(10px,1.1vw,14px);line-height:1.3;padding:5px 7px;color:#4d3d28;background:#f3ebd9;text-align:center;overflow-wrap:anywhere}
 #heroR4.hero132 .hero205-frame picture{animation:safirHero205Enter 650ms ease-out both}
 @keyframes safirHero205Enter{from{opacity:.35;transform:scale(1.018)}to{opacity:1;transform:none}}
 #heroR4[data-paused="true"] .hero205-frame picture,.home134-paused #heroR4 .hero205-frame picture{animation:none!important}
 html.safirNative43 #heroR4.hero132 .hero205-feature{display:grid!important;grid-template-rows:minmax(0,1fr) auto;min-height:0!important}
 html.safirNative43 #heroR4.hero132 .hero205-frame{height:100%;min-height:0;aspect-ratio:auto}
 @media(max-width:649px){#heroR4.hero132 .hero205-feature{max-width:100%;height:clamp(145px,46vw,205px);aspect-ratio:auto}#heroR4.hero132 .hero205-feature figcaption{font-size:10px;padding:4px}}
 @media(prefers-reduced-motion:reduce){#heroR4 .hero205-frame picture{animation:none!important;transform:none!important;opacity:1!important}}
 `;
 document.head.append(rules);
 const orig=hero132Pictures;
 const art={
  makkah:{file:'hero31/makkah-city-384.webp',wide:'hero31/makkah-city-768.webp',alt:'مكة المكرمة – صورة للحرم وليست فندقًا'},
  madina:{file:'hero31/madina-city-384.webp',wide:'hero31/madina-city-768.webp',alt:'المدينة المنورة – صورة للمسجد النبوي وليست فندقًا'},
  bus:{file:'hero31/road-205-384.webp',wide:'hero31/road-205-768.webp',alt:'صورة توضيحية للسفر البري؛ ليست وسيلة نقل رحلة بعينها'},
  coast:{file:'hero31/coast-205-384.webp',wide:'hero31/coast-205-768.webp',alt:'صورة عامة لوجهة ساحلية؛ ليست إعلان رحلة'},
  brand:{file:'media/og/safir.jpg',alt:'صورة تعريفية لهوية سفير الحرمين'}
 };
 const slideArt=[
  ['makkah','madina'],['brand'],['makkah','madina'],['makkah'],['bus'],['brand'],['madina','makkah'],['madina'],['bus','makkah'],['brand'],['makkah'],['madina'],['makkah','madina'],['bus'],['coast'],['bus'],['makkah'],['madina'],['bus'],['brand']
 ];
 function caption(keys){if(keys.length===2&&keys.every(k=>k==='makkah'||k==='madina'))return 'صور عامة للحرمين، وليست صور الفنادق';if(keys.length===2)return 'صور توضيحية للسفر ومكة، وليست تفاصيل رحلة بعينها';return({makkah:'صورة عامة لمكة المكرمة',madina:'صورة عامة للمدينة المنورة',bus:'صورة توضيحية للسفر البري',coast:'صورة عامة لوجهة ساحلية',brand:'هوية سفير الحرمين'})[keys[0]]}
 function pict(key){const a=art[key]||art.brand;const responsive=a.wide?' srcset="'+a.file+' 384w, '+a.wide+' 768w" sizes="(max-width: 649px) 45vw, (max-width: 1049px) 52vw, 640px"':'';return '<picture data-art="'+key+'"><img data-safir-hero205 src="'+a.file+'"'+responsive+' alt="'+a.alt+'" width="768" height="480" loading="eager" decoding="async"></picture>'}
 function improve(i){if(i<3)return orig(i);const keys=slideArt[i-3]||['brand'];return '<figure class="hero132-feature hero205-feature"><div class="hero205-frame'+(keys.length>1?' hero205-double':'')+'">'+keys.map(pict).join('')+'</div><figcaption>'+caption(keys)+'</figcaption></figure>'}
 hero132Pictures=improve;
 document.addEventListener('error',e=>{const img=e.target;if(!(img instanceof HTMLImageElement)||!img.hasAttribute('data-safir-hero205'))return;const f=img.closest('.hero205-feature');if(img.dataset.hero205Fallback==='1'){img.hidden=true;return}img.dataset.hero205Fallback='1';img.removeAttribute('srcset');img.removeAttribute('sizes');img.src=art.brand.file;img.alt=art.brand.alt;img.parentElement.dataset.art='brand';if(f){const cap=f.querySelector('figcaption');if(cap)cap.textContent='صور عامة توضيحية لهوية سفير'}},true);
 const holder=document.querySelector('#heroR4 .hero131-pictures');if(holder&&heroIndexR4>=3)holder.innerHTML=improve(heroIndexR4);
})();
