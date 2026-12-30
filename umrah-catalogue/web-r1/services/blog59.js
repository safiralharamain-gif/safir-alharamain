(() => {
  'use strict';
  const input = document.getElementById('blogSearch');
  const grid = document.querySelector('.blogGrid');
  const filters = document.querySelector('.blogFilters');
  const count = document.getElementById('blogCount');
  const empty = document.getElementById('blogEmpty');
  const total = document.getElementById('blogTotal');
  const categoryTotal = document.getElementById('blogCategoryTotal');
  if (!input || !grid || !filters || !count || !empty) return;
  let category = 'all';
  let cards = [];
  let sizes = new Map();
  const numeral = new Intl.NumberFormat('ar-EG');
  function normalize(value) {
    return String(value || '').normalize('NFKC').replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[\u0660-\u0669]/g, n=>String(n.charCodeAt(0)-0x0660)).toLowerCase().trim();
  }
  function articleLabel(n) {
    if(n===0) return 'لا توجد مقالات';
    if(n===1) return 'مقال واحد';
    if(n===2) return 'مقالان';
    return numeral.format(n) + (n>=3&&n<=10?' مقالات':' مقالًا');
  }
  function sectionLabel(n) {
    if(n===0) return 'لا توجد أقسام';
    if(n===1) return 'قسم واحد';
    if(n===2) return 'قسمان';
    return numeral.format(n) + (n>=3&&n<=10?' أقسام':' قسمًا');
  }
  const categoryOf = card => card.dataset.category && card.dataset.category !== 'all' ? card.dataset.category : 'other';
  function labelOf(card) {
    const label=card.querySelector('.blogCategory');
    if(!label) return 'موضوعات أخرى';
    const clone=label.cloneNode(true);
    clone.querySelectorAll('[aria-hidden=true]').forEach(icon=>icon.remove());
    return clone.textContent.trim() || 'موضوعات أخرى';
  }
  function updateInventory() {
    cards = Array.from(grid.querySelectorAll('article.blogCard'));
    sizes = new Map();
    for(const card of cards) {
      const key=categoryOf(card);
      if(!sizes.has(key)) sizes.set(key,{total:0,label:labelOf(card)});
      sizes.get(key).total++;
    }
    const buttons = new Map(Array.from(filters.querySelectorAll('[data-blog-filter]')).map(button=>[button.dataset.blogFilter,button]));
    for(const [key, info] of sizes) {
      if(buttons.has(key)) continue;
      const button=document.createElement('button');
      button.type='button';
      button.dataset.blogFilter=key;
      button.setAttribute('aria-pressed','false');
      button.append(document.createTextNode(info.label+' '),document.createElement('span'));
      filters.append(button);
      buttons.set(key,button);
    }
    if(category!=='all'&&!sizes.has(category)) category='all';
    for(const [key, button] of buttons) {
      const n=key==='all'?cards.length:(sizes.get(key)?.total||0);
      button.hidden=key!=='all'&&!n;
      const badge=button.querySelector('span');
      if(badge) { badge.textContent=numeral.format(n); badge.hidden=false; }
    }
    if(total) total.textContent=articleLabel(cards.length);
    if(categoryTotal) categoryTotal.textContent=sectionLabel(sizes.size);
  }
  function refresh() {
    const queries = normalize(input.value).split(/\s+/).filter(Boolean);
    let displayed=0;
    for (const card of cards) {
      const content=normalize(card.textContent);
      card.hidden = !(category==='all'||categoryOf(card)===category) || !queries.every(q => content.includes(q));
      if(!card.hidden) displayed++;
    }
    for (const tab of filters.querySelectorAll('[data-blog-filter]')) tab.setAttribute('aria-pressed', String(tab.dataset.blogFilter===category));
    count.textContent = displayed ? 'المعروض: '+articleLabel(displayed)+(displayed!==cards.length?' من '+numeral.format(cards.length):'') : 'لا توجد مقالات مطابقة';
    empty.hidden=displayed!==0;
  }
  filters.addEventListener('click', event=>{
    const tab=event.target.closest('[data-blog-filter]');
    if(!tab||!filters.contains(tab)||tab.hidden) return;
    category=tab.dataset.blogFilter;
    refresh();
  });
  input.addEventListener('input', refresh);
  function revealHash() {
    let hash='';
    try { hash=decodeURIComponent(location.hash.slice(1)); } catch { return; }
    if (!/^[a-z0-9-]{1,80}$/.test(hash)) return;
    const card=cards.find(card=>card.id===hash);
    if(!card)return;
    if(card.hidden) { input.value=''; category='all'; refresh(); }
    const details=card.querySelector('details');
    if(details) details.open=true;
    requestAnimationFrame(() => card.scrollIntoView({block:'start',behavior:'auto'}));
  }
  addEventListener('hashchange', revealHash);
  // The rendered article list is the sole source of truth, including future additions/removals.
  new MutationObserver(()=>{updateInventory();refresh();}).observe(grid,{childList:true});
  updateInventory();
  refresh();
  revealHash();
})();
