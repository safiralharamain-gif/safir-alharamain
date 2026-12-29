/* Safir service directory: read-only text/category filtering. */
'use strict';
(() => {
  const root = document.querySelector('.safir-service-directory');
  if (!root) return;
  const controls = root.querySelector('[data-service-controls]');
  const input = root.querySelector('#serviceSearch');
  const buttons = [...root.querySelectorAll('[data-filter]')];
  const groups = [...root.querySelectorAll('[data-service-group]')];
  const reset = root.querySelector('[data-service-reset]');
  const count = root.querySelector('[data-service-count]');
  const empty = root.querySelector('[data-service-empty]');
  if (!controls || !input || !reset || !count || !empty || !groups.length) return;
  let active = 'all';
  const normalize = value => String(value).normalize('NFKC')
    .replace(/[\u064b-\u065f\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase().trim();
  const displayNative = !document.documentElement.classList.contains('safirNative43');
  const records = groups.map(group => ({group, id: group.dataset.serviceGroup,
    cards: [...group.querySelectorAll('.card')].map(card => ({
      card, show: displayNative || !card.classList.contains('downloadNativeHide62'),
      text: normalize(card.textContent + ' ' + (card.dataset.serviceKeywords || '') + ' ' +
        group.querySelector('.serviceGroupTitle').textContent)
    }))
  }));
  function render() {
    const words = normalize(input.value).split(/\s+/).filter(Boolean);
    let total = 0;
    for (const record of records) {
      let visible = 0;
      for (const item of record.cards) {
        const match = item.show && (active === 'all' || active === record.id) &&
          words.every(word => item.text.includes(word));
        item.card.hidden = !match;
        if (match) visible++;
      }
      record.group.hidden = visible === 0;
      total += visible;
    }
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === active));
    count.textContent = total.toLocaleString('ar-EG') + ' خدمة ودليل';
    empty.hidden = total > 0;
  }
  input.addEventListener('input', render);
  for (const button of buttons) button.addEventListener('click', () => {
    active = button.dataset.filter;
    render();
  });
  reset.addEventListener('click', () => {input.value = ''; active = 'all'; render(); input.focus();});
  controls.hidden = false;
  render();
})();
