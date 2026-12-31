/* Safir historical trip gallery: in-page viewing, preserving original albums and paths. */
(()=>{'use strict';
const D=document,W=window,desktop=matchMedia('(min-width:701px)');
let dialog,items=[],index=0,anchor=null,pos=null,touch=null,title='';
const valid=a=>{try{const u=new URL(a.getAttribute('href'),location.href);return u.origin===location.origin&&u.pathname.startsWith('/umrah-catalogue/web-r1/services/assets/img/')&&!u.search&&!u.hash&&/\.(png|jpe?g|webp)$/i.test(u.pathname)}catch(_){return false}};
function move(n){const t=index+n;if(t>=0&&t<items.length){index=t;show()}}
function show(){const a=items[index],img=dialog.querySelector('.safirAlbumImage218'),cap=dialog.querySelector('.safirAlbumCaption218');if(!a)return;
 img.hidden=false;img.src=a.href;img.alt=a.querySelector('img')?.alt||'صورة من المعرض';cap.textContent=a.getAttribute('aria-label')||img.alt;
 dialog.querySelector('[data-album-index218]').textContent='الصورة '+(index+1)+' من '+items.length;
 dialog.querySelector('[data-album-prev218]').disabled=index===0;dialog.querySelector('[data-album-next218]').disabled=index===items.length-1;
 const strip=dialog.querySelector('.safirAlbumThumbs218');strip.replaceChildren();strip.hidden=!desktop.matches||items.length<2;if(!strip.hidden){const start=Math.max(0,index-3),end=Math.min(items.length,index+4);for(let i=start;i<end;i++){const b=D.createElement('button'),t=D.createElement('img');b.type='button';b.dataset.albumThumb218=String(i);b.setAttribute('aria-label','عرض الصورة '+(i+1)+' من '+items.length);b.setAttribute('aria-current',i===index?'true':'false');t.src=items[i].querySelector('img')?.currentSrc||items[i].href;t.alt='';t.loading='lazy';t.decoding='async';b.append(t);strip.append(b)}}
}
function close(){if(dialog?.open)dialog.close()}
function create(){dialog=D.createElement('dialog');dialog.className='safirAlbumViewer218';dialog.dir='rtl';dialog.setAttribute('aria-labelledby','safirAlbumTitle218');
 dialog.innerHTML='<header><h2 id="safirAlbumTitle218"></h2><button type="button" data-album-close218>إغلاق ×</button></header><p data-album-index218 role="status" aria-live="polite"></p><img class="safirAlbumImage218" alt="" draggable="false"><div class="safirAlbumNav218"><button type="button" data-album-prev218>‹ السابقة</button><button type="button" data-album-next218>التالية ›</button></div><div class="safirAlbumThumbs218" aria-label="الصور المصغرة"></div><p class="safirAlbumCaption218"></p>';
 D.body.append(dialog);const img=dialog.querySelector('.safirAlbumImage218');
 img.addEventListener('error',()=>{img.hidden=true;dialog.querySelector('.safirAlbumCaption218').textContent='تعذر تحميل الصورة الحالية. اختار صورة أخرى.'});
 dialog.addEventListener('click',e=>{const b=e.target.closest('[data-album-thumb218]');if(e.target.closest('[data-album-close218]'))close();else if(e.target.closest('[data-album-prev218]'))move(-1);else if(e.target.closest('[data-album-next218]'))move(1);else if(b){const i=Number(b.dataset.albumThumb218);if(Number.isInteger(i)&&i>=0&&i<items.length){index=i;show();dialog.querySelector('[data-album-thumb218="'+i+'"]')?.focus({preventScroll:true})}}else if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
 dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const thumb=e.target.closest('[data-album-thumb218]');move(e.key==='ArrowLeft'?1:-1);if(thumb)dialog.querySelector('[data-album-thumb218="'+index+'"]')?.focus({preventScroll:true})}});
 img.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.pointerType==='pen'){touch={x:e.clientX,y:e.clientY,id:e.pointerId};try{img.setPointerCapture(e.pointerId)}catch(_){}}});img.addEventListener('pointerup',e=>{const p=touch;touch=null;if(!p||p.id!==e.pointerId)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)move(dx<0?1:-1)});img.addEventListener('pointercancel',()=>touch=null);
 dialog.addEventListener('close',()=>{img.removeAttribute('src');touch=null;const p=pos;pos=null;if(p){D.body.style.overflow=p.body;D.documentElement.style.overflow=p.html;anchor?.isConnected&&anchor.focus({preventScroll:true});W.scrollTo(p.x,p.y)}anchor=null;items=[]});
 if(desktop.addEventListener)desktop.addEventListener('change',()=>{if(dialog.open)show()});
}
D.addEventListener('click',e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const a=e.target.closest('.album a[href]');if(!a||!valid(a)||!D.createElement('dialog').showModal)return;
 const album=a.closest('.album'),group=album.closest('section');items=[...album.querySelectorAll('a[href]')].filter(valid);index=items.indexOf(a);if(index<0)return;title=(album.classList.contains('scenic37')?'صور الوجهة · ':'صور رحلة سابقة · ')+(group?.querySelector('h2')?.textContent.trim()||'معرض سفير');if(!dialog)create();anchor=a;dialog.querySelector('h2').textContent=title;show();const p={x:W.scrollX,y:W.scrollY,body:D.body.style.overflow,html:D.documentElement.style.overflow};try{dialog.showModal();pos=p;D.body.style.overflow='hidden';D.documentElement.style.overflow='hidden';dialog.querySelector('[data-album-close218]').focus({preventScroll:true});e.preventDefault()}catch(_){pos=null}
});
})();
