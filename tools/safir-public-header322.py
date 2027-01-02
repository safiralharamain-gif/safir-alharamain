"""Make the existing guide/hotel service menu and account toolbar present before hydration.
Only moves the existing original navigation link. Does not touch catalogue, hotel content, or CSP.
"""
from pathlib import Path
import re
R=Path(__file__).resolve().parents[1]/'umrah-catalogue/web-r1';ROOT='/umrah-catalogue/web-r1/'
theme='<script src="'+ROOT+'theme-bootstrap218.js?site=theme218" data-safir-theme="service"></script><link rel="stylesheet" href="'+ROOT+'theme-bootstrap218.css?site=theme218">'
comfort='<link rel="stylesheet" href="'+ROOT+'services/service-comfort207.css?v=service219">'
css='<link rel="stylesheet" data-entry206="1" href="'+ROOT+'entry-rail206.css?site=panel312-4c00a083710b"><link rel="stylesheet" data-bell206="1" href="'+ROOT+'customer-bell206.css?v=header235">'
login='<div class="entryBar231" data-service-boot266="1"><div id="safirBootLogin232" class="entryMenu231"><details class="entryMenuDetails231"><summary>تسجيل الدخول</summary><div class="entryMenuLinks231"><a href="https://safir-accounts.web.app/?mode=customer&amp;entry=google">دخول العميل</a><a href="https://safir-accounts.web.app/?mode=company&amp;entry=google">دخول الشركة</a><a href="'+ROOT+'services/affiliate.html#request">المسوّق · انضمام</a></div></details></div></div>'
for d,cl in [('guides','guide-head'),('hotels','site-head')]:
 changed=0
 for p in sorted((R/d).rglob('index.html')):
  s=p.read_text();m=re.search(r'<header class="'+cl+r'">([\s\S]*?)</header>',s)
  if not m:continue
  assert 'safirBootLogin232' not in s
  anchors=re.findall(r'<a\b[^>]*>[\s\S]*?</a>',m[1]);assert len(anchors)==2 and m[1].strip()==''.join(anchors)
  label='سفير الحرمين' if d=='guides' else 'سفير الفنادق'
  bar='<details class="servicePanel238"><summary aria-label="أقسام الموقع · '+label+'">☰ القائمة</summary><div class="serviceMenuToolsV1">'+anchors[1]+'</div></details><div class="serviceUtility37"></div>'+login
  h='<header class="'+cl+' safirUnifiedHeader238 safirStatic266">'+anchors[0]+bar+'</header><script src="'+ROOT+'services/catalogue-header-boot322.js?site=322"></script>'
  s=s[:m.start()]+h+s[m.end():]
  if 'theme-bootstrap218.js' not in s:
   c=re.search(r'<meta http-equiv="Content-Security-Policy"[^>]+>',s)
   assert c and ('&apos;self&apos;' in c[0] or "'self'" in c[0]);s=s[:c.end()]+theme+s[c.end():]
  if 'service-comfort207.css' not in s:s=s.replace('<link rel="stylesheet" href="'+ROOT+'services/service-header238.css?',comfort+'<link rel="stylesheet" href="'+ROOT+'services/service-header238.css?',1)
  assert 'entry-rail206.css' not in s and 'customer-bell206.css' not in s
  s=s.replace('</head>',css+'</head>',1)
  s=re.sub(r'(name="safir-site-build" content=")\d+',r'\g<1>322',s)
  p.write_text(s);changed+=1
 print(d,changed)
