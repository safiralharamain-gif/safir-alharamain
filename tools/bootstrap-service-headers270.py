#!/usr/bin/env python3
"""Use the tested transport first-paint header on existing public service shells.
Preserve each original brand, navigation, contact links and native WebView route.
"""
from pathlib import Path
import re
S=Path(__file__).resolve().parents[1]/'umrah-catalogue/web-r1/services'
login='<div class="entryBar231" data-service-boot266="1"><div id="safirBootLogin232" class="entryMenu231"><details class="entryMenuDetails231"><summary>تسجيل الدخول</summary><div class="entryMenuLinks231"><a href="https://safir-accounts.web.app/?mode=customer&amp;entry=google">دخول العميل</a><a href="https://safir-accounts.web.app/?mode=company&amp;entry=google">دخول الشركة</a><a href="affiliate.html#request">المسوّق · انضمام</a></div></details></div></div>'
quick='<nav class="serviceQuickV1" aria-label="روابط سريعة"><a href="../">الرئيسية</a><a href="../?section=programs">برامج العمرة</a><a href="../?section=companies">الشركات</a></nav>'
head='<link rel="stylesheet" data-entry206="1" href="../entry-rail206.css?site=release235"><link rel="stylesheet" data-bell206="1" href="../customer-bell206.css?v=header235">'
changed=[]
for p in sorted(S.glob('*.html')):
 if p.stem.startswith('trip-') or p.stem in {'download','video','transport'}:continue
 s=p.read_text();match=re.search(r'<header class="serviceHeader37">[\s\S]*?</header>',s)
 if not match or 'service-header238.js' not in s or 'service-header238.css' not in s:continue
 h=match.group(0);nav=re.search(r'<nav class="[^"]*primaryNav37[^"]*"[\s\S]*?</nav>',h);util=re.search(r'<div class="serviceUtility37"[\s\S]*?</div>',h)
 if not nav or not util:continue
 assert 'safirBootLogin232' not in s and 'servicePrimaryWrap207' not in h
 label=re.search(r'data-brand234="[^"]+" role="img" aria-label="([^"]+)"',h)
 label=label.group(1) if label else 'سفير'
 u=util.group(0)
 # Static compare/favorites markers mirror the shared service-comfort helper, keeping original hrefs and handlers.
 u=re.sub(r'<a(?=[^>]*(?:section=(?:compare|favorites)|data-dx-nav="(?:compare|favorites)"))(?![^>]*data-v1-compact-selection)',r'<a data-v1-compact-selection="1"',u)
 new=h.replace('class="serviceHeader37"','class="serviceHeader37 safirUnifiedHeader238 safirStatic266"').replace(util.group(0),quick+u)
 new=new.replace(nav.group(0),'<details class="servicePrimaryWrap207"><summary aria-label="أقسام الموقع · '+label+'">☰ القائمة</summary>'+nav.group(0)+'<div class="serviceMenuToolsV1"></div></details>'+login)
 s=s.replace(h,new+'<script src="service-boot270.js?site=stable270"></script>')
 s=re.sub(r'(service-header238\.(?:js|css)\?site=)[^"]+',r'\g<1>stable270',s)
 s=re.sub(r'(service-share218.js\?site=)[^"]+',r'\g<1>stable266',s)
 if 'data-entry206="1"' not in s and 'entry-rail206.css' not in s:
  CSS=head
  if 'service-share218.js' in s and 'service-share218.css' not in s:CSS+='<link rel="stylesheet" href="service-share218.css?site=share254">'
  s=s.replace('</head>',CSS+'</head>')
 s=re.sub(r'(name="safir-site-build" content=")\d+',r'\g<1>270',s)
 s=s.replace('<footer>','<footer class="safirUnifiedFoot270">',1)
 p.write_text(s);changed.append(p.name)
print(len(changed),','.join(changed))
