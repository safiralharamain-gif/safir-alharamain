/* Source-hosted photo preview. No copying, no prefetch, no remote calls before visitor opens gallery. */
(() => {
 'use strict';
 let dialog;
 function show(img, label) {
  if (!dialog) {
   dialog = document.createElement('dialog');
   dialog.className = 'hotelGallery309-lightbox';
   const close = document.createElement('button');
   close.type = 'button'; close.className = 'outline'; close.textContent = '✕ اقفل الصورة';
   close.addEventListener('click', () => dialog.close());
   dialog.append(close);
   document.body.append(dialog);
  }
  const old = dialog.querySelector('img'); if (old) old.remove();
  const large = img.cloneNode(); large.loading = 'eager'; large.alt = label;
  large.removeAttribute('width'); large.removeAttribute('height');
  dialog.append(large);
  if (!dialog.open) dialog.showModal();
 }
 for (const gallery of document.querySelectorAll('.hotelGallery309')) {
  const load = () => {
   if (!gallery.open || gallery.dataset.ready309) return;
   gallery.dataset.ready309 = '1';
   for (const link of gallery.querySelectorAll('.hotelGallery309-grid a')) {
    let url;
    try { url = new URL(link.href); } catch (_) { continue; }
    if (url.protocol !== 'https:' || url.hostname !== 'zuwaralnabiumrah.com' || !/^\/(img|assets)\//.test(url.pathname)) continue;
    const img = document.createElement('img');
    img.alt = link.textContent.trim() + '، للمعاينة';
    img.width = 640; img.height = 480; img.loading = 'lazy'; img.decoding = 'async'; img.referrerPolicy = 'no-referrer';
    img.addEventListener('error', () => { img.remove(); link.classList.add('hotelGallery309-error'); }, {once:true});
    link.addEventListener('click', event => {
     if (!img.isConnected || !img.complete || !img.naturalWidth) return;
     if (typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
     event.preventDefault();
     show(img, img.alt);
    });
    link.prepend(img);
    img.src = url.href;
   }
  };
  gallery.addEventListener('toggle', load);
  load();
 }
})();
