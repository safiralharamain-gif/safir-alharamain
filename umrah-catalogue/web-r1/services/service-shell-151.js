/* Shared Safir service navigation. Existing booking, account and app controls remain untouched. */
(() => {
  'use strict';
  const header = document.querySelector('.serviceHeader37');
  const primary = header?.querySelector('.primaryNav37');
  if (!primary || document.getElementById('safir-service-switch-151')) return;

  // Ignore version query strings, but distinguish the sections of the main catalogue.
  const key = href => {
    try {
      const url = new URL(href, location.href);
      if (url.origin !== location.origin || url.hash) return null;
      return url.pathname.replace(/\/index\.html$/, '/') + '|' + (url.searchParams.get('section') || '');
    } catch { return null; }
  };
  const primaryLinks = [
    ['الرئيسية', '../'],
    ['برامج العمرة', '../?section=programs'],
    ['الشركات', '../?section=companies'],
    ['الرحلات الداخلية', 'travel.html'],
    ['الحج', 'hajj.html'],
    ['المتجر', 'store.html'],
    ['الخدمات', 'index.html'],
    ['المقالات', 'guides.html'],
    ['المدونة', 'blog.html'],
    ['المعرض', 'gallery.html']
  ];
  const current = key(location.href.split('#')[0]);
  const find = href => [...primary.querySelectorAll('a[href]')].find(a => key(a.href) === key(href));
  const makeLink = (label, href) => {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = label;
    return link;
  };
  // Insert only missing destinations, never replace an existing link or its handlers.
  primaryLinks.forEach(([label, href], i) => {
    if (find(href)) return;
    const link = makeLink(label, href);
    const next = primaryLinks.slice(i + 1).map(([, route]) => find(route)).find(Boolean);
    if (next) primary.insertBefore(link, next);
    else primary.append(link);
    if (key(href) === current && !primary.querySelector('[aria-current="page"]')) link.setAttribute('aria-current', 'page');
  });
  // Align the shared destinations with the catalogue's order without rebuilding
  // the header: preserve the original link nodes, labels, hrefs, active state,
  // listeners and any account-specific or service-specific destinations.
  const extras = [...primary.children].filter(node => !primaryLinks.some(([, route]) => node === find(route)));
  for (const [, href] of primaryLinks) {
    const link = find(href);
    if (link) primary.append(link);
  }
  for (const node of extras) primary.append(node);
  header.classList.add('safirShell151');

  const switcher = document.createElement('nav');
  switcher.id = 'safir-service-switch-151';
  switcher.className = 'safirServiceSwitch151';
  switcher.setAttribute('aria-label', 'التنقل بين خدمات سفير');
  const groups = [
    ['العمرة', '../?section=programs'],
    ['الحج', 'hajj.html'],
    ['الرحلات الداخلية', 'travel.html'],
    ['الفنادق', 'hotels.html'],
    ['المصيف (معاينة)', 'stay-preview.html'],
    ['النقل', 'transport.html'],
    ['الطيران', 'flights.html'],
    ['التأشيرات', 'visa.html'],
    ['المتجر', 'store.html'],
    ['حسابي', 'account.html'],
    ['كل الخدمات', 'index.html']
  ];
  for (const [label, href] of groups) {
    const link = makeLink(label, href);
    if (find(href)) link.classList.add('safirSwitchInPrimary151');
    if (key(href) === current) link.setAttribute('aria-current', 'page');
    switcher.append(link);
  }
  // Native mode already hides the web header navigation and owns its bottom bar.
  // Place the switch outside the header so both web and app can use it.
  header.after(switcher);
})();
