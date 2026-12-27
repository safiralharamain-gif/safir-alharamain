(() => {
  'use strict';
  const input = document.getElementById('blogSearch');
  const cards = Array.from(document.querySelectorAll('.blogCard'));
  const tabs = Array.from(document.querySelectorAll('[data-blog-filter]'));
  const count = document.getElementById('blogCount');
  const empty = document.getElementById('blogEmpty');
  if (!input || !cards.length || !count || !empty) return;
  let category = 'all';
  function normalize(value) {
    return String(value || '').normalize('NFKC').replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[\u0660-\u0669]/g, n=>String(n.charCodeAt(0)-0x0660)).toLowerCase().trim();
  }
  const haystack = new Map(cards.map(card => [card, normalize(card.textContent)]));
  function refresh() {
    const queries = normalize(input.value).split(/\s+/).filter(Boolean);
    let displayed=0;
    for (const card of cards) {
      card.hidden = !(category==='all'||card.dataset.category===category) || !queries.every(q => haystack.get(card).includes(q));
      if(!card.hidden) displayed++;
    }
    for (const tab of tabs) tab.setAttribute('aria-pressed', String(tab.dataset.blogFilter===category));
    count.textContent = displayed + (displayed===1?' مقال متاح':' مقال متاح');
    empty.hidden=displayed!==0;
  }
  tabs.forEach(tab => tab.addEventListener('click', () => { category=tab.dataset.blogFilter; refresh(); }));
  input.addEventListener('input', refresh);
  function revealHash() {
    let hash='';
    try { hash=decodeURIComponent(location.hash.slice(1)); } catch { return; }
    if (!/^[a-z0-9-]{1,80}$/.test(hash)) return;
    const card=cards.find(card=>card.id===hash);
    if(!card)return;
    if(card.hidden) { input.value=''; category='all'; refresh(); }
    card.querySelector('details').open=true;
    requestAnimationFrame(() => card.scrollIntoView({block:'start',behavior:'auto'}));
  }
  addEventListener('hashchange', revealHash);
  refresh();
  revealHash();
})();
