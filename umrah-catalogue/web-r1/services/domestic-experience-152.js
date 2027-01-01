/* Presentational enhancement only: reuse the existing domestic filters, selections and inquiry buttons. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const extra = $('dx-extra-filters-152'), matrix = $('dx-matrix-152'), selection = $('dx-selection');
  if (!extra || !matrix || !selection) return;
  const cards = [...document.querySelectorAll('[data-dx-card]')];
  // Results-only density: same live cards, state, caveats and handlers. This
  // is not a site-wide browsing mode and never rebuilds or resets a card.
  const resultGrid=document.querySelector('#dx-current .dx-grid');
  const densityButtons=[...document.querySelectorAll('#dx-current [data-dx-density227]')];
  if(resultGrid&&densityButtons.length){
    const setDensity=value=>{
      if(!['compact','detail'].includes(value))return;
      resultGrid.dataset.resultDensity227=value;
      for(const b of densityButtons)b.setAttribute('aria-pressed',String(b.dataset.dxDensity227===value));
    };
    for(const b of densityButtons)b.addEventListener('click',()=>setDensity(b.dataset.dxDensity227));
    setDensity(resultGrid.dataset.resultDensity227||'detail');
  }
  const filterIds = ['dx-islamic282','dx-budget','dx-dest','dx-origin','dx-month','dx-basis','dx-company','dx-from','dx-to','dx-days','dx-board','dx-transport','dx-experience','dx-date-preferred','dx-date-flex'];
  function filterStatus() {
    const n = filterIds.filter(id => $(id)?.value).length;
    $('dx-extra-count-152').textContent = n ? ' (' + n + ' مفعّلة)' : '';
  }
  $('dx-clear-all-152').addEventListener('click', () => {
    // These two handlers already implement the complete reset. No writes to saved trips here.
    $('dx-reset').click();
    $('dx-region-reset').click();
    extra.open = false;
    filterStatus();
  });
  for (const id of filterIds) $(id)?.addEventListener('input', filterStatus);
  new MutationObserver(filterStatus).observe($('dx-region-result'), {childList:true,subtree:true});
  const node=(tag,text,cls) => {const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
  const clean=e=>e?.textContent.trim()||'غير مذكور';
  const field=(card, label) => {
    const entry=[...card.querySelectorAll('dl div')].find(row=>clean(row.querySelector('dt')).startsWith(label));
    return entry ? clean(entry.querySelector('dd')) : 'غير مذكور';
  };
  // Reuse the original public share control without duplicating it above the
  // search. The trip share actions remain visible on their own cards.
  const hero=document.querySelector('.dxHero207'),tools=document.querySelector('.dxShortcutDisclosure221');
  if(hero&&tools){
    const placeShare=()=>{const x=hero.querySelector('.safirPublicShare218');if(!x)return false;tools.append(x);return true};
    if(!placeShare()){const watch=new MutationObserver(()=>{if(placeShare())watch.disconnect()});watch.observe(hero,{childList:true,subtree:true});setTimeout(()=>watch.disconnect(),8000)}
  }
  // Essential result cards retain the actual trip/date/price/warning and
  // actions. Additional factual fields stay in an inline native disclosure.
  for (const card of cards) {
    const dl=card.querySelector('dl'), meta=card.querySelector('.dx-region-meta');
    const request=card.querySelector('[data-dx-request]');
    if(!dl||!request||card.querySelector('.dxMore221'))continue;
    const experiences=window.SafirDomesticExperience225?.forCard(card.dataset.id)||[];
    if(experiences.length&&!card.querySelector('.dxExperienceTags225')){
      const tags=node('div','','dxExperienceTags225');tags.setAttribute('aria-label','تجارب مثبتة في إعلان البرنامج');
      for(const t of experiences){const badge=node('span',t.short,'dxExperienceTag225'+(t.optional?' dxExperienceOptional225':''));badge.dataset.experienceTag=t.key;badge.title=t.evidence;tags.append(badge)}
      dl.before(tags);
    }
    const more=node('details','','dxMore221');
    const title=node('summary','تفاصيل إضافية للرحلة');
    more.append(title);
    if(meta)more.append(meta);
    const extraDL=node('dl','','dxMoreFields221');
    for(const row of [...dl.children].slice(3))extraDL.append(row);
    if(extraDL.children.length)more.append(extraDL);
    for(const sub of [...card.querySelectorAll(':scope > details')])more.append(sub);
    const evidence=card.querySelector('.dx-evidence');if(evidence)more.append(evidence);
    request.after(more);
    if(card.classList.contains('dx-linked'))more.open=true;
  }
  const rateLabel={single:'فردي',double:'ثنائي',triple:'ثلاثي'};
  function compare() {
    const selected=cards.filter(card=>card.querySelector('[data-cmp]')?.getAttribute('aria-pressed')==='true');
    $('dx-compare-shortcut-152').textContent='المقارنة المختارة'+(selected.length?' ('+selected.length+')':'');
    matrix.replaceChildren();
    matrix.hidden=selected.length<2;
    selection.classList.toggle('dxMatrixActive152',!matrix.hidden);
    if(matrix.hidden)return;
    const tier=$('dx-budget-tier').value, label=rateLabel[tier]||'';
    const table=node('table'), caption=node('caption','مقارنة التفاصيل المنشورة — '+label);
    table.append(caption);
    const thead=node('thead'), header=node('tr');
    const first=node('th','وجه المقارنة');first.scope='col';header.append(first);
    for(const c of selected){const th=node('th',clean(c.querySelector('h3')));th.scope='col';if(c.dataset.islamic282==='approved')th.append(window.SafirDomesticIslamic282.badge());header.append(th)}
    thead.append(header);table.append(thead);
    const tbody=node('tbody');
    function row(title, value) {
      const tr=node('tr'), th=node('th',title);th.scope='row';tr.append(th);
      for(const c of selected){const td=node('td');const v=value(c);if(typeof v==='string')td.textContent=v;else td.append(v);tr.append(td)}
      tbody.append(tr);
    }
    row('صورة توضيحية',c=>{const f=window.SafirDomesticVisual190.figure(c.dataset.destination,clean(c.querySelector('.dx-property')));if(c.dataset.islamic282==='approved'){f.classList.add('dxCompareIslamic282');f.prepend(window.SafirDomesticIslamic282.badge())}return f});
    row('الإقامة',c=>clean(c.querySelector('.dx-property')));
    row('الشركة',c=>clean(c.querySelector('.dx-property')?.nextElementSibling));
    row('الانطلاق',c=>field(c,'الانطلاق'));
    row('تاريخ الإقامة',c=>field(c,'الإقامة'));
    row('المدة المعلنة',c=>{const v=field(c,'المدة المعلنة');const dt=[...c.querySelectorAll('dt')].find(x=>clean(x).startsWith('المدة المعلنة'));return clean(dt).includes('للإقامة')?v+' (مدة الإقامة)':v});
    row('النقل',c=>field(c,'النقل'));
    row('الوجبات',c=>field(c,'الوجبات'));
    row('سعر الفرد للرحلة',c=>{
      const item=[...c.querySelectorAll('.dx-rates li')].find(li=>label&&clean(li.querySelector('span')).startsWith(label));
      return item ? clean(item.querySelector('span'))+' · '+clean(item.querySelector('strong')) : 'غير مذكور';
    });
    row('ما يحتاج تأكيدًا',c=>clean(c.querySelector('.dx-warning')));
    row('الاستفسار',c=>{
      const b=node('button','استفسر عن البرنامج','btn light');b.type='button';
      b.addEventListener('click',()=>c.querySelector('[data-dx-request]')?.click());return b
    });
    table.append(tbody);const wrap=node('div','','dxMatrixScroll152');wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label','جدول مقارنة يمكن تمريره أفقيًا');wrap.append(table);
    matrix.append(node('p','راجع نفس التسكين والفروق في النقل والإقامة؛ الأسعار والتوافر تحتاج تأكيد الشركة.'),wrap);
  }
  new MutationObserver(compare).observe($('dx-selection-count'),{childList:true,subtree:true});
  // Presentation of the original filter fields, not a second filtering engine.
  const chipHost=$('dx-active-filters219');
  const chipLabels={'dx-search':'بحث','dx-gov':'انطلاق','dx-destgov':'وجهة','dx-show':'محفوظاتي','dx-islamic282':'طبيعة الرحلة','dx-budget':'ميزانية الفرد','dx-dest':'وجهة','dx-origin':'نقطة الانطلاق','dx-month':'شهر السفر','dx-basis':'أساس السعر','dx-company':'الشركة','dx-from':'من تاريخ','dx-to':'إلى تاريخ','dx-days':'المدة','dx-board':'الوجبات','dx-transport':'النقل','dx-experience':'نوع التجربة','dx-date-preferred':'تاريخ الانطلاق','dx-date-flex':'مرونة التاريخ','dx-budget-tier':'التسكين'};
  let chipSignature='';
  function syncChips() {
    if(!chipHost)return;
    const entries=Object.entries(chipLabels).flatMap(([id,label])=>{
      const el=$(id), value=el?.value;
      if(!value||(id==='dx-budget-tier'&&value==='double'))return [];
      const display=el.tagName==='SELECT'?el.selectedOptions[0]?.textContent:value;
      return [[id,label,String(display||value)]];
    });
    const signature=JSON.stringify(entries);
    if(signature===chipSignature)return;
    chipSignature=signature;chipHost.replaceChildren();chipHost.hidden=!entries.length;
    for(const [id,label,value] of entries){
      const b=document.createElement('button'); b.type='button'; b.textContent=label+': '+value+' ×';
      b.setAttribute('aria-label','إزالة '+label+': '+value);
      b.addEventListener('click',()=>{
        const el=$(id);el.value=id==='dx-budget-tier'?'double':'';
        el.dispatchEvent(new Event('input',{bubbles:true}));
        el.dispatchEvent(new Event('change',{bubbles:true}));
        $(id)?.focus({preventScroll:true});syncChips();
      });
      chipHost.append(b);
    }
  }
  for(const id of Object.keys(chipLabels)){
    $(id)?.addEventListener('input',syncChips);$(id)?.addEventListener('change',syncChips);
  }
  new MutationObserver(syncChips).observe($('dx-region-result'), {childList:true,subtree:true});
  syncChips();
  filterStatus();compare();
})();

