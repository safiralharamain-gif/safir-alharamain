// Hotel facts only. Match the resolved profile identity, never a search label.
(() => {
  'use strict';
  const profiles = {
  "madina:موفنبيك انوار المدينه": {
    "address": "المنطقة المركزية، الخالدية، المدينة 42311",
    "pin": "24.471719, 39.607736",
    "source": "https://all.accor.com/hotel/B4M6/index.en.shtml",
    "access": "بحسب أكور: ١٨ غرفة مهيأة للحركة المحدودة، ومصاعد ومواقف مهيأة. تأكد من توافر الغرفة ومسار الوصول قبل الحجز.",
    "services": "٣ مطاعم وخدمة غرف على مدار اليوم وتكييف وواي فاي. يذكر المشغّل أن الإفطار والمواقف برسوم في الحجز المباشر؛ راجع شمولها في برنامج المجموعة. الدخول من ٥ مساءً والخروج حتى ١٢ ظهرًا.",
    "rating": "٣٫٩ من ٥ لدى ALL – أكور (أكثر من ١٢٠٠ تقييم عند الاطلاع في ٣١ ديسمبر ٢٠٢٦). مؤشر خارجي قابل للتغير، وليس تقييم ضيوف سفير.",
    "checked": "٣١ ديسمبر ٢٠٢٦"
  },
  "hotel:موفنبيك هاجر مكه": {
    "address": "مجمع أبراج الساعة، مكة 21955",
    "pin": "21.419114, 39.824608",
    "source": "https://all.accor.com/hotel/B4L3/index.en.shtml",
    "access": "بحسب أكور: ٤ غرف مهيأة للحركة المحدودة وحمامات مناسبة مع دش ثابت ومتحرك. تأكد من توافر الغرفة ومسار الوصول قبل الحجز.",
    "services": "مطاعم وخدمة غرف وتكييف وواي فاي؛ مواقف عامة قريبة برسوم وخدمة غسيل برسوم وفق أكور. الدخول من ٤ مساءً والخروج حتى ١٢ ظهرًا.",
    "rating": "٤٫٦ من ٥ لدى ALL – أكور (٣٠٩٢ تقييمًا عند الاطلاع في ٣١ ديسمبر ٢٠٢٦). مؤشر خارجي قابل للتغير، وليس تقييم ضيوف سفير.",
    "checked": "٣١ ديسمبر ٢٠٢٦"
  },
  "hotel:سويس اوتيل المقام": {
    "address": "البرج F، وقف الملك عبدالعزيز، شارع إبراهيم الخليل، مكة 21955",
    "pin": "21.4193199, 39.82421",
    "source": "https://all.accor.com/hotel/A7X4/index.en.shtml",
    "access": "بحسب أكور: ١٨٠ غرفة مهيأة للحركة المحدودة، وحمامات مهيأة وأبواب بعرض ٣٢ بوصة تقريبًا وتنبيه مرئي لضعاف السمع. راجع التوافر وملاءمة الغرفة والمسار قبل الحجز.",
    "services": "مطاعم ومقهى وخدمة غرف وتكييف وواي فاي؛ مواقف داخلية برسوم وفق أكور. الدخول من ٤ مساءً والخروج حتى ١٢ ظهرًا.",
    "rating": "٤٫٥ من ٥ لدى ALL – أكور (٨٦٨٨ تقييمًا عند الاطلاع في ٣١ ديسمبر ٢٠٢٦). مؤشر خارجي قابل للتغير، وليس تقييم ضيوف سفير.",
    "checked": "٣١ ديسمبر ٢٠٢٦"
  },
  "madina:اركان المنار": {
    "address": "شارع أم سلمة بنت أبي أميمة، حي بضاعة بالمنطقة المركزية الشمالية، المدينة 42311",
    "pin": "24.4723797, 39.6071248",
    "source": "https://htowers.sa/hotel/arkan-al-manar/",
    "access": "مصاعد ومرافق لذوي الاحتياجات الخاصة. تأكد من ملاءمة الغرفة ومسار الكرسي قبل الحجز.",
    "services": "٢٥٢ غرفة على ١٤ طابقًا. غرف ثنائية وثلاثية ورباعية، وغلاية وثلاجة صغيرة وحمام خاص ومطعم وتكييف وواي فاي."
  }
};
  const info = profiles[document.body.dataset.identity];
  const programs = document.getElementById('programmes');
  if (!info || !programs || document.getElementById('operator179')) return;
  const panel = document.createElement('section');
  panel.className = 'facts';
  panel.id = 'operator179';
  panel.setAttribute('aria-labelledby','operator-title179');
  panel.innerHTML = '<h2 id="operator-title179">موقع الفندق وسهولة الوصول</h2><div class="facts-grid"></div>';
  const grid = panel.querySelector('.facts-grid');
  function fact(title, value) {
    const card = document.createElement('article');
    const h = document.createElement('h3');
    const p = document.createElement('p');
    h.textContent = title;
    p.textContent = value;
    card.append(h,p);
    grid.append(card);
    return card;
  }
  const locationCard = fact('عنوان الفندق',info.address);
  const pin = document.createElement('bdi');
  pin.dir = 'ltr';
  pin.textContent = info.pin;
  const locationEvidence = document.createElement('small');
  locationEvidence.className = 'hotelEvidenceTag209';
  locationEvidence.append('إحداثيات الموضع المراجع: ',pin);
  if (!/SafirLiveApp\//.test(navigator.userAgent)) {
    const map=document.createElement('a');
    map.className='outline';map.textContent='موقع الفندق على الخريطة';
    map.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(info.pin);
    map.target='_blank';map.rel='noopener noreferrer';locationCard.append(map);
  }
  fact('لكبار السن ومستخدمي الكراسي',info.access);
  fact('خدمات الفندق',info.services);
  if (info.rating) fact('تقييم النزلاء المنشور',info.rating);
  const note = document.createElement('p');
  note.className = 'notice';
  note.textContent = 'الإحداثيات لموضع الفندق فقط. تأكد من المدخل ومسار المشي للحرم. راجع الشركة لتأكيد مواعيد المجموعة ونوع الغرفة والوجبات والخدمات المشمولة في السعر.';
  const source = document.createElement('small');
  source.className = 'source';
  source.textContent = 'بيانات المشغّل · مراجعة '+(info.checked||'٣٠ ديسمبر ٢٠٢٦');
  function link(label, url) {
    const a = document.createElement('a');
    a.textContent = label;
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    source.append(' · ',a);
  }
  if (/SafirLiveApp\//.test(navigator.userAgent)) {
    source.append(' · '+new URL(info.source).hostname);
  } else {
  link('موقع الفندق على خرائط جوجل','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(info.pin));
  link('المصدر الرسمي',info.source);
  }
  const evidence=document.createElement('details'),summary=document.createElement('summary');
  evidence.className='hotelEvidence209';summary.textContent='تفاصيل التحقق من الموقع';
  evidence.append(summary,locationEvidence,source);
  panel.append(note,evidence);
  programs.before(panel);
})();
